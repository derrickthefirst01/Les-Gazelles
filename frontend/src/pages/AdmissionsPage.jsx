import {
  ArrowRight,
  CalendarCheck,
  Check,
  FileText,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  School,
} from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import CtaBand from '../components/layout/CtaBand';
import EnquiryForm from '../components/forms/EnquiryForm';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import { SCHOOL } from '../lib/site';

const STEPS = [
  {
    number: '01',
    icon: FileText,
    title: 'Apply online',
    text: 'Complete the online application form with your child’s details, your contact information and any supporting documents.',
  },
  {
    number: '02',
    icon: MessageCircle,
    title: 'Talk to the school',
    text: 'Send a WhatsApp message, call or email if you would like help or have questions about the right level for your child.',
  },
  {
    number: '03',
    icon: CalendarCheck,
    title: 'Arrange a visit',
    text: 'Speak with the school about visiting so you can see the learning environment and meet the people who will support your child.',
  },
  {
    number: '04',
    icon: Check,
    title: 'Complete enrolment',
    text: 'The school will review your application and guide you through its current enrolment requirements and next steps.',
  },
];

const FAQS = [
  {
    question: 'Which levels does the school offer?',
    answer:
      'Les Gazelles provides Pre-Primary (PPR) and Primary (PR) education as a private day school.',
  },
  {
    question: 'How do I start an admission enquiry?',
    answer:
      'Contact the school by WhatsApp, telephone or email. An enquiry begins a conversation with the school; it does not by itself confirm a place.',
  },
  {
    question: 'Where is the school located?',
    answer:
      'The school is in Musamvu, Karenge, Kibungo, Ngoma District, Eastern Province, Rwanda. Please contact the school before visiting.',
  },
  {
    question: 'Can I ask about fees and available places?',
    answer:
      'Yes. Current fees, available places, term dates and enrolment requirements are confirmed directly by the school. The website does not publish figures that have not been provided by the school.',
  },
  {
    question: 'What documents are needed for enrolment?',
    answer:
      'Requirements are confirmed by the school during the admission conversation. Please ask for the current list so you receive accurate information.',
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Give your child a brighter start."
        intro="Discover the learning opportunities at Les Gazelles Nursery and Primary School. Speak with us about your child, the level you are considering and how to arrange a visit."
        category="Primary"
        fallbackIndex={4}
      />

      <section className="relative overflow-hidden bg-white py-14 lg:py-20">
        <div className="container-wide">
          <Reveal>
            <div className="relative grid overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#0F355F_0%,#164E8A_55%,#2878B8_100%)] shadow-lift lg:grid-cols-[1.15fr_0.85fr]">
              <div
                className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative p-7 text-white sm:p-10 lg:p-12">
                <p className="eyebrow eyebrow-line text-gold-soft">Online application</p>
                <h2 className="mt-5 max-w-lg font-display text-3xl leading-[1.1] text-balance sm:text-4xl">
                  Start your child’s application online.
                </h2>
                <p className="mt-4 max-w-lg text-[15px] leading-7 text-white/65">
                  Complete the school’s application form in a few steps. You will receive a unique
                  reference number when your application is submitted.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button to="/apply/" size="lg">
                    Apply for admission
                    <ArrowRight size={15} aria-hidden="true" />
                  </Button>
                  <Button href={SCHOOL.whatsapp} size="lg" variant="outline">
                    <MessageCircle size={15} aria-hidden="true" />
                    Ask a question
                  </Button>
                </div>
                <p className="mt-5 text-[10px] leading-5 text-white/35">
                  Submitting an application does not confirm a place. The school reviews every
                  application before making a decision.
                </p>
              </div>

              <div className="relative border-t border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-9 lg:border-l lg:border-t-0">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
                  What you will need
                </p>
                <ul className="mt-4 space-y-3">
                  {[
                    'Your child’s full name and date of birth',
                    'The class and academic year you are applying for',
                    'Parent or guardian contact details',
                    'Supporting documents, if available',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[13px] leading-6 text-white/70">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/20 text-gold">
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[10px] leading-5 text-white/35">
                  Your information is used by the school to review your application.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="eyebrow eyebrow-line text-royal">A simple, personal process</p>
            <h2 className="mt-5 font-display text-3xl leading-tight text-navy sm:text-4xl">
              From first question to first day.
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-ink/60">
              Applying online is the quickest way to share your child’s details with the school. You
              can still call, message or visit if you would prefer to talk first.
            </p>
          </div>

          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 0.06}>
                  <article className="relative h-full rounded-2xl border border-navy/8 bg-white p-7 shadow-soft">
                    <span className="absolute right-6 top-5 font-display text-4xl italic text-navy/10">
                      {step.number}
                    </span>
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-gold">
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl text-navy">{step.title}</h3>
                    <p className="mt-2.5 text-[13px] leading-6 text-ink/60">{step.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-gold/30 bg-gold/[0.08] px-5 py-4">
            <p className="flex items-start gap-3 text-xs leading-6 text-navy/70">
              <Info size={15} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <span>
                Submitting a question or an enquiry does not confirm admission. Places and
                enrolment requirements are confirmed by the school.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="eyebrow eyebrow-line text-royal">Before you contact us</p>
              <h2 className="mt-5 font-display text-3xl leading-tight text-navy sm:text-4xl">
                Helpful things to have ready.
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-ink/60">
                A few details help the school give you a useful first answer.
              </p>

              <ul className="mt-7 space-y-3">
                {[
                  'Your child’s age and the level you are considering',
                  'Your preferred way to be contacted',
                  'Any questions about the school day or learning environment',
                  'Whether you would like to arrange a visit',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink/70">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/20 text-navy">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-9 rounded-2xl border border-navy/8 bg-cream p-6">
                <div className="flex items-start gap-3">
                  <School size={18} className="mt-0.5 shrink-0 text-royal" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg text-navy">Fees, places and requirements</h3>
                    <p className="mt-1.5 text-[13px] leading-6 text-ink/60">
                      These details are confirmed directly by the school. Please ask for the current
                      information so that nothing is based on assumption.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <aside>
              <div className="overflow-hidden rounded-[28px] bg-deep p-7 text-white shadow-lift sm:p-8">
                <p className="eyebrow eyebrow-line text-gold-soft">Speak with the school</p>
                <h2 className="mt-4 font-display text-2xl leading-snug sm:text-3xl">
                  We are happy to answer your questions.
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/55">
                  WhatsApp is usually the quickest way to begin. You can also call or email.
                </p>

                <div className="mt-6 space-y-2.5">
                  <Button href={SCHOOL.whatsapp} className="w-full" size="lg">
                    <MessageCircle size={15} aria-hidden="true" />
                    WhatsApp the school
                  </Button>
                  <Button href={SCHOOL.phoneHref} variant="outline" className="w-full">
                    <Phone size={14} aria-hidden="true" />
                    {SCHOOL.phoneDisplay}
                  </Button>
                  <Button href={`mailto:${SCHOOL.email}`} variant="outline" className="w-full">
                    <Mail size={14} aria-hidden="true" />
                    {SCHOOL.email}
                  </Button>
                </div>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <p className="flex items-start gap-3 text-xs leading-6 text-white/45">
                    <MapPin size={15} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                    {SCHOOL.address}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-24 bg-deep py-20 lg:py-24">
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
            <Reveal>
              <p className="eyebrow eyebrow-line text-gold-soft">Admission enquiry</p>
              <h2 className="mt-5 font-display text-3xl leading-tight text-white sm:text-4xl">
                Tell us about your child.
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-7 text-white/55">
                Share a few details and the school office will get back to you to discuss your
                child’s level and the next step.
              </p>

              <ul className="mt-8 space-y-3">
                {[
                  'The school reads every enquiry received here',
                  'Your details are used only to respond to you',
                  'You can also call or message on WhatsApp',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/65">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/20 text-gold">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button href={SCHOOL.whatsapp} variant="outline">
                  <MessageCircle size={14} aria-hidden="true" />
                  WhatsApp instead
                </Button>
                <Button href={SCHOOL.phoneHref} variant="ghost">
                  <Phone size={14} aria-hidden="true" />
                  {SCHOOL.phoneDisplay}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[28px] bg-white p-6 shadow-lift sm:p-8">
                <EnquiryForm type="admission" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="eyebrow eyebrow-line justify-center text-royal">Common questions</p>
              <h2 className="mt-5 font-display text-3xl leading-tight text-navy sm:text-4xl">
                Admission questions, answered.
              </h2>
            </div>

            <div className="mt-9 divide-y divide-navy/10 overflow-hidden rounded-2xl border border-navy/8 bg-white">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-navy marker:hidden">
                    {faq.question}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-navy/12 text-navy/40 transition group-open:rotate-45 group-open:border-gold group-open:text-navy">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pr-10 text-[13px] leading-6 text-ink/60">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Start today"
        title="A conversation is the best first step."
        intro="Tell us a little about your child and ask anything you need to know about the school."
      />
    </>
  );
}
