
import type { InputHTMLAttributes, ReactNode } from 'react';
import { ASSETS } from '@/lib/assets';

type Props = InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
  hint?: string;
  trailing?: ReactNode;
};

export function TextField({ error, hint, trailing, className = '', ...rest }: Props) {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="relative w-full">
        <input
          {...rest}
          aria-invalid={error ? true : undefined}
          className={`h-14 w-full rounded-ds-sm border border-line bg-surface-raised px-4 text-body text-ink outline-none
            placeholder:text-ink-3 hover:border-[#c9c7cf]
            focus:border-action-primary focus:ring-1 focus:ring-action-primary
            aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger
            ${trailing ? 'pr-12' : ''} ${className}`}
        />
        {trailing && <span className="absolute right-4 top-[18px] flex size-5">{trailing}</span>}
      </div>

      {error ? (
        <p role="alert" className="flex items-center gap-1.5 font-helper text-xs text-danger">
          <img className="size-3.5 shrink-0" src={ASSETS.iconWarning} alt="" />
          {error}
        </p>
      ) : hint ? (
        <p className="font-helper text-xs text-ink-3">{hint}</p>
      ) : null}
    </div>
  );
}