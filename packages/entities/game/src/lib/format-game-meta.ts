import type { GameEntity } from '../model/game';

export function formatGameMeta(game: GameEntity): string {
  const parts = [game.rating.toFixed(1)];
  if (game.released) parts.push(game.released.slice(0, 4));
  if (game.metacritic) parts.push(`MC ${game.metacritic}`);
  return parts.join(' · ');
}
