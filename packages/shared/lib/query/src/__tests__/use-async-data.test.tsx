import { renderHook, waitFor, act } from '@testing-library/react-native';
import { useAsyncData } from '@gamedata/query';

describe('useAsyncData', () => {
  it('transitions loading → success and returns data', async () => {
    const { result } = renderHook(() => useAsyncData(() => Promise.resolve('ok'), []));

    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toBe('ok');
  });

  it('transitions to error on rejection', async () => {
    const boom = new Error('boom');
    const { result } = renderHook(() => useAsyncData(() => Promise.reject(boom), []));

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.error).toBe(boom);
  });

  it('refetch re-runs the fetcher', async () => {
    const fetcher = jest.fn().mockResolvedValue('v');
    const { result } = renderHook(() => useAsyncData(fetcher, []));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(fetcher).toHaveBeenCalledTimes(1);

    await act(async () => {
      await result.current.refetch();
    });
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it('ignores a stale response (race)', async () => {
    let resolveStale: (value: string) => void = () => {};
    const stale = new Promise<string>((resolve) => {
      resolveStale = resolve;
    });
    const fetchers: Array<() => Promise<string>> = [() => stale, () => Promise.resolve('fresh')];

    const { result, rerender } = renderHook(
      ({ dep }: { dep: number }) => useAsyncData(() => fetchers[dep](), [dep]),
      { initialProps: { dep: 0 } },
    );

    rerender({ dep: 1 });
    await waitFor(() => expect(result.current.data).toBe('fresh'));

    await act(async () => {
      resolveStale('stale');
      await Promise.resolve();
    });
    expect(result.current.data).toBe('fresh');
  });

  it('keeps previous data during reload by default', async () => {
    let resolveSecond: (value: string) => void = () => {};
    const fetcher = jest
      .fn<Promise<string>, []>()
      .mockResolvedValueOnce('a')
      .mockReturnValueOnce(new Promise<string>((resolve) => (resolveSecond = resolve)));

    const { result } = renderHook(() => useAsyncData(fetcher, []));
    await waitFor(() => expect(result.current.data).toBe('a'));

    act(() => void result.current.refetch());
    await waitFor(() => expect(result.current.isLoading).toBe(true));
    expect(result.current.data).toBe('a');

    await act(async () => {
      resolveSecond('b');
      await Promise.resolve();
    });
    expect(result.current.data).toBe('b');
  });

  it('clears data on reload when resetData is true', async () => {
    let resolveSecond: (value: string) => void = () => {};
    const fetcher = jest
      .fn<Promise<string>, []>()
      .mockResolvedValueOnce('a')
      .mockReturnValueOnce(new Promise<string>((resolve) => (resolveSecond = resolve)));

    const { result } = renderHook(() => useAsyncData(fetcher, [], { resetData: true }));
    await waitFor(() => expect(result.current.data).toBe('a'));

    act(() => void result.current.refetch());
    await waitFor(() => expect(result.current.isLoading).toBe(true));
    expect(result.current.data).toBeUndefined();

    await act(async () => {
      resolveSecond('b');
      await Promise.resolve();
    });
    expect(result.current.data).toBe('b');
  });
});
