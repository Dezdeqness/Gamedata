import { Image, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';
import { useAsyncData } from '@gamedata/query';
import type { GameEntity } from '@gamedata/game';
import { Section, ScrollRow } from '@gamedata/horizontal-section';

interface GameRowSectionProps {
  gameId: number;
  title: string;
  fetcher: (id: number, signal: AbortSignal) => Promise<GameEntity[]>;
}

export function GameRowSection({ gameId, title, fetcher }: GameRowSectionProps) {
  const theme = useTheme();
  const router = useRouter();
  const { data } = useAsyncData((signal) => fetcher(gameId, signal), [gameId, fetcher]);
  if (!data || data.length === 0) return null;

  return (
    <Section title={title}>
      <ScrollRow>
        {data.map((game) => (
          <Pressable
            key={game.id}
            onPress={() => router.push({ pathname: '/games/[id]', params: { id: game.id } })}
            style={{ width: 140, gap: theme.spacingXs }}
          >
            {game.backgroundImage ? (
              <Image
                source={{ uri: game.backgroundImage }}
                style={{ width: 140, height: 80, borderRadius: theme.radiusMd }}
              />
            ) : null}
            <Text variant="caption" numberOfLines={2}>
              {game.name}
            </Text>
          </Pressable>
        ))}
      </ScrollRow>
    </Section>
  );
}
