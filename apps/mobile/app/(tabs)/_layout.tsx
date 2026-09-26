import { Tabs } from 'expo-router';
import { useTheme } from '@gamedata/theme';
import { useTranslation } from '@gamedata/i18n';
import { Icon } from '@gamedata/icon';

export default function TabsLayout() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colorAccent,
        tabBarInactiveTintColor: theme.colorTextMuted,
        tabBarStyle: {
          backgroundColor: theme.colorSurface,
          borderTopColor: theme.colorBorder,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.home'),
          tabBarIcon: ({ color, size }) => <Icon name="home-outline" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="games"
        options={{
          title: t('tabs.games'),
          tabBarIcon: ({ color, size }) => (
            <Icon name="game-controller-outline" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
