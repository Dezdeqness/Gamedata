import type { ViewProps, StyleProp, ViewStyle } from 'react-native';

export type CardVariant = 'elevated' | 'outlined' | 'plain';

export interface CardProps extends ViewProps {
  variant?: CardVariant;
  padding?: number;
  style?: StyleProp<ViewStyle>;
}
