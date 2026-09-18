import { StyleSheet, type ViewStyle } from 'react-native';
import type { Theme } from '@receptus/tokens';
import type { ButtonSize, ButtonVariant } from './types';

interface SizeConfig {
  paddingVertical: number;
  paddingHorizontal: number;
  fontSize: number;
  iconSize: number;
}

export const sizeMap = (theme: Theme): Record<ButtonSize, SizeConfig> => ({
  sm: {
    paddingVertical: theme.spacingSm,
    paddingHorizontal: theme.spacingMd,
    fontSize: theme.fontSizeSm,
    iconSize: 16,
  },
  md: {
    paddingVertical: theme.spacingMd,
    paddingHorizontal: theme.spacingLg,
    fontSize: theme.fontSizeMd,
    iconSize: 18,
  },
  lg: {
    paddingVertical: theme.spacingLg,
    paddingHorizontal: theme.spacingXl,
    fontSize: theme.fontSizeLg,
    iconSize: 22,
  },
});

export const variantPreset = (
  theme: Theme,
  accent: string,
): Record<ButtonVariant, { container: ViewStyle; foreground: string }> => ({
  primary: { container: { backgroundColor: accent }, foreground: theme.colorAccentText },
  ghost: { container: { borderWidth: 1.5, borderColor: accent }, foreground: accent },
  plain: { container: {}, foreground: accent },
});

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    base: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacingSm,
      borderRadius: theme.radiusPill,
    },
    content: { flexDirection: 'row', alignItems: 'center', gap: theme.spacingSm },
    hidden: { opacity: 0 },
    loadingOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    fullWidth: { alignSelf: 'stretch' },
    disabled: { opacity: 0.5 },
    pressed: { opacity: 0.85 },
  });
