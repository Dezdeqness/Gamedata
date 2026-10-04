import { Text } from 'react-native';
import { renderWithTheme, screen } from '@gamedata/test-utils';
import { HorizontalSection } from '../index';

describe('HorizontalSection', () => {
  it('renders the title', () => {
    renderWithTheme(
      <HorizontalSection title="Screenshots">
        <Text>item</Text>
      </HorizontalSection>,
    );
    expect(screen.getByText('Screenshots')).toBeTruthy();
  });

  it('renders its children', () => {
    renderWithTheme(
      <HorizontalSection title="Screenshots">
        <Text>A</Text>
        <Text>B</Text>
      </HorizontalSection>,
    );
    expect(screen.getByText('A')).toBeTruthy();
    expect(screen.getByText('B')).toBeTruthy();
  });
});
