import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookmarkCheck,
  BookmarkPlus,
  Calendar,
  ExternalLink,
  Film,
  PlayCircle,
  Star,
  Trophy,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useWatchlist } from '../context/WatchlistContext';
import { getAnimeById, getAnimeCharacters } from '../services/jikanService';
import type { JikanAnime, JikanAnimeCharacter } from '../types/jikan';

export function AnimeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const { showToast } = useToast();

  const [anime, setAnime] = useState<JikanAnime | null>(null);
  const [characters, setCharacters] = useState<JikanAnimeCharacter[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const animeId = Number(id);
    if (!animeId) {
      setError('ID anime tidak valid.');
      setLoading(false);
      return;
    }

    let cancelled = false;
    async function loadDetail() {
      setLoading(true);
      setError(null);
      try {
        const [animeData, charData] = await Promise.all([
          getAnimeById(animeId),
          getAnimeCharacters(animeId),
        ]);
        if (!cancelled) {
          setAnime(animeData);
          setCharacters(charData);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Gagal memuat detail anime.'
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDetail();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-pulse">
        <div className="h-8 w-32 bg-stone-800 rounded" />
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
          <div className="aspect-[3/4] bg-stone-800 rounded-xl" />
          <div className="space-y-4">
            <div className="h-10 bg-stone-800 rounded w-3/4" />
            <div className="h-4 bg-stone-800 rounded w-1/2" />
            <div className="h-32 bg-stone-800 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !anime) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#F5F0E6]">
          Data Tidak Ditemukan
        </h1>
        <p className="text-sm text-stone-400">{error}</p>
        <Link to="/">
          <Button variant="outline">
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Chronicles</span>
          </Button>
        </Link>
      </div>
    );
  }

  const saved = isInWatchlist(anime.mal_id);
  const poster =
    anime.images.webp?.large_image_url ||
    anime.images.jpg.large_image_url ||
    anime.images.jpg.image_url;

  const handleToggleWatchlist = () => {
    if (!isAuthenticated) {
      showToast('Masuk dulu untuk menyimpan ke Watchlist.', 'info');
      navigate('/login');
      return;
    }
    if (saved) {
      removeFromWatchlist(anime.mal_id);
      showToast('Dihapus dari Watchlist.', 'info');
    } else {
      addToWatchlist(anime);
      showToast('Ditambahkan ke Watchlist!', 'success');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <div>
        <Link to="/">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Chronicles</span>
          </Button>
        </Link>
      </div>

      {/* Main Info */}
      <section className="grid grid-cols-1 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr] gap-8 items-start">
        <div className="rounded-xl overflow-hidden border border-stone-800 bg-[#161412] max-w-[320px] mx-auto md:mx-0 w-full">
          <img
            src={poster}
            alt={anime.title}
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {anime.type && <Badge tone="gold">{anime.type}</Badge>}
              {anime.status && <Badge tone="neutral">{anime.status}</Badge>}
              {anime.rating && <Badge tone="crimson">{anime.rating}</Badge>}
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#F5F0E6]">
              {anime.title_english || anime.title}
            </h1>
            {anime.title_japanese && (
              <p className="text-sm text-stone-400 font-mono">
                {anime.title_japanese}
              </p>
            )}
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#161412] border border-stone-800 rounded-xl p-3.5">
              <p className="text-xs text-stone-400 flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-[#D4AF37]" /> Skor MAL
              </p>
              <p className="mt-1 font-display text-xl font-bold text-[#E8CA64]">
                {anime.score ? anime.score.toFixed(2) : 'N/A'}
              </p>
            </div>
            <div className="bg-[#161412] border border-stone-800 rounded-xl p-3.5">
              <p className="text-xs text-stone-400 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-[#C81D4E]" /> Peringkat
              </p>
              <p className="mt-1 font-display text-xl font-bold text-[#F5F0E6]">
                {anime.rank ? `#${anime.rank}` : 'N/A'}
              </p>
            </div>
            <div className="bg-[#161412] border border-stone-800 rounded-xl p-3.5">
              <p className="text-xs text-stone-400 flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-stone-400" /> Episode
              </p>
              <p className="mt-1 font-display text-xl font-bold text-[#F5F0E6]">
                {anime.episodes ?? 'TBA'}
              </p>
            </div>
            <div className="bg-[#161412] border border-stone-800 rounded-xl p-3.5">
              <p className="text-xs text-stone-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-stone-400" /> Tayang
              </p>
              <p className="mt-1 text-sm font-semibold text-[#F5F0E6] truncate">
                {anime.year || anime.aired?.string || 'TBA'}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant={saved ? 'secondary' : 'primary'}
              size="lg"
              onClick={handleToggleWatchlist}
            >
              {saved ? (
                <>
                  <BookmarkCheck className="w-4 h-4" />
                  <span>Tersimpan di Watchlist</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-4 h-4" />
                  <span>Tambah ke Watchlist</span>
                </>
              )}
            </Button>

            {anime.trailer?.url && (
              <a href={anime.trailer.url} target="_blank" rel="noreferrer">
                <Button variant="outline" size="lg">
                  <PlayCircle className="w-4 h-4" />
                  <span>Tonton Trailer</span>
                </Button>
              </a>
            )}

            <a href={anime.url} target="_blank" rel="noreferrer">
              <Button variant="ghost" size="lg">
                <ExternalLink className="w-4 h-4" />
                <span>MyAnimeList</span>
              </Button>
            </a>
          </div>

          {/* Genres & Studios */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {anime.studios.map((s) => (
              <Badge key={s.mal_id} tone="emerald">
                Studio: {s.name}
              </Badge>
            ))}
            {anime.genres.map((g) => (
              <Badge key={g.mal_id} tone="neutral">
                {g.name}
              </Badge>
            ))}
          </div>

          {/* Synopsis */}
          <div className="space-y-2 pt-2 border-t border-stone-800">
            <h2 className="font-display text-lg font-bold text-[#F5F0E6]">
              Sinopsis
            </h2>
            <p className="text-sm text-stone-300 leading-relaxed whitespace-pre-line">
              {anime.synopsis || 'Sinopsis belum tersedia.'}
            </p>
          </div>
        </div>
      </section>

      {/* Characters Section */}
      {characters.length > 0 && (
        <section className="space-y-5 pt-4 border-t border-stone-800/80">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-[#F5F0E6]">
              Karakter Utama & Pendukung
            </h2>
            <span className="text-xs text-stone-400">
              Menampilkan {characters.length} karakter
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {characters.map((entry) => (
              <div
                key={entry.character.mal_id}
                className="bg-[#161412] border border-stone-800 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[3/4] bg-stone-900 overflow-hidden">
                  <img
                    src={
                      entry.character.images.webp?.image_url ||
                      entry.character.images.jpg.image_url
                    }
                    alt={entry.character.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 space-y-1">
                  <p className="text-sm font-semibold text-[#F5F0E6] line-clamp-1">
                    {entry.character.name}
                  </p>
                  <Badge
                    tone={entry.role === 'Main' ? 'gold' : 'neutral'}
                    className="text-[10px]"
                  >
                    {entry.role}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
