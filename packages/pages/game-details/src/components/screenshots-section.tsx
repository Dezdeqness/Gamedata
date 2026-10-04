import { Image } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { useTranslation } from '@gamedata/i18n';
import { useAsyncData } from '@gamedata/query';
import { getGameScreenshots } from '@gamedata/game';
import { Section, ScrollRow } from '@gamedata/horizontal-section';

export function ScreenshotsSection({ gameId }: { gameId: number }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const { data } = useAsyncData((signal) => getGameScreenshots(gameId, signal), [gameId]);
  if (!data || data.length === 0) return null;

  return (
    <Section title={t('game.screenshots')}>
      <ScrollRow>
        {data.map((shot) => (
          <Image
            key={shot.id}
            source={{ uri: shot.image }}
            style={{ width: 260, height: 146, borderRadius: theme.radiusMd }}
          />
        ))}
      </ScrollRow>
    </Section>
  );
}
