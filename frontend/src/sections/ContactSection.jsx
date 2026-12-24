import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { SCHOOL } from '../lib/site';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';

const CONTACTS = [
  {
    icon: Phone,
    label: 'Telephone',
    value: SCHOOL.phoneDisplay,
    href: SCHOOL.phoneHref,
    hint: 'Click to call the school',
  },
  {
    icon: Mail,
    label: 'Email',
    value: SCHOOL.email,
    href: `mailto:${SCHOOL.email}`,
    hint: 'Write to us directly',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with the school',
    href: SCHOOL.whatsapp,
    hint: 'Opens WhatsApp with a message ready',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-cream py-20 lg:py-28">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow eyebrow-line text-royal">Visit us</p>
            <h2 className="mt-5 font-display text-3xl leading-[1.1] text-balance text-navy sm:text-4xl lg:text-[3rem]">
              We would love to hear from you.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-ink/60">
              Whether you are considering enrolment, planning a visit or simply have a question,
              the school is happy to speak with you.
            </p>

            <div className="mt-8 grid gap-3">
              {CONTACTS.map((contact) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    {...(/^https?:/.test(contact.href) ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex items-center gap-4 rounded-2xl border border-navy/8 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-navy/20 hover:shadow-soft"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream text-royal transition group-hover:bg-navy group-hover:text-gold">
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-ink/35">
                        {contact.label}
                      </span>
                      <span className="mt-1 block truncate text-sm font-semibold text-navy">
                        {contact.value}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-ink/40">{contact.hint}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-navy/10 bg-white shadow-soft">
              <div
                className="relative min-h-[220px] flex-1 overflow-hidden bg-mist"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)',
                  backgroundSize: '34px 34px',
                }}
              >
                <div
                  className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(0,0,0,0.09),transparent_55%)]"
                  aria-hidden="true"
                />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-navy text-gold shadow-lift">
                    <span className="absolute inset-0 animate-ping rounded-full bg-navy/20" aria-hidden="true" />
                    <MapPin size={26} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.2em] text-navy/45">
                    Les Gazelles · Kibungo
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold">Address</p>
                <p className="mt-2 font-display text-xl leading-snug text-navy">{SCHOOL.address}</p>
                <div className="mt-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/40">
                  <Clock size={13} className="text-royal" aria-hidden="true" />
                  Please contact the school before visiting
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={SCHOOL.directions} size="sm" variant="navy">
                    <Navigation size={13} aria-hidden="true" />
                    Open directions
                  </Button>
                  <Button href={SCHOOL.phoneHref} size="sm" variant="ghost">
                    <Phone size={13} aria-hidden="true" />
                    Call the school
                  </Button>
                </div>
                <p className="mt-3 text-[10px] leading-5 text-ink/35">
                  Directions open in Google Maps using the school’s listed address.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
