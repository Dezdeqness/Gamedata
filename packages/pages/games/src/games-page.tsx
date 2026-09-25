import { FlatList, View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';
import { useAsyncData } from '@gamedata/query';
import { AsyncView } from '@gamedata/async-view';
import { getGames, GameCard } from '@gamedata/game';
import { useTranslation } from '@gamedata/i18n';

export function GamesPage() {
  const theme = useTheme();
  const { t } = useTranslation();
  const result = useAsyncData((signal) => getGames({}, signal), []);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colorBackground }}>
      <AsyncView result={result}>
        {(page) => (
          <FlatList
            contentContainerStyle={{
              paddingHorizontal: theme.spacingLg,
              paddingBottom: theme.spacingLg,
              gap: theme.spacingLg,
            }}
            data={page.results}
            keyExtractor={(game) => String(game.id)}
            renderItem={({ item }) => <GameCard game={item} />}
            ListEmptyComponent={<Text color="muted">{t('common.no_results')}</Text>}
            onRefresh={result.refetch}
            refreshing={result.isLoading}
          />
        )}
      </AsyncView>
    </View>
  );
}
