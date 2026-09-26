import { rawgClient } from '@gamedata/api';
import { loadGamesPage } from '@gamedata/game';

jest.mock('@gamedata/api', () => ({
  rawgClient: { games: { gamesList: jest.fn() } },
}));

const mockStore = new Map<string, string>();
jest.mock('@gamedata/platform', () => ({
  createStorage: () => ({
    getString: (key: string) => mockStore.get(key) ?? null,
    set: (key: string, value: string) => void mockStore.set(key, value),
    delete: (key: string) => void mockStore.delete(key),
  }),
}));

const gamesList = rawgClient.games.gamesList as jest.Mock;

function mockNetwork(results: unknown[], next: string | null = null) {
  gamesList.mockResolvedValue({ data: { count: results.length, next, results } });
}

beforeEach(() => {
  mockStore.clear();
  gamesList.mockReset();
});

describe('loadGamesPage', () => {
  it('caches and returns the default first page', async () => {
    mockNetwork([{ id: 1, name: 'Elden Ring', rating: 4.7 }], 'http://next');

    const chunk = await loadGamesPage(1, '');

    expect(chunk).toEqual({
      items: [
        {
          id: 1,
          name: 'Elden Ring',
          backgroundImage: null,
          rating: 4.7,
          released: null,
          metacritic: null,
        },
      ],
      hasNext: true,
    });
    expect(mockStore.size).toBe(1);
  });

  it('falls back to the cached first page when offline', async () => {
    mockNetwork([{ id: 1, name: 'Elden Ring', rating: 4.7 }]);
    await loadGamesPage(1, '');

    gamesList.mockRejectedValue(new Error('offline'));
    const chunk = await loadGamesPage(1, '');

    expect(chunk.items[0].id).toBe(1);
    expect(chunk.hasNext).toBe(false);
  });

  it('throws when offline and nothing is cached', async () => {
    gamesList.mockRejectedValue(new Error('offline'));

    await expect(loadGamesPage(1, '')).rejects.toThrow('offline');
  });

  it('does not fall back for search or non-first pages', async () => {
    mockNetwork([{ id: 1, name: 'Elden Ring', rating: 4.7 }]);
    await loadGamesPage(1, '');

    gamesList.mockRejectedValue(new Error('offline'));

    await expect(loadGamesPage(1, 'elden')).rejects.toThrow('offline');
    await expect(loadGamesPage(2, '')).rejects.toThrow('offline');
  });
});
