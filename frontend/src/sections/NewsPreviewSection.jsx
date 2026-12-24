import { ArrowUpRight, CalendarDays, MessageCircle, Newspaper } from 'lucide-react';
import { SCHOOL } from '../lib/site';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';

export default function NewsPreviewSection() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 lg:py-28">
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-wide relative">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="eyebrow eyebrow-line text-royal">News &amp; events</p>
            <h2 className="mt-5 font-display text-3xl leading-[1.1] text-balance text-navy sm:text-4xl lg:text-[3rem]">
              What is happening at school.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-7 text-ink/65">
              Announcements, school activities and events are published here by the school. We do
              not invent news stories, so this space stays honest until the school has something to
              share.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/news/" variant="navy">
                Visit the newsroom
                <ArrowUpRight size={14} aria-hidden="true" />
              </Button>
              <Button href={SCHOOL.whatsapp} variant="ghost">
                <MessageCircle size={14} aria-hidden="true" />
                Ask for updates
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-[32px] border border-navy/8 bg-white p-7 shadow-soft sm:p-9">
              <div
                className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full border border-gold/25"
                aria-hidden="true"
              />
              <span className="grid h-12 w-12 place-items-center rounded-full bg-navy text-gold">
                <Newspaper size={20} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <p className="mt-6 text-[9px] font-bold uppercase tracking-[0.2em] text-royal">
                The school newsroom
              </p>
              <h3 className="mt-2 font-display text-2xl leading-snug text-navy">
                No articles have been published yet.
              </h3>
              <p className="mt-3 text-[13px] leading-6 text-ink/60">
                When the school publishes a real announcement or event, it will appear here with a
                date, category and photograph.
              </p>

              <div className="mt-6 flex items-center gap-3 rounded-2xl bg-mist p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-royal shadow-sm">
                  <CalendarDays size={17} aria-hidden="true" />
                </span>
                <p className="text-[11px] leading-5 text-ink/55">
                  For current dates and school information, please contact the school office
                  directly.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
