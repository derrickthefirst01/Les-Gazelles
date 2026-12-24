import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ImageOff, X } from 'lucide-react';
import DemoBadge from '../ui/DemoBadge';
import { formatPhotoDate, photoSrcSet } from '../../lib/photos';

function LightboxImage({ photo }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [photo.id]);

  if (failed) {
    return (
      <div className="flex flex-col items-center gap-3 text-white/50">
        <ImageOff size={32} strokeWidth={1.3} aria-hidden="true" />
        <p className="text-[10px] font-bold uppercase tracking-[0.2em]">This photo could not be loaded</p>
      </div>
    );
  }

  return (
    <div className="relative flex max-h-[66vh] w-full items-center justify-center">
      {!loaded ? (
        <div
          className="absolute inset-0 rounded-2xl bg-white/5 blur-2xl"
          style={
            photo.image.blurDataURL
              ? { backgroundImage: `url(${photo.image.blurDataURL})`, backgroundSize: 'cover', backgroundPosition: 'center' }
              : undefined
          }
          aria-hidden="true"
        />
      ) : null}
      <img
        src={photo.image.w1600}
        srcSet={photoSrcSet(photo.image)}
        sizes="92vw"
        width={photo.image.width}
        height={photo.image.height}
        alt={photo.title}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`max-h-[66vh] w-auto max-w-full rounded-xl object-contain shadow-2xl transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export default function Lightbox({ photos, index, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const touchStartX = useRef(null);

  const photo = index !== null && index >= 0 ? photos[index] : null;
  const total = photos.length;

  useEffect(() => {
    if (!photo) return undefined;
    closeRef.current?.focus({ preventScroll: true });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate((index + 1) % total);
      if (event.key === 'ArrowLeft') onNavigate((index - 1 + total) % total);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [photo, index, total, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {photo ? (
        <motion.div
          className="fixed inset-0 z-[110] flex flex-col bg-deep/96 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${photo.title}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (Math.abs(delta) > 55) {
              onNavigate((index + (delta < 0 ? 1 : -1) + total) % total);
            }
            touchStartX.current = null;
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="font-display text-sm text-white/70">
                {String(index + 1).padStart(2, '0')}{' '}
                <span className="text-white/30">/ {String(total).padStart(2, '0')}</span>
              </span>
              {photo.isDemo ? <DemoBadge /> : null}
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
              aria-label="Close photo viewer"
            >
              <X size={20} strokeWidth={1.8} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            {total > 1 ? (
              <button
                type="button"
                onClick={() => onNavigate((index - 1 + total) % total)}
                className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-deep/60 text-white transition hover:bg-white/15 sm:left-5 sm:h-12 sm:w-12"
                aria-label="Previous photo"
              >
                <ArrowLeft size={20} strokeWidth={1.8} />
              </button>
            ) : null}

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full items-center justify-center"
              >
                <LightboxImage photo={photo} />
              </motion.div>
            </AnimatePresence>

            {total > 1 ? (
              <button
                type="button"
                onClick={() => onNavigate((index + 1) % total)}
                className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-deep/60 text-white transition hover:bg-white/15 sm:right-5 sm:h-12 sm:w-12"
                aria-label="Next photo"
              >
                <ArrowRight size={20} strokeWidth={1.8} />
              </button>
            ) : null}
          </div>

          <div className="mx-auto w-full max-w-4xl px-5 pb-7 pt-4 text-center sm:px-8">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
              {photo.category} · {formatPhotoDate(photo.publishedAt)}
            </p>
            <h2 className="mt-2 font-display text-xl text-white sm:text-2xl">{photo.title}</h2>
            {photo.caption ? (
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-white/55">{photo.caption}</p>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
