import { StyleSheet, type ViewStyle } from 'react-native';
import type { Theme } from '@gamedata/tokens';
import type { ColorRole } from '@gamedata/theme';
import type { IconButtonVariant } from './types';

export const variantPreset = (
  theme: Theme,
): Record<IconButtonVariant, { container: ViewStyle; icon: ColorRole }> => ({
  plain: { container: { backgroundColor: 'transparent' }, icon: 'primary' },
  surface: { container: { backgroundColor: theme.colorSurface }, icon: 'primary' },
  accent: { container: { backgroundColor: theme.colorAccent }, icon: 'inverse' },
});

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    base: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.radiusMd,
    },
    disabled: { opacity: 0.5 },
    pressed: { opacity: 0.7 },
  });
