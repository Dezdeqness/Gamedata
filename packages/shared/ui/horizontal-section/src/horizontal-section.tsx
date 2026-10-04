import { type ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useTheme } from '@gamedata/theme';
import { Text } from '@gamedata/text';

export interface HorizontalSectionProps {
  title: string;
  children: ReactNode;
}

export function HorizontalSection({ title, children }: HorizontalSectionProps) {
  const theme = useTheme();
  return (
    <View style={{ gap: theme.spacingSm, paddingBottom: theme.spacingLg }}>
      <Text variant="label" color="muted" style={{ paddingHorizontal: theme.spacingLg }}>
        {title}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: theme.spacingLg, gap: theme.spacingSm }}
      >
        {children}
      </ScrollView>
    </View>
  );
}
