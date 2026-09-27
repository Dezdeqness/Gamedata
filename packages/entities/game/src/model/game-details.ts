export interface GameDetails {
  id: number;
  name: string;
  description: string;
  backgroundImage: string | null;
  released: string | null;
  rating: number;
  metacritic: number | null;
  website: string | null;
  playtime: number | null;
  esrb: string | null;
  platforms: string[];
}
