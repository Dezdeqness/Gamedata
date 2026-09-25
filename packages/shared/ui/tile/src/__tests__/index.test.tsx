import { Ionicons } from '@expo/vector-icons';
import { renderWithTheme, fireEvent, screen } from '@gamedata/test-utils';
import { Tile } from '../index';

describe('Tile', () => {
  it('renders the title', () => {
    renderWithTheme(<Tile title="Action" />);
    expect(screen.getByText('Action')).toBeTruthy();
  });

  it('renders the subtitle when provided', () => {
    renderWithTheme(<Tile title="Action" subtitle="1 284 games" />);
    expect(screen.getByText('1 284 games')).toBeTruthy();
  });

  it('renders no icon when none is given', () => {
    renderWithTheme(<Tile title="Action" />);
    expect(screen.UNSAFE_queryByType(Ionicons)).toBeNull();
  });

  it('renders an icon when provided', () => {
    renderWithTheme(<Tile title="Action" icon="flash-outline" />);
    expect(screen.UNSAFE_queryByType(Ionicons)).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    renderWithTheme(<Tile title="Action" onPress={onPress} />);

    fireEvent.press(screen.getByText('Action'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
