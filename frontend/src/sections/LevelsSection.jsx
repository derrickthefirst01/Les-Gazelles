import { ArrowRight, Sparkles } from 'lucide-react';
import { usePhotoLibrary } from '../hooks/usePhotoLibrary';
import { pickPhoto } from '../lib/photos';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import DemoBadge from '../components/ui/DemoBadge';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';

const LEVELS = [
  {
    code: 'PPR',
    label: 'Pre-Primary',
    title: 'Small steps. Big beginnings.',
    description:
      'An opportunity for young children to explore, discover, develop confidence and build strong foundations for lifelong learning.',
    highlights: [
      'Early childhood learning',
      'Creativity',
      'Foundation skills',
      'Discovery',
      'Social development',
    ],
    category: 'Pre-Primary',
    fallback: 0,
    href: '/pre-primary/',
  },
  {
    code: 'PR',
    label: 'Primary',
    title: 'Learning today. Leading tomorrow.',
    description:
      'Supporting children as they develop knowledge, curiosity, confidence and important academic skills.',
    highlights: [
      'Literacy',
      'Numeracy',
      'Academic development',
      'Critical thinking',
      'Personal growth',
    ],
    category: 'Primary',
    fallback: 3,
    href: '/primary/',
  },
];

export default function LevelsSection() {
  const { photos } = usePhotoLibrary();

  return (
    <section id="levels" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="Our education levels"
          title="Two stages. One confident journey."
          intro="From the first curious steps of pre-primary to the growing independence of primary school, each stage is given its own care and attention."
          className="mx-auto max-w-3xl"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {LEVELS.map((level, index) => {
            const photo = pickPhoto(photos, level.category, level.fallback);
            return (
              <Reveal key={level.code} delay={index * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-navy/8 bg-cream shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative overflow-hidden">
                    <ResponsiveImage
                      image={photo?.image}
                      alt={photo?.title || `${level.label} learning at Les Gazelles`}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="aspect-[16/10] w-full"
                      imgClassName="transition-transform duration-[1100ms] ease-out group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/70 via-deep/5 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-navy backdrop-blur">
                      {level.label} · {level.code}
                    </span>
                    {photo?.isDemo ? (
                      <span className="absolute right-5 top-5">
                        <DemoBadge />
                      </span>
                    ) : null}
                    <span className="absolute bottom-4 right-5 font-display text-5xl italic text-white/30">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="font-display text-2xl leading-tight text-navy sm:text-[1.7rem]">
                      {level.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-7 text-ink/65">{level.description}</p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {level.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-navy/65"
                        >
                          <Sparkles size={10} className="text-gold" aria-hidden="true" />
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-7">
                      <Button to={level.href} variant="ghost" size="sm">
                        Discover {level.label.toLowerCase()}
                        <ArrowRight size={13} strokeWidth={2.2} aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
