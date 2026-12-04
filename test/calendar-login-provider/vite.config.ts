import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, mergeConfig } from 'vite';
import baseConfig from '../../vite.config.ts';

export default defineConfig((context) =>
  mergeConfig(baseConfig(context), {
    plugins: [
      {
        name: 'calendar-login-provider-auth-harness',
        load(id) {
          if (id.endsWith('/src/auth/AuthContext.tsx')) {
            return readFileSync(resolve(import.meta.dirname, 'mockAuthContext.ts'), 'utf8');
          }
          return undefined;
        },
        resolveId(source, _importer) {
          if (
            source.endsWith('/auth/AuthContext') ||
            source.endsWith('/auth/AuthContext.tsx') ||
            source === '../auth/AuthContext'
          ) {
            return resolve(import.meta.dirname, 'mockAuthContext.ts');
          }
          return undefined;
        },
      },
    ],
  }),
);
