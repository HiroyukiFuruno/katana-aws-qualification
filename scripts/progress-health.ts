async function available(url: string) {
  return fetch(url)
    .then((response) => response.ok)
    .catch(() => false);
}

export async function requireProgressServices(authOrigin: string, restOrigin: string) {
  const missing = [];
  if (!(await available(`${authOrigin}/health`))) missing.push('GoTrue');
  if (!(await available(`${restOrigin}/`))) missing.push('PostgREST');
  if (missing.length) throw new Error(`Missing services: ${missing.join(', ')}`);
}

export async function waitForRest(restOrigin: string) {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (await available(`${restOrigin}/`)) return;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error('PostgREST did not become ready.');
}

export async function waitForGateway(gatewayOrigin: string) {
  const deadline = Date.now() + 10_000;
  while (Date.now() < deadline) {
    if (await available(`${gatewayOrigin}/health`)) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('Progress gateway did not become ready.');
}
