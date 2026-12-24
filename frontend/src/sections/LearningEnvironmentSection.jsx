import { ArrowUpRight, Eye } from 'lucide-react';
import { usePhotoLibrary } from '../hooks/usePhotoLibrary';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import DemoBadge from '../components/ui/DemoBadge';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';

export default function LearningEnvironmentSection() {
  const { photos } = usePhotoLibrary();
  const [first, second, third] = photos;

  return (
    <section id="environment" className="relative scroll-mt-24 overflow-hidden bg-mist py-20 lg:py-28">
      <div
        className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full border border-royal/10"
        aria-hidden="true"
      />
      <div className="container-wide relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal className="relative">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="relative col-span-2 overflow-hidden rounded-[28px] shadow-card">
                <ResponsiveImage
                  image={first?.image}
                  alt={first?.title || 'The learning environment at Les Gazelles'}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="aspect-[16/9] w-full"
                  imgClassName="transition-transform duration-700 hover:scale-[1.03]"
                />
                {first?.isDemo ? (
                  <div className="absolute left-4 top-4">
                    <DemoBadge />
                  </div>
                ) : null}
              </div>
              <div className="relative overflow-hidden rounded-[24px] shadow-soft">
                <ResponsiveImage
                  image={second?.image}
                  alt={second?.title || 'Children learning together'}
                  sizes="(min-width: 1024px) 27vw, 50vw"
                  className="aspect-square w-full"
                />
                {second?.isDemo ? (
                  <div className="absolute left-3 top-3">
                    <DemoBadge label="Demo" />
                  </div>
                ) : null}
              </div>
              <div className="relative overflow-hidden rounded-[24px] shadow-soft">
                <ResponsiveImage
                  image={third?.image}
                  alt={third?.title || 'School life at Les Gazelles'}
                  sizes="(min-width: 1024px) 27vw, 50vw"
                  className="aspect-square w-full"
                />
                {third?.isDemo ? (
                  <div className="absolute left-3 top-3">
                    <DemoBadge label="Demo" />
                  </div>
                ) : null}
              </div>
            </div>

            <div className="absolute -bottom-5 right-5 hidden rounded-2xl bg-white px-5 py-4 shadow-lift sm:block">
              <span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-royal">
                <Eye size={13} aria-hidden="true" />
                See it for yourself
              </span>
              <p className="mt-1 font-display text-base text-navy">Arrange a school visit</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="eyebrow eyebrow-line text-royal">Our learning environment</p>
            <h2 className="mt-5 font-display text-3xl leading-[1.1] text-balance text-navy sm:text-4xl lg:text-[3rem]">
              Calm, caring and designed for young learners.
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-ink/65">
              Children learn best when they feel settled. Our school day balances focused learning
              with play, creativity, reading and time to build friendships.
            </p>
            <p className="mt-4 text-[15px] leading-7 text-ink/65">
              Teachers pay attention to how children are settling in and joining in, not only to
              what appears in their books. The school will share its current facilities and daily
              arrangements with you when you visit.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                'A welcoming start to the school day',
                'Space for focused and active learning',
                'Reading, stories and conversation',
                'Play that builds cooperation and confidence',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-navy/8 bg-white px-4 py-3 text-[12px] leading-5 text-ink/65"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/school-life/" variant="navy">
                Explore school life
                <ArrowUpRight size={14} aria-hidden="true" />
              </Button>
              <Button href="/gallery/" variant="ghost">
                View the gallery
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
