import { renderWithTheme, flattenStyle, screen } from '@gamedata/test-utils';
import { Text } from 'react-native';
import { lightTheme } from '@gamedata/tokens';
import { Card } from '../index';

const cardStyle = () => flattenStyle(screen.getByTestId('card'));

describe('Card', () => {
  it('renders children', () => {
    renderWithTheme(
      <Card testID="card">
        <Text>Card Content</Text>
      </Card>,
    );
    expect(screen.getByText('Card Content')).toBeTruthy();
  });

  it('elevated variant (default) sits on the surface with elevation', () => {
    renderWithTheme(<Card testID="card" />);
    const style = cardStyle();
    expect(style.backgroundColor).toBe(lightTheme.colorSurface);
    expect(style.elevation).toBe(3);
  });

  it('outlined variant draws a border', () => {
    renderWithTheme(<Card testID="card" variant="outlined" />);
    const style = cardStyle();
    expect(style.borderWidth).toBe(1);
    expect(style.borderColor).toBe(lightTheme.colorBorder);
  });

  it('plain variant has no border', () => {
    renderWithTheme(<Card testID="card" variant="plain" />);
    const style = cardStyle();
    expect(style.backgroundColor).toBe(lightTheme.colorSurface);
    expect(style.borderWidth).toBeUndefined();
  });

  it('defaults padding to spacingLg and lets padding override it', () => {
    renderWithTheme(<Card testID="card" />);
    expect(cardStyle().padding).toBe(lightTheme.spacingLg);

    renderWithTheme(<Card testID="card" padding={4} />);
    expect(cardStyle().padding).toBe(4);
  });

  it('merges external style', () => {
    renderWithTheme(<Card testID="card" style={{ padding: 99 }} />);
    expect(cardStyle().padding).toBe(99);
  });
});
