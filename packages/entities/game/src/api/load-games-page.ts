import { getGames } from './get-games';
import { cacheGamesFirstPage, readCachedGamesFirstPage } from '../lib/games-cache';
import type { GameEntity } from '../model/game';

export interface GamesPageChunk {
  items: GameEntity[];
  hasNext: boolean;
}

export async function loadGamesPage(
  page: number,
  search: string,
  signal?: AbortSignal,
): Promise<GamesPageChunk> {
  const isDefaultFirstPage = page === 1 && !search;

  try {
    const res = await getGames({ search, page }, signal);
    if (isDefaultFirstPage) cacheGamesFirstPage(res.results);
    return { items: res.results, hasNext: res.next !== null };
  } catch (error) {
    if (isDefaultFirstPage) {
      const cached = readCachedGamesFirstPage();
      if (cached) return { items: cached, hasNext: false };
    }
    throw error;
  }
}
