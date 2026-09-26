import { type ReactNode } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';
import { Button } from '@gamedata/button';
import { useTranslation } from '@gamedata/i18n';
import type { AsyncStatus } from '@gamedata/query';

interface AsyncViewProps {
  status: AsyncStatus;
  empty: boolean;
  error?: unknown;
  onRetry?: () => void;
  loading?: ReactNode;
  errorSlot?: (error: unknown) => ReactNode;
  children: ReactNode;
}

function Centered({ children, padding }: { children: ReactNode; padding?: number }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding }}>
      {children}
    </View>
  );
}

export function AsyncView({
  status,
  empty,
  error,
  onRetry,
  loading,
  errorSlot,
  children,
}: AsyncViewProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  if (status === 'error' && empty) {
    return (
      errorSlot?.(error) ?? (
        <Centered padding={theme.spacingXl}>
          <Text color={theme.colorDanger}>
            {error instanceof Error ? error.message : t('common.something_went_wrong')}
          </Text>
          {onRetry ? <Button title={t('common.retry')} variant="ghost" onPress={onRetry} /> : null}
        </Centered>
      )
    );
  }

  if (status === 'loading' && empty) {
    return (
      loading ?? (
        <Centered>
          <ActivityIndicator color={theme.colorAccent} />
        </Centered>
      )
    );
  }

  return <>{children}</>;
}
