import { StyleSheet } from 'react-native';
import type { Theme } from '@gamedata/tokens';

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    base: {
      backgroundColor: theme.colorSurface,
      borderWidth: 1,
      borderColor: theme.colorBorder,
      borderRadius: theme.radiusMd,
      paddingVertical: theme.spacingMd,
      paddingHorizontal: theme.spacingMd,
      fontSize: theme.fontSizeMd,
      color: theme.colorTextPrimary,
    },
    invalid: { borderColor: theme.colorDanger },
  });
