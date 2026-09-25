export type FontWeight = '400' | '500' | '600' | '700' | '800';

export type ColorScheme = 'light' | 'dark';

export interface ThemeColors {
  colorAccent: string;
  colorAccentText: string;
  colorTextPrimary: string;
  colorTextSecondary: string;
  colorTextMuted: string;
  colorSurface: string;
  colorBackground: string;
  colorBorder: string;
  colorStar: string;
  colorSuccess: string;
  colorWarning: string;
  colorDanger: string;
}

export interface ThemeScales {
  spacingNone: number;
  spacingXs: number;
  spacingSm: number;
  spacingMd: number;
  spacingLg: number;
  spacingXl: number;
  spacingXxl: number;

  radiusSm: number;
  radiusMd: number;
  radiusLg: number;
  radiusPill: number;

  fontSizeXs: number;
  fontSizeSm: number;
  fontSizeMd: number;
  fontSizeLg: number;
  fontSizeXl: number;
  fontSizeXxl: number;

  iconSizeSm: number;
  iconSizeMd: number;
  iconSizeLg: number;

  fontWeightRegular: FontWeight;
  fontWeightMedium: FontWeight;
  fontWeightSemibold: FontWeight;
  fontWeightBold: FontWeight;
  fontWeightHeavy: FontWeight;
}

export type Theme = ThemeColors & ThemeScales;
