export const palette = {
  coral400: '#F4714E',
  coral500: '#EE4B2B',
  white: '#FFFFFF',
  gray100: '#F3F1EC',
  gray200: '#E7DDC9',
  gray400: '#9A8F7D',
  gray600: '#6E6A61',
  gray800: '#332C22',
  surfaceDark: '#1C1A16',
  gray900: '#16150F',
  black: '#0B0A08',
  amber400: '#F4A81D',
  amber500: '#E0A020',
  green500: '#2E9E5B',
  red500: '#CB3B2B',
} as const;

export const space = { none: 0, xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { none: 0, sm: 8, md: 14, lg: 22, pill: 999 } as const;
export const fontSize = { xs: 12, sm: 13, md: 15, lg: 18, xl: 22, xxl: 30 } as const;
export const iconSize = { sm: 16, md: 24, lg: 32 } as const;
export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  heavy: '800',
} as const;
