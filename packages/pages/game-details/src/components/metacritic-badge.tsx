import { View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';

export function MetacriticBadge({ value }: { value: number }) {
  const theme = useTheme();
  const background =
    value >= 75 ? theme.colorSuccess : value >= 50 ? theme.colorWarning : theme.colorDanger;
  return (
    <View
      style={{
        backgroundColor: background,
        borderRadius: theme.radiusSm,
        paddingHorizontal: theme.spacingSm,
        paddingVertical: 2,
      }}
    >
      <Text variant="caption" color={theme.colorAccentText}>
        {value}
      </Text>
    </View>
  );
}
