import { Storage } from 'expo-sqlite/kv-store';
import type { KeyValueStorage } from '@gamedata/core';

export function createStorage(): KeyValueStorage {
  return {
    getString: (key) => Storage.getItemSync(key) ?? undefined,
    set: (key, value) => Storage.setItemSync(key, value),
    delete: (key) => {
      Storage.removeItemSync(key);
    },
    contains: (key) => Storage.getItemSync(key) !== null,
    getAllKeys: () => Storage.getAllKeysSync(),
    clearAll: () => {
      Storage.clearSync();
    },
  };
}
