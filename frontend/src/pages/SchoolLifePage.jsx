import { BookOpen, HeartHandshake, Palette, Sun } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import CtaBand from '../components/layout/CtaBand';
import PhotoStrip from '../components/photos/PhotoStrip';
import Reveal from '../components/ui/Reveal';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import DemoBadge from '../components/ui/DemoBadge';
import { usePhotoLibrary } from '../hooks/usePhotoLibrary';
import { pickPhoto } from '../lib/photos';

const ACTIVITIES = [
  {
    icon: BookOpen,
    title: 'Reading & stories',
    text: 'Books, listening and conversation help children build language and a love of stories.',
  },
  {
    icon: Palette,
    title: 'Creative expression',
    text: 'Art, music and imaginative activities give children room to explore and express ideas.',
  },
  {
    icon: Sun,
    title: 'Play & movement',
    text: 'Play is part of learning: it builds cooperation, confidence and healthy energy.',
  },
  {
    icon: HeartHandshake,
    title: 'Community & character',
    text: 'Children learn to share, listen, take turns and care for the people around them.',
  },
];

export default function SchoolLifePage() {
  const { photos } = usePhotoLibrary();
  const photo = pickPhoto(photos, 'Learning Activities', 2);

  return (
    <>
      <PageHero
        eyebrow="School life"
        title="More than lessons. A place to belong."
        intro="School life at Les Gazelles is made of everyday moments: learning together, creating, playing, reading and growing in confidence."
        category="School Environment"
        fallbackIndex={2}
      />

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-wide">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow eyebrow-line text-royal">The rhythm of the day</p>
              <h2 className="mt-5 font-display text-3xl leading-[1.1] text-balance text-navy sm:text-4xl lg:text-[3rem]">
                Purposeful learning, with room to be a child.
              </h2>
              <div className="prose-school mt-6 space-y-4">
                <p>
                  Children move between focused learning, guided activities, creative time and play.
                  The day is shaped to give young learners both structure and space.
                </p>
                <p>
                  Teachers pay attention to how children are settling in, joining in and building
                  relationships, not only to what appears in their books.
                </p>
                <p>
                  The school will share its current daily arrangements with families directly, as
                  routines are confirmed by the school.
                </p>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {ACTIVITIES.slice(0, 2).map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div
                      key={activity.title}
                      className="flex items-start gap-3 rounded-xl border border-navy/8 bg-white/70 p-4"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream text-royal">
                        <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[13px] font-semibold text-navy">{activity.title}</p>
                        <p className="mt-1 text-[11px] leading-5 text-ink/50">{activity.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="relative mx-auto w-full max-w-md lg:mx-0">
              <div
                className="absolute -right-5 -top-5 hidden h-36 w-36 rounded-full border border-gold/40 sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[28px] shadow-lift">
                <ResponsiveImage
                  image={photo?.image}
                  alt={photo?.title || 'Learning activities at Les Gazelles'}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/5] w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent p-5 pt-16">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
                    Learning through doing
                  </p>
                  <p className="mt-2 font-display text-lg text-white">
                    Curiosity, creativity and confidence.
                  </p>
                </div>
                {photo?.isDemo ? (
                  <div className="absolute left-4 top-4">
                    <DemoBadge />
                  </div>
                ) : null}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PhotoStrip
        eyebrow="Moments from school"
        title="Life at Les Gazelles."
        className="bg-white"
        limit={6}
      />

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-wide">
          <div className="text-center">
            <p className="eyebrow eyebrow-line justify-center text-royal">Beyond the classroom</p>
            <h2 className="mt-5 font-display text-3xl leading-tight text-navy sm:text-4xl">
              The things children carry with them.
            </h2>
          </div>

          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ACTIVITIES.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <Reveal key={activity.title} delay={index * 0.05}>
                  <article className="h-full rounded-2xl border border-navy/8 bg-white p-6 shadow-soft">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-gold">
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg text-navy">{activity.title}</h3>
                    <p className="mt-2 text-[13px] leading-6 text-ink/60">{activity.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="See it in person"
        title="Come and experience the school."
        intro="Arrange a visit to see the learning environment and meet the school community."
      />
    </>
  );
}
