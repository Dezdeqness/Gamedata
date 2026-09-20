import { useMemo } from 'react';
import { TextInput } from 'react-native';
import { useTheme } from '@gamedata/theme';
import type { InputProps } from './types';
import { createStyles } from './styles';

export * from './types';

export function Input({ invalid, style, ...rest }: InputProps) {
  const theme = useTheme();
  const localStyle = useMemo(() => createStyles(theme), [theme]);

  return (
    <TextInput
      placeholderTextColor={theme.colorTextMuted}
      style={[localStyle.base, invalid && localStyle.invalid, style]}
      {...rest}
    />
  );
}
