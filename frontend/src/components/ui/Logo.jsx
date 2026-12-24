export default function Logo({ variant = 'dark', to = '/', compact = false, className = '' }) {
  const onDark = variant === 'light';

  return (
    <a
      href={to}
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label="Les Gazelles Nursery and Primary School home"
    >
      <span
        className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1 transition-transform duration-300 group-hover:scale-105 ${
          onDark ? 'bg-white/5 ring-gold/40' : 'bg-navy ring-gold/50'
        }`}
      >
        <span className="absolute inset-[3px] rounded-full border border-gold/25" aria-hidden="true" />
        <span className="font-display text-[17px] font-semibold text-gold">LG</span>
      </span>
      {!compact ? (
        <span className="leading-none">
          <span
            className={`block font-display text-[19px] tracking-[0.01em] ${onDark ? 'text-white' : 'text-navy'}`}
          >
            Les Gazelles
          </span>
          <span
            className={`mt-1.5 block text-[8px] font-bold uppercase tracking-[0.26em] ${
              onDark ? 'text-white/55' : 'text-navy/55'
            }`}
          >
            Nursery &amp; Primary School
          </span>
        </span>
      ) : null}
    </a>
  );
}
