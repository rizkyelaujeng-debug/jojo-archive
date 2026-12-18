import { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Compass,
  Minus,
  Plus,
  Trash2,
  Tv,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useWatchlist } from '../context/WatchlistContext';
import type { WatchStatus } from '../types/auth';

type StatusFilter = 'all' | WatchStatus;

const STATUS_LABELS: Record<WatchStatus, string> = {
  watching: 'Sedang Ditonton',
  completed: 'Selesai',
  plan_to_watch: 'Rencana Tonton',
};

export function WatchlistPage() {
  const { user } = useAuth();
  const { items, updateStatus, updateProgress, removeFromWatchlist } =
    useWatchlist();
  const [filter, setFilter] = useState<StatusFilter>('all');

  const stats = useMemo(() => {
    const watching = items.filter((i) => i.status === 'watching').length;
    const completed = items.filter((i) => i.status === 'completed').length;
    const totalEpisodes = items.reduce((sum, i) => sum + i.watchedEpisodes, 0);
    return { total: items.length, watching, completed, totalEpisodes };
  }, [items]);

  const filteredItems = useMemo(() => {
    if (filter === 'all') return items;
    return items.filter((i) => i.status === filter);
  }, [items, filter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <Badge tone="gold">
            <Bookmark className="w-3.5 h-3.5" />
            <span>Protected Watchlist</span>
          </Badge>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F5F0E6]">
            Watchlist {user?.name}
          </h1>
          <p className="text-sm text-stone-400">
            Stand: <span className="text-[#E8CA64]">{user?.standName}</span> •
            Kelola progres tontonan JoJo kamu.
          </p>
        </div>

        <Link to="/">
          <Button variant="outline" size="sm">
            <Compass className="w-4 h-4" />
            <span>Jelajahi Part Lain</span>
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#161412] border border-stone-800 rounded-xl p-4">
          <p className="text-xs text-stone-400">Total Tersimpan</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#F5F0E6]">
            {stats.total}
          </p>
        </div>
        <div className="bg-[#161412] border border-stone-800 rounded-xl p-4">
          <p className="text-xs text-stone-400">Sedang Ditonton</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#E8CA64]">
            {stats.watching}
          </p>
        </div>
        <div className="bg-[#161412] border border-stone-800 rounded-xl p-4">
          <p className="text-xs text-stone-400">Selesai</p>
          <p className="mt-1 font-display text-2xl font-bold text-emerald-400">
            {stats.completed}
          </p>
        </div>
        <div className="bg-[#161412] border border-stone-800 rounded-xl p-4">
          <p className="text-xs text-stone-400">Total Episode Ditonton</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#F26B91]">
            {stats.totalEpisodes}
          </p>
        </div>
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'all', label: 'Semua' },
            { id: 'watching', label: 'Sedang Ditonton' },
            { id: 'plan_to_watch', label: 'Rencana Tonton' },
            { id: 'completed', label: 'Selesai' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              filter === tab.id
                ? 'bg-[#D4AF37] text-[#0D0C0B] border-[#D4AF37]'
                : 'bg-[#161412] text-stone-300 border-stone-800 hover:border-stone-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Items */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl bg-[#161412] border border-stone-800 p-12 text-center space-y-4">
          <Tv className="w-10 h-10 text-stone-600 mx-auto" />
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-[#F5F0E6]">
              Watchlist masih kosong
            </h2>
            <p className="text-sm text-stone-400">
              Tambahkan anime JoJo dari halaman Chronicles untuk mulai melacak episode.
            </p>
          </div>
          <Link to="/">
            <Button variant="primary">Cari Anime JoJo</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const totalEp = item.episodes || 0;
            const progressPct =
              totalEp > 0
                ? Math.min(100, Math.round((item.watchedEpisodes / totalEp) * 100))
                : 0;

            return (
              <div
                key={item.mal_id}
                className="bg-[#161412] border border-stone-800 rounded-xl p-4 flex flex-col sm:flex-row gap-4 sm:items-center justify-between"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Link to={`/anime/${item.mal_id}`} className="shrink-0">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-16 h-24 object-cover rounded-lg border border-stone-800"
                    />
                  </Link>
                  <div className="space-y-2 min-w-0 flex-1">
                    <Link
                      to={`/anime/${item.mal_id}`}
                      className="font-display text-base sm:text-lg font-bold text-[#F5F0E6] hover:text-[#D4AF37] line-clamp-1 block"
                    >
                      {item.title}
                    </Link>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-400">
                      <Badge
                        tone={
                          item.status === 'completed'
                            ? 'emerald'
                            : item.status === 'watching'
                              ? 'gold'
                              : 'neutral'
                        }
                      >
                        {item.status === 'completed' && (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                        {STATUS_LABELS[item.status]}
                      </Badge>
                      <span>
                        Episode {item.watchedEpisodes} / {item.episodes ?? '?'}
                      </span>
                    </div>

                    {totalEp > 0 && (
                      <div className="w-full max-w-xs h-1.5 bg-stone-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#D4AF37] transition-all duration-200"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Controls */}
                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateStatus(item.mal_id, e.target.value as WatchStatus)
                    }
                    className="px-3 py-1.5 bg-[#0D0C0B] border border-stone-700 rounded-lg text-xs text-[#F5F0E6] focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="plan_to_watch">Rencana Tonton</option>
                    <option value="watching">Sedang Ditonton</option>
                    <option value="completed">Selesai</option>
                  </select>

                  <div className="inline-flex items-center border border-stone-700 rounded-lg bg-[#0D0C0B]">
                    <button
                      type="button"
                      onClick={() =>
                        updateProgress(item.mal_id, item.watchedEpisodes - 1)
                      }
                      className="p-1.5 text-stone-300 hover:text-white cursor-pointer"
                      aria-label="Kurangi episode"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2.5 text-xs font-mono text-[#F5F0E6]">
                      {item.watchedEpisodes}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateProgress(item.mal_id, item.watchedEpisodes + 1)
                      }
                      className="p-1.5 text-stone-300 hover:text-white cursor-pointer"
                      aria-label="Tambah episode"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => removeFromWatchlist(item.mal_id)}
                    aria-label="Hapus dari watchlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
