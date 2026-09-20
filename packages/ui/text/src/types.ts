import type { TextProps as RNTextProps, TextStyle } from 'react-native';
import type { FontWeight } from '@gamedata/tokens';
import type { ColorRole } from '@gamedata/theme';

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
