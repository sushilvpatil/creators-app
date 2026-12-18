'use client';
import { COLOR_OPTIONS, FONT_OPTIONS, type ColorId, type FontId } from '@/lib/site';

type Props = { color: ColorId; font: FontId; onColor: (c: ColorId) => void; onFont: (f: FontId) => void };

export function CustomizePanel({ color, font, onColor, onFont }: Props) {
  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-line bg-surface-raised p-7 font-helper shadow-elev-card">
      <h2 className="text-xl font-bold leading-normal text-ink">Make it yours</h2>
      <p className="text-[13px] leading-normal text-ink-2">Pick a look for your site. You can change this anytime.</p>

      <p className="text-[13px] font-medium leading-normal text-ink-2">Color</p>
      <div role="radiogroup" aria-label="Color" className="flex gap-4">
        {COLOR_OPTIONS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={color === c.id}
            onClick={() => onColor(c.id)}
            className="flex flex-col items-center gap-1.5"
          >
            <span
              className={`flex size-12 items-center justify-center rounded-full border-2 ${
                color === c.id ? 'border-[#17171c]' : 'border-transparent'
              }`}
            >
              <span className="size-9 rounded-full" style={{ background: c.hex }} />
            </span>
            <span className="text-[11px] leading-normal text-ink-3">{c.label}</span>
          </button>
        ))}
      </div>

      <p className="text-[13px] font-medium leading-normal text-ink-2">Font</p>
      <div role="radiogroup" aria-label="Font" className="flex w-full flex-col gap-2.5">
        {FONT_OPTIONS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="radio"
            aria-checked={font === f.id}
            onClick={() => onFont(f.id)}
            className={`flex w-full items-center gap-3 rounded-[10px] bg-surface-base px-3.5 py-2.5 text-ink ${
              font === f.id ? 'border-[1.5px] border-[#17171c]' : 'border border-line'
            }`}
          >
            <span className="text-lg leading-normal" style={{ fontFamily: f.css }}>Aa</span>
            <span className="text-[13px] leading-normal">{f.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}