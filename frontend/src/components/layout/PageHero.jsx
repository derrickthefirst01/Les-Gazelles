import { ChevronRight, Info } from 'lucide-react';
import { usePhotoLibrary } from '../../hooks/usePhotoLibrary';
import { pickPhoto } from '../../lib/photos';
import ResponsiveImage from '../ui/ResponsiveImage';
import DemoBadge from '../ui/DemoBadge';

export default function PageHero({
  eyebrow,
  title,
  intro,
  category = 'School Environment',
  fallbackIndex = 0,
  breadcrumb,
}) {
  const { photos } = usePhotoLibrary();
  const photo = pickPhoto(photos, category, fallbackIndex);

  return (
    <section className="relative isolate overflow-hidden bg-deep text-white">
      <div className="absolute inset-0" aria-hidden="true">
        {photo ? (
          <ResponsiveImage
            image={photo.image}
            alt=""
            sizes="100vw"
            priority
            showErrorLabel={false}
            className="h-full w-full"
            imgClassName="object-cover opacity-60"
          />
        ) : (
          <div className="h-full w-full bg-[linear-gradient(135deg,#0F355F_0%,#164E8A_48%,#2878B8_100%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/85 to-deep/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-transparent to-deep/40" />
        <div
          className="absolute inset-0 opacity-[0.2]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 82% 12%, rgba(244,166,42,0.55) 0, transparent 34%), radial-gradient(circle at 12% 88%, rgba(39,168,117,0.3) 0, transparent 38%)',
          }}
        />
      </div>

      <div className="container-wide relative py-16 sm:py-20 lg:py-24">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white/35"
        >
          <a href="/" className="transition hover:text-gold">
            Home
          </a>
          <ChevronRight size={11} aria-hidden="true" />
          <span className="text-white/60">{breadcrumb || eyebrow}</span>
        </nav>

        <div className="mt-8 max-w-3xl">
          <p className="eyebrow eyebrow-line text-gold-soft">{eyebrow}</p>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-[3.6rem]">
            {title}
          </h1>
          {intro ? (
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-white/60 sm:text-base sm:leading-8">
              {intro}
            </p>
          ) : null}
          {photo?.isDemo ? (
            <div className="mt-6 inline-flex flex-wrap items-center gap-3">
              <DemoBadge />
              <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/35">
                <Info size={11} className="text-gold" aria-hidden="true" />
                Temporary demonstration photograph
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
