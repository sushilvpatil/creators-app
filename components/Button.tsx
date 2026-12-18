import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'social';
  /** Profile screens use Inter Medium for button labels; auth screens use Geist SemiBold. */
  inter?: boolean;
};

const base =
  'flex h-12 w-full items-center justify-center gap-2.5 whitespace-nowrap px-6 py-2 text-body transition-colors';
const variants = {
  primary:
    'rounded-ds-sm bg-action-primary text-white hover:bg-action-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-primary disabled:cursor-not-allowed disabled:bg-disabled-bg disabled:text-disabled-fg',
  social:
    'rounded-ds-md border border-line bg-action-secondary text-ink hover:bg-[#f3f3ef]',
};

export function Button({ variant = 'primary', inter = false, className = '', ...rest }: Props) {
  return (
    <button
      {...rest}
      className={`${base} ${inter ? 'font-helper font-medium' : 'font-semibold'} ${variants[variant]} ${className}`}
    />
  );
}