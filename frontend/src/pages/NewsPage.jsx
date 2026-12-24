import { Copy, Facebook, Mail, MessageCircle, Newspaper, Share2, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import PageHero from '../components/layout/PageHero';
import CtaBand from '../components/layout/CtaBand';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import { SCHOOL } from '../lib/site';

const CATEGORY_LABELS = ['School News', 'Education', 'School Activities', 'Announcements', 'Events'];

export default function NewsPage() {
  const shareUrl = `${window.location.origin}/`;
  const shareText =
    'Les Gazelles Nursery and Primary School in Kibungo, Rwanda — building bright futures through quality education.';

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success('School website link copied.');
    } catch {
      toast.error('Your browser blocked copying. Please copy the address bar instead.');
    }
  };

  return (
    <>
      <PageHero
        eyebrow="News & events"
        title="The school newsroom."
        intro="Announcements, school activities and events will be published here by the school. This page shows only content the school has actually published."
        category="Events"
        fallbackIndex={5}
      />

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-wide">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_LABELS.map((label) => (
              <span
                key={label}
                className="rounded-full border border-navy/10 bg-white px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.12em] text-navy/40"
              >
                {label}
              </span>
            ))}
          </div>

          <Reveal className="mt-8">
            <div className="relative overflow-hidden rounded-[28px] border border-navy/8 bg-white px-6 py-14 text-center shadow-soft sm:px-12 lg:py-20">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-gold/25"
                aria-hidden="true"
              />
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-navy text-gold">
                <Newspaper size={26} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h2 className="mx-auto mt-6 max-w-xl font-display text-3xl leading-tight text-navy sm:text-4xl">
                The newsroom is being prepared.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-ink/60">
                No news articles or events have been published yet. Rather than inventing school
                stories, this space will stay empty until the school publishes real announcements.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href={SCHOOL.whatsapp} size="lg">
                  <MessageCircle size={15} aria-hidden="true" />
                  Ask the school for updates
                </Button>
                <Button to="/gallery/" variant="ghost" size="lg">
                  <Sparkles size={14} aria-hidden="true" />
                  Visit the gallery
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <p className="eyebrow eyebrow-line text-royal">Stay connected</p>
              <h2 className="mt-5 font-display text-3xl leading-tight text-navy sm:text-4xl">
                News travels best through a conversation.
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-ink/60">
                For current information about the school, contact the school directly. WhatsApp,
                telephone and email are the official channels listed on this website.
              </p>

              <div className="mt-7 grid gap-3">
                <a
                  href={SCHOOL.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-navy/8 bg-cream p-4 transition hover:border-navy/20 hover:shadow-soft"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366]/10 text-[#128C4A] transition group-hover:bg-[#25D366] group-hover:text-white">
                    <MessageCircle size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-ink/35">
                      WhatsApp
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-navy">
                      Start a conversation with the school
                    </span>
                  </span>
                </a>
                <a
                  href={`mailto:${SCHOOL.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-navy/8 bg-cream p-4 transition hover:border-navy/20 hover:shadow-soft"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-cream text-royal ring-1 ring-navy/10 transition group-hover:bg-navy group-hover:text-gold">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-ink/35">
                      Email
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-navy">{SCHOOL.email}</span>
                  </span>
                </a>
              </div>
            </div>

            <Reveal delay={0.08}>
              <div className="rounded-[28px] bg-deep p-7 text-white shadow-lift sm:p-9">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-navy">
                  <Share2 size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h2 className="mt-6 font-display text-2xl text-white sm:text-3xl">
                  Share the school with someone.
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/55">
                  Help another family discover Les Gazelles. These buttons share the school website,
                  not a news article.
                </p>

                <div className="mt-6 grid gap-2.5">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#1fbe5b]"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    Share on WhatsApp
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white/10"
                  >
                    <Facebook size={15} aria-hidden="true" />
                    Share on Facebook
                  </a>
                  <button
                    type="button"
                    onClick={copyLink}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white/10"
                  >
                    <Copy size={15} aria-hidden="true" />
                    Copy website link
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Admissions"
        title="Thinking about joining the school?"
        intro="Speak with the school about your child and the level you are considering."
      />
    </>
  );
}
