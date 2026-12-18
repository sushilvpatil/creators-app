import type { ReactNode } from 'react';

export function AuthCard({ children, padded = false }: { children: ReactNode; padded?: boolean }) {
  return (
    <div
      className={`w-[560px] max-w-full overflow-clip rounded-ds-xl border border-line bg-surface-raised shadow-elev-md ${
        padded ? 'flex flex-col gap-6 p-6 sm:p-12' : ''
      }`}
    >
      {children}
    </div>
  );
}
