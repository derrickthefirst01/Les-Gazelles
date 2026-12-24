import { AlertTriangle, Loader2 } from 'lucide-react';
import Button from '../ui/Button';

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  busy = false,
  onCancel,
  onConfirm,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center bg-deep/70 p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busy) onCancel();
      }}
    >
      <div className="w-full max-w-sm rounded-[22px] bg-white p-6 shadow-lift">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-red-50 text-red-600">
          <AlertTriangle size={20} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h2 className="mt-4 font-display text-xl text-navy">{title}</h2>
        <p className="mt-2 text-[13px] leading-6 text-ink/55">{message}</p>
        <div className="mt-6 flex justify-end gap-2.5">
          <Button type="button" variant="ghost" size="sm" onClick={onCancel} disabled={busy}>
            Cancel
          </Button>
          <Button type="button" variant="danger" size="sm" onClick={onConfirm} disabled={busy}>
            {busy ? (
              <>
                <Loader2 size={13} className="animate-spin" aria-hidden="true" />
                Deleting…
              </>
            ) : (
              confirmLabel
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
