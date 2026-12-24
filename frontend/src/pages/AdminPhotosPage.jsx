import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ExternalLink,
  Info,
  Loader2,
  LogOut,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Logo from '../components/ui/Logo';
import Button from '../components/ui/Button';
import AdminPhotoCard from '../components/admin/AdminPhotoCard';
import PhotoUploadForm from '../components/admin/PhotoUploadForm';
import PhotoEditModal from '../components/admin/PhotoEditModal';
import ConfirmDialog from '../components/admin/ConfirmDialog';
import AdminShell from '../components/admin/AdminShell';
import { photoApi } from '../lib/api';
import { clearSession, getAdminEmail, getToken } from '../lib/auth';
import { getSocket, subscribeToPhotoChanges } from '../lib/socket';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'published', label: 'Published' },
  { key: 'draft', label: 'Drafts' },
  { key: 'demo', label: 'Demonstration' },
];

function StatCard({ label, value, accent = false }) {
  return (
    <div className="rounded-xl border border-navy/8 bg-white px-4 py-3">
      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">{label}</p>
      <p className={`mt-1.5 font-display text-2xl ${accent ? 'text-gold' : 'text-navy'}`}>{value}</p>
    </div>
  );
}

export default function AdminPhotosPage() {
  const token = getToken();
  const [photos, setPhotos] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deletingBusy, setDeletingBusy] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [replacingPhoto, setReplacingPhoto] = useState(null);
  const [live, setLive] = useState(true);
  const replaceInputRef = useRef(null);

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
        const data = await photoApi.adminList(token);
        setPhotos(Array.isArray(data?.photos) ? data.photos : []);
        setStatus('ready');
        setError('');
      } catch (requestError) {
        if (handleAuthError(requestError)) return;
        if (!silent) {
          setStatus('error');
          setError(requestError.message || 'The photo library could not be loaded.');
        }
      }
    },
    [token, handleAuthError]
  );

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const unsubscribe = subscribeToPhotoChanges(() => load({ silent: true }));
    const socket = getSocket();
    const markOnline = () => setLive(true);
    const markOffline = () => setLive(false);
    setLive(socket.connected);
    socket.on('connect', markOnline);
    socket.on('disconnect', markOffline);
    return () => {
      unsubscribe();
      socket.off('connect', markOnline);
      socket.off('disconnect', markOffline);
    };
  }, [load]);

  const counts = useMemo(() => {
    const published = photos.filter((photo) => photo.isPublished).length;
    return {
      total: photos.length,
      published,
      drafts: photos.length - published,
      demo: photos.filter((photo) => photo.isDemo).length,
    };
  }, [photos]);

  const filteredPhotos = photos.filter((photo) => {
    if (filter === 'published') return photo.isPublished;
    if (filter === 'draft') return !photo.isPublished;
    if (filter === 'demo') return photo.isDemo;
    return true;
  });

  const logout = () => {
    clearSession();
    window.location.assign('/admin/');
  };

  const togglePublish = async (photo) => {
    setBusyId(photo.id);
    try {
      await photoApi.update(photo.id, { isPublished: !photo.isPublished }, token);
      toast.success(
        photo.isPublished
          ? 'Photograph unpublished and hidden from the website.'
          : 'Photograph published to the website.'
      );
      await load({ silent: true });
    } catch (requestError) {
      if (!handleAuthError(requestError)) {
        toast.error(requestError.message || 'The photograph could not be updated.');
      }
    } finally {
      setBusyId(null);
    }
  };

  const startReplace = (photo) => {
    setReplacingPhoto(photo);
    if (replaceInputRef.current) {
      replaceInputRef.current.value = '';
      replaceInputRef.current.click();
    }
  };

  const handleReplaceFile = async (file) => {
    const photo = replacingPhoto;
    if (!photo || !file) {
      setReplacingPhoto(null);
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast.error('Please choose a JPG, PNG, WebP or AVIF photograph.');
      setReplacingPhoto(null);
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      toast.error('That photograph is larger than 15 MB.');
      setReplacingPhoto(null);
      return;
    }

    const confirms = window.confirm(
      `Replace the photograph for "${photo.title}"?\n\nThe previous image files will be removed. The photo will be marked as an authentic school photograph.`
    );
    if (!confirms) {
      setReplacingPhoto(null);
      return;
    }

    setBusyId(photo.id);
    try {
      const formData = new FormData();
      formData.append('photo', file);
      await photoApi.replaceImage(photo.id, formData, token);
      toast.success('Photograph replaced. It is now treated as an authentic school photograph.');
      await load({ silent: true });
    } catch (requestError) {
      if (!handleAuthError(requestError)) {
        toast.error(requestError.message || 'The photograph could not be replaced.');
      }
    } finally {
      setBusyId(null);
      setReplacingPhoto(null);
      if (replaceInputRef.current) replaceInputRef.current.value = '';
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    setDeletingBusy(true);
    try {
      await photoApi.remove(deleting.id, token);
      toast.success('Photograph deleted.');
      setDeleting(null);
      await load({ silent: true });
    } catch (requestError) {
      if (!handleAuthError(requestError)) {
        toast.error(requestError.message || 'The photograph could not be deleted.');
      }
    } finally {
      setDeletingBusy(false);
    }
  };

  return (
    <AdminShell active="photos" live={live} onLogout={logout}>
      <main className="container-wide py-8 lg:py-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow eyebrow-line text-royal">Content studio</p>
            <h1 className="mt-4 font-display text-3xl leading-tight text-navy sm:text-4xl">
              School photo library
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-6 text-ink/50">
              Upload and manage the photographs shown in the homepage carousel and public gallery.
              Published photographs go live instantly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => load()}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-navy/12 bg-white px-3.5 py-2.5 text-[9px] font-bold uppercase tracking-[0.12em] text-navy/55 transition hover:border-navy/30 hover:text-navy"
          >
            <RefreshCw size={12} aria-hidden="true" />
            Refresh library
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard label="Photographs" value={counts.total} />
          <StatCard label="Published" value={counts.published} />
          <StatCard label="Drafts" value={counts.drafts} />
          <StatCard label="Demonstration" value={counts.demo} accent={counts.demo > 0} />
        </div>

        {counts.demo > 0 ? (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/[0.1] px-4 py-3.5 text-xs leading-6 text-navy/70">
            <Info size={15} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
            <p>
              <strong className="font-bold">{counts.demo}</strong>{' '}
              {counts.demo === 1 ? 'photograph is a temporary' : 'photographs are temporary'}{' '}
              demonstration {counts.demo === 1 ? 'image' : 'images'} and {counts.demo === 1 ? 'is' : 'are'} labelled
              on the public website. Use <strong className="font-bold">Replace</strong> to swap in an
              authentic school photograph; the label is removed automatically.
            </p>
          </div>
        ) : null}

        <PhotoUploadForm onUploaded={() => load({ silent: true })} />

        <div className="mt-10 flex flex-col gap-4 border-b border-navy/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-2xl text-navy">
            All photographs{' '}
            <span className="align-middle font-sans text-xs font-semibold text-ink/35">
              ({photos.length})
            </span>
          </h2>
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar" role="tablist" aria-label="Filter photos">
            {FILTERS.map((option) => {
              const count =
                option.key === 'all'
                  ? counts.total
                  : option.key === 'published'
                    ? counts.published
                    : option.key === 'draft'
                      ? counts.drafts
                      : counts.demo;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === option.key}
                  onClick={() => setFilter(option.key)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.1em] transition ${
                    filter === option.key
                      ? 'border-navy bg-navy text-white'
                      : 'border-navy/12 bg-white text-navy/50 hover:border-navy/30 hover:text-navy'
                  }`}
                >
                  {option.label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[8px] ${
                      filter === option.key ? 'bg-white/15 text-white/75' : 'bg-navy/5 text-navy/35'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {status === 'loading' ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="overflow-hidden rounded-2xl border border-navy/8 bg-white">
                <div className="aspect-[4/3] animate-pulse bg-mist" />
                <div className="space-y-3 p-4">
                  <div className="h-2 w-1/3 animate-pulse rounded-full bg-navy/10" />
                  <div className="h-3 w-4/5 animate-pulse rounded-full bg-navy/10" />
                  <div className="h-2 w-2/3 animate-pulse rounded-full bg-navy/5" />
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {status === 'error' ? (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-navy/10 bg-white px-6 py-12 text-center">
            <Loader2 size={22} className="text-navy/25" aria-hidden="true" />
            <p className="mt-3 font-display text-xl text-navy">The library could not load</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-ink/50">
              {error || 'Please check your connection and try again.'}
            </p>
            <Button onClick={() => load()} variant="ghost" size="sm" className="mt-6">
              <RefreshCw size={13} aria-hidden="true" />
              Try again
            </Button>
          </div>
        ) : null}

        {status === 'ready' && photos.length === 0 ? (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-navy/20 bg-white px-6 py-14 text-center">
            <Sparkles size={24} className="text-gold" aria-hidden="true" />
            <p className="mt-3 font-display text-xl text-navy">Your photo library is empty</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-ink/50">
              Upload the first authentic school photograph above. It will appear on the homepage and
              gallery as soon as it is published.
            </p>
          </div>
        ) : null}

        {status === 'ready' && photos.length > 0 && filteredPhotos.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-navy/10 bg-white px-6 py-12 text-center">
            <p className="font-display text-xl text-navy">No photographs match this filter</p>
            <p className="mt-2 text-sm text-ink/45">Choose another category above.</p>
          </div>
        ) : null}

        {filteredPhotos.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredPhotos.map((photo) => (
              <AdminPhotoCard
                key={photo.id}
                photo={photo}
                busy={busyId === photo.id}
                onEdit={() => setEditing(photo)}
                onTogglePublish={() => togglePublish(photo)}
                onReplace={() => startReplace(photo)}
                onDelete={() => setDeleting(photo)}
              />
            ))}
          </div>
        ) : null}

        <p className="mt-10 text-[10px] leading-5 text-ink/30">
          Uploads are optimised automatically into 400, 800 and 1600 px WebP versions, with a blur
          placeholder for a smooth loading experience. Photographs are stored with MongoDB records
          and served from the school server.
        </p>
      </main>

      <input
        ref={replaceInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="hidden"
        onChange={(event) => handleReplaceFile(event.target.files?.[0])}
      />

      {editing ? (
        <PhotoEditModal
          photo={editing}
          onClose={() => setEditing(null)}
          onSaved={() => load({ silent: true })}
        />
      ) : null}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete this photograph?"
        message={
          deleting
            ? `“${deleting.title}” and all of its image sizes will be permanently removed. This cannot be undone.`
            : ''
        }
        busy={deletingBusy}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </AdminShell>
  );
}
