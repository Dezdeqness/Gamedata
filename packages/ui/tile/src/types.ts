import type { PressableProps, StyleProp, ViewStyle } from 'react-native';
import type { IconName } from '@gamedata/icon';

export interface TileProps extends Omit<PressableProps, 'style'> {
  title: string;
  subtitle?: string;
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
}
