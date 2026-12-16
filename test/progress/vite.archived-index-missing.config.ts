import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import baseConfig from '../../vite.config.ts';
import { fixturePublic } from './archived-index-fixture.ts';

export default defineConfig((context) => {
  const base = typeof baseConfig === 'function' ? baseConfig(context) : baseConfig;
  return {
    ...base,
    root: resolve(import.meta.dirname, '../..'),
    publicDir: fixturePublic,
    envDir: resolve(import.meta.dirname, '../..'),
    define: {
      ...base.define,
    },
    server: {
      ...(base.server ?? {}),
      host: '127.0.0.1',
      port: Number(process.env.KAQ_PROGRESS_APP_PORT ?? '5273'),
    },
    optimizeDeps: {
      ...(base.optimizeDeps ?? {}),
    },
  };
});
