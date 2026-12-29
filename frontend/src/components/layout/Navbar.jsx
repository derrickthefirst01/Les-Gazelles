import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import LanguageThemeControls, { translatedLabel } from './LanguageThemeControls';
import { useLanguage } from '../../hooks/useLanguage';
import { NAV_LINKS, SCHOOL } from '../../lib/site';
import { getVisitorToken } from '../../lib/visitorAuth';

function normalisePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/';
}

export default function Navbar() {
  const language = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = normalisePath(window.location.pathname);
  const visitorSignedIn = Boolean(getVisitorToken());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (link) => {
    if (link.href === '/') return pathname === '/';
    if (link.label === 'Admissions') {
      return pathname === '/admissions' || pathname === '/apply';
    }
    const target = normalisePath(link.href);
    if (pathname === target) return true;
    return link.children?.some((child) => pathname === normalisePath(child.href)) || false;
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-navy/10 bg-cream/95 shadow-[0_10px_40px_-30px_rgba(0,0,0,0.4)] backdrop-blur-xl'
          : 'border-transparent bg-cream'
      }`}
    >
      <div className="container-wide flex h-[74px] items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-4 xl:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = isActive(link);
            return (
              <div key={translatedLabel(link.label, language)} className="group relative">
                <a
                  href={link.href}
                  className={`relative inline-flex items-center gap-1 py-2 text-[10px] font-bold uppercase tracking-[0.15em] transition-colors ${
                    active ? 'text-royal' : 'text-navy/65 hover:text-navy'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  {translatedLabel(link.label, language)}
                  {link.children ? (
                    <ChevronDown
                      size={11}
                      strokeWidth={2.4}
                      className="text-navy/35 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                    aria-hidden="true"
                  />
                </a>

                {link.children ? (
                  <div className="invisible absolute left-1/2 top-full z-50 w-60 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white p-2 shadow-lift">
                      {link.children.map((child) => (
                        <a
                          key={translatedLabel(child.label, language)}
                          href={child.href}
                          className="flex items-center justify-between rounded-xl px-3.5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-navy/70 transition hover:bg-cream hover:text-navy"
                        >
                          {child.label}
                          <ArrowUpRight size={13} className="text-gold" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <a href={visitorSignedIn ? "/account/" : "/sign-in/"} className="rounded-full border border-royal/30 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-royal transition hover:bg-royal hover:text-white">{visitorSignedIn ? "My Account" : "Sign in"}</a>
          {!visitorSignedIn && <a href="/sign-up/" className="rounded-full bg-royal px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-navy">Sign Up</a> }
          <LanguageThemeControls />
          <a
            href={SCHOOL.phoneHref}
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy transition hover:border-royal/40 hover:bg-royal/5 2xl:inline-flex"
            aria-label={`Call ${SCHOOL.phoneDisplay}`}
          >
            <Phone size={16} strokeWidth={2} aria-hidden="true" />
          </a>
          <Button to="/apply/" size="sm" className="h-11 px-6">
            {translatedLabel('Apply Now', language)}
            <ArrowUpRight size={14} strokeWidth={2.4} aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy transition hover:bg-navy/5 xl:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[72svh] overflow-y-auto border-t border-navy/10 bg-cream xl:hidden"
          >
            <div className="container-wide py-6">
              <nav className="flex flex-col" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => (
                  <div key={link.label} className="border-b border-navy/8 py-4">
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between text-sm font-semibold uppercase tracking-[0.14em] ${
                        isActive(link) ? 'text-royal' : 'text-navy'
                      }`}
                      aria-current={isActive(link) ? 'page' : undefined}
                    >
                      {link.label}
                      <ArrowUpRight size={15} className="text-navy/35" aria-hidden="true" />
                    </a>
                    {link.children ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {link.children.map((child) => (
                          <a
                            key={child.label}
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="rounded-full border border-navy/12 bg-white px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.1em] text-navy/55 transition hover:border-navy/30 hover:text-navy"
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-3">
                <a href={visitorSignedIn ? "/account/" : "/sign-in/"} onClick={() => setOpen(false)} className="rounded-full border border-royal/30 px-4 py-3 text-center text-xs font-bold uppercase tracking-widest text-royal">{visitorSignedIn ? "My Account" : "Visitor sign in"}</a>
                {!visitorSignedIn && <a href="/sign-up/" onClick={() => setOpen(false)} className="rounded-full bg-royal px-4 py-3 text-center text-xs font-bold uppercase tracking-widest text-white">Create visitor account</a>}
                <a href="/admin/" onClick={() => setOpen(false)} className="text-center text-xs font-semibold text-ink/50">Staff portal</a>
                <LanguageThemeControls compact />
                <Button to="/apply/" className="w-full">
                  Apply Now
                </Button>
                <Button to="/admissions/" variant="ghost" className="w-full">
                  Admissions information
                </Button>
                <Button href={SCHOOL.phoneHref} variant="ghost" className="w-full">
                  <Phone size={14} aria-hidden="true" />
                  {SCHOOL.phoneDisplay}
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
