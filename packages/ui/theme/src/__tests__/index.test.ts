import { resolveColor, resolveIconSize } from '../index';
import { lightTheme } from '@gamedata/tokens';

describe('resolveColor', () => {
  it('maps roles to theme colors', () => {
    expect(resolveColor(lightTheme, 'primary')).toBe(lightTheme.colorTextPrimary);
    expect(resolveColor(lightTheme, 'secondary')).toBe(lightTheme.colorTextSecondary);
    expect(resolveColor(lightTheme, 'muted')).toBe(lightTheme.colorTextMuted);
    expect(resolveColor(lightTheme, 'accent')).toBe(lightTheme.colorAccent);
    expect(resolveColor(lightTheme, 'inverse')).toBe(lightTheme.colorAccentText);
  });

  it('passes a raw color through', () => {
    expect(resolveColor(lightTheme, '#abcdef')).toBe('#abcdef');
  });
});

describe('resolveIconSize', () => {
  it('maps size tokens', () => {
    expect(resolveIconSize(lightTheme, 'sm')).toBe(lightTheme.iconSizeSm);
    expect(resolveIconSize(lightTheme, 'md')).toBe(lightTheme.iconSizeMd);
    expect(resolveIconSize(lightTheme, 'lg')).toBe(lightTheme.iconSizeLg);
  });

  it('defaults to md', () => {
    expect(resolveIconSize(lightTheme)).toBe(lightTheme.iconSizeMd);
  });

  it('passes a number through', () => {
    expect(resolveIconSize(lightTheme, 30)).toBe(30);
  });
});
