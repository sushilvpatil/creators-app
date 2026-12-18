/* eslint-disable @next/next/no-img-element */
'use client';
import { useRef } from 'react';
import { ASSETS } from '@/lib/assets';

type Props = { src?: string; error?: boolean; onPick: (file: File) => void };

export function AvatarUpload({ src, error = false, onPick }: Props) {
  const input = useRef<HTMLInputElement>(null);

  return (
    <div className="relative size-[90px] shrink-0">
      <button
        type="button"
        aria-label="Upload profile photo"
        onClick={() => input.current?.click()}
        className={`flex size-[90px] items-center justify-center overflow-hidden rounded-full bg-[#d9d9d9] ${
          error ? 'border-2 border-error-border' : ''
        }`}
      >
        {src ? (
          <img className="size-full object-cover" src={src} alt="Your profile photo" />
        ) : (
          <img className="size-[45px]" src={ASSETS.iconUser} alt="" />
        )}
      </button>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 flex size-[22px] items-center justify-center rounded-full bg-ink text-sm font-bold leading-none text-white"
      >
        +
      </span>
      <input
        ref={input}
        type="file"
        accept="image/png,image/jpeg"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onPick(file);
          e.target.value = '';
        }}
      />
    </div>
  );
}