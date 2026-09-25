export interface GameEntity {
  id: number;
  name: string;
  backgroundImage: string | null;
  rating: number;
  released: string | null;
  metacritic: number | null;
}
