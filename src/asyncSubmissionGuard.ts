export function createAsyncSubmissionGuard<Key, Value>() {
  const pending = new Map<Key, Promise<Value>>();

  return {
    run(key: Key, operation: () => Promise<Value> | Value) {
      const current = pending.get(key);
      if (current) return current;

      let next!: Promise<Value>;
      next = (async () => {
        try {
          return await operation();
        } finally {
          if (pending.get(key) === next) pending.delete(key);
        }
      })();
      pending.set(key, next);
      return next;
    },
  };
}
