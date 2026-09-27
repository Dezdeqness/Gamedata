import { rawgClient } from '@gamedata/api';
import type { GameEntity } from '../model/game';
import { mapGameEntity } from '../lib/map-game';

export interface GetGamesQuery {
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface GamesPage {
  results: GameEntity[];
  next: string | null;
  count: number;
}

export async function getGames(
  { search, page = 1, pageSize = 20 }: GetGamesQuery = {},
  signal?: AbortSignal,
): Promise<GamesPage> {
  const { data } = await rawgClient.games.gamesList(
    { search, page, page_size: pageSize },
    { signal },
  );
  return {
    results: (data.results ?? []).map(mapGameEntity),
    next: data.next ?? null,
    count: data.count,
  };
}
