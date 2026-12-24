import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Logo from '../components/ui/Logo';
import Button from '../components/ui/Button';
import AdminShell from '../components/admin/AdminShell';
import { enquiryApi } from '../lib/api';
import { clearSession, getAdminEmail, getToken } from '../lib/auth';

const STATUS_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'read', label: 'Read' },
  { key: 'closed', label: 'Closed' },
];

const TYPE_FILTERS = [
  { key: 'all', label: 'Every type' },
  { key: 'admission', label: 'Admissions' },
  { key: 'contact', label: 'Messages' },
];

const STATUS_STYLES = {
  new: 'border-gold/35 bg-gold/15 text-navy',
  read: 'border-royal/25 bg-royal/10 text-royal',
  closed: 'border-navy/10 bg-navy/5 text-ink/40',
};

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleString('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function whatsappHref(phone) {
  let digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10 && digits.startsWith('0')) digits = `250${digits.slice(1)}`;
  return `https://wa.me/${digits}`;
}

function StatCard({ label, value, accent = false }) {
  return (
    <div className="rounded-xl border border-navy/8 bg-white px-4 py-3">
      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">{label}</p>
      <p className={`mt-1.5 font-display text-2xl ${accent ? 'text-gold' : 'text-navy'}`}>{value}</p>
    </div>
  );
}

function EnquiryCard({ enquiry, busy, onStatus, onDelete }) {
  const isAdmission = enquiry.type === 'admission';
  return (
    <article className="flex h-full flex-col rounded-2xl border border-navy/8 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex rounded-full border px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] ${
                isAdmission
                  ? 'border-navy/15 bg-navy/[0.04] text-navy/70'
                  : 'border-royal/20 bg-royal/[0.06] text-royal'
              }`}
            >
              {isAdmission ? 'Admission' : 'Contact'}
            </span>
            <span
              className={`inline-flex rounded-full border px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] ${
                STATUS_STYLES[enquiry.status] || STATUS_STYLES.new
              }`}
            >
              {enquiry.status}
            </span>
          </div>
          <h3 className="mt-3 truncate font-display text-xl text-navy">{enquiry.parentName}</h3>
          <p className="mt-0.5 text-[11px] text-ink/40">{formatDate(enquiry.createdAt)}</p>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream text-royal">
          {isAdmission ? (
            <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
          )}
        </span>
      </div>

      {isAdmission ? (
        <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-cream/70 p-3">
          <div>
            <dt className="text-[8px] font-bold uppercase tracking-[0.14em] text-ink/35">Child</dt>
            <dd className="mt-1 truncate text-[12px] font-semibold text-navy">
              {enquiry.studentName || '—'}
            </dd>
          </div>
          <div>
            <dt className="text-[8px] font-bold uppercase tracking-[0.14em] text-ink/35">Level</dt>
            <dd className="mt-1 text-[12px] font-semibold text-navy">{enquiry.level || '—'}</dd>
          </div>
        </dl>
      ) : null}

      <p className="mt-4 whitespace-pre-line text-[13px] leading-6 text-ink/60">
        {enquiry.message || 'No message was included.'}
      </p>

      <div className="mt-4 space-y-2 text-[12px]">
        <a
          href={`tel:${enquiry.phone.replace(/\s/g, '')}`}
          className="flex items-center gap-2 font-semibold text-navy transition hover:text-royal"
        >
          <Phone size={13} className="shrink-0 text-royal" aria-hidden="true" />
          {enquiry.phone}
        </a>
        {enquiry.email ? (
          <a
            href={`mailto:${enquiry.email}`}
            className="flex items-center gap-2 break-all text-ink/55 transition hover:text-royal"
          >
            <Mail size={13} className="shrink-0 text-royal" aria-hidden="true" />
            {enquiry.email}
          </a>
        ) : null}
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-navy/8 pt-4">
        <Button href={whatsappHref(enquiry.phone)} size="sm" variant="navy">
          <MessageCircle size={12} aria-hidden="true" />
          WhatsApp
        </Button>
        {enquiry.email ? (
          <Button href={`mailto:${enquiry.email}`} size="sm" variant="ghost">
            <Mail size={12} aria-hidden="true" />
            Email
          </Button>
        ) : null}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        {enquiry.status === 'new' ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => onStatus(enquiry, 'read')}
            className="inline-flex items-center gap-1.5 rounded-full border border-navy/12 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-navy/55 transition hover:border-navy/30 hover:text-navy disabled:opacity-40"
          >
            <Check size={11} aria-hidden="true" />
            Mark read
          </button>
        ) : null}
        {enquiry.status !== 'closed' ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => onStatus(enquiry, 'closed')}
            className="inline-flex items-center gap-1.5 rounded-full border border-navy/12 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-navy/55 transition hover:border-navy/30 hover:text-navy disabled:opacity-40"
          >
            Close
          </button>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={() => onStatus(enquiry, 'read')}
            className="inline-flex items-center gap-1.5 rounded-full border border-navy/12 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-navy/55 transition hover:border-navy/30 hover:text-navy disabled:opacity-40"
          >
            Reopen
          </button>
        )}
        <button
          type="button"
          disabled={busy}
          onClick={() => onDelete(enquiry)}
          className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-navy/12 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-navy/40 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
        >
          <Trash2 size={11} aria-hidden="true" />
          Delete
        </button>
      </div>
    </article>
  );
}

export default function AdminEnquiriesPage() {
  const token = getToken();
  const [enquiries, setEnquiries] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [busyId, setBusyId] = useState(null);

  const handleAuthError = useCallback((requestError) => {
    if (requestError?.status === 401) {
      clearSession();
      toast.error('Your session expired. Please sign in again.');
      window.location.replace('/admin/');
      return true;
    }
    return false;
  }, []);

  const load = useCallback(
    async ({ silent = false } = {}) => {
      if (!silent) setStatus((current) => (current === 'ready' ? current : 'loading'));
      try {
        const data = await enquiryApi.list(token);
        setEnquiries(Array.isArray(data?.enquiries) ? data.enquiries : []);
        setStatus('ready');
        setError('');
      } catch (requestError) {
        if (handleAuthError(requestError)) return;
        if (!silent) {
          setStatus('error');
          setError(requestError.message || 'Enquiries could not be loaded.');
        }
      }
    },
    [token, handleAuthError]
  );

  useEffect(() => {
    load();
  }, [load]);

  const counts = useMemo(() => {
    const newCount = enquiries.filter((item) => item.status === 'new').length;
    const readCount = enquiries.filter((item) => item.status === 'read').length;
    const closedCount = enquiries.filter((item) => item.status === 'closed').length;
    return { total: enquiries.length, new: newCount, read: readCount, closed: closedCount };
  }, [enquiries]);

  const filtered = enquiries.filter((item) => {
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (typeFilter !== 'all' && item.type !== typeFilter) return false;
    return true;
  });

  const logout = () => {
    clearSession();
    window.location.assign('/admin/');
  };

  const setEnquiryStatus = async (enquiry, nextStatus) => {
    setBusyId(enquiry.id);
    try {
      await enquiryApi.updateStatus(enquiry.id, nextStatus, token);
      toast.success(
        nextStatus === 'closed'
          ? 'Enquiry closed.'
          : nextStatus === 'read'
            ? 'Enquiry marked as read.'
            : 'Enquiry updated.'
      );
      await load({ silent: true });
    } catch (requestError) {
      if (!handleAuthError(requestError)) {
        toast.error(requestError.message || 'The enquiry could not be updated.');
      }
    } finally {
      setBusyId(null);
    }
  };

  const deleteEnquiry = async (enquiry) => {
    const confirmed = window.confirm(
      `Delete the enquiry from ${enquiry.parentName}?\n\nThis permanently removes the message and cannot be undone.`
    );
    if (!confirmed) return;

    setBusyId(enquiry.id);
    try {
      await enquiryApi.remove(enquiry.id, token);
      toast.success('Enquiry deleted.');
      await load({ silent: true });
    } catch (requestError) {
      if (!handleAuthError(requestError)) {
        toast.error(requestError.message || 'The enquiry could not be deleted.');
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <AdminShell active="enquiries" onLogout={logout}>
      <main className="container-wide py-8 lg:py-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow eyebrow-line text-royal">Content studio</p>
            <h1 className="mt-4 font-display text-3xl leading-tight text-navy sm:text-4xl">
              Enquiry inbox
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-6 text-ink/50">
              Admission enquiries from the website and general messages sent to the school office.
              Enquiries are not admissions — the school confirms places directly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => load()}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-navy/12 bg-white px-3.5 py-2.5 text-[9px] font-bold uppercase tracking-[0.12em] text-navy/55 transition hover:border-navy/30 hover:text-navy"
          >
            <RefreshCw size={12} aria-hidden="true" />
            Refresh inbox
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard label="Enquiries" value={counts.total} />
          <StatCard label="New" value={counts.new} accent={counts.new > 0} />
          <StatCard label="Read" value={counts.read} />
          <StatCard label="Closed" value={counts.closed} />
        </div>

        <div className="mt-8 flex flex-col gap-3 border-b border-navy/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar" role="tablist" aria-label="Filter enquiries by status">
            {STATUS_FILTERS.map((option) => {
              const count = option.key === 'all' ? counts.total : counts[option.key];
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={statusFilter === option.key}
                  onClick={() => setStatusFilter(option.key)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.1em] transition ${
                    statusFilter === option.key
                      ? 'border-navy bg-navy text-white'
                      : 'border-navy/12 bg-white text-navy/50 hover:border-navy/30 hover:text-navy'
                  }`}
                >
                  {option.label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[8px] ${
                      statusFilter === option.key ? 'bg-white/15 text-white/75' : 'bg-navy/5 text-navy/35'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex gap-1.5" role="tablist" aria-label="Filter by enquiry type">
            {TYPE_FILTERS.map((option) => (
              <button
                key={option.key}
                type="button"
                role="tab"
                aria-selected={typeFilter === option.key}
                onClick={() => setTypeFilter(option.key)}
                className={`inline-flex shrink-0 rounded-full border px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.1em] transition ${
                  typeFilter === option.key
                    ? 'border-royal bg-royal text-white'
                    : 'border-navy/12 bg-white text-navy/50 hover:border-navy/30 hover:text-navy'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {status === 'loading' ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="rounded-2xl border border-navy/8 bg-white p-5">
                <div className="h-2 w-1/3 animate-pulse rounded-full bg-navy/10" />
                <div className="mt-4 h-3 w-1/2 animate-pulse rounded-full bg-navy/10" />
                <div className="mt-4 h-2 w-4/5 animate-pulse rounded-full bg-navy/5" />
                <div className="mt-2 h-2 w-2/3 animate-pulse rounded-full bg-navy/5" />
              </div>
            ))}
          </div>
        ) : null}

        {status === 'error' ? (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-navy/10 bg-white px-6 py-12 text-center">
            <Loader2 size={22} className="text-navy/25" aria-hidden="true" />
            <p className="mt-3 font-display text-xl text-navy">The inbox could not load</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-ink/50">
              {error || 'Please check your connection and try again.'}
            </p>
            <Button onClick={() => load()} variant="ghost" size="sm" className="mt-6">
              <RefreshCw size={13} aria-hidden="true" />
              Try again
            </Button>
          </div>
        ) : null}

        {status === 'ready' && enquiries.length === 0 ? (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-navy/20 bg-white px-6 py-14 text-center">
            <Inbox size={24} className="text-gold" aria-hidden="true" />
            <p className="mt-3 font-display text-xl text-navy">No enquiries yet</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-ink/50">
              Messages sent from the admissions and contact pages will appear here.
            </p>
          </div>
        ) : null}

        {status === 'ready' && enquiries.length > 0 && filtered.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-navy/10 bg-white px-6 py-12 text-center">
            <p className="font-display text-xl text-navy">No enquiries match this filter</p>
            <p className="mt-2 text-sm text-ink/45">Choose another status or type above.</p>
          </div>
        ) : null}

        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((enquiry) => (
              <EnquiryCard
                key={enquiry.id}
                enquiry={enquiry}
                busy={busyId === enquiry.id}
                onStatus={setEnquiryStatus}
                onDelete={deleteEnquiry}
              />
            ))}
          </div>
        ) : null}

        <p className="mt-10 text-[10px] leading-5 text-ink/30">
          Enquiries are stored in MongoDB and are only visible to signed-in school staff. Please
          handle families’ contact details with care.
        </p>
      </main>
    </AdminShell>
  );
}
