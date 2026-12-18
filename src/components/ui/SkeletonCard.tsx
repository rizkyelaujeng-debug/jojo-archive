export function SkeletonCard() {
  return (
    <div className="bg-[#161412] border border-stone-800/80 rounded-xl overflow-hidden animate-pulse">
      <div className="aspect-[3/4] bg-stone-800/70" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-stone-800 rounded w-3/4" />
        <div className="h-3 bg-stone-800/70 rounded w-1/2" />
        <div className="flex justify-between pt-2">
          <div className="h-6 bg-stone-800 rounded w-16" />
          <div className="h-6 bg-stone-800 rounded w-20" />
        </div>
      </div>
    </div>
  );
}
