import type { ReactNode } from 'react';
import { LandingPage } from '@/components/LandingPage';

/** Blurred landing page behind the auth card. `blur` matches the Figma scrim per screen. */
export function AuthScreen({ children, blur = 'light' }: { children: ReactNode; blur?: 'light' | 'heavy' }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fafafa]">
      <div aria-hidden inert className="pointer-events-none absolute inset-0 overflow-hidden">
        <LandingPage />
      </div>
      <div className={`absolute inset-0 ${blur === 'heavy' ? 'bg-white/50 backdrop-blur-[9.3px]' : 'bg-white/80 backdrop-blur-[2px]'}`} />
      <main className="relative flex min-h-screen items-center justify-center px-4 py-6">{children}</main>
    </div>
  );
}