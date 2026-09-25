import { Api, HttpClient } from './generated/rawg';

export interface RawgClientConfig {
  baseUrl: string;
  key: string;
}

export function createRawgClient({ baseUrl, key }: RawgClientConfig) {
  const http = new HttpClient({
    baseUrl,
    customFetch: (input, init) => {
      const url = typeof input === 'string' ? input : input.toString();
      const separator = url.includes('?') ? '&' : '?';
      return fetch(`${url}${separator}key=${encodeURIComponent(key)}`, init);
    },
  });

  return new Api(http);
}

export type RawgClient = ReturnType<typeof createRawgClient>;
