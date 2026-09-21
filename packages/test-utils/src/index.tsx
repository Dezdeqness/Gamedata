import { render } from '@testing-library/react-native';
import { StyleSheet, type StyleProp, type ViewStyle, type TextStyle } from 'react-native';
import { ThemeProvider } from '@gamedata/theme';
import { lightTheme, type Theme } from '@gamedata/tokens';
import type { ReactElement } from 'react';

export * from '@testing-library/react-native';

interface RenderWithThemeOptions {
  theme?: Theme;
}

export function renderWithTheme(
  ui: ReactElement,
  { theme = lightTheme }: RenderWithThemeOptions = {},
) {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
}

export function flattenStyle(node: { props: { style?: StyleProp<ViewStyle & TextStyle> } }) {
  return StyleSheet.flatten(node.props.style);
}
