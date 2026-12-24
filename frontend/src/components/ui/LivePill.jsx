export default function LivePill({ label = 'Live from our photo library', tone = 'light', className = '' }) {
  const palette =
    tone === 'on-dark'
      ? 'border-white/25 bg-white/10 text-white/75'
      : 'border-navy/15 bg-navy/[0.04] text-navy/60';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] ${palette} ${className}`}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
      </span>
      {label}
    </span>
  );
}
