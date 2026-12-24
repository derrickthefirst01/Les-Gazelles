import { useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, Info, RefreshCw } from 'lucide-react';
import { usePhotoLibrary } from '../hooks/usePhotoLibrary';
import { CATEGORIES, SCHOOL } from '../lib/site';
import { formatUpdatedAt } from '../lib/photos';
import LivePill from '../components/ui/LivePill';
import Button from '../components/ui/Button';
import GalleryGrid from '../components/photos/GalleryGrid';
import PhotoSkeleton from '../components/photos/PhotoSkeleton';
import EmptyGallery from '../components/photos/EmptyGallery';
import Lightbox from '../components/photos/Lightbox';
import Reveal from '../components/ui/Reveal';

export default function GalleryPage() {
  const { photos, status, error, refresh, demoCount, lastUpdated } = usePhotoLibrary();
  const [filter, setFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const counts = useMemo(() => {
    const result = {};
    photos.forEach((photo) => {
      result[photo.category] = (result[photo.category] || 0) + 1;
    });
    return result;
  }, [photos]);

  const availableFilters = useMemo(
    () => ['All', ...CATEGORIES.filter((category) => counts[category])],
    [counts]
  );

  const visiblePhotos = useMemo(
    () => (filter === 'All' ? photos : photos.filter((photo) => photo.category === filter)),
    [photos, filter]
  );

  const openPhoto = (photo) => {
    const index = visiblePhotos.findIndex((item) => item.id === photo.id);
    if (index >= 0) setLightboxIndex(index);
  };

  const changeFilter = (nextFilter) => {
    setFilter(nextFilter);
    setLightboxIndex(null);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-deep pb-16 pt-12 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 10%, rgba(255,255,255,0.14) 0, transparent 45%), radial-gradient(circle at 10% 90%, rgba(255,255,255,0.05) 0, transparent 40%)',
          }}
          aria-hidden="true"
        />
        <div className="container-wide relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
            <a href="/" className="transition hover:text-gold">
              Home
            </a>
            <ChevronRight size={11} aria-hidden="true" />
            <span className="text-white/60">Gallery</span>
          </nav>

          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow eyebrow-line text-gold-soft">School gallery</p>
              <h1 className="mt-5 font-display text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-[3.6rem]">
                Life at Les Gazelles, in photographs.
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-white/60">
                Classroom learning, creative activities, playtime and the everyday environment of our
                school in Musamvu, Karenge, Kibungo. New photographs appear here as the school
                publishes them.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:items-end">
              <LivePill tone="on-dark" />
              {lastUpdated ? (
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/30">
                  Last synced at {formatUpdatedAt(lastUpdated)}
                </span>
              ) : null}
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/30">
                {photos.length} published {photos.length === 1 ? 'photograph' : 'photographs'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 lg:py-20">
        <div className="container-wide">
          <div className="flex flex-col gap-5 border-b border-navy/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
              role="tablist"
              aria-label="Filter photographs by category"
            >
              {availableFilters.map((category) => {
                const isActive = filter === category;
                const count = category === 'All' ? photos.length : counts[category];
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => changeFilter(category)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.1em] transition ${
                      isActive
                        ? 'border-navy bg-navy text-white'
                        : 'border-navy/12 bg-white text-navy/55 hover:border-navy/30 hover:text-navy'
                    }`}
                  >
                    {category}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[9px] ${
                        isActive ? 'bg-white/15 text-white/80' : 'bg-navy/5 text-navy/40'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/35">
              Select a photograph to view it larger
            </p>
          </div>

          <div className="mt-8">
            {status === 'loading' ? (
              <div className="grid auto-rows-[215px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[200px] lg:grid-cols-4 lg:auto-rows-[205px]">
                {Array.from({ length: 8 }).map((_, index) => (
                  <PhotoSkeleton key={index} />
                ))}
              </div>
            ) : null}

            {status === 'error' ? (
              <div className="flex flex-col items-center rounded-[24px] border border-navy/10 bg-white px-6 py-16 text-center">
                <p className="font-display text-2xl text-navy">The gallery could not load</p>
                <p className="mt-3 max-w-md text-sm leading-7 text-ink/60">
                  {error || 'Please check your connection and try again.'}
                </p>
                <Button onClick={() => refresh()} variant="ghost" size="sm" className="mt-7">
                  <RefreshCw size={14} aria-hidden="true" />
                  Try again
                </Button>
              </div>
            ) : null}

            {status === 'ready' && photos.length === 0 ? (
              <EmptyGallery message="The school has not published any photographs yet. Please check back soon, or contact us to arrange a visit." />
            ) : null}

            {status === 'ready' && photos.length > 0 && visiblePhotos.length === 0 ? (
              <EmptyGallery
                title="No photographs in this category yet"
                message="Choose another category, or view the complete gallery."
              />
            ) : null}

            {visiblePhotos.length > 0 ? (
              <Reveal>
                <GalleryGrid photos={visiblePhotos} onOpen={openPhoto} featureFirst />
              </Reveal>
            ) : null}
          </div>

          {demoCount > 0 ? (
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/[0.08] px-5 py-4 text-xs leading-6 text-navy/65">
              <Info size={15} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <p>
                {demoCount === 1 ? 'One photograph is' : `${demoCount} photographs are`} clearly
                labelled as temporary <strong className="font-bold">demonstration images</strong>.
                They are not photographs of Les Gazelles and will be replaced as the school publishes
                authentic photographs.
              </p>
            </div>
          ) : null}
        </div>
      </section>

      <section className="border-t border-navy/10 bg-white py-14 lg:py-18">
        <div className="container-wide flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow eyebrow-line text-royal">See it for yourself</p>
            <h2 className="mt-4 font-display text-3xl text-navy sm:text-4xl">
              Photographs are only the beginning.
            </h2>
            <p className="mt-3 text-sm leading-7 text-ink/60">
              Arrange a visit to meet the school, see the learning environment and ask your questions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={SCHOOL.whatsapp} size="lg">
              Arrange a visit
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
            <Button href={SCHOOL.phoneHref} size="lg" variant="ghost">
              {SCHOOL.phoneDisplay}
            </Button>
          </div>
        </div>
      </section>

      <Lightbox
        photos={visiblePhotos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
