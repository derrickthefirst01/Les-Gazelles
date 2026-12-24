import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronDown, Info } from 'lucide-react';
import { usePhotoLibrary } from '../../hooks/usePhotoLibrary';
import ResponsiveImage from '../ui/ResponsiveImage';
import DemoBadge from '../ui/DemoBadge';
import LivePill from '../ui/LivePill';
import Button from '../ui/Button';
import { formatPhotoDate } from '../../lib/photos';

const AUTOPLAY_MS = 7000;

export default function HeroCarousel() {
  const { photos, status, error, demoCount, liveEvent } = usePhotoLibrary();
  const slides = photos.slice(0, 6);
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const touchStartX = useRef(null);

  const active = slides[index] || null;

  useEffect(() => {
    if (count === 0) {
      if (index !== 0) setIndex(0);
    } else if (index >= count) {
      setIndex(0);
    }
  }, [count, index]);

  useEffect(() => {
    if (count < 2 || paused || reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [count, paused, reduceMotion]);

  const go = useCallback(
    (direction) => {
      setIndex((current) => (count ? (current + direction + count) % count : 0));
    },
    [count]
  );

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') go(1);
    if (event.key === 'ArrowLeft') go(-1);
  };

  return (
    <section
      className="relative isolate overflow-hidden bg-deep"
      aria-roledescription="carousel"
      aria-label="Photographs from Les Gazelles school life"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
        touchStartX.current = null;
      }}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <div className="absolute inset-0" aria-hidden="true">
        {active ? (
          <AnimatePresence initial={false}>
            <motion.div
              key={active.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.15, ease: 'easeInOut' }}
            >
              <ResponsiveImage
                image={active.image}
                alt={active.title}
                sizes="100vw"
                priority
                className="h-full w-full"
                imgClassName="animate-kenburns"
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#0F355F_0%,#164E8A_48%,#2878B8_100%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-deep/80 to-deep/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/10 to-deep/30" />
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 85% 15%, rgba(244,166,42,0.5) 0, transparent 32%), radial-gradient(circle at 10% 85%, rgba(39,168,117,0.28) 0, transparent 38%)',
          }}
        />
      </div>

      <div className="container-wide relative z-10 flex min-h-[88svh] flex-col pt-8 sm:pt-10">
        <div className="flex flex-1 flex-col justify-center pb-12 pt-10 sm:pb-16">
          <LivePill
            tone="on-dark"
            label={count > 0 ? 'Live school photo library' : 'School photo library'}
            className={`w-fit ${liveEvent ? 'ring-2 ring-white/40' : ''}`}
          />

          <div className="mt-7 flex items-center gap-3.5">
            <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-gold/50 backdrop-blur">
              <span
                className="absolute inset-[4px] rounded-full border border-gold/30"
                aria-hidden="true"
              />
              <span className="font-display text-lg font-semibold text-gold">LG</span>
            </span>
            <span className="text-[9px] font-bold uppercase leading-5 tracking-[0.22em] text-white/70">
              Les Gazelles
              <span className="block font-medium tracking-[0.18em] text-white/40">
                Nursery &amp; Primary School
              </span>
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-[2.6rem] leading-[1.02] text-white sm:text-6xl lg:text-[4.6rem]">
            <span className="block">Building bright</span>
            <span className="block">futures through</span>
            <span className="block italic text-gold-soft">quality education.</span>
          </h1>

          <p className="mt-7 max-w-xl text-[15px] leading-7 text-white/70 sm:text-lg sm:leading-8">
            Welcome to Les Gazelles Nursery and Primary School in Musamvu, Karenge — a private day
            school where children are encouraged to discover, learn, create and grow.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button to="/apply/" size="lg">
              Apply for admission
              <ArrowRight size={15} strokeWidth={2.4} aria-hidden="true" />
            </Button>
            <Button to="/about/" size="lg" variant="outline">
              Discover our school
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
            <span>Pre-Primary (PPR)</span>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>Primary (PR)</span>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>Private day school · Kibungo</span>
          </div>

          {status === 'error' && count === 0 ? (
            <p className="mt-8 inline-flex max-w-md items-start gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs leading-6 text-white/60">
              <Info size={14} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              {error || 'School photographs are temporarily unavailable. Please try again shortly.'}
            </p>
          ) : null}

          {status === 'ready' && count === 0 ? (
            <p className="mt-8 inline-flex max-w-md items-start gap-2 rounded-xl border border-gold/20 bg-gold/10 px-4 py-3 text-xs leading-6 text-white/70">
              <Info size={14} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              Our photo library is being prepared. Authentic school photographs will appear here as
              soon as the school publishes them.
            </p>
          ) : null}
        </div>

        <div className="relative z-10 border-t border-white/10 pb-7 pt-5">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.2em] text-white/40">
                {count > 0 ? (
                  <>
                    <span>
                      {String(index + 1).padStart(2, '0')}{' '}
                      <span className="text-white/25">/ {String(count).padStart(2, '0')}</span>
                    </span>
                    <span className="h-px w-6 bg-white/20" aria-hidden="true" />
                  </>
                ) : null}
                <span>Now showing</span>
              </div>
              <p className="mt-2 truncate font-display text-base text-white/90 sm:text-lg">
                {active?.title || 'Authentic school moments, published by the school'}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/40">
                {active ? (
                  <span>
                    {active.category} · {formatPhotoDate(active.publishedAt)}
                  </span>
                ) : null}
                {active?.isDemo ? <DemoBadge /> : null}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              {count > 1 ? (
                <div className="flex items-center gap-2" role="tablist" aria-label="Choose a photo">
                  {slides.map((slide, dotIndex) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={dotIndex === index}
                      aria-label={`Show photo ${dotIndex + 1}: ${slide.title}`}
                      onClick={() => setIndex(dotIndex)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        dotIndex === index
                          ? 'w-8 bg-gold'
                          : 'w-2.5 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              ) : null}

              {count > 1 ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-white/50 hover:bg-white/10"
                    aria-label="Previous photo"
                  >
                    <ArrowLeft size={17} strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-white/50 hover:bg-white/10"
                    aria-label="Next photo"
                  >
                    <ArrowRight size={17} strokeWidth={1.8} />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-36 right-10 z-10 hidden flex-col items-center gap-3 text-[8px] font-bold uppercase tracking-[0.28em] text-white/35 transition hover:text-gold xl:flex"
      >
        Scroll
        <span className="h-10 w-px bg-gradient-to-b from-white/40 to-transparent" aria-hidden="true" />
        <ChevronDown size={14} className="animate-bounce" aria-hidden="true" />
      </a>

      <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/10" aria-hidden="true">
        {count > 1 && !paused && !reduceMotion && active ? (
          <div key={active.id} className="h-full origin-left animate-progress bg-gold" />
        ) : (
          <div className={`h-full bg-gold transition-opacity ${count > 0 ? 'opacity-40' : 'opacity-0'}`} />
        )}
      </div>
    </section>
  );
}
