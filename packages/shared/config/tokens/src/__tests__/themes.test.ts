import { resolveTheme, lightTheme, darkTheme } from '../themes';

describe('resolveTheme', () => {
  it('returns dark theme for "dark"', () => {
    expect(resolveTheme('dark')).toBe(darkTheme);
  });

  it('returns light theme for "light"', () => {
    expect(resolveTheme('light')).toBe(lightTheme);
  });

  it('falls back to light for anything else', () => {
    expect(resolveTheme(undefined)).toBe(lightTheme);
    expect(resolveTheme(null)).toBe(lightTheme);
  });
});
