import { useMemo } from 'react';
import { Pressable } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Icon } from '@gamedata/icon';
import type { IconButtonProps } from './types';
import { createStyles, variantPreset } from './styles';

export * from './types';

export function IconButton({
  name,
  size,
  variant = 'plain',
  color,
  background,
  radius,
  dimension = 40,
  disabled,
  style,
  ...rest
}: IconButtonProps) {
  const theme = useTheme();
  const localStyle = useMemo(() => createStyles(theme), [theme]);
  const preset = variantPreset(theme)[variant];
  const iconColor = color ?? preset.icon;

  return (
    <Pressable
      disabled={disabled}
      hitSlop={8}
      style={({ pressed }) => [
        localStyle.base,
        preset.container,
        { width: dimension, height: dimension },
        background != null && { backgroundColor: background },
        radius != null && { borderRadius: radius },
        disabled && localStyle.disabled,
        pressed && localStyle.pressed,
        style,
      ]}
      {...rest}
    >
      <Icon name={name} size={size} color={iconColor} />
    </Pressable>
  );
}
