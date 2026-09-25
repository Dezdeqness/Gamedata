import { useCallback, useEffect, useRef, useState } from 'react';

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export interface AsyncResult<T> {
  data: T | undefined;
  error: unknown;
  status: AsyncStatus;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  refetch: () => Promise<void>;
}

export interface UseAsyncDataOptions {
  resetData?: boolean;
}

export function useAsyncData<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  deps: readonly unknown[] = [],
  { resetData = false }: UseAsyncDataOptions = {},
): AsyncResult<T> {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<unknown>();
  const [status, setStatus] = useState<AsyncStatus>('idle');

  const controllerRef = useRef<AbortController | null>(null);

  const run = useCallback(async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus('loading');
    setError(undefined);
    if (resetData) setData(undefined);

    try {
      const result = await fetcher(controller.signal);
      if (controller.signal.aborted) return;
      setData(result);
      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(err);
      setStatus('error');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    void run();
    const controller = controllerRef.current;
    return () => controller?.abort();
  }, [run]);

  return {
    data,
    error,
    status,
    isLoading: status === 'loading',
    isSuccess: status === 'success',
    isError: status === 'error',
    refetch: run,
  };
}
