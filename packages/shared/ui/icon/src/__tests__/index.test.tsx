import { Ionicons } from '@expo/vector-icons';
import { renderWithTheme, screen } from '@gamedata/test-utils';
import { lightTheme } from '@gamedata/tokens';
import { Icon } from '../index';

const ionicons = () => screen.UNSAFE_getByType(Ionicons);

describe('Icon', () => {
  it('defaults to primary color and md size', () => {
    renderWithTheme(<Icon name="star" />);
    expect(ionicons().props.color).toBe(lightTheme.colorTextPrimary);
    expect(ionicons().props.size).toBe(lightTheme.iconSizeMd);
  });

  it('resolves a color role', () => {
    renderWithTheme(<Icon name="star" color="accent" />);
    expect(ionicons().props.color).toBe(lightTheme.colorAccent);
  });

  it('passes a raw hex color through', () => {
    renderWithTheme(<Icon name="star" color="#abcdef" />);
    expect(ionicons().props.color).toBe('#abcdef');
  });

  it('resolves a size token', () => {
    renderWithTheme(<Icon name="star" size="lg" />);
    expect(ionicons().props.size).toBe(lightTheme.iconSizeLg);
  });

  it('passes a numeric size through', () => {
    renderWithTheme(<Icon name="star" size={30} />);
    expect(ionicons().props.size).toBe(30);
  });
});
