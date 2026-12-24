import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { SCHOOL } from '../../lib/site';

export default function TopBar() {
  return (
    <div className="hidden bg-deep text-[11px] text-white/65 md:block">
      <div className="container-wide flex h-10 items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${SCHOOL.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-gold"
          >
            <Mail size={12} strokeWidth={2} aria-hidden="true" />
            {SCHOOL.email}
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin size={12} strokeWidth={2} aria-hidden="true" />
            {SCHOOL.addressShort}, Rwanda
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-white/45">Parent enquiries welcome</span>
          <a
            href={SCHOOL.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white"
          >
            <MessageCircle size={12} strokeWidth={2} aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={SCHOOL.phoneHref}
            className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-gold"
          >
            <Phone size={12} strokeWidth={2} aria-hidden="true" />
            {SCHOOL.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
