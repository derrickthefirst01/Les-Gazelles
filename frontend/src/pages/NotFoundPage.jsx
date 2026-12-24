import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Logo from '../components/ui/Logo';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-deep text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.14) 0, transparent 40%), radial-gradient(circle at 85% 75%, rgba(255,255,255,0.05) 0, transparent 45%)',
        }}
        aria-hidden="true"
      />
      <div className="container-wide relative flex flex-1 flex-col">
        <div className="py-8">
          <Logo variant="light" />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center pb-20 text-center">
          <p className="font-display text-[7rem] leading-none text-gold/25 sm:text-[10rem]">404</p>
          <h1 className="mt-2 font-display text-3xl text-white sm:text-4xl">
            This page could not be found.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/55">
            The page may have moved, or the link may be incomplete. Return to the homepage to continue
            exploring Les Gazelles.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/">
              <ArrowLeft size={14} aria-hidden="true" />
              Back to homepage
            </Button>
            <Button to="/gallery/" variant="outline">
              View the gallery
              <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
          </div>
          <a
            href="/contact/"
            className="mt-8 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40 transition hover:text-gold"
          >
            Contact the school
          </a>
        </div>
      </div>
    </div>
  );
}
