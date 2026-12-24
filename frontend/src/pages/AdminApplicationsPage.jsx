import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileDown,
  FileText,
  GraduationCap,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  StickyNote,
  Trash2,
  User,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Logo from '../components/ui/Logo';
import Button from '../components/ui/Button';
import AdminShell from '../components/admin/AdminShell';
import { applicationApi } from '../lib/api';
import { clearSession, getAdminEmail, getToken } from '../lib/auth';

const STATUS_OPTIONS = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'under-review', label: 'Under review' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'rejected', label: 'Rejected' },
];

const CLASS_OPTIONS = ['Pre-Primary (PPR)', 'Primary (PR)'];

const STATUS_META = {
  pending: {
    label: 'Pending',
    chip: 'border-gold/45 bg-gold/15 text-navy',
    dot: 'bg-gold',
    hint: 'Waiting for the school office to review.',
  },
  'under-review': {
    label: 'Under review',
    chip: 'border-royal/30 bg-royal/10 text-royal',
    dot: 'bg-royal',
    hint: 'Being assessed by the admissions team.',
  },
  accepted: {
    label: 'Accepted',
    chip: 'border-growth/35 bg-growth-soft text-growth',
    dot: 'bg-growth',
    hint: 'The school has accepted this application.',
  },
  rejected: {
    label: 'Rejected',
    chip: 'border-red-200 bg-red-50 text-red-600',
    dot: 'bg-red-400',
    hint: 'The school has declined this application.',
  },
};

const DATE_FORMAT = { dateStyle: 'medium' };
const DATE_TIME_FORMAT = { dateStyle: 'medium', timeStyle: 'short' };

function formatDate(value, withTime = false) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-GB', withTime ? DATE_TIME_FORMAT : DATE_FORMAT);
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function whatsappHref(phone) {
  let digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10 && digits.startsWith('0')) digits = `250${digits.slice(1)}`;
  return `https://wa.me/${digits}`;
}

function StatCard({ label, value, tone = 'navy' }) {
  const tones = {
    navy: 'text-navy',
    gold: 'text-gold-dark',
    royal: 'text-royal',
    growth: 'text-growth',
    red: 'text-red-500',
  };
  return (
    <div className="rounded-xl border border-navy/8 bg-white px-4 py-3">
      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">{label}</p>
      <p className={`mt-1.5 font-display text-2xl ${tones[tone] || tones.navy}`}>{value}</p>
    </div>
  );
}

function StatusChip({ status, className = '' }) {
  const meta = STATUS_META[status] || STATUS_META.pending;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] ${meta.chip} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden="true" />
      {meta.label}
    </span>
  );
}

function ApplicationCard({ application, onOpen }) {
  const isPrePrimary = application.student.classApplyingFor === 'Pre-Primary (PPR)';
  return (
    <button
      type="button"
      onClick={() => onOpen(application)}
      className="group flex h-full flex-col rounded-2xl border border-navy/8 bg-white p-5 text-left shadow-soft transition hover:-translate-y-0.5 hover:border-royal/30 hover:shadow-[0_24px_50px_-30px_rgba(22,78,138,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex rounded-full border px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] ${
                isPrePrimary
                  ? 'border-gold/40 bg-gold/10 text-gold-dark'
                  : 'border-royal/20 bg-royal/[0.07] text-royal'
              }`}
            >
              {isPrePrimary ? 'PPR' : 'PR'}
            </span>
            <StatusChip status={application.status} />
          </div>
          <h3 className="mt-3 truncate font-display text-xl text-navy">
            {application.student.fullName}
          </h3>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink/40">
            {application.reference}
          </p>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream text-royal transition group-hover:bg-navy group-hover:text-white">
          <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 rounded-xl bg-cream/70 p-3">
        <div>
          <dt className="text-[8px] font-bold uppercase tracking-[0.14em] text-ink/35">Academic year</dt>
          <dd className="mt-1 text-[12px] font-semibold text-navy">{application.student.academicYear}</dd>
        </div>
        <div>
          <dt className="text-[8px] font-bold uppercase tracking-[0.14em] text-ink/35">Submitted</dt>
          <dd className="mt-1 text-[12px] font-semibold text-navy">{formatDate(application.createdAt)}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-[8px] font-bold uppercase tracking-[0.14em] text-ink/35">Parent / guardian</dt>
          <dd className="mt-1 truncate text-[12px] font-semibold text-navy">
            {application.guardian.fullName}
            <span className="font-normal text-ink/40"> · {application.guardian.phone}</span>
          </dd>
        </div>
      </dl>

      <div className="mt-auto flex items-center gap-3 pt-4 text-[9px] font-bold uppercase tracking-[0.1em] text-ink/35">
        <span className="inline-flex items-center gap-1.5">
          <FileText size={11} aria-hidden="true" />
          {application.documents.length} doc{application.documents.length === 1 ? '' : 's'}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <StickyNote size={11} aria-hidden="true" />
          {application.notes.length} note{application.notes.length === 1 ? '' : 's'}
        </span>
        <span className="ml-auto inline-flex items-center gap-1 text-royal opacity-0 transition group-hover:opacity-100">
          Review
          <ArrowRight size={11} aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}

function DetailField({ label, value, className = '' }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <dt className="text-[8px] font-bold uppercase tracking-[0.15em] text-ink/35">{label}</dt>
      <dd className="mt-1 break-words text-[13px] font-semibold leading-5 text-navy">{value || '—'}</dd>
    </div>
  );
}

function SectionCard({ title, icon: Icon, children, className = '' }) {
  return (
    <section className={`rounded-2xl border border-navy/8 bg-white p-5 ${className}`}>
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-cream text-royal">
          <Icon size={13} aria-hidden="true" />
        </span>
        <h3 className="font-display text-base text-navy">{title}</h3>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function StatusButton({ active, disabled, tone, onClick, children }) {
  const tones = {
    pending: active
      ? 'border-navy bg-navy text-white'
      : 'border-navy/15 bg-white text-navy/60 hover:border-navy/35 hover:text-navy',
    'under-review': active
      ? 'border-royal bg-royal text-white'
      : 'border-royal/25 bg-white text-royal/80 hover:border-royal/50 hover:bg-royal/[0.06]',
    accepted: active
      ? 'border-growth bg-growth text-white'
      : 'border-growth/30 bg-white text-growth hover:border-growth/60 hover:bg-growth-soft',
    rejected: active
      ? 'border-red-500 bg-red-500 text-white'
      : 'border-red-200 bg-white text-red-500 hover:border-red-400 hover:bg-red-50',
  };
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-[9px] font-bold uppercase tracking-[0.1em] transition disabled:cursor-not-allowed disabled:opacity-50 ${tones[tone]}`}
    >
      {children}
    </button>
  );
}

function ApplicationDetail({
  application,
  detailStatus,
  onClose,
  onRetry,
  onChangeStatus,
  onAddNote,
  onDownloadDocument,
  onDelete,
  onExport,
  statusBusy,
  noteBusy,
  docBusyId,
  deleteBusy,
  exportBusy,
}) {
  const [noteDraft, setNoteDraft] = useState('');
  const isPrePrimary = application.student.classApplyingFor === 'Pre-Primary (PPR)';
  const notes = useMemo(() => [...(application.notes || [])].reverse(), [application.notes]);

  useEffect(() => {
    setNoteDraft('');
  }, [application.id]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const submitNote = () => {
    if (noteDraft.trim().length < 2) {
      toast.error('Write a short note before adding it.');
      return;
    }
    onAddNote(noteDraft.trim());
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-deep/45 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Application from ${application.student.fullName}`}
        onClick={(event) => event.stopPropagation()}
        className="flex h-full w-full max-w-3xl flex-col bg-mist shadow-2xl"
      >
        <header className="shrink-0 border-b border-navy/10 bg-white px-5 py-4 sm:px-7">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] ${
                    isPrePrimary
                      ? 'border-gold/40 bg-gold/10 text-gold-dark'
                      : 'border-royal/20 bg-royal/[0.07] text-royal'
                  }`}
                >
                  {isPrePrimary ? 'Pre-Primary (PPR)' : 'Primary (PR)'}
                </span>
                <StatusChip status={application.status} />
              </div>
              <h2 className="mt-2.5 truncate font-display text-2xl text-navy">
                {application.student.fullName}
              </h2>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink/40">
                {application.reference} · {application.student.academicYear}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close application"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-navy/12 text-navy/50 transition hover:border-navy/30 hover:text-navy"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <StatusButton
              tone="pending"
              active={application.status === 'pending'}
              disabled={statusBusy}
              onClick={() => onChangeStatus('pending')}
            >
              <Clock size={11} aria-hidden="true" />
              Pending
            </StatusButton>
            <StatusButton
              tone="under-review"
              active={application.status === 'under-review'}
              disabled={statusBusy}
              onClick={() => onChangeStatus('under-review')}
            >
              <Search size={11} aria-hidden="true" />
              Reviewing
            </StatusButton>
            <StatusButton
              tone="accepted"
              active={application.status === 'accepted'}
              disabled={statusBusy}
              onClick={() => onChangeStatus('accepted')}
            >
              <Check size={11} aria-hidden="true" />
              Accept
            </StatusButton>
            <StatusButton
              tone="rejected"
              active={application.status === 'rejected'}
              disabled={statusBusy}
              onClick={() => onChangeStatus('rejected')}
            >
              <XCircle size={11} aria-hidden="true" />
              Reject
            </StatusButton>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7">
          {detailStatus === 'loading' ? (
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-royal/20 bg-royal/[0.06] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-royal">
              <Loader2 size={11} className="animate-spin" aria-hidden="true" />
              Refreshing details
            </p>
          ) : null}

          {detailStatus === 'error' ? (
            <div className="mb-3 flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
              <p className="text-[11px] text-red-600">
                The latest details could not be loaded. Showing the version already on screen.
              </p>
              <button
                type="button"
                onClick={onRetry}
                className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-red-600 transition hover:border-red-400"
              >
                <RefreshCw size={11} aria-hidden="true" />
                Try again
              </button>
            </div>
          ) : null}

          <p className="rounded-xl border border-navy/8 bg-cream/70 px-4 py-3 text-[11px] leading-5 text-ink/55">
            <ShieldCheck size={12} className="mr-1.5 inline text-growth" aria-hidden="true" />
            {(STATUS_META[application.status] || STATUS_META.pending).hint} This record contains a
            family’s personal details and documents — share it only with school staff involved in
            admissions.
          </p>

          {application.reviewedAt ? (
            <p className="mt-3 text-[10px] text-ink/40">
              Last reviewed by {application.reviewedBy || 'the school office'} on{' '}
              {formatDate(application.reviewedAt, true)}.
            </p>
          ) : null}

          <div className="mt-4 space-y-4">
            <SectionCard title="Student" icon={GraduationCap}>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
                <DetailField label="Full name" value={application.student.fullName} className="col-span-2 sm:col-span-3" />
                <DetailField label="Date of birth" value={formatDate(application.student.dateOfBirth)} />
                <DetailField label="Gender" value={application.student.gender} />
                <DetailField label="Nationality" value={application.student.nationality} />
                <DetailField label="Class applying for" value={application.student.classApplyingFor} />
                <DetailField label="Academic year" value={application.student.academicYear} />
                <DetailField label="Previous school" value={application.student.previousSchool || 'Not provided'} />
              </dl>
            </SectionCard>

            <SectionCard title="Parent / guardian" icon={Users}>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
                <DetailField label="Full name" value={application.guardian.fullName} className="col-span-2 sm:col-span-3" />
                <DetailField label="Relationship" value={application.guardian.relationship} />
                <DetailField label="Telephone" value={application.guardian.phone} />
                <DetailField label="Alternative phone" value={application.guardian.alternatePhone || 'Not provided'} />
                <DetailField
                  label="Email"
                  value={
                    application.guardian.email ? (
                      <a className="break-all text-royal hover:underline" href={`mailto:${application.guardian.email}`}>
                        {application.guardian.email}
                      </a>
                    ) : (
                      'Not provided'
                    )
                  }
                  className="col-span-2 sm:col-span-3"
                />
                <DetailField
                  label="Residential address"
                  value={application.guardian.address}
                  className="col-span-2 sm:col-span-3"
                />
              </dl>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-navy/8 pt-4">
                <Button href={`tel:${application.guardian.phone.replace(/\s/g, '')}`} size="sm" variant="navy">
                  <Phone size={12} aria-hidden="true" />
                  Call guardian
                </Button>
                <Button href={whatsappHref(application.guardian.phone)} size="sm" variant="ghost">
                  WhatsApp
                </Button>
                {application.guardian.email ? (
                  <Button href={`mailto:${application.guardian.email}`} size="sm" variant="ghost">
                    <Mail size={12} aria-hidden="true" />
                    Email
                  </Button>
                ) : null}
              </div>
            </SectionCard>

            <SectionCard title="Special information" icon={User}>
              {application.specialInformation ? (
                <p className="whitespace-pre-line text-[13px] leading-6 text-ink/65">
                  {application.specialInformation}
                </p>
              ) : (
                <p className="text-[12px] text-ink/40">
                  The family did not add any additional information.
                </p>
              )}
            </SectionCard>

            <SectionCard title="Supporting documents" icon={FileText}>
              {application.documents.length === 0 ? (
                <p className="text-[12px] text-ink/40">No documents were uploaded with this application.</p>
              ) : (
                <ul className="space-y-2">
                  {application.documents.map((document) => (
                    <li
                      key={document.id}
                      className="flex flex-wrap items-center gap-3 rounded-xl border border-navy/8 bg-cream/50 px-3.5 py-3"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-royal">
                        <FileText size={14} aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12px] font-semibold text-navy">{document.originalName}</p>
                        <p className="mt-0.5 text-[10px] text-ink/40">
                          {formatBytes(document.size)} · uploaded {formatDate(document.uploadedAt, true)}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={docBusyId === document.id}
                        onClick={() => onDownloadDocument(document)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-navy/12 bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-navy/60 transition hover:border-royal/40 hover:text-royal disabled:opacity-40"
                      >
                        {docBusyId === document.id ? (
                          <Loader2 size={11} className="animate-spin" aria-hidden="true" />
                        ) : (
                          <Download size={11} aria-hidden="true" />
                        )}
                        Open
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-3 text-[10px] leading-4 text-ink/35">
                Documents are stored privately and can only be opened by signed-in staff.
              </p>
            </SectionCard>

            <SectionCard title="Internal notes" icon={StickyNote}>
              {notes.length === 0 ? (
                <p className="text-[12px] text-ink/40">No internal notes have been added yet.</p>
              ) : (
                <ul className="space-y-2.5">
                  {notes.map((note) => (
                    <li key={note.id} className="rounded-xl border border-navy/8 bg-cream/50 px-3.5 py-3">
                      <p className="whitespace-pre-line text-[12px] leading-5 text-ink/65">{note.text}</p>
                      <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-ink/35">
                        {note.author} · {formatDate(note.createdAt, true)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 border-t border-navy/8 pt-4">
                <label htmlFor="application-note" className="field-label">
                  Add an internal note
                </label>
                <textarea
                  id="application-note"
                  value={noteDraft}
                  maxLength={2000}
                  rows={3}
                  onChange={(event) => setNoteDraft(event.target.value)}
                  placeholder="e.g. Called the family to confirm the date of birth."
                  className="field mt-1.5 resize-y text-[13px]"
                />
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="text-[9px] text-ink/30">{noteDraft.length} / 2000</span>
                  <Button size="sm" variant="navy" disabled={noteBusy} onClick={submitNote}>
                    {noteBusy ? (
                      <Loader2 size={12} className="animate-spin" aria-hidden="true" />
                    ) : (
                      <StickyNote size={12} aria-hidden="true" />
                    )}
                    Add note
                  </Button>
                </div>
              </div>
            </SectionCard>

            <div className="rounded-2xl border border-red-100 bg-white p-5">
              <h3 className="font-display text-base text-navy">Remove this application</h3>
              <p className="mt-1.5 text-[11px] leading-5 text-ink/45">
                Deleting permanently removes the application, its notes and uploaded documents. Export
                the records first if you may need them later.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onDelete}
                  disabled={deleteBusy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.1em] text-red-500 transition hover:border-red-400 hover:bg-red-50 disabled:opacity-40"
                >
                  {deleteBusy ? (
                    <Loader2 size={11} className="animate-spin" aria-hidden="true" />
                  ) : (
                    <Trash2 size={11} aria-hidden="true" />
                  )}
                  Delete application
                </button>
                <button
                  type="button"
                  onClick={onExport}
                  disabled={exportBusy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-navy/12 bg-white px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.1em] text-navy/55 transition hover:border-navy/30 hover:text-navy disabled:opacity-40"
                >
                  <FileDown size={11} aria-hidden="true" />
                  Export all as CSV
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminApplicationsPage() {
  const token = getToken();
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [classFilter, setClassFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [detailStatus, setDetailStatus] = useState('idle');
  const [statusBusy, setStatusBusy] = useState(false);
  const [noteBusy, setNoteBusy] = useState(false);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [docBusyId, setDocBusyId] = useState(null);
  const [exportBusy, setExportBusy] = useState(false);

  const handleAuthError = useCallback((requestError) => {
    if (requestError?.status === 401) {
      clearSession();
      toast.error('Your session expired. Please sign in again.');
      window.location.replace('/admin/');
      return true;
    }
    return false;
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 350);
    return () => clearTimeout(timer);
  }, [search]);

  const load = useCallback(
    async ({ silent = false } = {}) => {
      if (!silent) setStatus((current) => (current === 'ready' ? current : 'loading'));
      const params = {};
      if (debouncedSearch) params.q = debouncedSearch;
      if (statusFilter !== 'all') params.status = statusFilter;
      if (classFilter !== 'all') params.classApplyingFor = classFilter;

      try {
        const [listData, statsData] = await Promise.all([
          applicationApi.list(token, params),
          applicationApi.stats(token),
        ]);
        setApplications(Array.isArray(listData?.applications) ? listData.applications : []);
        setStats(statsData?.stats || null);
        setStatus('ready');
        setError('');
      } catch (requestError) {
        if (handleAuthError(requestError)) return;
        if (!silent) {
          setStatus('error');
          setError(requestError.message || 'Applications could not be loaded.');
        }
      }
    },
    [token, debouncedSearch, statusFilter, classFilter, handleAuthError]
  );

  useEffect(() => {
    load();
  }, [load]);

  const counts = useMemo(() => {
    const total = stats?.total ?? applications.length;
    return {
      all: total,
      pending: stats?.pending ?? 0,
      'under-review': stats?.underReview ?? 0,
      accepted: stats?.accepted ?? 0,
      rejected: stats?.rejected ?? 0,
    };
  }, [stats, applications.length]);

  const logout = () => {
    clearSession();
    window.location.assign('/admin/');
  };

  const openApplication = useCallback(
    async (application) => {
      setSelected(application);
      setDetailStatus('loading');
      try {
        const data = await applicationApi.get(application.id, token);
        setSelected(data?.application || application);
        setDetailStatus('ready');
      } catch (requestError) {
        if (handleAuthError(requestError)) return;
        setDetailStatus('error');
        toast.error(requestError.message || 'The application details could not be loaded.');
      }
    },
    [token, handleAuthError]
  );

  const closeDetail = useCallback(() => {
    setSelected(null);
    setDetailStatus('idle');
    setStatusBusy(false);
    setNoteBusy(false);
    setDeleteBusy(false);
  }, []);

  const applyUpdatedApplication = (updated) => {
    if (!updated) return;
    setSelected(updated);
    setApplications((items) =>
      items.map((item) =>
        item.id === updated.id
          ? {
              ...item,
              status: updated.status,
              statusLabel: updated.statusLabel,
              notes: updated.notes,
              reviewedAt: updated.reviewedAt,
              reviewedBy: updated.reviewedBy,
            }
          : item
      )
    );
  };

  const changeStatus = async (nextStatus) => {
    if (!selected) return;
    setStatusBusy(true);
    try {
      const data = await applicationApi.updateStatus(selected.id, nextStatus, token);
      applyUpdatedApplication(data?.application);
      toast.success(
        nextStatus === 'accepted'
          ? 'Application accepted.'
          : nextStatus === 'rejected'
            ? 'Application rejected.'
            : nextStatus === 'under-review'
              ? 'Application marked as under review.'
              : 'Application returned to pending.'
      );
      await load({ silent: true });
    } catch (requestError) {
      if (!handleAuthError(requestError)) {
        toast.error(requestError.message || 'The status could not be updated.');
      }
    } finally {
      setStatusBusy(false);
    }
  };

  const addNote = async (text) => {
    if (!selected) return;
    setNoteBusy(true);
    try {
      const data = await applicationApi.addNote(selected.id, text, token);
      applyUpdatedApplication(data?.application);
      toast.success('Internal note added.');
      await load({ silent: true });
    } catch (requestError) {
      if (!handleAuthError(requestError)) {
        toast.error(requestError.message || 'The note could not be added.');
      }
    } finally {
      setNoteBusy(false);
    }
  };

  const downloadDocument = async (document) => {
    if (!selected) return;
    setDocBusyId(document.id);
    try {
      const { blob, filename } = await applicationApi.document(selected.id, document.id, token);
      const url = URL.createObjectURL(blob);
      const link = window.document.createElement('a');
      link.href = url;
      link.download = filename || document.originalName || 'application-document';
      window.document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (requestError) {
      if (!handleAuthError(requestError)) {
        toast.error(requestError.message || 'The document could not be downloaded.');
      }
    } finally {
      setDocBusyId(null);
    }
  };

  const exportCsv = async () => {
    setExportBusy(true);
    try {
      const { blob, filename } = await applicationApi.exportCsv(token);
      const url = URL.createObjectURL(blob);
      const link = window.document.createElement('a');
      link.href = url;
      link.download = filename || 'les-gazelles-applications.csv';
      window.document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast.success('Application records exported.');
    } catch (requestError) {
      if (!handleAuthError(requestError)) {
        toast.error(requestError.message || 'The records could not be exported.');
      }
    } finally {
      setExportBusy(false);
    }
  };

  const deleteApplication = async () => {
    if (!selected) return;
    const confirmed = window.confirm(
      `Delete the application from ${selected.student.fullName} (${selected.reference})?\n\nThis permanently removes the application, its notes and uploaded documents.`
    );
    if (!confirmed) return;

    setDeleteBusy(true);
    try {
      await applicationApi.remove(selected.id, token);
      toast.success('Application deleted.');
      closeDetail();
      await load({ silent: true });
    } catch (requestError) {
      if (!handleAuthError(requestError)) {
        toast.error(requestError.message || 'The application could not be deleted.');
      }
    } finally {
      setDeleteBusy(false);
    }
  };

  const hasFilters = statusFilter !== 'all' || classFilter !== 'all' || debouncedSearch;

  return (
    <AdminShell active="applications" onLogout={logout}>
      <main className="container-wide py-8 lg:py-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow eyebrow-line text-royal">Admissions studio</p>
            <h1 className="mt-4 font-display text-3xl leading-tight text-navy sm:text-4xl">
              Application records
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-6 text-ink/50">
              Review online applications, check supporting documents and record the school’s
              decision. Families see the admission outcome only through direct contact from the
              school office.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => load()}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-navy/12 bg-white px-3.5 py-2.5 text-[9px] font-bold uppercase tracking-[0.12em] text-navy/55 transition hover:border-navy/30 hover:text-navy"
            >
              <RefreshCw size={12} aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              onClick={exportCsv}
              disabled={exportBusy}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-navy bg-navy px-3.5 py-2.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white transition hover:border-deep hover:bg-deep disabled:opacity-50"
            >
              {exportBusy ? (
                <Loader2 size={12} className="animate-spin" aria-hidden="true" />
              ) : (
                <FileDown size={12} aria-hidden="true" />
              )}
              Export CSV
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <StatCard label="Total" value={counts.all} />
          <StatCard label="Pending" value={counts.pending} tone="gold" />
          <StatCard label="Under review" value={counts['under-review']} tone="royal" />
          <StatCard label="Accepted" value={counts.accepted} tone="growth" />
          <StatCard label="Rejected" value={counts.rejected} tone="red" />
        </div>

        <div className="mt-8 flex flex-col gap-4 border-b border-navy/10 pb-5">
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar" role="tablist" aria-label="Filter applications by status">
            {STATUS_OPTIONS.map((option) => (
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
                  {counts[option.key] ?? 0}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                size={14}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/30"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by reference, student, guardian, phone or email"
                aria-label="Search applications"
                className="field h-10 w-full pl-10 pr-9 text-[12px]"
              />
              {search ? (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-ink/35 transition hover:bg-navy/5 hover:text-navy"
                >
                  <X size={12} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="class-filter" className="sr-only">
                Filter by class
              </label>
              <select
                id="class-filter"
                value={classFilter}
                onChange={(event) => setClassFilter(event.target.value)}
                className="field h-10 min-w-0 flex-1 py-0 text-[11px] sm:w-52 sm:flex-none"
              >
                <option value="all">Every class</option>
                {CLASS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {hasFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setStatusFilter('all');
                    setClassFilter('all');
                  }}
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-navy/12 bg-white px-3.5 text-[9px] font-bold uppercase tracking-[0.1em] text-navy/50 transition hover:border-navy/30 hover:text-navy"
                >
                  <X size={11} aria-hidden="true" />
                  Clear
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {status === 'loading' ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="rounded-2xl border border-navy/8 bg-white p-5">
                <div className="h-2 w-1/3 animate-pulse rounded-full bg-navy/10" />
                <div className="mt-4 h-3 w-1/2 animate-pulse rounded-full bg-navy/10" />
                <div className="mt-4 h-16 animate-pulse rounded-xl bg-navy/5" />
                <div className="mt-4 h-2 w-2/3 animate-pulse rounded-full bg-navy/5" />
              </div>
            ))}
          </div>
        ) : null}

        {status === 'error' ? (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-navy/10 bg-white px-6 py-12 text-center">
            <Loader2 size={22} className="text-navy/25" aria-hidden="true" />
            <p className="mt-3 font-display text-xl text-navy">Applications could not load</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-ink/50">
              {error || 'Please check your connection and try again.'}
            </p>
            <Button onClick={() => load()} variant="ghost" size="sm" className="mt-6">
              <RefreshCw size={13} aria-hidden="true" />
              Try again
            </Button>
          </div>
        ) : null}

        {status === 'ready' && applications.length === 0 && !hasFilters ? (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-navy/20 bg-white px-6 py-14 text-center">
            <Inbox size={24} className="text-gold" aria-hidden="true" />
            <p className="mt-3 font-display text-xl text-navy">No applications yet</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-ink/50">
              Applications submitted through the online admission form will appear here.
            </p>
            <Button href="/apply/" size="sm" variant="ghost" className="mt-5">
              Open the application form
              <ArrowRight size={12} aria-hidden="true" />
            </Button>
          </div>
        ) : null}

        {status === 'ready' && applications.length === 0 && hasFilters ? (
          <div className="mt-6 rounded-2xl border border-navy/10 bg-white px-6 py-12 text-center">
            <p className="font-display text-xl text-navy">No applications match these filters</p>
            <p className="mt-2 text-sm text-ink/45">
              Try another class, status or search term.
            </p>
            <Button
              onClick={() => {
                setSearch('');
                setStatusFilter('all');
                setClassFilter('all');
              }}
              variant="ghost"
              size="sm"
              className="mt-5"
            >
              Clear filters
            </Button>
          </div>
        ) : null}

        {applications.length > 0 ? (
          <>
            <div className="mt-5 flex items-center justify-between gap-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/35">
                {applications.length} application{applications.length === 1 ? '' : 's'} shown
              </p>
              <p className="hidden items-center gap-1.5 text-[10px] text-ink/35 sm:flex">
                <CheckCircle2 size={11} className="text-growth" aria-hidden="true" />
                Select a card to review details
              </p>
            </div>
            <div className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {applications.map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  onOpen={openApplication}
                />
              ))}
            </div>
          </>
        ) : null}

        <p className="mt-10 flex items-start gap-2 text-[10px] leading-5 text-ink/30">
          <ShieldCheck size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
          Applications and documents are visible only to signed-in school staff. Export or download
          records only when there is a clear admissions purpose.
        </p>
      </main>

      {selected ? (
        <ApplicationDetail
          application={selected}
          detailStatus={detailStatus}
          onClose={closeDetail}
          onRetry={() => openApplication(selected)}
          onChangeStatus={changeStatus}
          onAddNote={addNote}
          onDownloadDocument={downloadDocument}
          onDelete={deleteApplication}
          onExport={exportCsv}
          statusBusy={statusBusy}
          noteBusy={noteBusy}
          docBusyId={docBusyId}
          deleteBusy={deleteBusy}
          exportBusy={exportBusy}
        />
      ) : null}
    </AdminShell>
  );
}
