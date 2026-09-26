import { renderHook, act, waitFor } from '@testing-library/react-native';
import { usePaginatedData, type PageResult } from '@gamedata/query';

function page(items: number[], hasNext: boolean): PageResult<number> {
  return { items, hasNext };
}

describe('usePaginatedData', () => {
  it('loads the first page', async () => {
    const fetchPage = jest.fn().mockResolvedValue(page([1, 2], true));
    const { result } = renderHook(() => usePaginatedData(fetchPage, []));

    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.items).toEqual([1, 2]));
    expect(result.current.hasNext).toBe(true);
    expect(fetchPage).toHaveBeenCalledWith(1, expect.any(AbortSignal));
  });

  it('appends the next page on loadMore', async () => {
    const fetchPage = jest
      .fn()
      .mockResolvedValueOnce(page([1, 2], true))
      .mockResolvedValueOnce(page([3, 4], false));
    const { result } = renderHook(() => usePaginatedData(fetchPage, []));

    await waitFor(() => expect(result.current.items).toEqual([1, 2]));

    await act(async () => {
      result.current.loadMore();
    });

    await waitFor(() => expect(result.current.items).toEqual([1, 2, 3, 4]));
    expect(fetchPage).toHaveBeenCalledWith(2, expect.any(AbortSignal));
    expect(result.current.hasNext).toBe(false);
  });

  it('does not load more when hasNext is false', async () => {
    const fetchPage = jest.fn().mockResolvedValue(page([1], false));
    const { result } = renderHook(() => usePaginatedData(fetchPage, []));

    await waitFor(() => expect(result.current.items).toEqual([1]));

    await act(async () => {
      result.current.loadMore();
    });

    expect(fetchPage).toHaveBeenCalledTimes(1);
  });

  it('surfaces an error on the first page', async () => {
    const boom = new Error('offline');
    const fetchPage = jest.fn().mockRejectedValue(boom);
    const { result } = renderHook(() => usePaginatedData(fetchPage, []));

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.error).toBe(boom);
    expect(result.current.items).toEqual([]);
  });
});
