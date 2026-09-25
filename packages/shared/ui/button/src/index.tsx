import { useMemo } from 'react';
import { Pressable, View, ActivityIndicator } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';
import { Icon } from '@gamedata/icon';
import type { ButtonProps } from './types';
import { createStyles, sizeMap, variantPreset } from './styles';

export * from './types';

export function Button({
  title,
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  fullWidth,
  loading,
  disabled,
  color,
  textColor,
  radius,
  style,
  textStyle,
  ...rest
}: ButtonProps) {
  const theme = useTheme();
  const localStyle = useMemo(() => createStyles(theme), [theme]);
  const sizeConfig = sizeMap(theme)[size];
  const accent = color ?? theme.colorAccent;
  const preset = variantPreset(theme, accent)[variant];
  const foreground = textColor ?? preset.foreground;
  const localIcon = icon ? (
    <Icon name={icon} size={sizeConfig.iconSize} color={foreground} />
  ) : null;

  return (
    <Pressable
      disabled={disabled || loading}
      style={({ pressed }) => [
        localStyle.base,
        {
          paddingVertical: sizeConfig.paddingVertical,
          paddingHorizontal: sizeConfig.paddingHorizontal,
        },
        radius != null && { borderRadius: radius },
        preset.container,
        fullWidth && localStyle.fullWidth,
        (disabled || loading) && localStyle.disabled,
        pressed && localStyle.pressed,
        style,
      ]}
      {...rest}
    >
      <View style={[localStyle.content, loading && localStyle.hidden]}>
        {children ?? (
          <>
            {iconPosition === 'left' && localIcon}
            <Text
              variant="label"
              style={[{ color: foreground, fontSize: sizeConfig.fontSize }, textStyle]}
            >
              {title}
            </Text>
            {iconPosition === 'right' && localIcon}
          </>
        )}
      </View>
      {loading && (
        <View style={localStyle.loadingOverlay} pointerEvents="none">
          <ActivityIndicator color={foreground} />
        </View>
      )}
    </Pressable>
  );
}
