import { type ReactNode } from 'react';
import { View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';

export interface SectionProps {
  title: string;
  children: ReactNode;
}

export function Section({ title, children }: SectionProps) {
  const theme = useTheme();
  return (
    <View style={{ gap: theme.spacingSm, paddingBottom: theme.spacingLg }}>
      <Text variant="label" color="muted" style={{ paddingHorizontal: theme.spacingLg }}>
        {title}
      </Text>
      {children}
    </View>
  );
}
