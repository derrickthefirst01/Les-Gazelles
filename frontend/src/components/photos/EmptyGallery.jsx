import { Image as ImageIcon, MessageCircle } from 'lucide-react';
import Button from '../ui/Button';
import { SCHOOL } from '../../lib/site';

export default function EmptyGallery({
  title = 'School photographs are coming soon',
  message = 'Our photo library is being prepared. Please check back shortly, or contact the school to arrange a visit.',
  tone = 'light',
}) {
  const dark = tone === 'dark';

  return (
    <div
      className={`flex flex-col items-center rounded-[24px] border px-6 py-14 text-center ${
        dark ? 'border-white/10 bg-white/5' : 'border-navy/10 bg-white'
      }`}
    >
      <span
        className={`grid h-14 w-14 place-items-center rounded-full ${
          dark ? 'bg-gold/10 text-gold' : 'bg-royal/8 text-royal'
        }`}
      >
        <ImageIcon size={24} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h3 className={`mt-5 font-display text-2xl ${dark ? 'text-white' : 'text-navy'}`}>{title}</h3>
      <p className={`mt-3 max-w-md text-sm leading-7 ${dark ? 'text-white/55' : 'text-ink/60'}`}>
        {message}
      </p>
      <Button href={SCHOOL.whatsapp} size="sm" className="mt-7">
        <MessageCircle size={14} aria-hidden="true" />
        Ask about a visit
      </Button>
    </div>
  );
}
