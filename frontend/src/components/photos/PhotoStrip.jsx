import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePhotoLibrary } from '../../hooks/usePhotoLibrary';
import ResponsiveImage from '../ui/ResponsiveImage';
import DemoBadge from '../ui/DemoBadge';
import PhotoSkeleton from './PhotoSkeleton';
import Lightbox from './Lightbox';
import Reveal from '../ui/Reveal';

export default function PhotoStrip({
  eyebrow = 'From the school',
  title = 'A look inside school life.',
  category,
  limit = 6,
  className = 'bg-white',
}) {
  const { photos, status } = usePhotoLibrary();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visible = useMemo(() => {
    const pool = category ? photos.filter((photo) => photo.category === category) : photos;
    const source = pool.length >= 3 ? pool : photos;
    return source.slice(0, limit);
  }, [photos, category, limit]);

  if (status === 'ready' && photos.length === 0) return null;

  return (
    <section className={`py-16 lg:py-20 ${className}`}>
      <div className="container-wide">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow eyebrow-line text-royal">{eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-navy sm:text-4xl">{title}</h2>
          </div>
          <a
            href="/gallery/"
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-navy/55 transition hover:text-navy"
          >
            View the full gallery
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {status === 'loading'
            ? Array.from({ length: limit }).map((_, index) => (
                <PhotoSkeleton key={index} className="aspect-[4/3]" />
              ))
            : null}

          {visible.map((photo, index) => (
            <Reveal key={photo.id} delay={index * 0.04}>
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative block w-full overflow-hidden rounded-2xl bg-navy/10 text-left"
                aria-label={`View photo: ${photo.title}`}
              >
                <ResponsiveImage
                  image={photo.image}
                  alt={photo.title}
                  sizes="(min-width: 1024px) 30vw, 50vw"
                  className="aspect-[4/3] w-full"
                  imgClassName="grayscale transition-all duration-[900ms] ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
                <span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="absolute inset-x-4 bottom-3.5">
                  <span className="block text-[8px] font-bold uppercase tracking-[0.16em] text-gold">
                    {photo.category}
                  </span>
                  <span className="mt-1 block truncate font-display text-sm text-white">
                    {photo.title}
                  </span>
                </span>
                {photo.isDemo ? (
                  <span className="absolute left-3 top-3">
                    <DemoBadge label="Demo" />
                  </span>
                ) : null}
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        photos={visible}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
