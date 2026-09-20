import { createJSONStorage } from 'zustand/middleware';
import type { KeyValueStorage } from '@gamedata/core';

export function createPersistStorage<T>(storage: KeyValueStorage) {
  return createJSONStorage<T>(() => ({
    getItem: (name) => storage.getString(name) ?? null,
    setItem: (name, value) => storage.set(name, value),
    removeItem: (name) => storage.delete(name),
  }));
}
