    const PATHS = {
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z',
  play: 'M8 5v14l11-7z',
  pin: 'M9 3h6l-1 6 3 3H7l3-3-1-6zM12 12v8',
  video: 'M3 7h13v10H3zM16 10l5-3v10l-5-3',
  check: 'M4 12l4 4 12-12',
  caret: 'M6 9l6 6 6-6',
  sparkle: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  send: 'M3 11 21 3l-8 18-2-7z',
  card: 'M3 6h18v12H3zM3 10h18',
  link: 'M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1',
  image: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',
} as const;

export type IcoName = keyof typeof PATHS;

export function Ico({ n, size = 12, fill = false, className = '' }: { n: IcoName; size?: number; fill?: boolean; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden
    >
      <path d={PATHS[n]} />
    </svg>
  );
}