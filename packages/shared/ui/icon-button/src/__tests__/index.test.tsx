import { renderWithTheme, flattenStyle, fireEvent, screen } from '@gamedata/test-utils';
import { lightTheme } from '@gamedata/tokens';
import { IconButton } from '../index';

const buttonStyle = () => flattenStyle(screen.getByTestId('btn'));

describe('IconButton', () => {
  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    renderWithTheme(<IconButton testID="btn" name="add" onPress={onPress} />);

    fireEvent.press(screen.getByTestId('btn'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const onPress = jest.fn();
    renderWithTheme(<IconButton testID="btn" name="add" disabled onPress={onPress} />);

    fireEvent.press(screen.getByTestId('btn'));

    expect(onPress).not.toHaveBeenCalled();
  });

  it('accent variant fills with the accent color', () => {
    renderWithTheme(<IconButton testID="btn" name="add" variant="accent" />);
    expect(buttonStyle().backgroundColor).toBe(lightTheme.colorAccent);
  });

  it('surface variant fills with the surface color', () => {
    renderWithTheme(<IconButton testID="btn" name="add" variant="surface" />);
    expect(buttonStyle().backgroundColor).toBe(lightTheme.colorSurface);
  });

  it('plain variant is transparent', () => {
    renderWithTheme(<IconButton testID="btn" name="add" variant="plain" />);
    expect(buttonStyle().backgroundColor).toBe('transparent');
  });

  it('custom background overrides the variant', () => {
    renderWithTheme(<IconButton testID="btn" name="add" variant="accent" background="#010203" />);
    expect(buttonStyle().backgroundColor).toBe('#010203');
  });

  it('dimension sets width and height', () => {
    renderWithTheme(<IconButton testID="btn" name="add" dimension={56} />);
    const style = buttonStyle();
    expect(style.width).toBe(56);
    expect(style.height).toBe(56);
  });
});
