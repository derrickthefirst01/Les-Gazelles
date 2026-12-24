import { BookOpen, HeartHandshake, Palette, Sun } from 'lucide-react';
import { usePhotoLibrary } from '../hooks/usePhotoLibrary';
import { pickPhoto } from '../lib/photos';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import DemoBadge from '../components/ui/DemoBadge';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';

const SPACES = [
  {
    icon: BookOpen,
    title: 'Learning spaces',
    text: 'Classrooms used for focused learning, guided practice and quiet work.',
  },
  {
    icon: Palette,
    title: 'Creative activities',
    text: 'Art, music, stories and hands-on projects that let children express ideas.',
  },
  {
    icon: Sun,
    title: 'Play and movement',
    text: 'Time and space for active play, cooperation and healthy energy.',
  },
  {
    icon: HeartHandshake,
    title: 'A caring community',
    text: 'A calm, friendly school culture where children feel seen and valued.',
  },
];

export default function FacilitiesSection() {
  const { photos } = usePhotoLibrary();
  const photo = pickPhoto(photos, 'School Environment', 3);

  return (
    <section className="relative overflow-hidden bg-deep py-20 text-white lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(circle at 8% 20%, rgba(40,120,184,0.55) 0, transparent 40%), radial-gradient(circle at 92% 85%, rgba(39,168,117,0.22) 0, transparent 42%)',
        }}
        aria-hidden="true"
      />
      <div className="container-wide relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="eyebrow eyebrow-line text-gold-soft">School facilities</p>
            <h2 className="mt-5 font-display text-3xl leading-[1.1] text-balance sm:text-4xl lg:text-[3rem]">
              Spaces that support the school day.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-7 text-white/60">
              Learning happens in classrooms, through creative activities, in stories and in play.
              The school will confirm its current facilities and arrangements with you directly.
            </p>

            <div className="mt-8 overflow-hidden rounded-[28px] border border-white/10">
              <div className="relative">
                <ResponsiveImage
                  image={photo?.image}
                  alt={photo?.title || 'The school environment at Les Gazelles'}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="aspect-[16/10] w-full"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
                {photo?.isDemo ? (
                  <div className="absolute left-3 top-3">
                    <DemoBadge />
                  </div>
                ) : null}
                <p className="absolute inset-x-4 bottom-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">
                  Visit the school to see the learning environment
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/gallery/" variant="gold">
                See school photographs
              </Button>
              <Button to="/contact/" variant="outline">
                Arrange a visit
              </Button>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {SPACES.map((space, index) => {
              const Icon = space.icon;
              return (
                <Reveal key={space.title} delay={index * 0.05} className="h-full">
                  <article className="h-full rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-white/[0.08]">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/25">
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg text-white">{space.title}</h3>
                    <p className="mt-2 text-[12px] leading-6 text-white/55">{space.text}</p>
                  </article>
                </Reveal>
              );
            })}
            <p className="sm:col-span-2 text-[10px] font-semibold uppercase leading-5 tracking-[0.14em] text-white/30">
              Specific facilities, class arrangements and daily routines are confirmed by the school.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
