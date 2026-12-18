import type { Metadata } from 'next';
import { Inter, Figtree, DM_Sans, Urbanist } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
// @ts-expect-error Next.js processes this global stylesheet at build time.
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' });
const urbanist = Urbanist({ subsets: ['latin'], variable: '--font-urbanist' });

export const metadata: Metadata = {
  title: 'Creators.app',
  description: 'Creators.app — sign in or sign up',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${inter.variable} ${figtree.variable} ${dmSans.variable} ${urbanist.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}