export type ThemeMode = 'light' | 'dark' | 'system';
export type Language = 'ru' | 'en';

export interface SettingsState {
  themeMode: ThemeMode;
  language: Language | null;
  setThemeMode: (mode: ThemeMode) => void;
  setLanguage: (language: Language | null) => void;
}

export type PersistedSettings = Pick<SettingsState, 'themeMode' | 'language'>;
