import { Image, Linking, Pressable, View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Icon } from '@gamedata/icon';
import { useTranslation } from '@gamedata/i18n';
import { useAsyncData } from '@gamedata/query';
import { getGameMovies } from '@gamedata/game';
import { Section, ScrollRow } from '@gamedata/horizontal-section';

export function VideosSection({ gameId }: { gameId: number }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const { data } = useAsyncData((signal) => getGameMovies(gameId, signal), [gameId]);
  const videos = data?.filter((movie) => movie.video) ?? [];
  if (videos.length === 0) return null;

  return (
    <Section title={t('game.videos')}>
      <ScrollRow>
        {videos.map((movie) => (
          <Pressable
            key={movie.id}
            onPress={() => void Linking.openURL(movie.video!)}
            style={{ width: 260, height: 146 }}
          >
            {movie.preview ? (
              <Image
                source={{ uri: movie.preview }}
                style={{ width: 260, height: 146, borderRadius: theme.radiusMd }}
              />
            ) : null}
            <View
              style={{
                position: 'absolute',
                inset: 0,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="play-circle" size="lg" color={theme.colorAccentText} />
            </View>
          </Pressable>
        ))}
      </ScrollRow>
    </Section>
  );
}
