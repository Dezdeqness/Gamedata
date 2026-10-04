import { ScrollView } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { useTranslation } from '@gamedata/i18n';
import { useRouter } from 'expo-router';
import { GameRow } from '@gamedata/game-row';

const HOME_SECTIONS = [
  { titleKey: 'home.trending', query: { ordering: '-added' } },
  { titleKey: 'home.top_rated', query: { ordering: '-metacritic' } },
  { titleKey: 'home.popular', query: { ordering: '-rating' } },
] as const;

export function HomePage() {
  const theme = useTheme();
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: theme.colorBackground,
      }}
      contentContainerStyle={{ paddingVertical: theme.spacingLg }}
    >
      {HOME_SECTIONS.map((section) => (
        <GameRow
          key={section.titleKey}
          title={t(section.titleKey)}
          query={section.query}
          onPress={(id) => router.push({ pathname: '/games/[id]', params: { id } })}
        />
      ))}
    </ScrollView>
  );
}
