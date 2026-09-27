import { rawgClient, type GameSingle } from '@gamedata/api';
import type { GameDetails } from '../model/game-details';

export async function getGame(id: number, signal?: AbortSignal): Promise<GameDetails> {
  const { data } = await rawgClient.games.gamesRead({ id: String(id) }, { signal });
  return toDetails(data);
}

function toDetails(game: GameSingle): GameDetails {
  const raw = (game as { description_raw?: string }).description_raw;
  return {
    id: game.id ?? 0,
    name: game.name ?? 'Untitled',
    description: raw?.trim() ?? '',
    backgroundImage: game.background_image ?? null,
    released: game.released ?? null,
    rating: game.rating ?? 0,
    metacritic: game.metacritic ?? null,
    website: game.website ? game.website : null,
    playtime: game.playtime ?? null,
    esrb: game.esrb_rating?.name ?? null,
    platforms: (game.platforms ?? [])
      .map((entry) => entry.platform?.name)
      .filter((name): name is string => Boolean(name)),
  };
}
