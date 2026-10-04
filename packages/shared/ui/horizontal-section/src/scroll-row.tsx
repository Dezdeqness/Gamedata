import { type ReactNode } from 'react';
import { ScrollView } from 'react-native';
import { useTheme } from '@gamedata/theme';

export interface ScrollRowProps {
  children: ReactNode;
}

export function ScrollRow({ children }: ScrollRowProps) {
  const theme = useTheme();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: theme.spacingLg, gap: theme.spacingSm }}
    >
      {children}
    </ScrollView>
  );
}
