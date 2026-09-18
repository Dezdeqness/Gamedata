import { Ionicons } from '@expo/vector-icons';
import type { StyleProp, TextStyle } from 'react-native';
import type { ColorRole, IconSize } from '@receptus/theme';

export type IconName = keyof typeof Ionicons.glyphMap;

export interface IconProps {
  name: IconName;
  size?: IconSize | number;
  color?: ColorRole | (string & {});
  style?: StyleProp<TextStyle>;
}
