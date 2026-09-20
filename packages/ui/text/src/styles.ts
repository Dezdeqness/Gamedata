import { StyleSheet, type TextStyle } from 'react-native';
import { fontFamily, type Theme } from '@gamedata/tokens';
import type { TextVariant } from './types';

export const createStyles = (theme: Theme) =>
  StyleSheet.create<Record<TextVariant, TextStyle>>({
    title: { fontSize: theme.fontSizeXxl, fontWeight: theme.fontWeightHeavy },
    heading: { fontSize: theme.fontSizeXl, fontWeight: theme.fontWeightBold },
    body: { fontSize: theme.fontSizeMd, fontWeight: theme.fontWeightRegular },
    caption: { fontSize: theme.fontSizeSm, fontWeight: theme.fontWeightRegular },
    label: { fontSize: theme.fontSizeSm, fontWeight: theme.fontWeightSemibold },
  });
