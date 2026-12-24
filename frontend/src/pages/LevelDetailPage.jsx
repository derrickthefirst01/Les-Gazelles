import { ArrowRight, Check, Sparkles } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import CtaBand from '../components/layout/CtaBand';
import PhotoStrip from '../components/photos/PhotoStrip';
import Reveal from '../components/ui/Reveal';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import DemoBadge from '../components/ui/DemoBadge';
import Button from '../components/ui/Button';
import { usePhotoLibrary } from '../hooks/usePhotoLibrary';
import { pickPhoto } from '../lib/photos';

export default function LevelDetailPage({
  code,
  label,
  title,
  intro,
  headline,
  paragraphs,
  highlights,
  areas,
  support,
  photoCategory,
  otherLevel,
  fallbackIndex = 0,
}) {
  const { photos } = usePhotoLibrary();
  const photo = pickPhoto(photos, photoCategory, fallbackIndex);

  return (
    <>
      <PageHero
        eyebrow={`${label} (${code})`}
        title={title}
        intro={intro}
        category={photoCategory}
        fallbackIndex={fallbackIndex}
      />

      <section className="overflow-hidden bg-cream py-20 lg:py-28">
        <div className="container-wide">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
            <Reveal className="relative order-2 mx-auto w-full max-w-md lg:order-1 lg:mx-0">
              <div
                className="absolute -left-5 -top-5 hidden h-36 w-36 rounded-full border border-gold/40 sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[28px] shadow-lift">
                <ResponsiveImage
                  image={photo?.image}
                  alt={photo?.title || `${label} learning at Les Gazelles`}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/5] w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent p-5 pt-16">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
                    {label} · {code}
                  </p>
                  <p className="mt-2 font-display text-lg text-white">
                    Careful guidance at every step.
                  </p>
                </div>
                {photo?.isDemo ? (
                  <div className="absolute left-4 top-4">
                    <DemoBadge />
                  </div>
                ) : null}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="order-1 lg:order-2">
              <p className="eyebrow eyebrow-line text-royal">{label} education</p>
              <h2 className="mt-5 font-display text-3xl leading-[1.1] text-balance text-navy sm:text-4xl lg:text-[3rem]">
                {headline}
              </h2>
              <div className="prose-school mt-6 space-y-4">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <ul className="mt-8 flex flex-wrap gap-2">
                {highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-navy/65"
                  >
                    <Sparkles size={10} className="text-gold" aria-hidden="true" />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/admissions/" variant="navy">
                  Admission enquiry
                  <ArrowRight size={14} aria-hidden="true" />
                </Button>
                <Button to={otherLevel.href} variant="ghost">
                  Explore {otherLevel.label}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="eyebrow eyebrow-line text-royal">What children develop</p>
            <h2 className="mt-5 font-display text-3xl leading-tight text-navy sm:text-4xl">
              Growth you can see.
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-ink/60">
              Children are supported across their learning, their confidence and their relationships
              with others.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {areas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.title} delay={index * 0.05} className="h-full">
                  <article className="h-full rounded-2xl border border-navy/8 bg-cream p-5">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-gold">
                      <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-base leading-snug text-navy">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-[12px] leading-6 text-ink/55">{area.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {support.map((item) => (
              <div key={item.title} className="rounded-2xl border border-navy/8 bg-white p-6">
                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-royal">
                  <Check size={13} strokeWidth={3} className="text-gold" aria-hidden="true" />
                  {item.title}
                </div>
                <p className="mt-3 text-[13px] leading-6 text-ink/60">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PhotoStrip
        eyebrow={`${label} in pictures`}
        title="Everyday moments from the classroom."
        category={photoCategory}
        className="bg-cream"
      />

      <CtaBand
        eyebrow={`${label} admissions`}
        title={`Considering ${label.toLowerCase()} for your child?`}
        intro="Contact the school to discuss your child, the level you are considering and the next step."
      />
    </>
  );
}
