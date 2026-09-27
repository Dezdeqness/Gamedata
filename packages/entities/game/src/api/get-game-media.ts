import { rawgClient } from '@gamedata/api';
import type { Screenshot, GameMovie } from '../model/game-media';

export async function getGameScreenshots(id: number, signal?: AbortSignal): Promise<Screenshot[]> {
  const { data } = await rawgClient.games.gamesScreenshotsList({ gamePk: String(id) }, { signal });
  return (data.results ?? [])
    .filter((shot) => !!shot.image)
    .map((shot) => ({ id: shot.id ?? 0, image: shot.image! }));
}

interface RawgMovie {
  id?: number;
  name?: string;
  preview?: string;
  data?: { max?: string; ['480']?: string };
}

export async function getGameMovies(id: number, signal?: AbortSignal): Promise<GameMovie[]> {
  const res = await rawgClient.games.gamesMoviesRead({ id: String(id) }, { signal });
  const list = res.data as unknown as { results?: RawgMovie[] };
  return (list.results ?? []).map((movie) => ({
    id: movie.id ?? 0,
    name: movie.name ?? '',
    preview: movie.preview ?? null,
    video: movie.data?.max ?? movie.data?.['480'] ?? null,
  }));
}
