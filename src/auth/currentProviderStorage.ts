export function getStorage(kind: 'session' | 'shared'): Storage | undefined {
  try {
    const store = kind === 'session' ? sessionStorage : localStorage;
    return typeof store === 'undefined' ? undefined : store;
  } catch {
    return undefined;
  }
}

export function getValue(store: Storage, key: string) {
  try {
    return store.getItem(key);
  } catch {
    return undefined;
  }
}

export function removeValue(store: Storage | undefined, key: string) {
  try {
    store?.removeItem(key);
  } catch {
    // 保存領域は任意であり、失敗時はproviderを不明として扱う。
  }
}

export function writeValue(store: Storage | undefined, key: string, value: string) {
  try {
    store?.setItem(key, value);
  } catch {
    // 保存領域は任意であり、失敗時はproviderを不明として扱う。
  }
}
