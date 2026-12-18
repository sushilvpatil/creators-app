/* eslint-disable @next/next/no-img-element */
'use client';
import { useEffect, useRef, useState } from 'react';
import { ASSETS } from '@/lib/assets';
import { Ico } from '@/components/website/Ico';

const BOX = 376; // preview square
const RING = 280; // visible circle
const OUT = 512; // exported size
const R = RING / 2;
const OFFSET = (BOX - RING) / 2;

type Props = {
  src: string;
  onCancel: () => void;
  /** Resolve true when the upload succeeded (parent closes the modal), false to show "Upload failed". */
  onSave: (dataUrl: string) => Promise<boolean>;
};
type Status = 'idle' | 'saving' | 'failed';

export function CropPhotoModal({ src, onCancel, onSave }: Props) {
  const imgRef = useRef<HTMLImageElement>(null);
  const drag = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);
  const lastData = useRef('');
  const [nat, setNat] = useState<{ w: number; h: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [status, setStatus] = useState<Status>('idle');
  const [hasFailed, setHasFailed] = useState(false);

  const base = nat ? Math.max(RING / nat.w, RING / nat.h) : 1;
  const scale = base * zoom;
  const w = nat ? nat.w * scale : 0;
  const h = nat ? nat.h * scale : 0;
  const maxX = Math.max(0, w / 2 - R);
  const maxY = Math.max(0, h / 2 - R);
  const shown = {
    x: Math.min(Math.max(pos.x, -maxX), maxX),
    y: Math.min(Math.max(pos.y, -maxY), maxY),
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && status !== 'saving' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel, status]);

  async function submit(dataUrl: string) {
    setStatus('saving');
    const ok = await onSave(dataUrl);
    if (!ok) {
      setHasFailed(true);
      setStatus('failed');
    }
  }

  function save() {
    const img = imgRef.current;
    if (!img || !nat) return;
    const canvas = document.createElement('canvas');
    canvas.width = OUT;
    canvas.height = OUT;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const left = BOX / 2 + shown.x - w / 2;
    const top = BOX / 2 + shown.y - h / 2;
    ctx.drawImage(img, (OFFSET - left) / scale, (OFFSET - top) / scale, RING / scale, RING / scale, 0, 0, OUT, OUT);
    lastData.current = canvas.toDataURL('image/jpeg', 0.9);
    void submit(lastData.current);
  }

  const showFailed = status === 'failed' || (status === 'saving' && hasFailed);
  const saving = status === 'saving';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white/17 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={showFailed ? 'Upload failed' : 'Crop your photo'}
    >
      <div className="flex w-[440px] max-w-full flex-col items-center gap-5 rounded-[20px] bg-surface-raised p-8 shadow-elev-modal">
        {showFailed ? (
          <>
            <h2 className="font-helper text-[22px] font-bold leading-normal text-ink">Upload failed</h2>
            <p className="font-helper text-[13px] leading-normal text-ink-2">Check your connection and try again.</p>
            <div className="flex size-[376px] max-w-full flex-col items-center justify-center gap-3 rounded-xl bg-surface-base">
              <span className="flex size-14 items-center justify-center rounded-full bg-white text-ink">
                <Ico n={"warning" as any} size={24} />
              </span>
              <span className="font-helper text-sm font-medium leading-normal text-ink">Upload failed</span>
            </div>
            <div className="flex w-full items-center gap-3">
              <button
                type="button"
                onClick={onCancel}
                disabled={saving}
                className="flex-1 py-3.5 text-center font-helper text-sm font-medium leading-normal text-ink-2 hover:text-ink disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => submit(lastData.current)}
                disabled={saving}
                className="flex h-12 flex-1 items-center justify-center rounded-ds-sm bg-action-primary px-6 py-2 font-helper text-body font-medium text-white hover:bg-action-primary-hover disabled:opacity-60"
              >
                {saving ? 'Trying…' : 'Try Again'}
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="font-helper text-[22px] font-bold leading-normal text-ink">Crop your photo</h2>
            <p className="w-[376px] max-w-full text-center font-helper text-[13px] leading-normal text-ink-2">
              For best results, use a PNG or JPG image at least 300 × 300px.
            </p>

            <div
              className="relative size-[376px] shrink-0 cursor-grab touch-none select-none overflow-hidden rounded-xl bg-[#f2f2f5] active:cursor-grabbing"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = { px: e.clientX, py: e.clientY, ox: shown.x, oy: shown.y };
              }}
              onPointerMove={(e) => {
                const d = drag.current;
                if (d) setPos({ x: d.ox + e.clientX - d.px, y: d.oy + e.clientY - d.py });
              }}
              onPointerUp={() => {
                drag.current = null;
                setPos(shown);
              }}
            >
              <img
                ref={imgRef}
                src={src}
                alt=""
                draggable={false}
                onLoad={(e) => setNat({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
                className="absolute max-w-none"
                style={{
                  width: w || undefined,
                  height: h || undefined,
                  left: BOX / 2 + shown.x - w / 2,
                  top: BOX / 2 + shown.y - h / 2,
                  visibility: nat ? 'visible' : 'hidden',
                }}
              />
              <div
                className="pointer-events-none absolute rounded-full border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]"
                style={{ left: OFFSET, top: OFFSET, width: RING, height: RING }}
              />
            </div>

            <div className="flex h-5 w-full items-center gap-3.5">
              <img className="size-4 shrink-0" src={ASSETS.iconImage} alt="" />
              <input
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                aria-label="Zoom"
                className="h-1 flex-1 cursor-pointer accent-action-primary"
              />
              <img className="size-5 shrink-0" src={ASSETS.iconImage} alt="" />
            </div>

            <div className="flex w-full items-center gap-3">
              <button
                type="button"
                onClick={onCancel}
                disabled={saving}
                className="flex-1 py-3.5 text-center font-helper text-sm font-medium leading-normal text-ink-2 hover:text-ink disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={save}
                disabled={!nat || saving}
                className="flex h-12 flex-1 items-center justify-center rounded-ds-sm bg-action-primary px-6 py-2 font-helper text-body font-medium text-white hover:bg-action-primary-hover disabled:opacity-60"
              >
                {saving ? 'Saving…' : 'Save Photo'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}