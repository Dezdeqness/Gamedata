import { ActivityIndicator, Text } from 'react-native';
import { renderWithTheme, screen } from '@gamedata/test-utils';
import type { AsyncResult } from '@gamedata/query';
import { AsyncView } from '../index';

jest.mock('@gamedata/i18n', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

function makeResult<T>(over: Partial<AsyncResult<T>>): AsyncResult<T> {
  return {
    data: undefined,
    error: undefined,
    status: 'idle',
    isLoading: false,
    isSuccess: false,
    isError: false,
    refetch: jest.fn(),
    ...over,
  };
}

describe('AsyncView', () => {
  it('shows a spinner while loading without data', () => {
    renderWithTheme(
      <AsyncView result={makeResult<string>({ status: 'loading', isLoading: true })}>
        {(data) => <Text>{data}</Text>}
      </AsyncView>,
    );
    expect(screen.UNSAFE_getByType(ActivityIndicator)).toBeTruthy();
  });

  it('shows the error message on error without data', () => {
    renderWithTheme(
      <AsyncView
        result={makeResult<string>({ status: 'error', isError: true, error: new Error('boom') })}
      >
        {(data) => <Text>{data}</Text>}
      </AsyncView>,
    );
    expect(screen.getByText('boom')).toBeTruthy();
  });

  it('shows fallback text and a retry action on error without a message', () => {
    renderWithTheme(
      <AsyncView result={makeResult<string>({ status: 'error', isError: true })}>
        {(data) => <Text>{data}</Text>}
      </AsyncView>,
    );
    expect(screen.getByText('common.something_went_wrong')).toBeTruthy();
    expect(screen.getByText('common.retry')).toBeTruthy();
  });

  it('renders children with data', () => {
    renderWithTheme(
      <AsyncView
        result={makeResult({ status: 'success', isSuccess: true, data: 'Modern Warfare (2009)' })}
      >
        {(data) => <Text>{data}</Text>}
      </AsyncView>,
    );
    expect(screen.getByText('Modern Warfare (2009)')).toBeTruthy();
  });

  it('keeps children when data is present during a reload (stale-while-revalidate)', () => {
    renderWithTheme(
      <AsyncView
        result={makeResult({ status: 'loading', isLoading: true, data: 'Modern Warfare (2009)' })}
      >
        {(data) => <Text>{data}</Text>}
      </AsyncView>,
    );
    expect(screen.getByText('Modern Warfare (2009)')).toBeTruthy();
    expect(screen.UNSAFE_queryByType(ActivityIndicator)).toBeNull();
  });
});
