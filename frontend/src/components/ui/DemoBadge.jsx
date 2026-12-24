import { Info } from 'lucide-react';
import { DEMO_NOTICE } from '../../lib/site';

export default function DemoBadge({ tone = 'dark', className = '', label = 'Demonstration image' }) {
  const palette =
    tone === 'light'
      ? 'bg-white/90 text-navy ring-navy/15'
      : 'bg-navy/75 text-gold-soft ring-white/25';

  return (
    <span
      title={DEMO_NOTICE}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] ring-1 backdrop-blur-md ${palette} ${className}`}
    >
      <Info size={10} strokeWidth={2.4} aria-hidden="true" />
      {label}
    </span>
  );
}
