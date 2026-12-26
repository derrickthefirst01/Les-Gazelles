import { ExternalLink, Image, Inbox, LogOut, ShieldCheck, Users, Code2, Settings } from 'lucide-react';
import Logo from '../ui/Logo';
import { getAdminEmail } from '../../lib/auth';

const NAV_ITEMS = [
  { key: 'applications', label: 'Applications', href: '/admin/applications/', icon: Users },
  { key: 'enquiries', label: 'Enquiries', href: '/admin/enquiries/', icon: Inbox },
  { key: 'photos', label: 'Photo library', href: '/admin/photos/', icon: Image },
  { key: 'developers', label: 'Meet Our Developers', href: '/admin/developers/', icon: Code2 },
  { key: 'settings', label: 'Website Settings', href: '/admin/settings/', icon: Settings },
];

export default function AdminShell({ active, live = true, onLogout, children }) {
  const email = getAdminEmail();

  return (
    <div className="min-h-screen bg-mist lg:flex">
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-[248px] flex-col border-r border-white/10 bg-deep px-5 py-6 lg:flex">
        <div className="px-2">
          <Logo variant="light" />
        </div>

        <div className="mt-9 px-2">
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold-soft/60">School workspace</p>
          <p className="mt-2 truncate text-sm font-semibold text-white">Les Gazelles</p>
        </div>

        <nav className="mt-7 space-y-1.5" aria-label="Admin navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.key;
            return (
              <a
                key={item.key}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex h-11 items-center gap-3 rounded-lg px-3 text-[12px] font-semibold transition ${
                  isActive
                    ? 'bg-white text-navy shadow-card'
                    : 'text-white/60 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <Icon size={17} strokeWidth={isActive ? 2.2 : 1.8} aria-hidden="true" />
                <span>{item.label}</span>
                {isActive ? <span className="ml-auto h-1.5 w-1.5 rounded-full bg-gold" /> : null}
              </a>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3">
          {active === 'photos' ? (
            <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-3">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white/70">
                <span className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-growth' : 'bg-gold'}`} />
                {live ? 'Live sync' : 'Reconnecting'}
              </div>
            </div>
          ) : null}
          <a
            href="/"
            className="flex h-10 items-center gap-2 rounded-lg px-3 text-[11px] font-semibold text-white/55 transition hover:bg-white/[0.06] hover:text-white"
          >
            <ExternalLink size={14} aria-hidden="true" />
            View public website
          </a>
          <button
            type="button"
            onClick={onLogout}
            className="flex h-10 w-full items-center gap-2 rounded-lg px-3 text-[11px] font-semibold text-white/55 transition hover:bg-red-400/10 hover:text-red-100"
          >
            <LogOut size={14} aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1 lg:pl-[248px]">
        <header className="sticky top-0 z-40 h-[68px] border-b border-navy/8 bg-white/95 backdrop-blur-xl">
          <div className="flex h-full items-center justify-between px-5 sm:px-8 lg:px-10">
            <div className="lg:hidden">
              <Logo compact />
            </div>
            <div className="hidden items-center gap-2 text-[11px] font-semibold text-ink/45 lg:flex">
              <ShieldCheck size={14} className="text-growth" aria-hidden="true" />
              Administrator workspace
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden max-w-[190px] truncate text-[11px] font-semibold text-ink/45 sm:block">
                {email || 'Administrator'}
              </span>
              <a
                href="/"
                className="grid h-9 w-9 place-items-center rounded-full border border-navy/10 text-navy/55 transition hover:border-navy/25 hover:text-navy lg:hidden"
                aria-label="View public website"
              >
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onLogout}
                className="grid h-9 w-9 place-items-center rounded-full border border-navy/10 text-navy/55 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 lg:hidden"
                aria-label="Sign out"
              >
                <LogOut size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        {children}

        <nav className="fixed bottom-3 left-3 right-3 z-50 grid h-16 grid-cols-5 rounded-xl border border-navy/10 bg-white/95 px-2 shadow-lift backdrop-blur-xl lg:hidden" aria-label="Mobile admin navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.key;
            return (
              <a
                key={item.key}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg text-[9px] font-bold transition ${
                  isActive ? 'bg-navy text-white' : 'text-navy/50 hover:bg-navy/[0.04] hover:text-navy'
                }`}
              >
                <Icon size={16} strokeWidth={isActive ? 2.2 : 1.8} aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </a>
            );
          })}
        </nav>
        <div className="h-24 lg:hidden" />
      </div>
    </div>
  );
}
