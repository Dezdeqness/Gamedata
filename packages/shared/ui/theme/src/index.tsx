import { createContext, useContext, type ReactNode } from 'react';
import { useColorScheme, type ColorValue } from 'react-native';
import { lightTheme, resolveTheme, type Theme, type ColorScheme } from '@gamedata/tokens';

const ThemeContext = createContext<Theme>(lightTheme);

interface ThemeProviderProps {
  scheme?: ColorScheme;
  theme?: Theme;
  children: ReactNode;
}

export function ThemeProvider({ scheme, theme, children }: ThemeProviderProps) {
  const systemScheme = useColorScheme();
  const value = theme ?? resolveTheme(scheme ?? (systemScheme === 'dark' ? 'dark' : 'light'));
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = (): Theme => useContext(ThemeContext);

export type ColorRole = 'primary' | 'secondary' | 'muted' | 'accent' | 'inverse';

export function resolveColor(theme: Theme, color: ColorRole | ColorValue): ColorValue {
  switch (color) {
    case 'primary':
      return theme.colorTextPrimary;
    case 'secondary':
      return theme.colorTextSecondary;
    case 'muted':
      return theme.colorTextMuted;
    case 'accent':
      return theme.colorAccent;
    case 'inverse':
      return theme.colorAccentText;
    default:
      return color;
  }
}

export type IconSize = 'sm' | 'md' | 'lg';

export function resolveIconSize(theme: Theme, size: IconSize | number = 'md'): number {
  switch (size) {
    case 'sm':
      return theme.iconSizeSm;
    case 'md':
      return theme.iconSizeMd;
    case 'lg':
      return theme.iconSizeLg;
    default:
      return size;
  }
}
