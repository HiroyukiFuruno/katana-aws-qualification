type Provider = 'google' | 'outlook';

export const staleActivity = {
  id: 'lesson-1',
  kind: 'lesson' as const,
  title: 'Lesson',
  href: '/learn/lesson-1',
  minutes: 30,
  date: '2026-12-04',
};

type HarnessWindow = Window & {
  providerHarness?: { calls: string[] };
  providerHarnessScenario?: {
    providers: readonly {
      provider: Provider;
      available: boolean;
      connected: boolean;
      reauthorization?: boolean;
      connection?: { connectionId: string; revision: number };
      retained?: { connectionId: string; revision: number };
    }[];
    multiple: boolean;
    failAvailability: boolean;
    reauthorization: boolean;
    staleConnection: boolean;
  };
};

const harness = () => window as HarnessWindow;
const record = (action: string) => harness().providerHarness?.calls.push(action);

export function createConnectedCalendarClient() {
  return {
    availability: async () => {
      record('availability');
      if (
        harness().providerHarnessScenario?.failAvailability &&
        (harness().providerHarness?.calls.filter((action) => action === 'availability').length ?? 0) ===
          1
      )
        throw new Error('simulated availability failure');
      return harness().providerHarnessScenario?.providers ?? [];
    },
    calendars: async (provider: Provider) => {
      record('calendars');
      record(`calendars:${provider}`);
      if (harness().providerHarnessScenario?.reauthorization)
        return { status: 'reauthorization-required' as const };
      return {
        connectionId: provider === 'google' ? 'g' : 'o',
        revision: 1,
        calendars:
          harness().providerHarnessScenario?.multiple &&
          !(
            new URLSearchParams(location.search).get('scenario') === 'stale-missing' &&
            (harness().providerHarness?.calls.filter((action) => action === 'calendars').length ?? 0) > 1
          )
            ? [
                { id: 'c1', name: 'One' },
                { id: 'c2', name: 'Two' },
              ]
            : [{ id: 'c1', name: 'Only' }],
      };
    },
    deliver: async () => {
      record('deliver');
      if (
        harness().providerHarnessScenario?.staleConnection &&
        (harness().providerHarness?.calls.filter((action) => action === 'deliver').length ?? 0) === 1
      )
        record('stale-result');
      if (
        harness().providerHarnessScenario?.staleConnection &&
        (harness().providerHarness?.calls.filter((action) => action === 'deliver').length ?? 0) === 1
      )
        return { status: 'stale-connection' as const };
      return [{ activityId: 'lesson-1', status: 'created' as const }];
    },
    start: async (provider: Provider, _locale: string, forceConsent: boolean) => {
      record(`start:${provider}:${forceConsent ? 'force' : 'normal'}`);
      return { status: 'service-unavailable' as const };
    },
    updateLink: async () => {
      record('updateLink');
      return { status: 'forgotten' as const };
    },
  };
}
