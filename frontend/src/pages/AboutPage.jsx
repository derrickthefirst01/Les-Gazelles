import { BookOpenCheck, Compass, HeartHandshake, MapPin, School, Sparkles } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import CtaBand from '../components/layout/CtaBand';
import WhyChooseSection from '../sections/WhyChooseSection';
import Reveal from '../components/ui/Reveal';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import DemoBadge from '../components/ui/DemoBadge';
import Button from '../components/ui/Button';
import { usePhotoLibrary } from '../hooks/usePhotoLibrary';
import { pickPhoto } from '../lib/photos';

const FACTS = [
  {
    icon: School,
    label: 'School type',
    value: 'Private day school',
    note: 'Pre-primary and primary education',
  },
  {
    icon: BookOpenCheck,
    label: 'Education levels',
    value: 'PPR & PR',
    note: 'Pre-Primary and Primary',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Kibungo, Ngoma',
    note: 'Musamvu, Karenge, Eastern Province',
  },
];

const APPROACH = [
  {
    icon: Sparkles,
    title: 'Foundations first',
    text: 'Early learning is treated with patience and purpose, giving children the confidence to take their next steps.',
  },
  {
    icon: Compass,
    title: 'Curiosity with purpose',
    text: 'Children are encouraged to ask questions, explore ideas and take an active part in their own learning.',
  },
  {
    icon: HeartHandshake,
    title: 'Families as partners',
    text: 'Open conversation between school and home is central to how we understand and support each child.',
  },
];

export default function AboutPage() {
  const { photos } = usePhotoLibrary();
  const photo = pickPhoto(photos, 'School Environment', 0);
  const secondPhoto = pickPhoto(photos, 'Classrooms', 1);

  return (
    <>
      <PageHero
        eyebrow="About our school"
        title="A school where every child matters."
        intro="Les Gazelles Nursery and Primary School is a private day school serving families in Musamvu, Karenge and the wider Kibungo community in Ngoma District, Eastern Province, Rwanda."
        category="School Environment"
      />

      <section className="overflow-hidden bg-cream py-20 lg:py-28">
        <div className="container-wide">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow eyebrow-line text-royal">Who we are</p>
              <h2 className="mt-5 font-display text-3xl leading-[1.1] text-balance text-navy sm:text-4xl lg:text-[3rem]">
                A warm beginning, a confident journey.
              </h2>
              <div className="prose-school mt-6 space-y-4">
                <p>
                  We welcome children into a calm, caring environment where early foundations and
                  primary learning are built with patience, purpose and genuine warmth.
                </p>
                <p>
                  Our school community brings together pre-primary and primary learners on one
                  campus, in Musamvu, Karenge, Kibungo. Children are encouraged to ask questions,
                  try again and take pride in their own progress.
                </p>
                <p>
                  We believe a good school does more than deliver lessons. It helps children feel
                  seen, build confidence and develop the habits that will carry them forward.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/mission-vision/" variant="navy">
                  Our mission &amp; vision
                </Button>
                <Button to="/academics/" variant="ghost">
                  Explore academics
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="relative mx-auto w-full max-w-md lg:mx-0">
              <div
                className="absolute -right-6 -top-6 hidden h-40 w-40 rounded-full border border-gold/40 sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[28px] shadow-lift">
                <ResponsiveImage
                  image={photo?.image}
                  alt={photo?.title || 'Les Gazelles school environment'}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/5] w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent p-5 pt-16">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
                    Musamvu · Karenge · Kibungo
                  </p>
                  <p className="mt-2 font-display text-lg text-white">
                    One school, two stages of a child’s journey.
                  </p>
                </div>
                {photo?.isDemo ? (
                  <div className="absolute left-4 top-4">
                    <DemoBadge />
                  </div>
                ) : null}
              </div>

              {secondPhoto ? (
                <div className="absolute -bottom-8 -left-4 hidden w-40 overflow-hidden rounded-2xl border-[6px] border-cream shadow-card sm:block lg:-left-10 lg:w-48">
                  <ResponsiveImage
                    image={secondPhoto.image}
                    alt={secondPhoto.title}
                    sizes="200px"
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
          </div>

          <div className="mt-20 grid gap-4 sm:grid-cols-3">
            {FACTS.map((fact, index) => {
              const Icon = fact.icon;
              return (
                <Reveal key={fact.label} delay={index * 0.06}>
                  <div className="h-full rounded-2xl border border-navy/8 bg-white p-6 shadow-soft">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-cream text-royal">
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.18em] text-ink/35">
                      {fact.label}
                    </p>
                    <p className="mt-1.5 font-display text-xl text-navy">{fact.value}</p>
                    <p className="mt-1 text-xs leading-6 text-ink/45">{fact.note}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="eyebrow eyebrow-line text-royal">Our approach</p>
            <h2 className="mt-5 font-display text-3xl leading-tight text-navy sm:text-4xl">
              What guides the school day.
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-ink/60">
              These are the priorities behind the way children are welcomed, taught and supported at
              Les Gazelles.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {APPROACH.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <article className="h-full rounded-2xl border border-navy/8 bg-cream p-7 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-gold">
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl text-navy">{item.title}</h3>
                    <p className="mt-2.5 text-[13px] leading-6 text-ink/60">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <CtaBand />
    </>
  );
}
