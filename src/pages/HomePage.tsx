import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertCircle, ArrowDown, RefreshCw, Search, Sparkles, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimeCard } from '../components/anime/AnimeCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SkeletonCard } from '../components/ui/SkeletonCard';
import { useDebounce } from '../hooks/useDebounce';
import { getJoJoAnimeList } from '../services/jikanService';
import type { JikanAnime } from '../types/jikan';

type TypeFilter = 'ALL' | 'TV' | 'OTHER';

interface JoJoPartHighlight {
  part: string;
  title: string;
  protagonist: string;
  year: string;
  image: string;
  searchKeyword: string;
}

const JOJO_PARTS: JoJoPartHighlight[] = [
  {
    part: 'Part 1',
    title: 'Phantom Blood',
    protagonist: 'Jonathan Joestar',
    year: '2012',
    image: '/images/part-1.jpg',
    searchKeyword: 'Phantom Blood',
  },
  {
    part: 'Part 2',
    title: 'Battle Tendency',
    protagonist: 'Joseph Joestar',
    year: '2012',
    image: '/images/part-2.jpg',
    searchKeyword: '2012',
  },
  {
    part: 'Part 3',
    title: 'Stardust Crusaders',
    protagonist: 'Jotaro Kujo',
    year: '2014',
    image: '/images/part-3.jpg',
    searchKeyword: 'Stardust Crusaders',
  },
  {
    part: 'Part 4',
    title: 'Diamond is Unbreakable',
    protagonist: 'Josuke Higashikata',
    year: '2016',
    image: '/images/part-4.jpg',
    searchKeyword: 'Diamond wa Kudakenai',
  },
  {
    part: 'Part 5',
    title: 'Golden Wind',
    protagonist: 'Giorno Giovanna',
    year: '2018',
    image: '/images/part-5.jpg',
    searchKeyword: 'Ougon no Kaze',
  },
  {
    part: 'Part 6',
    title: 'Stone Ocean',
    protagonist: 'Jolyne Cujoh',
    year: '2021',
    image: '/images/part-6.jpg',
    searchKeyword: 'Stone Ocean',
  },
];

export function HomePage() {
  const [animes, setAnimes] = useState<JikanAnime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('ALL');

  const debouncedSearch = useDebounce(searchTerm, 450);

  const fetchAnimes = useCallback(async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const results = await getJoJoAnimeList(query);
      setAnimes(results);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Gagal memuat daftar anime JoJo.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnimes(debouncedSearch);
  }, [debouncedSearch, fetchAnimes]);

  const filteredAnimes = useMemo(() => {
    if (typeFilter === 'ALL') return animes;
    if (typeFilter === 'TV') return animes.filter((a) => a.type === 'TV');
    return animes.filter((a) => a.type !== 'TV');
  }, [animes, typeFilter]);

  const handleSelectPart = (keyword: string) => {
    setSearchTerm(keyword);
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Editorial 2-Column Hero */}
      <section className="relative rounded-2xl bg-[#161412] border border-stone-800 overflow-hidden grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] items-center">
        <div className="p-6 sm:p-10 lg:p-12 space-y-5 z-10">
          <Badge tone="gold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chronicles of the Joestar Bloodline</span>
          </Badge>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F5F0E6] leading-tight">
            Arsip Lengkap{' '}
            <span className="text-[#D4AF37]">JoJo&apos;s Bizarre Adventure</span>
          </h1>
          <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-xl">
            Jelajahi setiap Part dari Phantom Blood hingga Stone Ocean, pelajari karakter ikonik,
            dan catat progres tontonanmu melalui Speedwagon Foundation Watchlist.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              variant="primary"
              size="lg"
              onClick={() =>
                document
                  .getElementById('catalog-section')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <span>Jelajahi Katalog</span>
              <ArrowDown className="w-4 h-4" />
            </Button>
            <Link to="/characters">
              <Button variant="outline" size="lg">
                <Users className="w-4 h-4" />
                <span>Ensiklopedia Karakter</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Portrait Key Visual Frame */}
        <div className="relative h-72 sm:h-80 lg:h-[420px] bg-[#112A46]/30 border-t lg:border-t-0 lg:border-l border-stone-800 overflow-hidden">
          <img
            src="/images/hero-jojo.png"
            alt="Joestar Bloodline Protagonists"
            className="w-full h-full object-cover object-bottom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161412] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#161412]/70 lg:via-transparent lg:to-transparent" />
        </div>
      </section>

      {/* Part 1 - 6 Legacy Showcase */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F5F0E6]">
              Garis Keturunan Joestar (Part 1–6)
            </h2>
            <p className="text-xs sm:text-sm text-stone-400">
              Klik salah satu Part di bawah untuk memfilter katalog anime secara langsung.
            </p>
          </div>
          {searchTerm && (
            <Button variant="ghost" size="sm" onClick={() => setSearchTerm('')}>
              Reset Filter
            </Button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {JOJO_PARTS.map((item) => (
            <button
              key={item.part}
              type="button"
              onClick={() => handleSelectPart(item.searchKeyword)}
              className="group text-left bg-[#161412] border border-stone-800 rounded-xl overflow-hidden hover:border-[#D4AF37]/70 transition-all cursor-pointer flex flex-col"
            >
              <div className="aspect-[3/4] relative overflow-hidden bg-stone-900 w-full">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0D0C0B] to-transparent" />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#0D0C0B]/85 border border-[#D4AF37]/40 text-[10px] font-bold text-[#E8CA64]">
                  {item.part}
                </span>
              </div>
              <div className="p-3 space-y-0.5">
                <p className="font-display text-xs font-bold text-[#F5F0E6] line-clamp-1 group-hover:text-[#D4AF37]">
                  {item.title}
                </p>
                <p className="text-[11px] text-stone-400 line-clamp-1">
                  {item.protagonist}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section
        id="catalog-section"
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-stone-800/70"
      >
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari part (misal: Stardust, Golden Wind, Stone Ocean)..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#161412] border border-stone-800 rounded-lg text-sm text-[#F5F0E6] placeholder:text-stone-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {(
            [
              { id: 'ALL', label: 'Semua' },
              { id: 'TV', label: 'TV Series' },
              { id: 'OTHER', label: 'OVA & Spin-Off' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTypeFilter(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                typeFilter === tab.id
                  ? 'bg-[#D4AF37] text-[#0D0C0B] border-[#D4AF37]'
                  : 'bg-[#161412] text-stone-300 border-stone-800 hover:border-stone-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Content Grid */}
      {error ? (
        <div className="rounded-xl bg-red-950/30 border border-red-900/60 p-8 text-center space-y-4">
          <AlertCircle className="w-8 h-8 text-red-400 mx-auto" />
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[#F5F0E6]">
              Gagal Mengambil Data
            </h2>
            <p className="text-sm text-stone-300">{error}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => fetchAnimes(debouncedSearch)}
          >
            <RefreshCw className="w-4 h-4" />
            <span>Coba Lagi</span>
          </Button>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      ) : filteredAnimes.length === 0 ? (
        <div className="rounded-xl bg-[#161412] border border-stone-800 p-12 text-center space-y-2">
          <p className="font-display text-lg font-semibold text-[#F5F0E6]">
            Entri tidak ditemukan
          </p>
          <p className="text-sm text-stone-400">
            Coba kata kunci lain atau ubah filter tipe tayangan.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAnimes.map((anime) => (
            <AnimeCard key={anime.mal_id} anime={anime} />
          ))}
        </div>
      )}
    </div>
  );
}
