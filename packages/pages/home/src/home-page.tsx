import { View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';
import { useTranslation } from '@gamedata/i18n';

export function HomePage() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colorBackground,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text variant="h1" color="primary">
        {t('tabs.home')}
      </Text>
    </View>
  );
}
