import { ArrowRight, BadgeCheck, HeartHandshake, MapPin, Quote } from 'lucide-react';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import { useLanguage } from '../hooks/useLanguage';

const FACTS = [
  {
    icon: BadgeCheck,
    label: 'Two stages',
    value: 'PPR & PR',
    note: 'Pre-Primary and Primary on one campus',
  },
  {
    icon: HeartHandshake,
    label: 'School type',
    value: 'Private day school',
    note: 'A caring setting for young learners',
  },
  {
    icon: MapPin,
    label: 'Where we are',
    value: 'Kibungo, Ngoma',
    note: 'Musamvu, Karenge, Eastern Province',
  },
];

export default function WelcomeSection() {
  const language = useLanguage();
  const translations = {
    en: {
      eyebrow: 'A welcome from the school',
      title: 'Every child is known, encouraged and given room to grow.',
      intro: 'Welcome to Les Gazelles Nursery and Primary School. We are a private day school serving families in Musamvu, Karenge and the wider Kibungo community. Our work is guided by a simple belief: a good school helps children feel safe, seen and capable.',
      second: 'From the first days of pre-primary to the growing independence of primary school, we give children patient guidance, purposeful learning and the confidence to keep trying. We look forward to welcoming your family.',
      management: 'The school management', about: 'About our school', mission: 'Our mission & vision',
    },
    rw: {
      eyebrow: 'Ubutumwa bw’ikaze bw’ishuri',
      title: 'Buri mwana aramenyekana, agaterwa inkunga kandi agahabwa amahirwe yo gukura.',
      intro: 'Murakaza neza mu Ishuri ry’incuke n’abanza rya Les Gazelles. Ni ishuri ryigenga ryakira imiryango yo muri Musamvu, Karenge no mu gace ka Kibungo. Twemera ko ishuri ryiza rifasha abana kumva batekanye, bitabwaho kandi bashoboye.',
      second: 'Kuva mu mashuri y’incuke kugeza mu mashuri abanza, duha abana ubuyobozi bwihangana, amasomo afite intego n’icyizere cyo gukomeza kugerageza. Twishimiye kwakira umuryango wawe.',
      management: 'Ubuyobozi bw’ishuri', about: 'Ibyerekeye ishuri', mission: 'Intego n’icyerekezo',
    },
    fr: {
      eyebrow: 'Bienvenue de la part de l’école',
      title: 'Chaque enfant est connu, encouragé et accompagné pour grandir.',
      intro: 'Bienvenue à l’école maternelle et primaire Les Gazelles. Nous sommes une école privée qui accueille les familles de Musamvu, Karenge et de la communauté de Kibungo. Nous croyons qu’une bonne école aide chaque enfant à se sentir en sécurité, reconnu et capable.',
      second: 'De la maternelle aux premières années du primaire, nous accompagnons les enfants avec patience, des apprentissages utiles et la confiance nécessaire pour persévérer. Nous serons heureux d’accueillir votre famille.',
      management: 'La direction de l’école', about: 'À propos de notre école', mission: 'Notre mission et notre vision',
    },
  };
  const copy = translations[language] || translations.en;
  const t = (key, fallback) => copy[key] || fallback;
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div
        className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-wide relative">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow eyebrow-line text-royal">{t('eyebrow', 'A welcome from the school')}</p>
            <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.12] text-balance text-navy sm:text-4xl lg:text-[3rem]">
              {t('title', 'Every child is known, encouraged and given room to grow.')}
            </h2>

            <div className="relative mt-7 max-w-2xl rounded-[28px] border border-navy/8 bg-mist p-6 sm:p-8">
              <span className="absolute -top-4 left-6 grid h-9 w-9 place-items-center rounded-full bg-gold text-deep shadow-soft">
                <Quote size={16} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <p className="text-[15px] leading-8 text-ink/70">{t('intro', 'Welcome to Les Gazelles Nursery and Primary School. We are a private day school serving families in Musamvu, Karenge and the wider Kibungo community. Our work is guided by a simple belief: a good school helps children feel safe, seen and capable.')}</p>
              <p className="mt-4 text-[15px] leading-8 text-ink/70">{t('second', 'From the first days of pre-primary to the growing independence of primary school, we give children patient guidance, purposeful learning and the confidence to keep trying. We look forward to welcoming your family.')}</p>
              <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-navy/55">
                {t('management', 'The school management')}
                <span className="mt-1 block font-medium normal-case tracking-normal text-ink/40">
                  Les Gazelles Nursery and Primary School
                </span>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button to="/about/" variant="navy">
                {t('about', 'About our school')}
                <ArrowRight size={14} aria-hidden="true" />
              </Button>
              <Button to="/mission-vision/" variant="ghost">
                {t('mission', 'Our mission & vision')}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-center gap-4">
            {FACTS.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className="flex items-start gap-4 rounded-2xl border border-navy/8 bg-cream p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-soft"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-royal shadow-sm">
                    <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-ink/40">
                      {fact.label}
                    </p>
                    <p className="mt-1 font-display text-lg text-navy">{fact.value}</p>
                    <p className="mt-0.5 text-[11px] leading-5 text-ink/45">{fact.note}</p>
                  </div>
                </div>
              );
            })}
            <p className="rounded-2xl bg-growth-soft px-5 py-4 text-[11px] leading-5 text-navy/65">
              Pre-Primary (PPR) and Primary (PR) admissions are open to families who would like to
              speak with the school.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
