import { useEffect, useMemo, useState } from 'react';
import { Search, Sparkles, User, X, Zap } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { JOJO_STANDS, type JoJoStand, type StandAlignment, type StandGrade } from '../data/jojoStands';

type PartFilter = 'ALL' | 'Part 3' | 'Part 4' | 'Part 5' | 'Part 6' | 'Part 7';
type AlignmentFilter = 'ALL' | StandAlignment;

const GRADE_PERCENT: Record<StandGrade, number> = {
  '∞': 100,
  A: 92,
  B: 75,
  C: 58,
  D: 40,
  E: 22,
  '?': 50,
};

const STAT_LABELS: Array<{ key: keyof JoJoStand['stats']; label: string }> = [
  { key: 'power', label: 'Destructive Power' },
  { key: 'speed', label: 'Speed' },
  { key: 'range', label: 'Range' },
  { key: 'stamina', label: 'Persistence' },
  { key: 'precision', label: 'Precision' },
  { key: 'potential', label: 'Dev. Potential' },
];

export function StandsPage() {
  const [query, setQuery] = useState('');
  const [partFilter, setPartFilter] = useState<PartFilter>('ALL');
  const [alignmentFilter, setAlignmentFilter] = useState<AlignmentFilter>('ALL');
  const [selected, setSelected] = useState<JoJoStand | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const filteredStands = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOJO_STANDS.filter((stand) => {
      const matchPart = partFilter === 'ALL' || stand.part === partFilter;
      const matchAlignment =
        alignmentFilter === 'ALL' || stand.alignment === alignmentFilter;
      const matchQuery =
        !q ||
        stand.name.toLowerCase().includes(q) ||
        stand.user.toLowerCase().includes(q) ||
        stand.ability.toLowerCase().includes(q);
      return matchPart && matchAlignment && matchQuery;
    });
  }, [query, partFilter, alignmentFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="space-y-2">
        <Badge tone="gold">
          <Zap className="w-3.5 h-3.5" />
          <span>Manifestasi Jiwa</span>
        </Badge>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F5F0E6]">
          Ensiklopedia Stand (Part 3–7)
        </h1>
        <p className="text-sm text-stone-400 max-w-2xl">
          Jelajahi daftar Stand ikonik, penggunanya, kemampuan khusus, serta parameter statistik (A–E).
        </p>
      </div>

      {/* Search + Part Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari Stand, pengguna, atau kemampuan..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#161412] border border-stone-800 rounded-lg text-sm text-[#F5F0E6] placeholder:text-stone-500 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['ALL', 'Ally', 'Enemy'] as const).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setAlignmentFilter(role)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                alignmentFilter === role
                  ? 'bg-[#C81D4E] text-[#F5F0E6] border-[#C81D4E]'
                  : 'bg-[#161412] text-stone-300 border-stone-800 hover:border-stone-600'
              }`}
            >
              {role === 'ALL' ? 'Semua Sisi' : role === 'Ally' ? 'Sekutu' : 'Musuh'}
            </button>
          ))}

          <span className="hidden sm:inline-block text-stone-700 mx-1">|</span>

          {(['ALL', 'Part 3', 'Part 4', 'Part 5', 'Part 6', 'Part 7'] as const).map((part) => (
            <button
              key={part}
              type="button"
              onClick={() => setPartFilter(part)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                partFilter === part
                  ? 'bg-[#D4AF37] text-[#0D0C0B] border-[#D4AF37]'
                  : 'bg-[#161412] text-stone-300 border-stone-800 hover:border-stone-600'
              }`}
            >
              {part === 'ALL' ? 'Semua Part' : part}
            </button>
          ))}
        </div>
      </div>

      {/* Stands Grid */}
      {filteredStands.length === 0 ? (
        <div className="rounded-xl bg-[#161412] border border-stone-800 p-10 text-center text-sm text-stone-400">
          Tidak ada Stand yang cocok dengan pencarian &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredStands.map((stand) => (
            <button
              key={stand.id}
              type="button"
              onClick={() => setSelected(stand)}
              className="group text-left bg-[#161412] border border-stone-800 rounded-xl p-5 space-y-4 hover:border-[#D4AF37]/70 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#F5F0E6] group-hover:text-[#D4AF37] transition-colors">
                      {stand.name}
                    </h2>
                    <p className="text-xs text-stone-500 font-mono">
                      {stand.japaneseName}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <Badge tone="gold">{stand.part}</Badge>
                    <Badge tone={stand.alignment === 'Ally' ? 'emerald' : 'crimson'}>
                      {stand.alignment === 'Ally' ? 'Sekutu' : 'Musuh'}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 text-stone-300 font-medium">
                    <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {stand.user}
                  </span>
                  <span className="text-stone-600">•</span>
                  <span className="text-stone-400">{stand.type}</span>
                </div>

                <p className="text-xs text-stone-300 leading-relaxed line-clamp-3">
                  {stand.ability}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-stone-400">PWR:</span>
                  <span className="text-[#E8CA64] font-bold">{stand.stats.power}</span>
                  <span className="text-stone-600">|</span>
                  <span className="text-stone-400">SPD:</span>
                  <span className="text-[#E8CA64] font-bold">{stand.stats.speed}</span>
                  <span className="text-stone-600">|</span>
                  <span className="text-stone-400">RNG:</span>
                  <span className="text-[#E8CA64] font-bold">{stand.stats.range}</span>
                </div>
                <span className="text-[#D4AF37] font-semibold group-hover:underline">
                  Statistik →
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Stand Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#161412] border border-stone-700 rounded-2xl max-w-xl w-full p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge tone="gold">{selected.part}</Badge>
                  <Badge tone="crimson">{selected.type}</Badge>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[#F5F0E6]">
                  {selected.name}
                </h2>
                <p className="text-xs text-stone-400 font-mono">
                  {selected.japaneseName} • User: {selected.user}
                </p>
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

            {selected.battleCry && (
              <div className="px-3.5 py-2 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-xs font-display text-[#E8CA64] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>Stand Cry: &ldquo;{selected.battleCry}&rdquo;</span>
              </div>
            )}

            <p className="text-sm text-stone-300 leading-relaxed">
              {selected.ability}
            </p>

            {/* Stand Parameters */}
            <div className="space-y-2.5 pt-3 border-t border-stone-800">
              <h3 className="text-xs uppercase tracking-wider text-stone-400 font-semibold">
                Stand Parameters
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {STAT_LABELS.map(({ key, label }) => {
                  const grade = selected.stats[key];
                  return (
                    <div key={key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-stone-300">{label}</span>
                        <span className="font-mono font-bold text-[#E8CA64]">
                          {grade}
                        </span>
                      </div>
                      <div className="h-1.5 bg-stone-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#D4AF37] rounded-full"
                          style={{ width: `${GRADE_PERCENT[grade]}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end pt-2">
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
