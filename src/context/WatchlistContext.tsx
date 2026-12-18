import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { useAuth } from './AuthContext';
import type { JikanAnime } from '../types/jikan';
import type { WatchlistItem, WatchStatus } from '../types/auth';

interface WatchlistContextValue {
  items: WatchlistItem[];
  isInWatchlist: (malId: number) => boolean;
  addToWatchlist: (anime: JikanAnime) => void;
  removeFromWatchlist: (malId: number) => void;
  updateStatus: (malId: number, status: WatchStatus) => void;
  updateProgress: (malId: number, watchedEpisodes: number) => void;
}

const WatchlistContext = createContext<WatchlistContextValue | undefined>(undefined);

function getStorageKey(userId: string): string {
  return `joestar_watchlist_${userId}`;
}

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<WatchlistItem[]>([]);

  useEffect(() => {
    if (!user) {
      setItems([]);
      return;
    }
    const raw = localStorage.getItem(getStorageKey(user.id));
    if (!raw) {
      setItems([]);
      return;
    }
    try {
      const parsed = JSON.parse(raw) as WatchlistItem[];
      setItems(Array.isArray(parsed) ? parsed : []);
    } catch {
      setItems([]);
    }
  }, [user]);

  const persist = useCallback(
    (nextItems: WatchlistItem[]) => {
      setItems(nextItems);
      if (user) {
        localStorage.setItem(getStorageKey(user.id), JSON.stringify(nextItems));
      }
    },
    [user]
  );

  const isInWatchlist = useCallback(
    (malId: number) => items.some((item) => item.mal_id === malId),
    [items]
  );

  const addToWatchlist = useCallback(
    (anime: JikanAnime) => {
      if (!user) return;
      if (items.some((item) => item.mal_id === anime.mal_id)) return;

      const newItem: WatchlistItem = {
        mal_id: anime.mal_id,
        title: anime.title_english || anime.title,
        image_url:
          anime.images.webp?.large_image_url ||
          anime.images.jpg.large_image_url ||
          anime.images.jpg.image_url,
        episodes: anime.episodes,
        watchedEpisodes: 0,
        score: anime.score,
        status: 'plan_to_watch',
        addedAt: new Date().toISOString(),
      };
      persist([newItem, ...items]);
    },
    [items, persist, user]
  );

  const removeFromWatchlist = useCallback(
    (malId: number) => {
      persist(items.filter((item) => item.mal_id !== malId));
    },
    [items, persist]
  );

  const updateStatus = useCallback(
    (malId: number, status: WatchStatus) => {
      persist(
        items.map((item) => {
          if (item.mal_id !== malId) return item;
          const nextWatched =
            status === 'completed' && item.episodes
              ? item.episodes
              : item.watchedEpisodes;
          return { ...item, status, watchedEpisodes: nextWatched };
        })
      );
    },
    [items, persist]
  );

  const updateProgress = useCallback(
    (malId: number, watchedEpisodes: number) => {
      persist(
        items.map((item) => {
          if (item.mal_id !== malId) return item;
          const maxEp = item.episodes ?? 999;
          const clamped = Math.max(0, Math.min(watchedEpisodes, maxEp));
          const nextStatus: WatchStatus =
            item.episodes && clamped >= item.episodes
              ? 'completed'
              : clamped > 0
                ? 'watching'
                : 'plan_to_watch';
          return { ...item, watchedEpisodes: clamped, status: nextStatus };
        })
      );
    },
    [items, persist]
  );

  return (
    <WatchlistContext.Provider
      value={{
        items,
        isInWatchlist,
        addToWatchlist,
        removeFromWatchlist,
        updateStatus,
        updateProgress,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist(): WatchlistContextValue {
  const ctx = useContext(WatchlistContext);
  if (!ctx) {
    throw new Error('useWatchlist harus digunakan di dalam WatchlistProvider');
  }
  return ctx;
}
