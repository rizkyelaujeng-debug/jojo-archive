import type { ReactNode } from 'react';

type BadgeTone = 'gold' | 'crimson' | 'emerald' | 'neutral';

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  gold: 'bg-[#D4AF37]/15 text-[#E8CA64] border-[#D4AF37]/30',
  crimson: 'bg-[#C81D4E]/15 text-[#F26B91] border-[#C81D4E]/30',
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  neutral: 'bg-stone-800/80 text-stone-300 border-stone-700',
};

export function Badge({ tone = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-full border ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
