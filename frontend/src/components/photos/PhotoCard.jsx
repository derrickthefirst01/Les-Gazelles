import { ArrowUpRight } from 'lucide-react';
import ResponsiveImage from '../ui/ResponsiveImage';
import DemoBadge from '../ui/DemoBadge';
import { formatPhotoDate } from '../../lib/photos';

export default function PhotoCard({ photo, onOpen, sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw', priority = false }) {
  return (
    <button
      type="button"
      onClick={() => onOpen?.(photo)}
      className="group relative block h-full w-full overflow-hidden rounded-[20px] bg-navy text-left shadow-card ring-1 ring-navy/5 transition-all duration-500 hover:shadow-lift focus-visible:ring-4 focus-visible:ring-gold/60"
      aria-label={`View photo: ${photo.title}`}
    >
      <ResponsiveImage
        image={photo.image}
        alt={photo.title}
        sizes={sizes}
        priority={priority}
        className="h-full w-full"
        imgClassName="transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
      />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep via-deep/25 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95"
        aria-hidden="true"
      />

      <div className="absolute left-3 top-3 flex flex-wrap gap-2">
        {photo.isDemo ? <DemoBadge /> : null}
      </div>

      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy/50 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-white/80 ring-1 ring-white/15 backdrop-blur-md">
        {photo.category}
      </span>

      <span className="absolute right-4 top-12 grid h-8 w-8 translate-y-1 place-items-center rounded-full bg-white/10 text-white opacity-0 ring-1 ring-white/20 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gold">
          {formatPhotoDate(photo.publishedAt)}
        </p>
        <p className="mt-1.5 line-clamp-2 font-display text-lg leading-snug text-white">
          {photo.title}
        </p>
      </div>
    </button>
  );
}
