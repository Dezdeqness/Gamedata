import { rawgClient } from '@gamedata/api';
import type { GameEntity } from '../model/game';
import { mapGameEntity } from '../lib/map-game';

export type GameOrdering =
  | 'name'
  | 'released'
  | 'added'
  | 'rating'
  | 'metacritic'
  | '-name'
  | '-released'
  | '-added'
  | '-rating'
  | '-metacritic';

export interface GetGamesQuery {
  search?: string;
  page?: number;
  pageSize?: number;
  ordering?: GameOrdering;
}

export interface GamesPage {
  results: GameEntity[];
  next: string | null;
  count: number;
}

export async function getGames(
  { search, page = 1, pageSize = 20, ordering }: GetGamesQuery = {},
  signal?: AbortSignal,
): Promise<GamesPage> {
  const { data } = await rawgClient.games.gamesList(
    { search, page, page_size: pageSize, ordering },
    { signal },
  );
  return {
    results: (data.results ?? []).map(mapGameEntity),
    next: data.next ?? null,
    count: data.count,
  };
}
