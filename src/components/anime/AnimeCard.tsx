import { BookmarkCheck, BookmarkPlus, Film, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useWatchlist } from '../../context/WatchlistContext';
import type { JikanAnime } from '../../types/jikan';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface AnimeCardProps {
  anime: JikanAnime;
}

export function AnimeCard({ anime }: AnimeCardProps) {
  const { isAuthenticated } = useAuth();
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const saved = isInWatchlist(anime.mal_id);
  const poster =
    anime.images.webp?.large_image_url ||
    anime.images.jpg.large_image_url ||
    anime.images.jpg.image_url;

  const displayTitle = anime.title_english || anime.title;

  const handleToggleWatchlist = () => {
    if (!isAuthenticated) {
      showToast('Masuk dulu untuk menyimpan ke Watchlist.', 'info');
      navigate('/login');
      return;
    }
    if (saved) {
      removeFromWatchlist(anime.mal_id);
      showToast(`${displayTitle} dihapus dari Watchlist.`, 'info');
    } else {
      addToWatchlist(anime);
      showToast(`${displayTitle} ditambahkan ke Watchlist!`, 'success');
    }
  };

  return (
    <article className="group bg-[#161412] border border-stone-800/90 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:border-[#D4AF37]/60 hover:-translate-y-0.5">
      <Link to={`/anime/${anime.mal_id}`} className="relative aspect-[3/4] overflow-hidden bg-stone-900 block">
        <img
          src={poster}
          alt={displayTitle}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0D0C0B] via-[#0D0C0B]/60 to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {anime.type && <Badge tone="neutral">{anime.type}</Badge>}
          {anime.year && <Badge tone="gold">{anime.year}</Badge>}
        </div>
        {anime.score && (
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#0D0C0B]/90 border border-stone-700/80 text-xs font-semibold text-[#E8CA64]">
            <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
            <span>{anime.score.toFixed(2)}</span>
          </div>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1 justify-between gap-4">
        <div>
          <Link
            to={`/anime/${anime.mal_id}`}
            className="font-display text-base font-bold text-[#F5F0E6] leading-snug line-clamp-2 hover:text-[#D4AF37] transition-colors"
          >
            {displayTitle}
          </Link>
          <p className="mt-1.5 text-xs text-stone-400 flex items-center gap-1.5">
            <Film className="w-3.5 h-3.5 text-stone-500" />
            <span>{anime.episodes ? `${anime.episodes} Episode` : 'Episode TBA'}</span>
            {anime.studios[0] && (
              <>
                <span className="text-stone-600">•</span>
                <span className="truncate">{anime.studios[0].name}</span>
              </>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-stone-800/80">
          <Link to={`/anime/${anime.mal_id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              Detail
            </Button>
          </Link>
          <Button
            variant={saved ? 'secondary' : 'primary'}
            size="sm"
            onClick={handleToggleWatchlist}
            title={saved ? 'Hapus dari Watchlist' : 'Simpan ke Watchlist'}
            aria-label={saved ? 'Hapus dari Watchlist' : 'Simpan ke Watchlist'}
          >
            {saved ? (
              <BookmarkCheck className="w-4 h-4" />
            ) : (
              <BookmarkPlus className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
    </article>
  );
}
