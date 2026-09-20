import { useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import type { CardProps } from './types';
import { createStyles, variantPreset } from './styles';

export * from './types';

export function Card({ variant = 'elevated', padding, style, children, ...rest }: CardProps) {
  const theme = useTheme();
  const localStyle = useMemo(() => createStyles(theme), [theme]);
  const preset = variantPreset(theme)[variant];

  return (
    <View
      style={[localStyle.base, preset, { padding: padding ?? theme.spacingLg }, style]}
      {...rest}
    >
      {children}
    </View>
  );
}
