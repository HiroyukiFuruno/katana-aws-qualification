type Provider = 'google' | 'outlook';

type HarnessWindow = Window & {
  providerHarness?: { calls: string[] };
  providerHarnessScenario?: {
    providers: readonly {
      provider: Provider;
      available: boolean;
      connected: boolean;
      connection?: { connectionId: string; revision: number };
      retained?: { connectionId: string; revision: number };
    }[];
    multiple: boolean;
    failAvailability: boolean;
    reauthorization: boolean;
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
      if (harness().providerHarnessScenario?.reauthorization)
        return { status: 'reauthorization-required' as const };
      return {
        connectionId: provider === 'google' ? 'g' : 'o',
        revision: 1,
        calendars: harness().providerHarnessScenario?.multiple
          ? [
              { id: 'c1', name: 'One' },
              { id: 'c2', name: 'Two' },
            ]
          : [{ id: 'c1', name: 'Only' }],
      };
    },
    deliver: async () => {
      record('deliver');
      return [];
    },
    start: async () => {
      record('start');
      return { status: 'service-unavailable' as const };
    },
    updateLink: async () => {
      record('updateLink');
      return { status: 'forgotten' as const };
    },
  };
}
