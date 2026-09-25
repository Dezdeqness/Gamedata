import { createRawgClient } from './client';

export const rawgClient = createRawgClient({
  baseUrl: 'https://api.rawg.io/api',
  key: process.env.EXPO_PUBLIC_RAWG_KEY ?? '',
});
