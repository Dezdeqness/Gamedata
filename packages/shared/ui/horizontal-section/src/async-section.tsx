import { type ReactNode } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';
import { Button } from '@gamedata/button';
import { useTranslation } from '@gamedata/i18n';
import type { AsyncResult } from '@gamedata/query';
import { Section } from './section';
import { ScrollRow } from './scroll-row';

export type AsyncSectionProps<T> = {
  title: string;
  result: AsyncResult<T[]>;
  children: (data: T[]) => ReactNode;
  minHeight?: number;
};

export function AsyncSection<T>({ title, result, children, minHeight }: AsyncSectionProps<T>) {
  const theme = useTheme();
  const { t } = useTranslation();
  const { data, error, isLoading, isError, refetch } = result;

  if (!isLoading && !isError && (!data || data.length === 0)) {
    return null;
  }

  const centered = { minHeight, alignItems: 'center', justifyContent: 'center' } as const;

  let content: ReactNode;
  if (isError && data === undefined) {
    content = (
      <View style={{ ...centered, gap: theme.spacingSm }}>
        <Text color={theme.colorDanger}>
          {error instanceof Error ? error.message : t('common.something_went_wrong')}
        </Text>
        <Button title={t('common.retry')} variant="ghost" onPress={() => void refetch()} />
      </View>
    );
  } else if (isLoading && data === undefined) {
    content = (
      <View style={centered}>
        <ActivityIndicator color={theme.colorAccent} />
      </View>
    );
  } else {
    content = <ScrollRow>{children(data ?? [])}</ScrollRow>;
  }

  return <Section title={title}>{content}</Section>;
}
