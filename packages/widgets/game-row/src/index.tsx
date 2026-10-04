import { View } from 'react-native';
import { getGames, GameCard, type GetGamesQuery } from '@gamedata/game';
import { useAsyncData } from '@gamedata/query';
import { AsyncSection } from '@gamedata/horizontal-section';

const CARD_WIDTH = 260;

interface GameRowProps {
  title: string;
  query: GetGamesQuery;
  onPress?: (id: number) => void;
}

export function GameRow({ title, query, onPress }: GameRowProps) {
  const result = useAsyncData(
    async (signal) => (await getGames({ ...query, pageSize: 10 }, signal)).results,
    [query],
  );

  return (
    <AsyncSection title={title} result={result}>
      {(games) =>
        games.map((game) => (
          <View key={game.id} style={{ width: CARD_WIDTH }}>
            <GameCard game={game} onPress={() => onPress?.(game.id)} />
          </View>
        ))
      }
    </AsyncSection>
  );
}
