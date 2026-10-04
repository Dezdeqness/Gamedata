import { Text } from 'react-native';
import { renderWithTheme, screen } from '@gamedata/test-utils';
import { Section, ScrollRow } from '../index';

describe('Section', () => {
  it('renders the title and arbitrary content', () => {
    renderWithTheme(
      <Section title="Screenshots">
        <Text>content</Text>
      </Section>,
    );
    expect(screen.getByText('Screenshots')).toBeTruthy();
    expect(screen.getByText('content')).toBeTruthy();
  });
});

describe('ScrollRow', () => {
  it('renders its children', () => {
    renderWithTheme(
      <ScrollRow>
        <Text>A</Text>
        <Text>B</Text>
      </ScrollRow>,
    );
    expect(screen.getByText('A')).toBeTruthy();
    expect(screen.getByText('B')).toBeTruthy();
  });
});
