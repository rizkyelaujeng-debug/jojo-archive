export function Footer() {
  return (
    <footer className="border-t border-stone-800/80 bg-[#0D0C0B] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-[#D4AF37] tracking-wider">
            JOESTAR ARCHIVE
          </span>
          <span className="text-stone-600">•</span>
          <span>Final Submission Frontend HammerCode</span>
        </div>
        <p className="text-center sm:text-right">
          Data anime & karakter bersumber dari{' '}
          <a
            href="https://jikan.moe/"
            target="_blank"
            rel="noreferrer"
            className="text-stone-300 underline decoration-stone-700 hover:text-[#D4AF37]"
          >
            Jikan API v4
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
