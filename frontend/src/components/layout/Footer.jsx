import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Logo from '../ui/Logo';
import { SCHOOL } from '../../lib/site';
import { useEffect, useState } from 'react';
import { developerApi } from '../../lib/api';
import LanguageThemeControls from './LanguageThemeControls';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Our School', href: '/about/' },
  { label: 'Academics', href: '/academics/' },
  { label: 'Our Teachers', href: '/teachers/' },
  { label: 'School Life', href: '/school-life/' },
];

const EDUCATION_LINKS = [
  { label: 'Pre-Primary (PPR)', href: '/pre-primary/' },
  { label: 'Primary (PR)', href: '/primary/' },
  { label: 'Apply Online', href: '/apply/' },
  { label: 'News & Events', href: '/news/' },
  { label: 'School Gallery', href: '/gallery/' },
  { label: 'Contact Us', href: '/contact/' },
];

export default function Footer() {
  const [developersVisible, setDevelopersVisible] = useState(false);
  useEffect(() => {
    developerApi.public()
      .then((data) => setDevelopersVisible(Boolean(data?.visible)))
      .catch(() => setDevelopersVisible(false));
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-deep text-white/65">
      <div className="container-wide relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">
              A private day school in Musamvu, Karenge, Kibungo, offering pre-primary and primary
              education. Building bright futures through quality education.
            </p>
            <a
              href="/apply/"
              className="mt-7 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gold transition hover:text-gold-soft"
            >
              Apply online for admission
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={SCHOOL.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white/60 transition hover:border-white/35 hover:bg-white/10 hover:text-white"
                aria-label="WhatsApp the school"
              >
                <MessageCircle size={16} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SCHOOL.email}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white/60 transition hover:border-gold/40 hover:bg-gold/10 hover:text-gold"
                aria-label={`Email ${SCHOOL.email}`}
              >
                <Mail size={16} aria-hidden="true" />
              </a>
              <a
                href={SCHOOL.phoneHref}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white/60 transition hover:border-gold/40 hover:bg-gold/10 hover:text-gold"
                aria-label={`Call ${SCHOOL.phoneDisplay}`}
              >
                <Phone size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/40">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/65 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/40">
              Education
            </h3>
            <ul className="mt-5 space-y-3">
              {EDUCATION_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/65 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/40">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={SCHOOL.directions}
                  target="_blank"
                  rel="noreferrer"
                  className="leading-6 transition-colors hover:text-gold"
                >
                  {SCHOOL.address}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <a href={SCHOOL.phoneHref} className="transition-colors hover:text-gold">
                  {SCHOOL.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${SCHOOL.email}`} className="transition-colors hover:text-gold">
                  {SCHOOL.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-[11px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SCHOOL.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {developersVisible ? <a href="/developers/" className="transition-colors hover:text-gold">Meet Our Developers</a> : null}
            <LanguageThemeControls compact />
            <span>Demonstration photographs are clearly labelled.</span>
            <a href="/admin/" className="transition-colors hover:text-gold">
              Content studio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
