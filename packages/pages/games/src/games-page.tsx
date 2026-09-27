import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';
import { usePaginatedData } from '@gamedata/query';
import { AsyncView } from '@gamedata/async-view';
import { loadGamesPage, GameCard } from '@gamedata/game';
import { GameSearchInput, useDebouncedValue } from '@gamedata/game-search';
import { useTranslation } from '@gamedata/i18n';
import { useRouter } from 'expo-router';

export function GamesPage() {
  const theme = useTheme();
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search);

  const router = useRouter();

  const fetchPage = useCallback(
    (page: number, signal: AbortSignal) => loadGamesPage(page, debouncedSearch, signal),
    [debouncedSearch],
  );

  const { items, status, isLoading, isLoadingMore, error, hasNext, loadMore, refetch } =
    usePaginatedData(fetchPage, [fetchPage]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colorBackground }}>
      <View style={{ padding: theme.spacingLg }}>
        <GameSearchInput value={search} onChangeText={setSearch} />
      </View>

      <AsyncView status={status} empty={items.length === 0} error={error} onRetry={refetch}>
        <FlatList
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: theme.spacingLg,
            paddingBottom: theme.spacingLg,
            gap: theme.spacingLg,
          }}
          data={items}
          keyExtractor={(game) => String(game.id)}
          renderItem={({ item }) => (
            <GameCard
              game={item}
              onPress={() => router.push({ pathname: '/games/[id]', params: { id: item.id } })}
            />
          )}
          ListEmptyComponent={
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <Text color="muted">{t('common.no_results')}</Text>
            </View>
          }
          onRefresh={refetch}
          refreshing={isLoading}
          onEndReached={hasNext ? loadMore : undefined}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isLoadingMore ? (
              <ActivityIndicator
                color={theme.colorAccent}
                style={{ marginVertical: theme.spacingLg }}
              />
            ) : null
          }
        />
      </AsyncView>
    </View>
  );
}
