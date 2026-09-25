import { formatGameMeta } from '@gamedata/game';
import type { GameEntity } from '@gamedata/game';

const base: GameEntity = {
  id: 1,
  name: 'Elden Ring',
  backgroundImage: null,
  rating: 4.7,
  released: '2022-02-25',
  metacritic: 96,
};

describe('formatGameMeta', () => {
  it('joins rating, year and metacritic', () => {
    expect(formatGameMeta(base)).toBe('4.7 · 2022 · MC 96');
  });

  it('rounds the rating to one decimal', () => {
    expect(formatGameMeta({ ...base, rating: 4 })).toBe('4.0 · 2022 · MC 96');
  });

  it('omits the year when release date is missing', () => {
    expect(formatGameMeta({ ...base, released: null })).toBe('4.7 · MC 96');
  });

  it('omits metacritic when absent', () => {
    expect(formatGameMeta({ ...base, metacritic: null })).toBe('4.7 · 2022');
  });

  it('keeps only the rating when nothing else is present', () => {
    expect(formatGameMeta({ ...base, released: null, metacritic: null })).toBe('4.7');
  });
});
