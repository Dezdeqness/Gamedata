import { ActivityIndicator, Text } from 'react-native';
import { renderWithTheme, screen } from '@gamedata/test-utils';
import { AsyncView } from '../index';

jest.mock('@gamedata/i18n', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe('AsyncView', () => {
  it('shows a spinner while loading with no content', () => {
    renderWithTheme(
      <AsyncView status="loading" empty>
        <Text>content</Text>
      </AsyncView>,
    );
    expect(screen.UNSAFE_getByType(ActivityIndicator)).toBeTruthy();
    expect(screen.queryByText('content')).toBeNull();
  });

  it('shows the error message and a retry action when empty on error', () => {
    const onRetry = jest.fn();
    renderWithTheme(
      <AsyncView status="error" empty error={new Error('boom')} onRetry={onRetry}>
        <Text>content</Text>
      </AsyncView>,
    );
    expect(screen.getByText('boom')).toBeTruthy();
    expect(screen.getByText('common.retry')).toBeTruthy();
  });

  it('falls back to a generic message when the error has none', () => {
    renderWithTheme(
      <AsyncView status="error" empty error={undefined}>
        <Text>content</Text>
      </AsyncView>,
    );
    expect(screen.getByText('common.something_went_wrong')).toBeTruthy();
  });

  it('renders children when there is content', () => {
    renderWithTheme(
      <AsyncView status="success" empty={false}>
        <Text>content</Text>
      </AsyncView>,
    );
    expect(screen.getByText('content')).toBeTruthy();
  });

  it('renders children during a reload when content is present (stale-while-revalidate)', () => {
    renderWithTheme(
      <AsyncView status="loading" empty={false}>
        <Text>content</Text>
      </AsyncView>,
    );
    expect(screen.getByText('content')).toBeTruthy();
    expect(screen.UNSAFE_queryByType(ActivityIndicator)).toBeNull();
  });
});
