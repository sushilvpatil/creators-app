'use client';
import { useRef } from 'react';

type Props = {
  value: string[];
  onChange: (next: string[]) => void;
  error?: boolean;
};

export function OtpInput({ value, onChange, error = false }: Props) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const last = value.length - 1;
  const focus = (i: number) => refs.current[Math.max(0, Math.min(last, i))]?.focus();

  function setDigit(i: number, d: string) {
    const next = [...value];
    next[i] = d;
    onChange(next);
  }

  return (
    <div className="flex w-full items-start justify-between" role="group" aria-label="Verification code">
      {value.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={digit}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          maxLength={1}
          aria-label={`Digit ${i + 1}`}
          aria-invalid={error || undefined}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            const d = e.target.value.replace(/\D/g, '').slice(-1);
            setDigit(i, d);
            if (d) focus(i + 1);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && !value[i] && i > 0) {
              e.preventDefault();
              setDigit(i - 1, '');
              focus(i - 1);
            }
            if (e.key === 'ArrowLeft') focus(i - 1);
            if (e.key === 'ArrowRight') focus(i + 1);
          }}
          onPaste={(e) => {
            e.preventDefault();
            const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, value.length);
            if (!text) return;
            onChange(value.map((_, k) => text[k] ?? ''));
            focus(text.length >= value.length ? last : text.length);
          }}
          className={`size-14 rounded-ds-sm bg-surface-raised text-center font-helper text-xl font-medium outline-none
            ${
              error
                ? 'border-[1.5px] border-danger text-danger focus:ring-1 focus:ring-danger'
                : 'border border-line text-ink focus:border-action-primary focus:ring-1 focus:ring-action-primary'
            }`}
        />
      ))}
    </div>
  );
}