import { StyleSheet } from 'react-native';
import type { Theme } from '@gamedata/tokens';

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    base: {
      backgroundColor: theme.colorSurface,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.colorBorder,
      padding: theme.spacingLg,
      gap: theme.spacingXs,
    },
    pressed: { opacity: 0.85 },
  });
