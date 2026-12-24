import {
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Palette,
  Sprout,
  Users,
} from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';

const PILLARS = [
  {
    icon: BookOpen,
    title: 'Quality Education',
    description: 'A purposeful learning programme for pre-primary and primary children.',
  },
  {
    icon: GraduationCap,
    title: 'Dedicated Teaching',
    description: 'Teachers who know their pupils and guide them with care and patience.',
  },
  {
    icon: Sprout,
    title: 'Child Development',
    description: 'Attention to confidence, character and social growth, not only academic results.',
  },
  {
    icon: Palette,
    title: 'Creative Learning',
    description: 'Space for curiosity, imagination and hands-on discovery every day.',
  },
  {
    icon: HeartHandshake,
    title: 'Welcoming Environment',
    description: 'A calm, friendly campus where children feel safe, seen and valued.',
  },
  {
    icon: Users,
    title: 'Parent Engagement',
    description: 'Open communication with families as partners in each child’s progress.',
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 18%, rgba(255,255,255,0.16) 0, transparent 38%), radial-gradient(circle at 88% 82%, rgba(255,255,255,0.05) 0, transparent 42%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/5"
        aria-hidden="true"
      />

      <div className="container-wide relative">
        <SectionHeading
          align="center"
          tone="light"
          eyebrow="Why choose Les Gazelles"
          title="A school built around your child."
          intro="These are the priorities that guide our school community every day."
          className="mx-auto max-w-3xl"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={index * 0.05}>
                <article className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-white/[0.07] sm:p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gold/10 text-gold ring-1 ring-gold/20 transition group-hover:bg-gold group-hover:text-navy">
                    <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-white">{pillar.title}</h3>
                  <p className="mt-2.5 text-[13px] leading-6 text-white/55">{pillar.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mx-auto mt-9 max-w-2xl text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-white/30">
          Presented as the school’s priorities rather than measured guarantees.
        </p>
      </div>
    </section>
  );
}
