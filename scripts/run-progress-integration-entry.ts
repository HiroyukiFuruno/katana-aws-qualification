import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:net';

export async function allocateFreePort(host = '127.0.0.1'): Promise<number> {
  const server = createServer();
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen({ host, port: 0 }, () => resolve());
  });
  const address = server.address();
  if (!address || typeof address === 'string') {
    server.close();
    throw new Error('free port allocation did not return a TCP address');
  }
  const port = address.port;
  await new Promise<void>((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  );
  return port;
}

async function allocateFreePorts(count: number, host = '127.0.0.1'): Promise<number[]> {
  const servers: ReturnType<typeof createServer>[] = [];
  try {
    const ports: number[] = [];
    for (let index = 0; index < count; index += 1) {
      const server = createServer();
      servers.push(server);
      await new Promise<void>((resolve, reject) => {
        server.once('error', reject);
        server.listen({ host, port: 0 }, () => resolve());
      });
      const address = server.address();
      if (!address || typeof address === 'string')
        throw new Error('port allocation returned no TCP address');
      ports.push(address.port);
    }
    return ports;
  } finally {
    await Promise.all(
      servers.map(
        (server) =>
          new Promise<void>((resolve) => {
            if (!server.listening) return resolve();
            server.close(() => resolve());
          }),
      ),
    );
  }
}

export async function prepareProgressEnvironment(forceFresh = false) {
  const ports = await allocateFreePorts(4);
  const [auth, rest, gateway, app] = ports;
  return {
    ...process.env,
    KAQ_DATA_AUTH_PORT:
      !forceFresh && process.env.KAQ_DATA_AUTH_PORT ? process.env.KAQ_DATA_AUTH_PORT : String(auth),
    KAQ_DATA_REST_PORT:
      !forceFresh && process.env.KAQ_DATA_REST_PORT ? process.env.KAQ_DATA_REST_PORT : String(rest),
    KAQ_PROGRESS_GATEWAY_PORT:
      !forceFresh && process.env.KAQ_PROGRESS_GATEWAY_PORT
        ? process.env.KAQ_PROGRESS_GATEWAY_PORT
        : String(gateway),
    KAQ_PROGRESS_APP_PORT:
      !forceFresh && process.env.KAQ_PROGRESS_APP_PORT ? process.env.KAQ_PROGRESS_APP_PORT : String(app),
    COMPOSE_PROJECT_NAME: `kaq-progress-${process.pid}-${randomUUID().slice(0, 8)}`,
  };
}

export function createDockerBindFailureTracker() {
  let outputTail = '';
  let matched = false;
  return {
    push(chunk: string) {
      const combined = `${outputTail}${chunk}`;
      matched ||=
        /(?:Bind for [^\r\n]+ failed: port is already allocated|failed to bind host port[\s\S]*address already in use)/i.test(
          combined,
        );
      outputTail = combined.slice(-2048);
    },
    get matched() {
      return matched;
    },
  };
}

if (import.meta.main) {
  let environment = await prepareProgressEnvironment();
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const child = spawn('bun', ['scripts/run-progress-integration.ts', ...process.argv.slice(2)], {
      env: environment,
      stdio: ['inherit', 'pipe', 'pipe'],
    });
    const bindFailureTracker = createDockerBindFailureTracker();
    const forward = (chunk: Buffer) => {
      const text = chunk.toString();
      process.stdout.write(text);
      bindFailureTracker.push(text);
    };
    child.stdout?.on('data', forward);
    child.stderr?.on('data', forward);
    const status = await new Promise<number>((resolve, reject) => {
      child.once('error', reject);
      child.once('close', (code) => resolve(code ?? 1));
    });
    if (status === 0) process.exit(0);
    if (!bindFailureTracker.matched || attempt === 2) process.exit(status);
    environment = await prepareProgressEnvironment(true);
  }
}
