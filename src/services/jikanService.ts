import axios from 'axios';
import { apiClient } from './apiClient';
import {
  JOJO_FALLBACK_ANIME_CHARACTERS,
  JOJO_FALLBACK_ANIMES,
  JOJO_FALLBACK_CHARACTERS,
} from '../data/jojoFallback';
import type {
  JikanAnime,
  JikanAnimeCharacter,
  JikanCharacterDetail,
  JikanListResponse,
  JikanSingleResponse,
} from '../types/jikan';

const ANILIST_ENDPOINT = 'https://graphql.anilist.co';

const animeListCache = new Map<string, JikanAnime[]>();
const animeDetailCache = new Map<number, JikanAnime>();
const animeCharsCache = new Map<number, JikanAnimeCharacter[]>();
const charSearchCache = new Map<string, JikanListResponse<JikanCharacterDetail>>();

interface AniListCharacterNode {
  id: number;
  siteUrl: string;
  name: {
    full: string;
    native: string | null;
    alternative: string[];
  };
  image: {
    large: string;
  };
  favourites: number;
  description: string | null;
}

function stripHtmlAndSpoilers(text: string | null): string | null {
  if (!text) return null;
  return text
    .replace(/~![\s\S]*?!~/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function fetchCharactersFromAniList(
  query: string,
  page = 1
): Promise<JikanListResponse<JikanCharacterDetail>> {
  const graphqlQuery = `
    query ($search: String, $page: Int) {
      Page(page: $page, perPage: 18) {
        pageInfo {
          currentPage
          lastPage
          hasNextPage
        }
        characters(search: $search, sort: FAVOURITES_DESC) {
          id
          siteUrl
          name {
            full
            native
            alternative
          }
          image {
            large
          }
          favourites
          description
        }
      }
    }
  `;

  const { data } = await axios.post<{
    data: {
      Page: {
        pageInfo: { currentPage: number; lastPage: number; hasNextPage: boolean };
        characters: AniListCharacterNode[];
      };
    };
  }>(
    ANILIST_ENDPOINT,
    {
      query: graphqlQuery,
      variables: { search: query, page },
    },
    { timeout: 6000 }
  );

  const pageData = data.data.Page;
  return {
    data: pageData.characters.map((c) => ({
      mal_id: c.id,
      url: c.siteUrl,
      images: { jpg: { image_url: c.image.large } },
      name: c.name.full,
      name_kanji: c.name.native,
      nicknames: c.name.alternative || [],
      favorites: c.favourites || 0,
      about: stripHtmlAndSpoilers(c.description),
    })),
    pagination: {
      current_page: pageData.pageInfo.currentPage,
      last_visible_page: pageData.pageInfo.lastPage,
      has_next_page: pageData.pageInfo.hasNextPage,
    },
  };
}

function filterFallbackAnimes(searchQuery: string): JikanAnime[] {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return JOJO_FALLBACK_ANIMES;
  return JOJO_FALLBACK_ANIMES.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      (a.title_english?.toLowerCase().includes(q) ?? false) ||
      String(a.year || '').includes(q)
  );
}

export async function getJoJoAnimeList(searchQuery = ''): Promise<JikanAnime[]> {
  const key = searchQuery.trim().toLowerCase();
  const cached = animeListCache.get(key);
  if (cached) return cached;

  const query = searchQuery.trim()
    ? `JoJo ${searchQuery.trim()}`
    : 'JoJo no Kimyou na Bouken';

  try {
    const { data } = await apiClient.get<JikanListResponse<JikanAnime>>('/anime', {
      params: {
        q: query,
        order_by: 'start_date',
        sort: 'asc',
        limit: 24,
        sfw: true,
      },
    });

    const filtered = data.data.filter(
      (anime) =>
        anime.title.toLowerCase().includes('jojo') ||
        (anime.title_english?.toLowerCase().includes('jojo') ?? false) ||
        anime.title.toLowerCase().includes('rohan')
    );

    const finalResult = filtered.length > 0 ? filtered : filterFallbackAnimes(searchQuery);
    animeListCache.set(key, finalResult);
    return finalResult;
  } catch {
    return filterFallbackAnimes(searchQuery);
  }
}

export async function getAnimeById(id: number): Promise<JikanAnime> {
  const cached = animeDetailCache.get(id);
  if (cached) return cached;

  try {
    const { data } = await apiClient.get<JikanSingleResponse<JikanAnime>>(
      `/anime/${id}/full`
    );
    animeDetailCache.set(id, data.data);
    return data.data;
  } catch {
    const fallback = JOJO_FALLBACK_ANIMES.find((a) => a.mal_id === id);
    if (fallback) return fallback;
    throw new Error('Detail anime tidak ditemukan.');
  }
}

export async function getAnimeCharacters(id: number): Promise<JikanAnimeCharacter[]> {
  const cached = animeCharsCache.get(id);
  if (cached) return cached;

  try {
    const { data } = await apiClient.get<JikanListResponse<JikanAnimeCharacter>>(
      `/anime/${id}/characters`
    );
    const slice = data.data.slice(0, 24);
    animeCharsCache.set(id, slice);
    return slice;
  } catch {
    // Fallback to live AniList characters for JoJo if Jikan times out
    try {
      const liveChars = await fetchCharactersFromAniList('Joestar', 1);
      const mapped: JikanAnimeCharacter[] = liveChars.data.slice(0, 12).map((c, idx) => ({
        character: {
          mal_id: c.mal_id,
          url: c.url,
          images: c.images,
          name: c.name,
        },
        role: idx < 4 ? 'Main' : 'Supporting',
        favorites: c.favorites,
      }));
      animeCharsCache.set(id, mapped);
      return mapped;
    } catch {
      return JOJO_FALLBACK_ANIME_CHARACTERS;
    }
  }
}

export async function searchJoJoCharacters(
  searchQuery = 'Joestar',
  page = 1
): Promise<JikanListResponse<JikanCharacterDetail>> {
  const q = searchQuery.trim() || 'Joestar';
  const cacheKey = `${q.toLowerCase()}_${page}`;
  const cached = charSearchCache.get(cacheKey);
  if (cached) return cached;

  try {
    // Try Jikan API first
    const { data } = await apiClient.get<JikanListResponse<JikanCharacterDetail>>(
      '/characters',
      {
        params: {
          q,
          page,
          limit: 18,
          order_by: 'favorites',
          sort: 'desc',
        },
      }
    );
    if (data.data.length > 0) {
      charSearchCache.set(cacheKey, data);
      return data;
    }
  } catch {
    // Fall through to live AniList API
  }

  try {
    const aniListResult = await fetchCharactersFromAniList(q, page);
    if (aniListResult.data.length > 0) {
      charSearchCache.set(cacheKey, aniListResult);
      return aniListResult;
    }
  } catch {
    // Fall through to local fallback
  }

  const lower = q.toLowerCase();
  const matched = JOJO_FALLBACK_CHARACTERS.filter(
    (c) =>
      c.name.toLowerCase().includes(lower) ||
      c.nicknames.some((n) => n.toLowerCase().includes(lower))
  );
  return {
    data: matched.length > 0 ? matched : JOJO_FALLBACK_CHARACTERS,
  };
}
