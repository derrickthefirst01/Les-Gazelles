import { BookOpen, HeartHandshake, Mic, Palette, Sun, Users } from 'lucide-react';
import { usePhotoLibrary } from '../hooks/usePhotoLibrary';
import { pickPhoto } from '../lib/photos';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import DemoBadge from '../components/ui/DemoBadge';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';

const ACTIVITIES = [
  {
    icon: BookOpen,
    title: 'Reading and stories',
    text: 'Books, listening and conversation build language and a love of stories.',
  },
  {
    icon: Palette,
    title: 'Art and creativity',
    text: 'Drawing, making and imaginative work give children ways to express ideas.',
  },
  {
    icon: Mic,
    title: 'Speaking and listening',
    text: 'Children practise sharing thoughts, asking questions and listening to others.',
  },
  {
    icon: Sun,
    title: 'Play and movement',
    text: 'Active play builds cooperation, confidence and healthy energy.',
  },
  {
    icon: Users,
    title: 'Working together',
    text: 'Group activities help children take turns, share and solve problems together.',
  },
  {
    icon: HeartHandshake,
    title: 'Character and care',
    text: 'Everyday routines encourage kindness, responsibility and respect.',
  },
];

export default function ActivitiesSection() {
  const { photos } = usePhotoLibrary();
  const photo = pickPhoto(photos, 'Learning Activities', 2);

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow eyebrow-line text-royal">Teaching &amp; learning</p>
            <h2 className="mt-5 font-display text-3xl leading-[1.1] text-balance text-navy sm:text-4xl lg:text-[3rem]">
              Learning that feels active, purposeful and human.
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-ink/65">
              Children learn through a mix of guided teaching, practice, creativity and play. The
              day is shaped to give young learners both structure and room to be children.
            </p>

            <div className="relative mt-8 overflow-hidden rounded-[28px] shadow-lift">
              <ResponsiveImage
                image={photo?.image}
                alt={photo?.title || 'Learning activities at Les Gazelles'}
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="aspect-[4/3] w-full"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/75 via-transparent to-transparent"
                aria-hidden="true"
              />
              {photo?.isDemo ? (
                <div className="absolute left-3 top-3">
                  <DemoBadge />
                </div>
              ) : null}
              <p className="absolute inset-x-4 bottom-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">
                Curiosity · Creativity · Confidence
              </p>
            </div>

            <div className="mt-6">
              <Button to="/school-life/" variant="navy">
                More about school life
              </Button>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {ACTIVITIES.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <Reveal key={activity.title} delay={index * 0.04} className="h-full">
                  <article
                    className={`flex h-full items-start gap-4 rounded-2xl border p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-soft ${
                      index % 3 === 1
                        ? 'border-growth/20 bg-growth-soft'
                        : 'border-navy/8 bg-cream'
                    }`}
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-royal shadow-sm">
                      <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base leading-snug text-navy">
                        {activity.title}
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-6 text-ink/60">{activity.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
