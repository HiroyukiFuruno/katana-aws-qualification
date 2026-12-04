import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, mergeConfig } from 'vite';
import baseConfig from '../../vite.config.ts';

export default defineConfig((context) =>
  mergeConfig(baseConfig(context), {
    resolve: {
      alias: [
        {
          find: /\/src\/auth\/AuthContext(?:\.tsx)?$/,
          replacement: resolve(import.meta.dirname, '../calendar-login-provider/mockAuthContext.ts'),
        },
        {
          find: /\/src\/learningPlan\/connectedCalendarClient(?:\.ts)?$/,
          replacement: resolve(import.meta.dirname, 'mockConnectedCalendarClient.ts'),
        },
      ],
    },
    define: {
      'import.meta.env.VITE_SUPABASE_URL': JSON.stringify('http://127.0.0.1/'),
      'import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY': JSON.stringify('sb_publishable_test'),
      'import.meta.env.VITE_CALENDAR_PROVIDER_CONNECTIONS': JSON.stringify('true'),
    },
    plugins: [
      {
        name: 'calendar-registration-auth-harness',
        enforce: 'pre',
        load(id) {
          if (id.endsWith('/src/auth/AuthContext.tsx'))
            return readFileSync(
              resolve(import.meta.dirname, '../calendar-login-provider/mockAuthContext.ts'),
              'utf8',
            );
          return undefined;
        },
        resolveId(source) {
          if (source.endsWith('/src/auth/AuthContext.tsx'))
            return resolve(import.meta.dirname, '../calendar-login-provider/mockAuthContext.ts');
          if (source.endsWith('/auth/AuthContext') || source === '../auth/AuthContext')
            return resolve(import.meta.dirname, '../calendar-login-provider/mockAuthContext.ts');
          if (source.includes('connectedCalendarClient'))
            return resolve(import.meta.dirname, 'mockConnectedCalendarClient.ts');
          if (
            source === './connectedCalendarClient' ||
            source.endsWith('/connectedCalendarClient') ||
            source.endsWith('/connectedCalendarClient.ts')
          )
            return resolve(import.meta.dirname, 'mockConnectedCalendarClient.ts');
          return undefined;
        },
      },
    ],
  }),
);
