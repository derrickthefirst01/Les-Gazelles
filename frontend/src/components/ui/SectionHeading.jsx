export default function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'dark',
  align = 'left',
  action,
  className = '',
}) {
  const dark = tone === 'light';

  return (
    <div
      className={`flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${
        align === 'center' ? 'items-center text-center lg:flex-col lg:items-center' : ''
      } ${className}`}
    >
      <div className={align === 'center' ? 'max-w-3xl' : 'max-w-2xl'}>
        {eyebrow ? (
          <p
            className={`eyebrow eyebrow-line ${
              dark ? 'text-gold-soft' : 'text-royal'
            } ${align === 'center' ? 'justify-center' : ''}`}
          >
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={`mt-5 font-display text-3xl leading-[1.12] text-balance sm:text-4xl lg:text-[2.9rem] ${
            dark ? 'text-white' : 'text-navy'
          }`}
        >
          {title}
        </h2>
        {intro ? (
          <p className={`mt-5 text-[15px] leading-7 sm:text-base ${dark ? 'text-white/65' : 'text-ink/65'}`}>
            {intro}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
