/* eslint-disable @next/next/no-img-element */
import type { InputHTMLAttributes, ReactNode } from 'react';
import { ASSETS } from '@/lib/assets';

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  children?: ReactNode; // extra content under the field (e.g. username suggestions)
};

export function ProfileField({ label, error, children, id, className = '', ...rest }: Props) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <label htmlFor={id} className="font-helper text-[13px] font-medium text-ink-2">
        {label}
      </label>
      <input
        id={id}
        {...rest}
        aria-invalid={error ? true : undefined}
        className={`h-14 w-full rounded-ds-sm bg-surface-raised px-4 font-helper text-body text-ink outline-none placeholder:text-ink-3
          ${
            error
              ? 'border-[1.5px] border-danger'
              : 'border border-line hover:border-[#c9c7cf] focus:border-action-primary focus:ring-1 focus:ring-action-primary'
          } ${className}`}
      />
      {error && (
        <p role="alert" className="flex items-center gap-1.5 font-helper text-xs text-danger">
          <img className="size-3.5 shrink-0" src={ASSETS.iconWarning} alt="" />
          {error}
        </p>
      )}
      {children}
    </div>
  );
}