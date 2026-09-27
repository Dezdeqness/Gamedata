import type { Game } from '@gamedata/api';
import type { GameEntity } from '../model/game';

export function mapGameEntity(game: Game): GameEntity {
  return {
    id: game.id ?? 0,
    name: game.name ?? 'Untitled',
    backgroundImage: game.background_image ?? null,
    rating: game.rating ?? 0,
    released: game.released ?? null,
    metacritic: game.metacritic ?? null,
  };
}
