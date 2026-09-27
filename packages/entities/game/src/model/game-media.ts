export interface Screenshot {
  id: number;
  image: string;
}

export interface GameMovie {
  id: number;
  name: string;
  preview: string | null;
  video: string | null;
}
