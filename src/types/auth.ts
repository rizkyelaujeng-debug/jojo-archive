export interface User {
  id: string;
  name: string;
  email: string;
  standName?: string;
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  standName?: string;
}

export type WatchStatus = 'watching' | 'completed' | 'plan_to_watch';

export interface WatchlistItem {
  mal_id: number;
  title: string;
  image_url: string;
  episodes: number | null;
  watchedEpisodes: number;
  score: number | null;
  status: WatchStatus;
  addedAt: string;
}
