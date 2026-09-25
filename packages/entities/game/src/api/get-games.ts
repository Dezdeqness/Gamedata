import { rawgClient, type Game } from '@gamedata/api';
import type { GameEntity } from '../model/game';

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
    results: (data.results ?? []).map(toEntity),
    next: data.next ?? null,
    count: data.count,
  };
}

function toEntity(game: Game): GameEntity {
  return {
    id: game.id ?? 0,
    name: game.name ?? 'Untitled',
    backgroundImage: game.background_image ?? null,
    rating: game.rating ?? 0,
    released: game.released ?? null,
    metacritic: game.metacritic ?? null,
  };
}
