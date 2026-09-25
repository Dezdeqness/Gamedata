export const palette = {
  lime400: '#C4F53B',
  lime600: '#89B814',
  limeDeep: '#3F8F14',
  inkOnLime: '#12160A',

  white: '#FFFFFF',
  paper: '#F2F6E9',
  sand50: '#F6F7F0',
  sand100: '#ECEEE1',
  sand200: '#DCDECB',
  olive400: '#7C8466',
  olive500: '#767E5D',
  olive600: '#5B6147',
  charcoal800: '#20261A',
  surfaceDark: '#15180F',
  charcoal900: '#0F120B',
  black: '#0A0C08',

  amber400: '#F5A623',
  amber500: '#E0952A',
  green500: '#22C55E',
  red500: '#EF4444',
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

export const fontFamily = {
  headingBold: 'ChakraPetch_700Bold',
  headingSemibold: 'ChakraPetch_600SemiBold',
  bodyRegular: 'IBMPlexSans_400Regular',
  bodyMedium: 'IBMPlexSans_500Medium',
  bodySemibold: 'IBMPlexSans_600SemiBold',
  bodyBold: 'IBMPlexSans_700Bold',
} as const;
