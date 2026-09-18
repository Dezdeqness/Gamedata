import type { StyleProp, ViewStyle, PressableProps } from 'react-native';
import type { IconName } from '@receptus/icon';
import type { ColorRole, IconSize } from '@receptus/theme';

export type IconButtonVariant = 'plain' | 'surface' | 'accent';

export interface IconButtonProps extends Omit<PressableProps, 'style'> {
  name: IconName;
  size?: IconSize | number;
  variant?: IconButtonVariant;
  color?: ColorRole | (string & {});
  background?: string;
  radius?: number;
  dimension?: number;
  style?: StyleProp<ViewStyle>;
}
