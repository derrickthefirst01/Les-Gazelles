import { CalendarDays, Check, Clock3, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import ApplicationForm from '../components/forms/ApplicationForm';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import { SCHOOL } from '../lib/site';

const NEXT_STEPS = [
  'The school reviews the application and documents.',
  'The school contacts you using the details provided.',
  'If needed, arrange a visit or a conversation.',
  'The school confirms the place and enrolment requirements.',
];

export default function ApplyPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream pb-16 pt-12 sm:pb-20">
        <div
          className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-royal/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-10 top-24 hidden h-32 w-32 rounded-full border-[12px] border-gold/20 lg:block"
          aria-hidden="true"
        />
        <div className="container-wide relative">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-navy/35"
          >
            <a href="/" className="transition hover:text-royal">
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a href="/admissions/" className="transition hover:text-royal">
              Admissions
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-navy/60">Apply</span>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-growth/30 bg-growth-soft px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-navy">
                <span className="h-1.5 w-1.5 rounded-full bg-growth" aria-hidden="true" />
                Online applications
              </span>
              <h1 className="mt-6 max-w-3xl font-display text-4xl leading-[1.04] text-balance text-navy sm:text-5xl lg:text-[3.8rem]">
                Apply for admission.
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-ink/65">
                Share your child’s details with Les Gazelles Nursery and Primary School. The form
                takes a few minutes and you will receive a reference number when it is submitted.
              </p>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-bold uppercase tracking-[0.14em] text-ink/45">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={13} className="text-growth" aria-hidden="true" />
                  Reviewed by school staff
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 size={13} className="text-royal" aria-hidden="true" />
                  About 5 minutes
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={13} className="text-gold-dark" aria-hidden="true" />
                  Kibungo, Ngoma
                </span>
              </div>
            </div>

            <div className="rounded-[32px] border border-navy/8 bg-white p-6 shadow-soft sm:p-7">
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-gold">
                  <CalendarDays size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-royal">
                    What happens next
                  </p>
                  <p className="mt-1.5 font-display text-xl leading-snug text-navy">
                    From application to enrolment.
                  </p>
                </div>
              </div>

              <ol className="mt-5 space-y-3">
                {NEXT_STEPS.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-[12px] leading-5 text-ink/60">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-cream text-[9px] font-bold text-royal">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>

              <div className="mt-6 rounded-2xl bg-mist p-4">
                <p className="text-[11px] leading-5 text-ink/55">
                  Need help or prefer to talk first? The school office is happy to assist.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={SCHOOL.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-navy shadow-sm transition hover:text-royal"
                  >
                    <Phone size={12} aria-hidden="true" />
                    Call
                  </a>
                  <a
                    href={SCHOOL.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-navy shadow-sm transition hover:text-royal"
                  >
                    <MessageCircle size={12} aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="application" className="relative overflow-hidden bg-mist py-16 lg:py-20">
        <div className="container-wide">
          <div className="grid gap-8 lg:grid-cols-[0.32fr_1fr] lg:items-start lg:gap-10">
            <aside className="lg:sticky lg:top-28">
              <Reveal>
                <div className="rounded-[28px] border border-navy/8 bg-white p-6 shadow-soft">
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-royal">
                    Before you begin
                  </p>
                  <ul className="mt-4 space-y-3">
                    {[
                      'The student’s name, date of birth and nationality',
                      'The class and academic year you want to apply for',
                      'Parent or guardian contact details',
                      'Supporting documents, if you have them',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[12px] leading-5 text-ink/60">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-growth-soft text-growth">
                          <Check size={11} strokeWidth={3} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-navy/8 pt-4 text-[10px] leading-5 text-ink/40">
                    Documents are stored privately and are available only to authorised school
                    staff.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-4 rounded-[28px] bg-deep p-6 text-white">
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gold">
                    Speak to the school
                  </p>
                  <p className="mt-2 font-display text-xl leading-snug">
                    We can help with your application.
                  </p>
                  <div className="mt-4 space-y-2">
                    <Button href={SCHOOL.phoneHref} className="w-full" size="sm" variant="gold">
                      <Phone size={13} aria-hidden="true" />
                      {SCHOOL.phoneDisplay}
                    </Button>
                    <Button href={SCHOOL.whatsapp} className="w-full" size="sm" variant="outline">
                      <MessageCircle size={13} aria-hidden="true" />
                      WhatsApp
                    </Button>
                  </div>
                </div>
              </Reveal>
            </aside>

            <div>
              <ApplicationForm />
              <p className="mt-5 text-center text-[10px] leading-5 text-ink/40">
                For questions about the application process, contact{' '}
                <a href={`mailto:${SCHOOL.email}`} className="font-semibold text-royal">
                  {SCHOOL.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
