import { randomUUID } from 'node:crypto';
import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { fixtureKey, gatewayOrigin } from './settings';

export type RealSession = {
  accessToken: string;
  refreshToken: string;
  userId: string;
};

type SessionResponse = {
  access_token?: string;
  refresh_token?: string;
  session?: { access_token: string; refresh_token: string; user: { id: string } };
  user?: { id: string };
};

async function signUp(label: string): Promise<RealSession> {
  let value: SessionResponse | undefined;
  await expect
    .poll(
      async () => {
        const response = await fetch(`${gatewayOrigin}/auth/v1/signup`, {
          method: 'POST',
          headers: { apikey: fixtureKey('anon'), 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: `${label}-${randomUUID()}@example.test`,
            password: 'integration-password-123',
          }),
        });
        if (response.ok) {
          value = (await response.json()) as SessionResponse;
          return true;
        }
        const failure = `${response.status} ${await response.text()}`;
        if (response.status === 500 && failure.includes('Database error finding user')) return false;
        throw new Error(`GoTrue signup failed: ${failure}`);
      },
      { message: `Wait for GoTrue signup readiness for ${label}` },
    )
    .toBe(true);
  if (!value) throw new Error('GoTrue signup did not return a session.');
  if (value.session) {
    return {
      accessToken: value.session.access_token,
      refreshToken: value.session.refresh_token,
      userId: value.session.user.id,
    };
  }
  if (value.access_token && value.refresh_token && value.user) {
    return { accessToken: value.access_token, refreshToken: value.refresh_token, userId: value.user.id };
  }
  throw new Error('GoTrue signup response did not contain a session.');
}

export function createSessions() {
  return Promise.all([signUp('progress-user-a'), signUp('progress-user-b')]);
}

export async function setRealSession(page: Page, session: RealSession) {
  await expect
    .poll(
      async () => {
        try {
          await page.evaluate(
            async ({ key, origin, value }) => {
              const { createAuthClient } = await import('/src/auth/client.ts');
              const { error } = await createAuthClient({ key, url: origin }).setSession({
                access_token: value.accessToken,
                refresh_token: value.refreshToken,
              });
              if (error) throw error;
            },
            { key: fixtureKey('anon'), origin: gatewayOrigin, value: session },
          );
          return true;
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          if (message.includes('AuthRetryableFetchError') || message.includes('unexpected_failure'))
            return false;
          throw error;
        }
      },
      { message: 'Wait for Supabase session setup' },
    )
    .toBe(true);
  await page.waitForLoadState('domcontentloaded');
}

export async function activeUserId(page: Page) {
  try {
    return await page.evaluate(
      async ({ key, origin }) => {
        const { createAuthClient } = await import('/src/auth/client.ts');
        const { data, error } = await createAuthClient({ key, url: origin }).getUser();
        if (error || !data.user) throw error ?? new Error('Missing authenticated user.');
        return data.user.id;
      },
      { key: fixtureKey('anon'), origin: gatewayOrigin },
    );
  } catch (error) {
    if (error instanceof Error && error.message.includes('Execution context was destroyed'))
      return undefined;
    throw error;
  }
}
