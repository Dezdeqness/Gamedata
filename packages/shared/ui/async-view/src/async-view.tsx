import { type ReactNode } from 'react';
import { ActivityIndicator, Button, View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';
import type { AsyncResult } from '@gamedata/query';
import { useTranslation } from '@gamedata/i18n';

interface AsyncViewProps<T> {
  result: AsyncResult<T>;
  children: (data: T) => ReactNode;
  loading?: ReactNode;
  error?: (error: unknown) => ReactNode;
}

function Centered({ children, padding }: { children: ReactNode; padding?: number }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding }}>
      {children}
    </View>
  );
}

export function AsyncView<T>({ result, children, loading, error }: AsyncViewProps<T>) {
  const theme = useTheme();
  const { data, isError, isLoading, error: err, refetch } = result;
  const { t } = useTranslation();

  if (data !== undefined) {
    return <>{children(data)}</>;
  }

  if (isError) {
    return (
      error?.(err) ?? (
        <Centered padding={theme.spacingXl}>
          <Text color={theme.colorDanger}>
            {err instanceof Error ? err.message : t('common.something_went_wrong')}
          </Text>
          <Button title={t('common.retry')} onPress={() => refetch()} />
        </Centered>
      )
    );
  }

  if (isLoading) {
    return (
      loading ?? (
        <Centered>
          <ActivityIndicator color={theme.colorAccent} />
        </Centered>
      )
    );
  }

  return null;
}
