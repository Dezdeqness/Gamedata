import { renderWithTheme, flattenStyle, screen } from '@gamedata/test-utils';
import { lightTheme } from '@gamedata/tokens';
import { Label } from '../index';

describe('Label', () => {
  it('renders children', () => {
    renderWithTheme(<Label>Search</Label>);
    expect(screen.getByText('Search')).toBeTruthy();
  });

  it('appends an asterisk when required', () => {
    renderWithTheme(<Label required>Search</Label>);
    expect(screen.getByText('Search *')).toBeTruthy();
  });

  it('has no asterisk without required', () => {
    renderWithTheme(<Label>Search</Label>);
    expect(screen.queryByText('Search *')).toBeNull();
  });

  it('defaults to the secondary color', () => {
    renderWithTheme(<Label>Search</Label>);
    expect(flattenStyle(screen.getByText('Search')).color).toBe(lightTheme.colorTextSecondary);
  });

  it('a custom color overrides the default', () => {
    renderWithTheme(<Label color="accent">Search</Label>);
    expect(flattenStyle(screen.getByText('Search')).color).toBe(lightTheme.colorAccent);
  });
});
