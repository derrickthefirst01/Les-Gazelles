import { ArrowRight, Blocks, Palette, Sparkles, Sprout } from 'lucide-react';
import { usePhotoLibrary } from '../hooks/usePhotoLibrary';
import { pickPhoto } from '../lib/photos';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import DemoBadge from '../components/ui/DemoBadge';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';

const EARLY_POINTS = [
  { icon: Sprout, text: 'Early childhood learning' },
  { icon: Palette, text: 'Creativity and expression' },
  { icon: Blocks, text: 'Foundation skills through play' },
  { icon: Sparkles, text: 'Confidence and social growth' },
];

export function PrePrimaryFeature() {
  const { photos } = usePhotoLibrary();
  const photo = pickPhoto(photos, 'Pre-Primary', 0);

  return (
    <section className="relative overflow-hidden bg-cream py-20 lg:py-28">
      <div
        className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-10 top-16 hidden h-24 w-24 rounded-full border-[10px] border-growth/20 lg:block"
        aria-hidden="true"
      />
      <div className="container-wide relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-md">
              <div
                className="absolute -left-6 -top-6 h-32 w-32 rotate-12 rounded-[32px] bg-gold/25"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[36px] border-[6px] border-white shadow-lift">
                <ResponsiveImage
                  image={photo?.image}
                  alt={photo?.title || 'Pre-Primary learning at Les Gazelles'}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/5] w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/85 to-transparent p-5 pt-20">
                  <span className="rounded-full bg-gold px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-deep">
                    Pre-Primary · PPR
                  </span>
                </div>
                {photo?.isDemo ? (
                  <div className="absolute right-3 top-3">
                    <DemoBadge />
                  </div>
                ) : null}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="order-1 lg:order-2">
            <p className="eyebrow eyebrow-line text-gold-dark">Pre-Primary · PPR</p>
            <h2 className="mt-5 font-display text-3xl leading-[1.1] text-balance text-navy sm:text-4xl lg:text-[3rem]">
              Small steps. Big beginnings.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-ink/65">
              Young children are welcomed into a warm, structured day where learning feels like
              discovery. Stories, play, creativity and gentle routines help children settle, build
              confidence and develop strong foundations.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {EARLY_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <li
                    key={point.text}
                    className="flex items-center gap-3 rounded-2xl border border-navy/8 bg-white/80 px-4 py-3 text-[13px] font-medium text-ink/70"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-dark">
                      <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    {point.text}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/pre-primary/" variant="navy">
                Discover pre-primary
                <ArrowRight size={14} aria-hidden="true" />
              </Button>
              <Button to="/apply/" variant="ghost">
                Apply for PPR
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const PRIMARY_POINTS = [
  'Literacy and numeracy at the heart of learning',
  'Thinking, questioning and problem solving',
  'Growing independence and responsibility',
  'A broad foundation for the next stage',
];

export function PrimaryFeature() {
  const { photos } = usePhotoLibrary();
  const photo = pickPhoto(photos, 'Primary', 4);

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow eyebrow-line text-royal">Primary · PR</p>
            <h2 className="mt-5 font-display text-3xl leading-[1.1] text-balance text-navy sm:text-4xl lg:text-[3rem]">
              Learning today. Leading tomorrow.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-ink/65">
              Primary children build on the foundations of early learning. They are supported to
              become more independent, take responsibility for their work and engage with ideas in
              greater depth.
            </p>

            <ul className="mt-7 space-y-3">
              {PRIMARY_POINTS.map((point, index) => (
                <li key={point} className="flex items-start gap-3 text-sm text-ink/70">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy text-[10px] font-bold text-gold">
                    {index + 1}
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/primary/" variant="navy">
                Discover primary
                <ArrowRight size={14} aria-hidden="true" />
              </Button>
              <Button to="/apply/" variant="ghost">
                Apply for PR
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="relative">
            <div
              className="absolute -right-4 -top-4 h-28 w-28 rounded-full border-[10px] border-royal/15"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[32px] shadow-lift">
              <ResponsiveImage
                image={photo?.image}
                alt={photo?.title || 'Primary learning at Les Gazelles'}
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="aspect-[5/4] w-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/85 to-transparent p-5 pt-20">
                <span className="rounded-full bg-white/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-navy">
                  Primary · PR
                </span>
              </div>
              {photo?.isDemo ? (
                <div className="absolute right-3 top-3">
                  <DemoBadge />
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
