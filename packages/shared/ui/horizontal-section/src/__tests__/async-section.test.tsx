import { ActivityIndicator, Text } from 'react-native';
import { renderWithTheme, screen, fireEvent } from '@gamedata/test-utils';
import type { AsyncResult } from '@gamedata/query';
import { AsyncSection } from '../index';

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

describe('AsyncSection', () => {
  it('shows a spinner while loading without data', () => {
    renderWithTheme(
      <AsyncSection
        title="Top"
        result={makeResult<string[]>({ status: 'loading', isLoading: true })}
      >
        {(items) => items.map((item) => <Text key={item}>{item}</Text>)}
      </AsyncSection>,
    );
    expect(screen.getByText('Top')).toBeTruthy();
    expect(screen.UNSAFE_getByType(ActivityIndicator)).toBeTruthy();
  });

  it('shows an error message and retry on error without data', () => {
    const refetch = jest.fn();
    renderWithTheme(
      <AsyncSection
        title="Top"
        result={makeResult<string[]>({
          status: 'error',
          isError: true,
          error: new Error('boom'),
          refetch,
        })}
      >
        {(items) => items.map((item) => <Text key={item}>{item}</Text>)}
      </AsyncSection>,
    );
    expect(screen.getByText('Top')).toBeTruthy();
    expect(screen.getByText('boom')).toBeTruthy();

    fireEvent.press(screen.getByText('common.retry'));
    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it('renders nothing when the result is empty', () => {
    renderWithTheme(
      <AsyncSection
        title="Top"
        result={makeResult<string[]>({ status: 'success', isSuccess: true, data: [] })}
      >
        {(items) => items.map((item) => <Text key={item}>{item}</Text>)}
      </AsyncSection>,
    );
    expect(screen.queryByText('Top')).toBeNull();
  });

  it('renders the title and children when there is data', () => {
    renderWithTheme(
      <AsyncSection
        title="Top"
        result={makeResult<string[]>({ status: 'success', isSuccess: true, data: ['A', 'B'] })}
      >
        {(items) => items.map((item) => <Text key={item}>{item}</Text>)}
      </AsyncSection>,
    );
    expect(screen.getByText('Top')).toBeTruthy();
    expect(screen.getByText('A')).toBeTruthy();
    expect(screen.getByText('B')).toBeTruthy();
  });
});
