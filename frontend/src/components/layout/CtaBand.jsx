import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { SCHOOL } from '../../lib/site';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

export default function CtaBand({
  eyebrow = 'Admissions',
  title = 'Give your child a brighter start.',
  intro = 'Speak with the school about your child, the level you are considering and how to arrange a visit.',
}) {
  return (
    <section className="bg-cream pb-20 lg:pb-28">
      <div className="container-wide">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-deep px-7 py-12 text-white shadow-lift sm:px-10 lg:px-14 lg:py-16">
            <div
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/5"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-royal/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div>
                <p className="eyebrow eyebrow-line text-gold-soft">{eyebrow}</p>
                <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.1] text-balance sm:text-4xl lg:text-[2.9rem]">
                  {title}
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-7 text-white/60">{intro}</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Button href={SCHOOL.whatsapp} size="lg">
                  <MessageCircle size={15} aria-hidden="true" />
                  Admission enquiry
                </Button>
                <Button href={SCHOOL.phoneHref} size="lg" variant="outline">
                  <Phone size={14} aria-hidden="true" />
                  {SCHOOL.phoneDisplay}
                </Button>
                <a
                  href="/admissions/"
                  className="inline-flex w-full items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45 transition hover:text-gold lg:mt-2 lg:w-auto lg:justify-end"
                >
                  See how admissions work
                  <ArrowRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
