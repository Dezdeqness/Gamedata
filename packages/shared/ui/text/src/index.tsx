import { useMemo } from 'react';
import { Text as RNText, type TextStyle } from 'react-native';
import { useTheme, resolveColor } from '@gamedata/theme';
import type { TextProps } from './types';
import { createStyles } from './styles';

export * from './types';

export function Text({
  variant = 'body',
  color = 'primary',
  align,
  size,
  weight,
  italic,
  underline,
  numberOfLines,
  style,
  ...rest
}: TextProps) {
  const theme = useTheme();
  const localStyle = useMemo(() => createStyles(theme), [theme]);

  const override: TextStyle = {
    color: resolveColor(theme, color),
    ...(align && { textAlign: align }),
    ...(size != null && { fontSize: size }),
    ...(weight && { fontWeight: weight }),
    ...(italic && { fontStyle: 'italic' }),
    ...(underline && { textDecorationLine: 'underline' }),
  };
  return (
    <RNText
      numberOfLines={numberOfLines}
      style={[localStyle[variant], override, style]}
      {...rest}
    />
  );
}
