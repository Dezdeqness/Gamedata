import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '@gamedata/theme';
import { IconButton } from '@gamedata/icon-button';
import { useAsyncData } from '@gamedata/query';
import { AsyncView } from '@gamedata/async-view';
import { getGame } from '@gamedata/game';
import { GameDetailsContent } from './components/game-details-content';

export function GameDetailsPage() {
  const theme = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const gameId = Number(id);
  const result = useAsyncData((signal) => getGame(gameId, signal), [gameId]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colorBackground }}>
      <AsyncView
        status={result.status}
        empty={result.data === undefined}
        error={result.error}
        onRetry={result.refetch}
      >
        {result.data ? <GameDetailsContent game={result.data} /> : null}
      </AsyncView>

      <View style={{ position: 'absolute', top: theme.spacingSm, left: theme.spacingLg }}>
        <IconButton name="chevron-back" variant="surface" onPress={() => router.back()} />
      </View>
    </View>
  );
}
