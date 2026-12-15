import { cpSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { LOCALES } from './fundamentals-audit-gate-core';

export function withDelivery(root: string, run: (temporaryRoot: string) => void): void {
  const temporaryRoot = mkdtempSync(join(tmpdir(), 'kaq-fundamentals-gate-'));
  try {
    copyDelivery(root, temporaryRoot);
    run(temporaryRoot);
  } finally {
    rmSync(temporaryRoot, { recursive: true, force: true });
  }
}

export function copyDelivery(root: string, temporaryRoot: string): void {
  mkdirSync(join(temporaryRoot, 'public/fundamentals'), { recursive: true });
  cpSync(
    join(root, 'public/fundamentals/delivery'),
    join(temporaryRoot, 'public/fundamentals/delivery'),
    { recursive: true },
  );
  cpSync(
    join(root, 'public/fundamentals/content.json'),
    join(temporaryRoot, 'public/fundamentals/content.json'),
  );
  for (const locale of LOCALES.filter((item) => item !== 'ja')) {
    mkdirSync(join(temporaryRoot, `public/translations/${locale}/fundamentals`), { recursive: true });
    cpSync(
      join(root, `public/translations/${locale}/fundamentals/delivery`),
      join(temporaryRoot, `public/translations/${locale}/fundamentals/delivery`),
      { recursive: true },
    );
    cpSync(
      join(root, `public/translations/${locale}/fundamentals/content.json`),
      join(temporaryRoot, `public/translations/${locale}/fundamentals/content.json`),
    );
  }
}
