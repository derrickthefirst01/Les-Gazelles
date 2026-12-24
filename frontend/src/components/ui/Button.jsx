const VARIANTS = {
  gold: 'border border-gold bg-gold text-deep shadow-[0_18px_45px_-22px_rgba(244,166,42,0.85)] hover:-translate-y-0.5 hover:border-gold-dark hover:bg-gold-dark',
  navy: 'border border-navy bg-navy text-white shadow-[0_18px_45px_-22px_rgba(22,78,138,0.8)] hover:-translate-y-0.5 hover:border-deep hover:bg-deep',
  outline: 'border border-white/40 text-white hover:border-white/70 hover:bg-white/10',
  ghost: 'border border-navy/20 text-navy hover:border-royal/50 hover:bg-royal/[0.06] hover:text-royal',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  quiet: 'text-navy hover:text-royal',
};

const SIZES = {
  sm: 'px-4 py-2.5 text-[10px]',
  md: 'px-6 py-3 text-[11px]',
  lg: 'px-8 py-4 text-xs',
};

export default function Button({
  children,
  variant = 'gold',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-full font-bold uppercase tracking-[0.15em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0',
    VARIANTS[variant] || VARIANTS.gold,
    SIZES[size] || SIZES.md,
    variant === 'quiet' ? 'px-0 py-0' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const destination = to || href;

  if (destination) {
    const external = /^https?:|^mailto:|^tel:/.test(destination);
    return (
      <a
        href={destination}
        className={classes}
        {...(external && /^https?:/.test(destination) ? { target: '_blank', rel: 'noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
