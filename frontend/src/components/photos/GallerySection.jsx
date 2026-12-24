import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Info, RefreshCw } from 'lucide-react';
import { usePhotoLibrary } from '../../hooks/usePhotoLibrary';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import LivePill from '../ui/LivePill';
import GalleryGrid from './GalleryGrid';
import PhotoSkeleton from './PhotoSkeleton';
import EmptyGallery from './EmptyGallery';
import Lightbox from './Lightbox';
import { formatUpdatedAt } from '../../lib/photos';

export default function GallerySection() {
  const { photos, status, error, refresh, demoCount, lastUpdated, liveEvent } = usePhotoLibrary();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const preview = photos.slice(0, 8);

  const openPhoto = (photo) => {
    const index = photos.findIndex((item) => item.id === photo.id);
    if (index >= 0) setLightboxIndex(index);
  };

  return (
    <section id="gallery" className="relative scroll-mt-24 overflow-hidden bg-cream py-20 lg:py-28">
      <div
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full border border-navy/5"
        aria-hidden="true"
      />
      <div className="container-wide relative">
        <SectionHeading
          eyebrow="Life at Les Gazelles"
          title="Moments from our school day."
          intro="Classrooms, creative afternoons, playtime and the everyday environment where children learn and grow. The school publishes new photographs directly from its own library."
          action={
            <Button to="/gallery/" variant="ghost">
              View full gallery
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Button>
          }
        />

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <LivePill />
          {lastUpdated ? (
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
              Synced at {formatUpdatedAt(lastUpdated)}
            </span>
          ) : null}
          <AnimatePresence>
            {liveEvent ? (
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="rounded-full bg-navy/[0.05] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-navy/60 ring-1 ring-navy/15"
              >
                New photographs added just now
              </motion.span>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="mt-9">
          {status === 'loading' ? (
            <div className="grid auto-rows-[215px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[200px] lg:grid-cols-4 lg:auto-rows-[205px]">
              {Array.from({ length: 8 }).map((_, index) => (
                <PhotoSkeleton key={index} tall={index === 0} />
              ))}
            </div>
          ) : null}

          {status === 'error' ? (
            <div className="flex flex-col items-center rounded-[24px] border border-navy/10 bg-white px-6 py-14 text-center">
              <p className="font-display text-2xl text-navy">The photo gallery could not load</p>
              <p className="mt-3 max-w-md text-sm leading-7 text-ink/60">
                {error || 'Please check your connection and try again.'}
              </p>
              <Button onClick={() => refresh()} variant="ghost" size="sm" className="mt-7">
                <RefreshCw size={14} aria-hidden="true" />
                Try again
              </Button>
            </div>
          ) : null}

          {status === 'ready' && photos.length === 0 ? <EmptyGallery /> : null}

          {status === 'ready' && preview.length > 0 ? (
            <GalleryGrid photos={preview} onOpen={openPhoto} />
          ) : null}
        </div>

        {demoCount > 0 ? (
          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-gold/30 bg-gold/[0.08] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3 text-xs leading-6 text-navy/70">
              <Info size={15} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {demoCount === 1 ? 'One photograph is' : `${demoCount} photographs are`} clearly
                labelled as temporary <strong className="font-bold">demonstration images</strong>. They
                are not photographs of Les Gazelles and will be replaced as the school publishes
                authentic photographs.
              </span>
            </p>
            <a
              href="/admin/"
              className="shrink-0 text-[9px] font-bold uppercase tracking-[0.16em] text-navy/60 underline decoration-gold/60 underline-offset-4 transition hover:text-navy"
            >
              School staff
            </a>
          </div>
        ) : null}
      </div>

      <Lightbox
        photos={photos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
