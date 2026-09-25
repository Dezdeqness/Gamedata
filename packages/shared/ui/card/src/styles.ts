import { StyleSheet, type ViewStyle } from 'react-native';
import type { Theme } from '@gamedata/tokens';
import type { CardVariant } from './types';

export const variantPreset = (theme: Theme): Record<CardVariant, ViewStyle> => ({
  elevated: {
    backgroundColor: theme.colorSurface,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  outlined: {
    backgroundColor: theme.colorSurface,
    borderWidth: 1,
    borderColor: theme.colorBorder,
  },
  plain: { backgroundColor: theme.colorSurface },
});

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    base: { borderRadius: theme.radiusLg },
  });
