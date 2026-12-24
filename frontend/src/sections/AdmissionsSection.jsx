import { ArrowUpRight, Check, MessageCircle, Phone } from 'lucide-react';
import { usePhotoLibrary } from '../hooks/usePhotoLibrary';
import { pickPhoto } from '../lib/photos';
import { SCHOOL } from '../lib/site';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import DemoBadge from '../components/ui/DemoBadge';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';

const STEPS = [
  'Speak with the school about your child',
  'Choose Pre-Primary (PPR) or Primary (PR)',
  'Arrange a visit to see the campus',
];

export default function AdmissionsSection() {
  const { photos } = usePhotoLibrary();
  const photo = pickPhoto(photos, 'Primary', 4);

  return (
    <section id="admissions" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="container-wide">
        <Reveal>
          <div className="grid overflow-hidden rounded-[32px] bg-deep shadow-lift lg:grid-cols-[1.1fr_1fr]">
            <div className="relative p-7 sm:p-10 lg:p-14">
              <div
                className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-royal/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="eyebrow eyebrow-line text-gold-soft">Admissions</p>
                <h2 className="mt-5 max-w-lg font-display text-3xl leading-[1.1] text-balance text-white sm:text-4xl lg:text-[3rem]">
                  Give your child a brighter start.
                </h2>
                <p className="mt-5 max-w-md text-[15px] leading-7 text-white/60">
                  Discover the learning opportunities at Les Gazelles Nursery and Primary School.
                  Speak with us about your child and the level you are considering.
                </p>

                <ul className="mt-7 space-y-3">
                  {STEPS.map((step) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-white/70">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-navy">
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap gap-3">
                  <Button href={SCHOOL.whatsapp} size="lg">
                    <MessageCircle size={15} aria-hidden="true" />
                    Admission enquiry
                  </Button>
                  <Button to="/contact/" size="lg" variant="outline">
                    Contact our school
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Button>
                </div>

                <p className="mt-5 text-[10px] leading-5 text-white/30">
                  An enquiry starts a conversation with the school. It does not confirm admission.
                </p>
              </div>
            </div>

            <div className="relative min-h-[320px] lg:min-h-full">
              <ResponsiveImage
                image={photo?.image}
                alt={photo?.title || 'Learning at Les Gazelles'}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="absolute inset-0 h-full w-full"
                showErrorLabel={false}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/20 to-transparent"
                aria-hidden="true"
              />
              {photo?.isDemo ? (
                <div className="absolute right-4 top-4">
                  <DemoBadge />
                </div>
              ) : null}

              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-deep/55 p-5 backdrop-blur-lg sm:inset-x-6 sm:bottom-6">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
                  Speak to the school
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={SCHOOL.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-white/20"
                  >
                    <Phone size={13} className="text-gold" aria-hidden="true" />
                    {SCHOOL.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${SCHOOL.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-white/20"
                  >
                    {SCHOOL.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
