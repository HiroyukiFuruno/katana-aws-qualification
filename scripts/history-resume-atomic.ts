import { randomUUID } from 'node:crypto';
import { type FileHandle, link, open, readFile, rename, rm, unlink, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

export async function acquireWriteLock(
  directory: URL,
  writePid: (handle: FileHandle) => Promise<void> = (handle) => handle.writeFile(`${process.pid}\n`),
  removeLock: (path: URL) => Promise<void> = unlink,
): Promise<() => Promise<void>> {
  const path = new URL('.history-resume.lock', directory);
  let handle: FileHandle;
  try {
    handle = await open(path, 'wx');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'EEXIST') {
      const pid = Number.parseInt(await readFile(path, 'utf8'), 10);
      if (Number.isInteger(pid) && pid > 0) {
        try {
          process.kill(pid, 0);
        } catch (probeError) {
          if ((probeError as NodeJS.ErrnoException).code === 'ESRCH')
            throw new Error(
              `Historical asset lock is stale; remove ${path.pathname} manually after confirming no writer is running`,
              { cause: error },
            );
        }
      }
    }
    throw new Error(`Historical asset write is already locked: ${path.pathname}`, { cause: error });
  }
  try {
    await writePid(handle);
  } catch (error) {
    const cleanupErrors: unknown[] = [];
    try {
      await handle.close();
    } catch (cleanupError) {
      cleanupErrors.push(cleanupError);
    }
    try {
      await removeLock(path);
    } catch (cleanupError) {
      cleanupErrors.push(cleanupError);
    }
    if (cleanupErrors.length > 0)
      throw new AggregateError([error, ...cleanupErrors], 'Historical lock cleanup was incomplete.');
    throw error;
  }
  return async () => {
    await handle?.close();
    await unlink(path);
  };
}

export async function assertUnchanged(path: URL, initial: Uint8Array): Promise<void> {
  const current = await readFile(path);
  if (!Buffer.from(current).equals(Buffer.from(initial)))
    throw new Error(`Historical index changed during write: ${path.pathname}`);
}

export class InstalledFileError extends Error {
  constructor(
    readonly target: URL,
    cause: unknown,
  ) {
    super(`Installed asset cleanup failed: ${target.pathname}`, { cause });
  }
}

export async function installWithoutOverwrite(
  temp: URL,
  target: URL,
  removeTemp: (path: URL) => Promise<void> = unlink,
): Promise<void> {
  await link(temp, target);
  try {
    await removeTemp(temp);
  } catch (error) {
    throw new InstalledFileError(target, error);
  }
}

export async function atomicReplace(path: URL, bytes: Uint8Array): Promise<void> {
  const temp = new URL(`file://${dirname(path.pathname)}/${randomUUID()}.tmp`);
  try {
    await writeFile(temp, bytes, { flag: 'wx' });
    await rename(temp, path);
  } finally {
    await rm(temp, { force: true }).catch(() => undefined);
  }
}
