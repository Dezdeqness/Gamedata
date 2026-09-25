import { rawgClient } from '@gamedata/api';
import { getGames } from '../get-games';

jest.mock('@gamedata/api', () => ({
  rawgClient: { games: { gamesList: jest.fn() } },
}));

const gamesList = rawgClient.games.gamesList as jest.Mock;

function mockPage(results: unknown[], meta?: { count?: number; next?: string | null }) {
  gamesList.mockResolvedValue({
    data: { count: meta?.count ?? results.length, next: meta?.next ?? null, results },
  });
}

beforeEach(() => gamesList.mockReset());

describe('getGames', () => {
  it('maps a RAWG Game to a GameEntity', async () => {
    mockPage([
      {
        id: 1,
        name: 'Elden Ring',
        background_image: 'http://img',
        rating: 4.7,
        released: '2022-02-25',
        metacritic: 96,
      },
    ]);

    const page = await getGames();

    expect(page.results[0]).toEqual({
      id: 1,
      name: 'Elden Ring',
      backgroundImage: 'http://img',
      rating: 4.7,
      released: '2022-02-25',
      metacritic: 96,
    });
  });

  it('applies defaults for missing fields', async () => {
    mockPage([{ rating: 0 }]);

    const page = await getGames();

    expect(page.results[0]).toEqual({
      id: 0,
      name: 'Untitled',
      backgroundImage: null,
      rating: 0,
      released: null,
      metacritic: null,
    });
  });

  it('passes the query through and returns pagination', async () => {
    mockPage([], { count: 42, next: 'http://next' });

    const page = await getGames({ search: 'elden', page: 2, pageSize: 10 });

    expect(gamesList).toHaveBeenCalledWith(
      { search: 'elden', page: 2, page_size: 10 },
      { signal: undefined },
    );
    expect(page).toEqual({ results: [], next: 'http://next', count: 42 });
  });
});
