
import { ASSETS } from '@/lib/assets';

export function BackRow({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex items-center">
      <button type="button" aria-label="Back" className="flex size-4" onClick={onBack}>
        <img className="size-4" src={ASSETS.iconArrowLeft} alt="" />
      </button>
    </div>
  );
}

export function EmailChip({ email, onEdit }: { email: string; onEdit: () => void }) {
  return (
    <div className="flex h-14 w-full items-center justify-between rounded-ds-sm bg-surface-base px-4">
      <span className="truncate">{email}</span>
      <button type="button" className="font-semibold text-action-primary" onClick={onEdit}>
        Edit
      </button>
    </div>
  );
}