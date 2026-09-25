import { renderWithTheme, fireEvent, screen } from '@gamedata/test-utils';
import { Button } from '../index';

describe('Button', () => {
  it('renders the given title', () => {
    renderWithTheme(<Button title="Open" onPress={() => {}} />);
    expect(screen.getByText('Open')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    renderWithTheme(<Button title="Open" onPress={onPress} />);

    fireEvent.press(screen.getByText('Open'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const onPress = jest.fn();
    renderWithTheme(<Button title="Open" disabled onPress={onPress} />);

    fireEvent.press(screen.getByText('Open'));

    expect(onPress).not.toHaveBeenCalled();
  });

  it('does not call onPress while loading', () => {
    const onPress = jest.fn();
    renderWithTheme(<Button title="Open" loading onPress={onPress} />);

    fireEvent.press(screen.getByText('Open'));

    expect(onPress).not.toHaveBeenCalled();
  });
});
