import { Ionicons } from '@expo/vector-icons';
import type { ColorValue, StyleProp, TextStyle } from 'react-native';
import type { ColorRole, IconSize } from '@gamedata/theme';

export type IconName = keyof typeof Ionicons.glyphMap;

export interface IconProps {
  name: IconName;
  size?: IconSize | number;
  color?: ColorRole | ColorValue;
  style?: StyleProp<TextStyle>;
}
