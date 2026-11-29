export async function mapDeliveryBatch<Input, Output>(
  values: readonly Input[],
  worker: (value: Input) => Promise<Output>,
  concurrency = 4,
) {
  const results = new Array<Output>(values.length);
  let cursor = 0;
  const next = () => {
    const index = cursor;
    cursor += 1;
    return index;
  };
  await Promise.all(
    Array.from({ length: Math.min(concurrency, values.length) }, async () => {
      for (;;) {
        const index = next();
        if (index >= values.length) return;
        results[index] = await worker(values[index]);
      }
    }),
  );
  return results;
}
