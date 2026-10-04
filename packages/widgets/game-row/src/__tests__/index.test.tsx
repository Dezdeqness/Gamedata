import { rawgClient } from '@gamedata/api';
import { renderWithTheme, screen, waitFor } from '@gamedata/test-utils';
import { GameRow } from '../index';

jest.mock('@gamedata/api', () => ({
  rawgClient: { games: { gamesList: jest.fn() } },
}));

const gamesList = rawgClient.games.gamesList as jest.Mock;

const query = { ordering: '-added' } as const;

beforeEach(() => gamesList.mockReset());

describe('GameRow', () => {
  it('renders fetched games under the title', async () => {
    gamesList.mockResolvedValue({
      data: {
        count: 2,
        next: null,
        results: [
          { id: 1, name: 'Elden Ring', rating: 4.7 },
          { id: 2, name: 'Hades', rating: 4.8 },
        ],
      },
    });

    renderWithTheme(<GameRow title="Top rated" query={query} />);

    await waitFor(() => expect(screen.getByText('Elden Ring')).toBeTruthy());
    expect(screen.getByText('Top rated')).toBeTruthy();
    expect(screen.getByText('Hades')).toBeTruthy();
  });

  it('renders nothing when there are no games', async () => {
    gamesList.mockResolvedValue({ data: { count: 0, next: null, results: [] } });

    renderWithTheme(<GameRow title="Top rated" query={query} />);

    await waitFor(() => expect(gamesList).toHaveBeenCalled());
    expect(screen.queryByText('Top rated')).toBeNull();
  });
});
