import { ArrowRight, BookOpen, HeartHandshake, Lightbulb, Users } from 'lucide-react';
import CtaBand from '../components/layout/CtaBand';
import PageHero from '../components/layout/PageHero';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import { SCHOOL } from '../lib/site';

const TEACHING_VALUES = [
  {
    icon: HeartHandshake,
    title: 'Care first',
    text: 'Children learn best when they feel safe, respected and known by the adults around them.',
  },
  {
    icon: BookOpen,
    title: 'Purposeful teaching',
    text: 'Lessons are planned with clear goals, patient explanation and regular practice.',
  },
  {
    icon: Lightbulb,
    title: 'Curiosity encouraged',
    text: 'Questions are welcome. Children are helped to think, explain and try again.',
  },
  {
    icon: Users,
    title: 'Partnership with families',
    text: 'Teachers keep an open line with parents about how each child is progressing.',
  },
];

export default function TeachersPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Teachers"
        title="Teachers who know their pupils."
        intro="Les Gazelles is built on the care and attention of its teaching team. Teachers guide children through the school day with patience, encouragement and high expectations for every learner."
        category="School Environment"
        fallbackIndex={1}
        breadcrumb="Our Teachers"
      />

      <section className="border-b border-navy/8 bg-cream">
        <div className="container-wide grid gap-px bg-navy/8 sm:grid-cols-3">
          {[
            ['Pre-Primary', 'PPR', 'A warm start for early learners'],
            ['Primary', 'PR', 'Confident foundations for the next step'],
            ['One school', 'Community', 'Care, learning and family partnership'],
          ].map(([label, value, description]) => (
            <div key={label} className="bg-cream px-6 py-7 sm:px-7">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-royal">{label}</p>
              <p className="mt-2 font-display text-2xl text-navy">{value}</p>
              <p className="mt-1 text-xs leading-5 text-ink/50">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow eyebrow-line justify-center text-royal">How our teachers work</p>
            <h2 className="mt-5 font-display text-3xl leading-tight text-navy sm:text-4xl">
              Teaching with care and purpose.
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-ink/60">
              These priorities shape the way children are taught and supported at Les Gazelles.
            </p>
          </div>

          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TEACHING_VALUES.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 0.05} className="h-full">
                  <article className="h-full rounded-[24px] border border-navy/8 bg-cream p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-royal shadow-sm">
                      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg text-navy">{value.title}</h3>
                    <p className="mt-2 text-[13px] leading-6 text-ink/60">{value.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep py-20 text-white lg:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 20%, rgba(40,120,184,0.5) 0, transparent 42%), radial-gradient(circle at 85% 80%, rgba(244,166,42,0.22) 0, transparent 40%)',
          }}
          aria-hidden="true"
        />
        <div className="container-wide relative grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow eyebrow-line text-gold-soft">Teacher profiles</p>
            <h2 className="mt-5 max-w-xl font-display text-3xl leading-tight sm:text-4xl">
              Meet the team when you visit.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-white/60">
              The best way to understand a school is to meet the people in it. Arrange a visit to
              speak with the school, see the learning environment and ask your questions directly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact/" variant="gold">
                Arrange a visit
              </Button>
              <Button href={SCHOOL.phoneHref} variant="outline">
                {SCHOOL.phoneDisplay}
              </Button>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.05] p-7 backdrop-blur-sm sm:p-8">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
              For the school office
            </p>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Staff photographs, names, positions and short biographies can be added to this page
              when the school supplies them. No profiles have been published yet.
            </p>
            <p className="mt-5 border-t border-white/10 pt-5 text-[11px] leading-5 text-white/35">
              This avoids presenting temporary or stock photographs as real members of staff.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Join the school"
        title="Come and meet the people who will teach your child."
        intro="Arrange a conversation or a visit with the school office."
      />
    </>
  );
}
