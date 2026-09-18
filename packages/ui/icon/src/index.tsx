import { Ionicons } from '@expo/vector-icons';
import { useTheme, resolveColor, resolveIconSize } from '@receptus/theme';
import type { IconProps } from './types';

export * from './types';

export function Icon({ name, size, color = 'primary', style }: IconProps) {
  const theme = useTheme();
  return (
    <Ionicons
      name={name}
      size={resolveIconSize(theme, size)}
      color={resolveColor(theme, color)}
      style={style}
    />
  );
}
