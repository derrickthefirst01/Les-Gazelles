import { BookOpen, Brain, PenLine, Users } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import CtaBand from '../components/layout/CtaBand';
import LevelsSection from '../sections/LevelsSection';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';

const PILLARS = [
  {
    icon: BookOpen,
    title: 'Language & literacy',
    text: 'Listening, speaking, reading and writing are developed step by step, with plenty of encouragement.',
  },
  {
    icon: PenLine,
    title: 'Numeracy & problem solving',
    text: 'Children build number confidence and learn to approach problems with curiosity and persistence.',
  },
  {
    icon: Brain,
    title: 'Thinking & discovery',
    text: 'Questions are welcome. Learning includes exploration, discussion and making connections.',
  },
  {
    icon: Users,
    title: 'Character & confidence',
    text: 'Progress includes how children work with others, handle challenges and take pride in effort.',
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Two stages. One confident journey."
        intro="From the first curious steps of pre-primary to the growing independence of primary school, each stage is given its own care, structure and attention."
        category="Classrooms"
        fallbackIndex={1}
      />

      <LevelsSection />

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="How learning is approached"
            title="Strong foundations, built with purpose."
            intro="Our academic priorities focus on the knowledge, skills and habits children need to keep growing."
            align="center"
            className="mx-auto max-w-3xl"
          />

          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 0.05}>
                  <article className="h-full rounded-2xl border border-navy/8 bg-white p-6 shadow-soft">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-cream text-royal">
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg leading-snug text-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-6 text-ink/60">{pillar.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <p className="mx-auto mt-9 max-w-2xl text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/35">
            The school will share its current programme, daily arrangements and class information
            directly with families.
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Next step"
        title="Find the right starting point."
        intro="Speak with the school about whether Pre-Primary or Primary is the right level for your child."
      />
    </>
  );
}
