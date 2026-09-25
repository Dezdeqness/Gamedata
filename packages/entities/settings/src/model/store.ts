import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createPersistStorage } from '@gamedata/store';
import { createStorage } from '@gamedata/platform';
import type { KeyValueStorage } from '@gamedata/core';
import type { SettingsState, PersistedSettings } from './types';

export function createSettingsStore(storage: KeyValueStorage) {
  return create<SettingsState>()(
    persist(
      (set) => ({
        themeMode: 'system',
        language: null,
        setThemeMode: (themeMode) => set({ themeMode }),
        setLanguage: (language) => set({ language }),
      }),
      {
        name: 'settings',
        storage: createPersistStorage<PersistedSettings>(storage),
        partialize: (state): PersistedSettings => ({
          themeMode: state.themeMode,
          language: state.language,
        }),
      },
    ),
  );
}

export const useSettings = createSettingsStore(createStorage());
