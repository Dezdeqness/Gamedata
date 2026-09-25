import { StyleSheet, type TextStyle } from 'react-native';
import { fontFamily, type Theme } from '@gamedata/tokens';
import type { TextVariant } from './types';

export const createStyles = (theme: Theme) =>
  StyleSheet.create<Record<TextVariant, TextStyle>>({
    h1: { fontSize: theme.fontSizeXxl, fontFamily: fontFamily.headingBold },
    h2: { fontSize: theme.fontSizeXl, fontFamily: fontFamily.headingSemibold },
    h3: { fontSize: theme.fontSizeLg, fontFamily: fontFamily.headingSemibold },
    body: { fontSize: theme.fontSizeMd, fontFamily: fontFamily.bodyRegular },
    bodySmall: { fontSize: theme.fontSizeSm, fontFamily: fontFamily.bodyRegular },
    caption: { fontSize: theme.fontSizeXs, fontFamily: fontFamily.bodyRegular },
    label: { fontSize: theme.fontSizeSm, fontFamily: fontFamily.bodySemibold },
  });
