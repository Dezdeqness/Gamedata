import { View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';

export function Chip({ label }: { label: string }) {
  const theme = useTheme();
  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: theme.colorBorder,
        borderRadius: theme.radiusPill,
        paddingHorizontal: theme.spacingMd,
        paddingVertical: theme.spacingXs,
      }}
    >
      <Text variant="caption" color="secondary">
        {label}
      </Text>
    </View>
  );
}
