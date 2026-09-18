import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle, TextStyle, PressableProps } from 'react-native';
import type { IconName } from '@receptus/icon';

export type ButtonVariant = 'primary' | 'ghost' | 'plain';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  title?: string;
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  loading?: boolean;
  color?: string;
  textColor?: string;
  radius?: number;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}
