import { mkdir, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, relative, resolve } from 'node:path';
import { planLimitedMaterialization } from './limited-fundamentals-materializer';

export async function writeLimitedMaterialization(
  options: Parameters<typeof planLimitedMaterialization>[0],
) {
  const outputs = await planLimitedMaterialization(options);
  const root = resolve(options.staging);
  await rm(root, { recursive: true, force: true });
  await mkdir(root, { recursive: true });
  try {
    for (const [relativePath, value] of outputs) {
      const target = resolve(root, 'public', 'translations', relativePath);
      if (relative(root, target).startsWith('..')) throw new Error('Staging path escaped root.');
      await mkdir(dirname(target), { recursive: true });
      await writeFile(`${target}.tmp`, value, { flag: 'wx' });
      await rename(`${target}.tmp`, target);
    }
  } catch (error) {
    await rm(root, { recursive: true, force: true });
    throw error;
  }
  return outputs.size;
}
