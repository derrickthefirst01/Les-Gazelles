import { useEffect, useRef, useState } from 'react';

const MIN_VISIBLE_MS = 650;
const SAFETY_MS = 3800;
const EXIT_MS = 480;
const NAV_DELAY_MS = 420;

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const finishedRef = useRef(false);

  useEffect(() => {
    const started = performance.now();
    let timer;

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      const elapsed = performance.now() - started;
      timer = window.setTimeout(
        () => setLeaving(true),
        Math.max(0, MIN_VISIBLE_MS - elapsed)
      );
    };

    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish, { once: true });
    }

    const safety = window.setTimeout(finish, SAFETY_MS);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(safety);
      window.removeEventListener('load', finish);
    };
  }, []);

  useEffect(() => {
    if (!leaving) return undefined;
    const timer = window.setTimeout(() => setVisible(false), EXIT_MS + 60);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;
      if (link.dataset.noLoader !== undefined) return;

      let url;
      try {
        url = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        return;
      }

      event.preventDefault();
      setLeaving(false);
      setVisible(true);
      window.setTimeout(() => {
        window.location.assign(url.href);
      }, NAV_DELAY_MS);
    };

    const onPageShow = (event) => {
      if (event.persisted) {
        setVisible(false);
        setLeaving(true);
      }
    };

    document.addEventListener('click', onClick);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-deep text-white transition-opacity duration-[480ms] ease-out ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading Les Gazelles Nursery and Primary School"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle at 22% 18%, rgba(40,120,184,0.55) 0, transparent 42%), radial-gradient(circle at 82% 82%, rgba(244,166,42,0.28) 0, transparent 38%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-growth/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-1/4 h-64 w-64 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="relative grid h-24 w-24 place-items-center">
          <span
            className="absolute inset-0 rounded-full border border-gold/40 animate-ping"
            aria-hidden="true"
          />
          <span
            className="absolute inset-2 rounded-full border border-white/15"
            aria-hidden="true"
          />
          <span className="relative grid h-16 w-16 place-items-center rounded-full bg-white/10 shadow-[0_20px_60px_-20px_rgba(244,166,42,0.7)] ring-1 ring-gold/50 backdrop-blur">
            <span className="font-display text-2xl font-semibold tracking-tight text-gold">LG</span>
          </span>
        </div>

        <p className="mt-7 font-display text-2xl tracking-[0.02em] text-white sm:text-3xl">
          Les Gazelles
        </p>
        <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.28em] text-white/50">
          Nursery &amp; Primary School
        </p>

        <div className="relative mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <span
            className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-gold animate-loading-bar"
            aria-hidden="true"
          />
        </div>

        <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/35">
          Building bright futures
        </p>
      </div>
    </div>
  );
}
