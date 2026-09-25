import { palette, space, radius, fontSize, iconSize, fontWeight } from './primitives';
import type { ColorScheme, Theme, ThemeScales } from './types';

const scales: ThemeScales = {
  spacingNone: space.none,
  spacingXs: space.xs,
  spacingSm: space.sm,
  spacingMd: space.md,
  spacingLg: space.lg,
  spacingXl: space.xl,
  spacingXxl: space.xxl,

  radiusSm: radius.sm,
  radiusMd: radius.md,
  radiusLg: radius.lg,
  radiusPill: radius.pill,

  fontSizeXs: fontSize.xs,
  fontSizeSm: fontSize.sm,
  fontSizeMd: fontSize.md,
  fontSizeLg: fontSize.lg,
  fontSizeXl: fontSize.xl,
  fontSizeXxl: fontSize.xxl,

  iconSizeSm: iconSize.sm,
  iconSizeMd: iconSize.md,
  iconSizeLg: iconSize.lg,

  fontWeightRegular: fontWeight.regular,
  fontWeightMedium: fontWeight.medium,
  fontWeightSemibold: fontWeight.semibold,
  fontWeightBold: fontWeight.bold,
  fontWeightHeavy: fontWeight.heavy,
};

export const lightTheme: Theme = {
  ...scales,
  colorAccent: palette.limeDeep,
  colorAccentText: palette.white,
  colorTextPrimary: palette.charcoal900,
  colorTextSecondary: palette.olive600,
  colorTextMuted: palette.olive400,
  colorSurface: palette.white,
  colorBackground: palette.sand50,
  colorBorder: palette.sand200,
  colorStar: palette.amber400,
  colorSuccess: palette.green500,
  colorWarning: palette.amber500,
  colorDanger: palette.red500,
};

export const darkTheme: Theme = {
  ...scales,
  colorAccent: palette.lime400,
  colorAccentText: palette.inkOnLime,
  colorTextPrimary: palette.paper,
  colorTextSecondary: palette.olive400,
  colorTextMuted: palette.olive500,
  colorSurface: palette.surfaceDark,
  colorBackground: palette.black,
  colorBorder: palette.charcoal800,
  colorStar: palette.amber400,
  colorSuccess: palette.green500,
  colorWarning: palette.amber500,
  colorDanger: palette.red500,
};

export const themes: Record<ColorScheme, Theme> = { light: lightTheme, dark: darkTheme };

export const resolveTheme = (scheme: ColorScheme | null | undefined): Theme =>
  scheme === 'dark' ? darkTheme : lightTheme;
