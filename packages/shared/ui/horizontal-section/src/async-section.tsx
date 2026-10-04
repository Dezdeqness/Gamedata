import { type ReactNode } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';
import { Button } from '@gamedata/button';
import { useTranslation } from '@gamedata/i18n';
import type { AsyncResult } from '@gamedata/query';
import { HorizontalSection } from './horizontal-section';

export type AsyncSectionProps<T> = {
  title: string;
  result: AsyncResult<T[]>;
  children: (data: T[]) => ReactNode;
};

export function AsyncSection<T>({ title, result, children }: AsyncSectionProps<T>) {
  const theme = useTheme();
  const { t } = useTranslation();
  const { data, error, isLoading, isError, refetch } = result;

  if (isError && data === undefined) {
    return (
      <HorizontalSection title={title}>
        <View style={{ gap: theme.spacingSm, paddingRight: theme.spacingLg }}>
          <Text color={theme.colorDanger}>
            {error instanceof Error ? error.message : t('common.something_went_wrong')}
          </Text>
          <Button title={t('common.retry')} variant="ghost" onPress={() => void refetch()} />
        </View>
      </HorizontalSection>
    );
  }

  if (isLoading && data === undefined) {
    return (
      <HorizontalSection title={title}>
        <ActivityIndicator color={theme.colorAccent} />
      </HorizontalSection>
    );
  }

  if (!data || data.length === 0) {
    return null;
  }

  return <HorizontalSection title={title}>{children(data)}</HorizontalSection>;
}
