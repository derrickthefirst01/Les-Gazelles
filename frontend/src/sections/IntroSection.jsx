import { ArrowRight, Check, MapPin } from 'lucide-react';
import { usePhotoLibrary } from '../hooks/usePhotoLibrary';
import { pickPhoto } from '../lib/photos';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import DemoBadge from '../components/ui/DemoBadge';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';

const POINTS = [
  'A private day school for Pre-Primary (PPR) and Primary (PR)',
  'Located in Musamvu, Karenge, Kibungo, Ngoma',
  'A welcoming environment focused on the whole child',
  'Families treated as partners in every child’s progress',
];

export default function IntroSection() {
  const { photos } = usePhotoLibrary();
  const mainPhoto =
    pickPhoto(photos, 'Pre-Primary', 0) || pickPhoto(photos, 'School Environment', 2);
  const secondPhoto = pickPhoto(photos, 'School Environment', 1);

  return (
    <section id="about" className="scroll-mt-24 overflow-hidden bg-cream py-20 lg:py-28">
      <div className="container-wide">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-20">
          <Reveal className="relative">
            <div
              className="absolute -left-5 -top-5 hidden h-40 w-40 rounded-full border border-gold/40 sm:block"
              aria-hidden="true"
            />
            <div className="relative max-w-md overflow-hidden rounded-[28px] shadow-lift">
              <ResponsiveImage
                image={mainPhoto?.image}
                alt={mainPhoto?.title || 'Les Gazelles school environment'}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/5] w-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent p-5 pt-16">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
                  Our learning environment
                </p>
                <p className="mt-2 font-display text-lg text-white">
                  Warm, calm and purposefully designed for young learners.
                </p>
              </div>
              {mainPhoto?.isDemo ? (
                <div className="absolute left-4 top-4">
                  <DemoBadge />
                </div>
              ) : null}
            </div>

            {secondPhoto ? (
              <div className="absolute -bottom-8 -right-2 hidden w-44 overflow-hidden rounded-2xl border-[6px] border-cream shadow-card sm:block lg:-right-8 lg:w-52">
                <ResponsiveImage
                  image={secondPhoto.image}
                  alt={secondPhoto.title}
                  sizes="220px"
                  className="aspect-square w-full"
                />
                {secondPhoto.isDemo ? (
                  <div className="absolute left-2 top-2">
                    <DemoBadge label="Demo" />
                  </div>
                ) : null}
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow eyebrow-line text-royal">Get to know Les Gazelles</p>
            <h2 className="mt-5 font-display text-3xl leading-[1.1] text-balance text-navy sm:text-4xl lg:text-[3rem]">
              A place where every child matters.
            </h2>
            <div className="prose-school mt-6 space-y-4">
              <p>
                Les Gazelles Nursery and Primary School is a private day school serving families in
                Musamvu, Karenge and the wider Kibungo community in Ngoma District, Eastern Province.
              </p>
              <p>
                We welcome children into a calm, caring environment where early foundations and
                primary learning are built with patience, purpose and genuine warmth. Children are
                encouraged to ask questions, try again and take pride in their own progress.
              </p>
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-xl border border-navy/8 bg-white/70 p-3.5 text-[13px] leading-6 text-ink/70"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/20 text-navy">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/about/" variant="navy">
                Discover our school
                <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
              </Button>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/45">
                <MapPin size={13} className="text-gold" aria-hidden="true" />
                Musamvu · Karenge · Kibungo
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
