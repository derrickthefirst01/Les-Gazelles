import { Clock, Mail, MessageCircle, Navigation, Phone } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import CtaBand from '../components/layout/CtaBand';
import ContactSection from '../sections/ContactSection';
import EnquiryForm from '../components/forms/EnquiryForm';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import { SCHOOL } from '../lib/site';

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We would love to hear from you."
        intro="Whether you are considering enrolment, planning a visit or simply have a question, the school is happy to speak with you."
        category="School Environment"
        fallbackIndex={3}
      />

      <ContactSection />

      <section id="send-message" className="scroll-mt-24 bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
            <Reveal>
              <p className="eyebrow eyebrow-line text-royal">Send a message</p>
              <h2 className="mt-5 font-display text-3xl leading-tight text-navy sm:text-4xl">
                Write to the school office.
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-7 text-ink/60">
                Leave your details and a short message. The school will reply using the phone
                number or email address you provide.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={SCHOOL.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 rounded-2xl border border-navy/8 bg-cream p-4 transition hover:border-navy/20 hover:shadow-soft"
                >
                  <MessageCircle size={17} className="mt-0.5 shrink-0 text-royal" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold text-navy">Need a quick reply?</span>
                    <span className="mt-0.5 block text-[12px] leading-5 text-ink/50">
                      WhatsApp is usually the fastest way to reach the school.
                    </span>
                  </span>
                </a>
                <a
                  href={SCHOOL.phoneHref}
                  className="flex items-start gap-3 rounded-2xl border border-navy/8 bg-cream p-4 transition hover:border-navy/20 hover:shadow-soft"
                >
                  <Phone size={17} className="mt-0.5 shrink-0 text-royal" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold text-navy">{SCHOOL.phoneDisplay}</span>
                    <span className="mt-0.5 block text-[12px] leading-5 text-ink/50">
                      Call the school office during working hours.
                    </span>
                  </span>
                </a>
                <a
                  href={`mailto:${SCHOOL.email}`}
                  className="flex items-start gap-3 rounded-2xl border border-navy/8 bg-cream p-4 transition hover:border-navy/20 hover:shadow-soft"
                >
                  <Mail size={17} className="mt-0.5 shrink-0 text-royal" aria-hidden="true" />
                  <span>
                    <span className="block break-all text-sm font-semibold text-navy">
                      {SCHOOL.email}
                    </span>
                    <span className="mt-0.5 block text-[12px] leading-5 text-ink/50">
                      Prefer email? Write to the school directly.
                    </span>
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[28px] border border-navy/10 bg-white p-6 shadow-soft sm:p-8">
                <EnquiryForm type="contact" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-navy/8 bg-mist py-14 lg:py-18">
        <div className="container-wide">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <p className="eyebrow eyebrow-line text-royal">Planning a visit</p>
                <h2 className="mt-4 font-display text-3xl leading-tight text-navy sm:text-4xl">
                  Please contact the school before travelling.
                </h2>
                <p className="mt-4 max-w-2xl text-[15px] leading-7 text-ink/60">
                  The school will confirm the best time to visit and share any current guidance for
                  families. If you are coming from outside Kibungo, call or message first so the team
                  can help you plan.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={SCHOOL.whatsapp} size="lg">
                    <MessageCircle size={15} aria-hidden="true" />
                    Message the school
                  </Button>
                  <Button href={SCHOOL.phoneHref} size="lg" variant="ghost">
                    <Phone size={14} aria-hidden="true" />
                    Call first
                  </Button>
                  <Button href={SCHOOL.directions} size="lg" variant="ghost">
                    <Navigation size={14} aria-hidden="true" />
                    Directions
                  </Button>
                </div>
              </div>

              <div className="rounded-2xl border border-navy/8 bg-cream p-6">
                <div className="flex items-start gap-3">
                  <Clock size={18} className="mt-0.5 shrink-0 text-royal" aria-hidden="true" />
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-ink/35">
                      Visiting note
                    </p>
                    <p className="mt-2 text-[13px] leading-6 text-ink/60">
                      Office hours and visiting arrangements are confirmed by the school. Contact the
                      team before you travel so your visit can be planned properly.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Admissions"
        title="Give your child a brighter start."
        intro="Ask about Pre-Primary or Primary and the school will guide you through the next step."
      />
    </>
  );
}
