import { createStorage } from '@gamedata/platform';
import type { GameEntity } from '../model/game';

const storage = createStorage();
const KEY = 'games:first-page';

export function cacheGamesFirstPage(games: GameEntity[]): void {
  try {
    storage.set(KEY, JSON.stringify(games));
  } catch {
    /* empty */
  }
}

export function readCachedGamesFirstPage(): GameEntity[] | null {
  try {
    const raw = storage.getString(KEY);
    return raw ? (JSON.parse(raw) as GameEntity[]) : null;
  } catch {
    return null;
  }
}
