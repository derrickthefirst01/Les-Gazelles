import { BookHeart, Compass, Eye, Flag, HandHeart, Sparkles } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import CtaBand from '../components/layout/CtaBand';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';

const COMMITMENTS = [
  {
    icon: BookHeart,
    title: 'Learning with care',
    text: 'We want children to feel safe enough to try, to ask and to make mistakes as part of learning.',
  },
  {
    icon: Compass,
    title: 'Purpose in every stage',
    text: 'Pre-primary and primary each have their own priorities, guided by what children need at that age.',
  },
  {
    icon: HandHeart,
    title: 'Partnership with families',
    text: 'We value honest, respectful communication between the school and the home.',
  },
  {
    icon: Sparkles,
    title: 'Confidence for what comes next',
    text: 'Our aim is to help children leave each stage ready, curious and proud of their progress.',
  },
];

export default function MissionVisionPage() {
  return (
    <>
      <PageHero
        eyebrow="Mission & vision"
        title="Clear purpose. Bright futures."
        intro="The school’s mission and vision describe what we are working towards for every child, every day, in Kibungo."
        category="Learning Activities"
        fallbackIndex={2}
        breadcrumb="Mission & Vision"
      />

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-wide">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal>
              <article className="relative h-full overflow-hidden rounded-[28px] bg-deep p-8 text-white shadow-lift sm:p-10">
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/8"
                  aria-hidden="true"
                />
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-navy">
                  <Flag size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <p className="mt-7 text-[9px] font-bold uppercase tracking-[0.22em] text-gold-soft">
                  Our mission
                </p>
                <h2 className="mt-3 font-display text-3xl leading-[1.15] sm:text-[2.4rem]">
                  To build strong foundations for a lifetime of learning.
                </h2>
                <p className="mt-5 text-sm leading-7 text-white/60">
                  Les Gazelles exists to give children in our community a caring, purposeful start:
                  an education that develops knowledge, confidence, character and a genuine love of
                  learning.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="relative h-full overflow-hidden rounded-[28px] border border-navy/8 bg-white p-8 shadow-soft sm:p-10">
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-gold/25"
                  aria-hidden="true"
                />
                <span className="grid h-12 w-12 place-items-center rounded-full bg-cream text-royal">
                  <Eye size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <p className="mt-7 text-[9px] font-bold uppercase tracking-[0.22em] text-royal">
                  Our vision
                </p>
                <h2 className="mt-3 font-display text-3xl leading-[1.15] text-navy sm:text-[2.4rem]">
                  A school where every child is known, encouraged and ready to grow.
                </h2>
                <p className="mt-5 text-sm leading-7 text-ink/60">
                  We are working towards a school community in which children leave each stage with
                  strong foundations, quiet confidence and the curiosity to keep learning.
                </p>
              </article>
            </Reveal>
          </div>

          <div className="mt-12 rounded-2xl border border-gold/25 bg-gold/[0.08] px-6 py-5 text-center">
            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-navy/40">
              Our guiding slogan
            </p>
            <p className="mt-2 font-display text-xl text-navy sm:text-2xl">
              Building bright futures through quality education.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="What it means in practice"
            title="Commitments that shape the school day."
            intro="Our mission is not a poster on the wall. It guides the way children are taught, welcomed and supported each day."
            className="mx-auto max-w-3xl"
            align="center"
          />

          <div className="mt-11 grid gap-4 sm:grid-cols-2">
            {COMMITMENTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.05}>
                  <article className="flex h-full gap-4 rounded-2xl border border-navy/8 bg-cream p-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-royal shadow-sm">
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg text-navy">{item.title}</h3>
                      <p className="mt-1.5 text-[13px] leading-6 text-ink/60">{item.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Join the school community"
        title="Come and see what we are building."
        intro="Arrange a conversation or a visit, and see the learning environment for yourself."
      />
    </>
  );
}
