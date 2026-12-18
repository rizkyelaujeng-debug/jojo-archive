export interface JikanImageSet {
  image_url: string;
  small_image_url?: string;
  large_image_url?: string;
}

export interface JikanImages {
  jpg: JikanImageSet;
  webp?: JikanImageSet;
}

export interface JikanGenre {
  mal_id: number;
  type: string;
  name: string;
}

export interface JikanStudio {
  mal_id: number;
  name: string;
}

export interface JikanAnime {
  mal_id: number;
  url: string;
  images: JikanImages;
  trailer?: {
    youtube_id: string | null;
    url: string | null;
    embed_url: string | null;
  };
  title: string;
  title_english: string | null;
  title_japanese: string | null;
  type: string | null;
  source: string | null;
  episodes: number | null;
  status: string | null;
  aired: {
    string: string | null;
  };
  duration: string | null;
  rating: string | null;
  score: number | null;
  scored_by: number | null;
  rank: number | null;
  popularity: number | null;
  synopsis: string | null;
  background: string | null;
  season: string | null;
  year: number | null;
  studios: JikanStudio[];
  genres: JikanGenre[];
}

export interface JikanCharacterSummary {
  mal_id: number;
  url: string;
  images: {
    jpg: {
      image_url: string;
    };
    webp?: {
      image_url: string;
    };
  };
  name: string;
}

export interface JikanAnimeCharacter {
  character: JikanCharacterSummary;
  role: 'Main' | 'Supporting' | string;
  favorites: number;
}

export interface JikanCharacterDetail {
  mal_id: number;
  url: string;
  images: {
    jpg: {
      image_url: string;
    };
  };
  name: string;
  name_kanji: string | null;
  nicknames: string[];
  favorites: number;
  about: string | null;
}

export interface JikanListResponse<T> {
  data: T[];
  pagination?: {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
  };
}

export interface JikanSingleResponse<T> {
  data: T;
}
