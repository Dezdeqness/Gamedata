import { rawgClient } from '@gamedata/api';
import { getGame } from '../get-game';

jest.mock('@gamedata/api', () => ({
  rawgClient: { games: { gamesRead: jest.fn() } },
}));

const gamesRead = rawgClient.games.gamesRead as jest.Mock;

beforeEach(() => gamesRead.mockReset());

describe('getGame', () => {
  it('maps GameSingle to GameDetails', async () => {
    gamesRead.mockResolvedValue({
      data: {
        id: 1,
        name: 'Elden Ring',
        description_raw: 'An action RPG & masterpiece.',
        background_image: 'http://img',
        released: '2022-02-25',
        rating: 4.7,
        metacritic: 96,
        website: 'https://eldenring.com',
        playtime: 60,
        esrb_rating: { name: 'Mature' },
        platforms: [{ platform: { name: 'PC' } }, { platform: { name: 'PS5' } }],
      },
    });

    const game = await getGame(1);

    expect(gamesRead).toHaveBeenCalledWith({ id: '1' }, { signal: undefined });
    expect(game).toEqual({
      id: 1,
      name: 'Elden Ring',
      description: 'An action RPG & masterpiece.',
      backgroundImage: 'http://img',
      released: '2022-02-25',
      rating: 4.7,
      metacritic: 96,
      website: 'https://eldenring.com',
      playtime: 60,
      esrb: 'Mature',
      platforms: ['PC', 'PS5'],
    });
  });

  it('prefers description_raw over the HTML description', async () => {
    gamesRead.mockResolvedValue({
      data: {
        id: 1,
        name: 'GTA V',
        description: '<p>HTML version</p>',
        description_raw: 'Plain raw version',
        rating: 4.5,
      },
    });

    const game = await getGame(1);

    expect(game.description).toBe('Plain raw version');
  });

  it('applies defaults for missing fields', async () => {
    gamesRead.mockResolvedValue({ data: { rating: 0 } });

    const game = await getGame(5);

    expect(game).toEqual({
      id: 0,
      name: 'Untitled',
      description: '',
      backgroundImage: null,
      released: null,
      rating: 0,
      metacritic: null,
      website: null,
      playtime: null,
      esrb: null,
      platforms: [],
    });
  });
});
