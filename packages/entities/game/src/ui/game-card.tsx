import { Image, Platform, Pressable, View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Card } from '@gamedata/card';
import { Text } from '@gamedata/text';
import { Icon } from '@gamedata/icon';
import type { GameEntity } from '../model/game';
import { formatGameMeta } from '../lib/format-game-meta';

interface GameCardProps {
  game: GameEntity;
  onPress?: () => void;
}

export function GameCard({ game, onPress }: GameCardProps) {
  const theme = useTheme();

  const content = (
    <Card variant="elevated" padding={0} style={{ overflow: 'hidden' }}>
      {game.backgroundImage ? (
        <Image source={{ uri: game.backgroundImage }} style={{ height: 160, width: '100%' }} />
      ) : null}
      <View style={{ padding: theme.spacingLg, gap: theme.spacingXs }}>
        <Text variant="h3">{game.name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacingXs }}>
          <Icon name="star" size="sm" color={theme.colorStar} />
          <Text variant="caption" color="secondary">
            {formatGameMeta(game)}
          </Text>
        </View>
      </View>
    </Card>
  );

  return onPress ? (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: theme.colorBorder, foreground: true }}
      style={({ pressed }) => [
        { borderRadius: theme.radiusLg },
        pressed && Platform.OS === 'ios' ? { opacity: 0.85 } : null,
      ]}
    >
      {content}
    </Pressable>
  ) : (
    content
  );
}
