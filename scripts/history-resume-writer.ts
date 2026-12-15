import { randomUUID } from 'node:crypto';
import { mkdir, open, readFile, unlink } from 'node:fs/promises';
import type { LegacyFullAsset } from './history-resume-assets';
import {
  acquireWriteLock,
  assertUnchanged,
  atomicReplace,
  InstalledFileError,
  installWithoutOverwrite,
} from './history-resume-atomic';

export async function writeAdditionalAssets(options: {
  assets: LegacyFullAsset[];
  directory: URL;
  index: URL;
  initialIndexBytes: Uint8Array;
  indexBytes: Uint8Array;
  validate: () => Promise<void>;
  removeFile?: (path: URL) => Promise<void>;
}): Promise<void> {
  await mkdir(options.directory, { recursive: true });
  const releaseLock = await acquireWriteLock(options.directory);
  const installed: URL[] = [];
  const temporary = new Map<URL, URL>();
  const removeFile = options.removeFile ?? unlink;
  let operationError: unknown;
  try {
    await assertUnchanged(options.index, options.initialIndexBytes);
    for (const asset of options.assets) {
      const target = new URL(
        `${asset.unitId.replace('fundamentals.', '')}.${asset.contentVersion}.${asset.locale}.json`,
        options.directory,
      );
      const bytes = new TextEncoder().encode(`${JSON.stringify(asset, null, 2)}\n`);
      try {
        const existing = await readFile(target);
        if (!Buffer.from(existing).equals(Buffer.from(bytes)))
          throw new Error(`Historical asset collision: ${target.pathname}`);
        continue;
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
      }
      const temp = new URL(`.history-resume-asset-${randomUUID()}.tmp`, options.directory);
      const handle = await open(temp, 'wx');
      temporary.set(target, temp);
      let writeError: unknown;
      try {
        await handle.writeFile(bytes);
      } catch (error) {
        writeError = error;
      }
      let closeError: unknown;
      try {
        await handle.close();
      } catch (error) {
        closeError = error;
      }
      if (writeError && closeError)
        throw new AggregateError([writeError, closeError], 'Historical asset temp write failed.');
      if (writeError) throw writeError;
      if (closeError) throw closeError;
    }
    for (const [target, temp] of temporary) {
      try {
        await installWithoutOverwrite(temp, target);
        installed.push(target);
        temporary.delete(target);
      } catch (error) {
        if (error instanceof InstalledFileError) installed.push(error.target);
        throw error;
      }
    }
    await options.validate();
    await assertUnchanged(options.index, options.initialIndexBytes);
    await atomicReplace(options.index, options.indexBytes);
  } catch (error) {
    operationError = error;
  }
  const cleanupPaths = operationError ? installed : [];
  const rollback = await Promise.allSettled(cleanupPaths.map((path) => removeFile(path)));
  const temporaryCleanup = await Promise.allSettled(
    [...temporary.values()].map((path) => removeFile(path)),
  );
  const release: PromiseSettledResult<void>[] = [];
  try {
    await releaseLock();
    release.push({ status: 'fulfilled', value: undefined });
  } catch (error) {
    release.push({ status: 'rejected', reason: error });
  }
  const cleanupErrors = [...rollback, ...temporaryCleanup, ...release]
    .filter((result): result is PromiseRejectedResult => result.status === 'rejected')
    .map((result) => result.reason);
  if (operationError || cleanupErrors.length > 0) {
    const errors = operationError ? [operationError, ...cleanupErrors] : cleanupErrors;
    throw errors.length === 1
      ? errors[0]
      : new AggregateError(errors, 'Historical asset write cleanup was incomplete.');
  }
}
