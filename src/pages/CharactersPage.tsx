import { useCallback, useEffect, useState } from 'react';
import { Heart, Search, Users, X } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SkeletonCard } from '../components/ui/SkeletonCard';
import { useDebounce } from '../hooks/useDebounce';
import { searchJoJoCharacters } from '../services/jikanService';
import type { JikanCharacterDetail } from '../types/jikan';

const QUICK_CHARACTER_QUERIES = [
  'Joestar',
  'Kujo',
  'Dio Brando',
  'Giorno',
  'Jolyne',
  'Bucciarati',
  'Kira Yoshikage',
  'Kishibe Rohan',
];

export function CharactersPage() {
  const [query, setQuery] = useState('Joestar');
  const [characters, setCharacters] = useState<JikanCharacterDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<JikanCharacterDetail | null>(null);

  const debouncedQuery = useDebounce(query, 450);

  const loadCharacters = useCallback(async (q: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await searchJoJoCharacters(q);
      setCharacters(res.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Gagal memuat daftar karakter.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCharacters(debouncedQuery);
  }, [debouncedQuery, loadCharacters]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="space-y-2">
        <Badge tone="crimson">
          <Users className="w-3.5 h-3.5" />
          <span>Ensiklopedia Karakter</span>
        </Badge>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F5F0E6]">
          Karakter &amp; Pengguna Stand
        </h1>
        <p className="text-sm text-stone-400 max-w-2xl">
          Cari karakter dari semesta JoJo&apos;s Bizarre Adventure dan lihat biografi singkatnya.
        </p>
      </div>

      {/* Search + Quick Chips */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama karakter..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#161412] border border-stone-800 rounded-lg text-sm text-[#F5F0E6] placeholder:text-stone-500 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {QUICK_CHARACTER_QUERIES.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setQuery(preset)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                query.toLowerCase() === preset.toLowerCase()
                  ? 'bg-[#D4AF37] text-[#0D0C0B] border-[#D4AF37]'
                  : 'bg-[#161412] text-stone-300 border-stone-800 hover:border-stone-600'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {error ? (
        <div className="rounded-xl bg-red-950/30 border border-red-900/60 p-6 text-center text-sm text-red-300">
          {error}
        </div>
      ) : loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : characters.length === 0 ? (
        <div className="rounded-xl bg-[#161412] border border-stone-800 p-10 text-center text-sm text-stone-400">
          Tidak ada karakter ditemukan untuk kata kunci &ldquo;{debouncedQuery}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {characters.map((char) => (
            <button
              key={char.mal_id}
              type="button"
              onClick={() => setSelected(char)}
              className="group text-left bg-[#161412] border border-stone-800 rounded-xl overflow-hidden flex flex-col hover:border-[#D4AF37]/70 transition-all cursor-pointer"
            >
              <div className="aspect-[3/4] bg-stone-900 overflow-hidden w-full">
                <img
                  src={char.images.jpg.image_url}
                  alt={char.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3 space-y-1.5 w-full">
                <p className="font-display text-sm font-bold text-[#F5F0E6] line-clamp-1 group-hover:text-[#D4AF37]">
                  {char.name}
                </p>
                <p className="text-xs text-stone-400 flex items-center gap-1">
                  <Heart className="w-3 h-3 text-[#C81D4E] fill-[#C81D4E]" />
                  <span>{char.favorites.toLocaleString('id-ID')}</span>
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Custom Modal for Character Bio (Zero external component library) */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#161412] border border-stone-700 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={selected.images.jpg.image_url}
                  alt={selected.name}
                  className="w-20 h-24 object-cover rounded-lg border border-stone-700 shrink-0"
                />
                <div>
                  <h2 className="font-display text-xl font-bold text-[#F5F0E6]">
                    {selected.name}
                  </h2>
                  {selected.name_kanji && (
                    <p className="text-xs text-stone-400 font-mono">
                      {selected.name_kanji}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <Badge tone="crimson">
                      <Heart className="w-3 h-3 fill-current" />
                      {selected.favorites.toLocaleString('id-ID')} Favorit
                    </Badge>
                    {selected.nicknames.slice(0, 2).map((nick) => (
                      <Badge key={nick} tone="neutral">
                        {nick}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-sm text-stone-300 leading-relaxed whitespace-pre-line border-t border-stone-800 pt-4">
              {selected.about || 'Biografi karakter belum tersedia di Jikan API.'}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <a href={selected.url} target="_blank" rel="noreferrer">
                <Button variant="outline" size="sm">
                  Lihat di MyAnimeList
                </Button>
              </a>
              <Button variant="primary" size="sm" onClick={() => setSelected(null)}>
                Tutup
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
