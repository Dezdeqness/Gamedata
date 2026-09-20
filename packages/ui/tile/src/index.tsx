import { useMemo } from 'react';
import { Pressable } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';
import { Icon } from '@gamedata/icon';
import type { TileProps } from './types';
import { createStyles } from './styles';

export * from './types';

export function Tile({ title, subtitle, icon, style, ...rest }: TileProps) {
  const theme = useTheme();
  const localStyle = useMemo(() => createStyles(theme), [theme]);

  return (
    <Pressable
      style={({ pressed }) => [localStyle.base, pressed && localStyle.pressed, style]}
      {...rest}
    >
      {icon ? <Icon name={icon} color="accent" size="lg" /> : null}
      <Text variant="h3">{title}</Text>
      {subtitle ? (
        <Text variant="caption" color="muted">
          {subtitle}
        </Text>
      ) : null}
    </Pressable>
  );
}
