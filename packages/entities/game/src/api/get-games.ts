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
  dates?: string;
  metacritic?: string;
  excludeAdditions?: boolean;
}

export interface GamesPage {
  results: GameEntity[];
  next: string | null;
  count: number;
}

export async function getGames(
  {
    search,
    page = 1,
    pageSize = 20,
    ordering,
    dates,
    metacritic,
    excludeAdditions,
  }: GetGamesQuery = {},
  signal?: AbortSignal,
): Promise<GamesPage> {
  const { data } = await rawgClient.games.gamesList(
    {
      search,
      page,
      page_size: pageSize,
      ordering,
      dates,
      metacritic,
      exclude_additions: excludeAdditions,
    },
    { signal },
  );
  return {
    results: (data.results ?? []).map(mapGameEntity),
    next: data.next ?? null,
    count: data.count,
  };
}
