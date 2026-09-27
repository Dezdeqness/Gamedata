import { Image, Linking, ScrollView, View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';
import { Icon } from '@gamedata/icon';
import { useTranslation } from '@gamedata/i18n';
import { getGameSeries, getGameAdditions, type GameDetails } from '@gamedata/game';
import { Chip } from './chip';
import { MetacriticBadge } from './metacritic-badge';
import { ScreenshotsSection } from './screenshots-section';
import { VideosSection } from './videos-section';
import { GameRowSection } from './game-row-section';

export function GameDetailsContent({ game }: { game: GameDetails }) {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colorBackground }}
      contentContainerStyle={{ paddingBottom: theme.spacingXxl }}
    >
      {game.backgroundImage ? (
        <Image source={{ uri: game.backgroundImage }} style={{ width: '100%', height: 220 }} />
      ) : null}

      <View style={{ padding: theme.spacingLg, gap: theme.spacingMd }}>
        <Text variant="h1">{game.name}</Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacingSm }}>
          <Icon name="star" size="sm" color={theme.colorStar} />
          <Text variant="body" color="secondary">
            {game.rating.toFixed(1)}
          </Text>
          {game.released ? (
            <Text variant="body" color="muted">
              · {game.released.slice(0, 4)}
            </Text>
          ) : null}
          {game.metacritic ? <MetacriticBadge value={game.metacritic} /> : null}
        </View>

        {game.platforms.length > 0 ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacingXs }}>
            {game.platforms.map((name) => (
              <Chip key={name} label={name} />
            ))}
          </View>
        ) : null}

        {game.esrb ? (
          <Text variant="caption" color="muted">
            ESRB: {game.esrb}
          </Text>
        ) : null}

        {game.description ? (
          <Text variant="body" color="secondary">
            {game.description}
          </Text>
        ) : null}

        {game.website ? (
          <Text variant="body" color="accent" onPress={() => void Linking.openURL(game.website!)}>
            {game.website}
          </Text>
        ) : null}
      </View>

      <ScreenshotsSection gameId={game.id} />
      <VideosSection gameId={game.id} />
      <GameRowSection gameId={game.id} title={t('game.series')} fetcher={getGameSeries} />
      <GameRowSection gameId={game.id} title={t('game.dlc')} fetcher={getGameAdditions} />
    </ScrollView>
  );
}
