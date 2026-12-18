import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#D4AF37] text-[#0D0C0B] hover:bg-[#E2C258] font-semibold border border-[#D4AF37]',
  secondary:
    'bg-[#C81D4E] text-[#F5F0E6] hover:bg-[#DC265A] font-semibold border border-[#C81D4E]',
  outline:
    'bg-transparent text-[#F5F0E6] border border-stone-700 hover:border-[#D4AF37] hover:text-[#D4AF37]',
  danger:
    'bg-red-950/60 text-red-300 border border-red-800/70 hover:bg-red-900/70 hover:text-white',
  ghost:
    'bg-transparent text-stone-300 hover:bg-stone-800/70 hover:text-[#F5F0E6] border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-md',
  md: 'px-4 py-2 text-sm rounded-lg',
  lg: 'px-5 py-2.5 text-sm rounded-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
