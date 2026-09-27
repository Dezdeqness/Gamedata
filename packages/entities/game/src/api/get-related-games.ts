import { rawgClient } from '@gamedata/api';
import type { GameEntity } from '../model/game';
import { mapGameEntity } from '../lib/map-game';

export async function getGameSeries(id: number, signal?: AbortSignal): Promise<GameEntity[]> {
  const { data } = await rawgClient.games.gamesGameSeriesList({ gamePk: String(id) }, { signal });
  return (data.results ?? []).map(mapGameEntity);
}

export async function getGameAdditions(id: number, signal?: AbortSignal): Promise<GameEntity[]> {
  const { data } = await rawgClient.games.gamesAdditionsList({ gamePk: String(id) }, { signal });
  return (data.results ?? []).map(mapGameEntity);
}
