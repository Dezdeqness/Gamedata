import type { TextProps as RNTextProps, TextStyle } from 'react-native';
import type { FontWeight } from '@receptus/tokens';
import type { ColorRole } from '@receptus/theme';

export type TextVariant = 'title' | 'heading' | 'body' | 'caption' | 'label';

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: ColorRole | (string & {});
  align?: TextStyle['textAlign'];
  size?: number;
  weight?: FontWeight;
  italic?: boolean;
  underline?: boolean;
}
