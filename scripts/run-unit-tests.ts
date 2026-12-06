import { readdir } from 'node:fs/promises';

const roots = ['scripts', 'test'];
const integrationOnly = new Set([
  './scripts/fundamentals-import-decode-reload-receipt.test.ts',
  './scripts/fundamentals-import-guest-real.test.ts',
]);
const paths = (
  await Promise.all(
    roots.map(async (root) =>
      (
        await readdir(root, { recursive: true })
      )
        .filter((path) => path.endsWith('.test.ts') || path.endsWith('.test.tsx'))
        .map((path) => `./${root}/${path}`),
    ),
  )
)
  .flat()
  .filter((path) => !integrationOnly.has(path))
  .sort();
if (!paths.length) throw new Error('No unit tests found');
const child = Bun.spawn([process.execPath, 'test', ...paths], {
  stdout: 'inherit',
  stderr: 'inherit',
});
process.exitCode = await child.exited;
