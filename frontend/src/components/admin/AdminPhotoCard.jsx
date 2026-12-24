import {
  CalendarDays,
  Eye,
  EyeOff,
  ImageUp,
  Loader2,
  Pencil,
  Trash2,
} from 'lucide-react';
import DemoBadge from '../ui/DemoBadge';
import { formatPhotoDate } from '../../lib/photos';

const ACTION =
  'inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.08em] text-navy/55 transition hover:bg-navy/5 hover:text-navy disabled:opacity-40';

export default function AdminPhotoCard({
  photo,
  onEdit,
  onTogglePublish,
  onReplace,
  onDelete,
  busy,
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-card">
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        <img
          src={photo.image.w800}
          alt={photo.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] ring-1 ${
              photo.isPublished
                ? 'bg-navy/90 text-white ring-white/20'
                : 'bg-gold/90 text-navy ring-white/20'
            }`}
          >
            <span className="h-1 w-1 rounded-full bg-current" aria-hidden="true" />
            {photo.isPublished ? 'Published' : 'Draft'}
          </span>
        </div>
        {photo.isDemo ? (
          <div className="absolute right-3 top-3">
            <DemoBadge />
          </div>
        ) : null}

        <div className="absolute inset-x-0 bottom-0 flex justify-end gap-1.5 bg-gradient-to-t from-deep/75 to-transparent p-3">
          <button
            type="button"
            onClick={onEdit}
            className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/30"
            aria-label={`Edit ${photo.title}`}
          >
            <Pencil size={13} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onReplace}
            disabled={busy}
            className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/30 disabled:opacity-50"
            aria-label={`Replace photo for ${photo.title}`}
          >
            {busy ? (
              <Loader2 size={13} className="animate-spin" aria-hidden="true" />
            ) : (
              <ImageUp size={13} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between gap-3 text-[9px] font-bold uppercase tracking-[0.12em] text-ink/35">
          <span className="truncate text-royal">{photo.category}</span>
          <span className="inline-flex shrink-0 items-center gap-1">
            <CalendarDays size={10} aria-hidden="true" />
            {formatPhotoDate(photo.publishedAt)}
          </span>
        </div>
        <h3 className="mt-2 line-clamp-2 font-display text-[17px] leading-snug text-navy">
          {photo.title}
        </h3>
        {photo.caption ? (
          <p className="mt-1.5 line-clamp-2 text-[11px] leading-5 text-ink/45">{photo.caption}</p>
        ) : (
          <p className="mt-1.5 text-[11px] italic leading-5 text-ink/25">No caption added</p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-1 border-t border-navy/8 pt-3">
          <button type="button" onClick={onEdit} className={ACTION}>
            <Pencil size={11} aria-hidden="true" />
            Edit
          </button>
          <button
            type="button"
            onClick={onTogglePublish}
            disabled={busy}
            className={ACTION}
          >
            {photo.isPublished ? (
              <EyeOff size={11} aria-hidden="true" />
            ) : (
              <Eye size={11} aria-hidden="true" />
            )}
            {photo.isPublished ? 'Unpublish' : 'Publish'}
          </button>
          <button
            type="button"
            onClick={onReplace}
            disabled={busy}
            className={ACTION}
          >
            <ImageUp size={11} aria-hidden="true" />
            Replace
          </button>
          <button
            type="button"
            onClick={onDelete}
            className={`${ACTION} ml-auto text-red-500 hover:bg-red-50 hover:text-red-700`}
          >
            <Trash2 size={11} aria-hidden="true" />
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
