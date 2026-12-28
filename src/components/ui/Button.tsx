import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex cursor-pointer items-center justify-center gap-2 font-semibold transition-colors ' +
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-ring focus-visible:ring-offset-2 ' +
  'disabled:cursor-not-allowed disabled:opacity-50';

// Colors come from the sage variables in globals.css (--sage-deep, --sage-on-deep, ...).
const variants: Record<Variant, string> = {
  primary: 'bg-sage-deep text-sage-on-deep hover:bg-sage-deep-hover',
  secondary:
    'border border-sage-deep bg-transparent text-sage-deep hover:bg-sage-cell',
};

const sizes: Record<Size, string> = {
  sm: 'rounded-md px-4 py-2 text-sm',
  md: 'rounded-md px-5 py-2.5 text-sm',
  lg: 'rounded-xl px-8 py-3.5 text-base shadow-sm',
};

export function buttonClasses(variant: Variant = 'primary', size: Size = 'sm', extra = ''): string {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export default function Button({ variant = 'primary', size = 'sm', className = '', type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}
