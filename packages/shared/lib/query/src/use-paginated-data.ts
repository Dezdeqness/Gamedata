import { useCallback, useEffect, useRef, useState } from 'react';
import type { AsyncStatus } from './use-async-data';

export interface PageResult<T> {
  items: T[];
  hasNext: boolean;
}

export interface PaginatedResult<T> {
  items: T[];
  error: unknown;
  status: AsyncStatus;
  isLoading: boolean;
  isLoadingMore: boolean;
  isError: boolean;
  hasNext: boolean;
  loadMore: () => void;
  refetch: () => Promise<void>;
}

export function usePaginatedData<T>(
  fetchPage: (page: number, signal: AbortSignal) => Promise<PageResult<T>>,
  deps: readonly unknown[] = [],
): PaginatedResult<T> {
  const [items, setItems] = useState<T[]>([]);
  const [status, setStatus] = useState<AsyncStatus>('idle');
  const [error, setError] = useState<unknown>();
  const [hasNext, setHasNext] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const controllerRef = useRef<AbortController | null>(null);
  const pageRef = useRef(0);
  const loadingRef = useRef(false);

  const load = useCallback(async (page: number) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    if (page === 1) setStatus('loading');
    else setIsLoadingMore(true);
    setError(undefined);

    try {
      const result = await fetchPage(page, controller.signal);
      if (controller.signal.aborted) return;
      setItems((prev) => (page === 1 ? result.items : [...prev, ...result.items]));
      setHasNext(result.hasNext);
      pageRef.current = page;
      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted) return;
      if (page === 1) {
        setError(err);
        setStatus('error');
      }
    } finally {
      if (!controller.signal.aborted) setIsLoadingMore(false);
      loadingRef.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const refetch = useCallback(() => load(1), [load]);

  const loadMore = useCallback(() => {
    if (loadingRef.current || !hasNext || status !== 'success') return;
    loadingRef.current = true;
    void load(pageRef.current + 1);
  }, [hasNext, status, load]);

  useEffect(() => {
    void load(1);
    const controller = controllerRef.current;
    return () => controller?.abort();
  }, [load]);

  return {
    items,
    error,
    status,
    isLoading: status === 'loading',
    isLoadingMore,
    isError: status === 'error',
    hasNext,
    loadMore,
    refetch,
  };
}
