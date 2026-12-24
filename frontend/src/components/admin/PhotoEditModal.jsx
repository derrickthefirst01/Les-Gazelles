import { useEffect, useState } from 'react';
import { Loader2, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { CATEGORIES } from '../../lib/site';
import { photoApi } from '../../lib/api';
import { clearSession, getToken } from '../../lib/auth';
import Button from '../ui/Button';

function SwitchRow({ checked, onChange, title, description }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-navy/10 bg-cream/50 p-3.5 transition hover:border-navy/20">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        className={`relative mt-0.5 h-5 w-9 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-navy' : 'bg-navy/20'
        }`}
        aria-hidden="true"
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
            checked ? 'left-[18px]' : 'left-0.5'
          }`}
        />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold text-navy">{title}</span>
        <span className="mt-0.5 block text-[10px] leading-4 text-ink/40">{description}</span>
      </span>
    </label>
  );
}

export default function PhotoEditModal({ photo, onClose, onSaved }) {
  const [form, setForm] = useState({
    title: photo.title,
    caption: photo.caption || '',
    category: photo.category,
    isPublished: photo.isPublished,
    isDemo: photo.isDemo,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const update = (field) => (value) => setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.title.trim()) {
      toast.error('Please add a short title.');
      return;
    }

    setSaving(true);
    try {
      await photoApi.update(
        photo.id,
        {
          title: form.title.trim(),
          caption: form.caption.trim(),
          category: form.category,
          isPublished: form.isPublished,
          isDemo: form.isDemo,
        },
        getToken()
      );
      toast.success('Photo details updated.');
      await onSaved?.();
      onClose();
    } catch (requestError) {
      if (requestError.status === 401) {
        clearSession();
        window.location.assign('/admin');
        return;
      }
      toast.error(requestError.message || 'The photo could not be updated.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-end justify-center bg-deep/70 p-0 backdrop-blur-sm sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`Edit ${photo.title}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[24px] bg-white p-5 shadow-lift sm:rounded-[24px] sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-royal">
              Edit photograph
            </p>
            <h2 className="mt-1.5 font-display text-2xl leading-tight text-navy">{photo.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-navy/10 text-navy/50 transition hover:bg-navy/5 hover:text-navy"
            aria-label="Close editor"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="edit-title" className="field-label">
              Title
            </label>
            <input
              id="edit-title"
              className="field"
              value={form.title}
              maxLength={120}
              onChange={(event) => update('title')(event.target.value)}
              placeholder="A short description of the photo"
            />
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="edit-caption" className="field-label">
                Caption
              </label>
              <span className="text-[9px] text-ink/30">{form.caption.length}/400</span>
            </div>
            <textarea
              id="edit-caption"
              className="field resize-none"
              rows={3}
              maxLength={400}
              value={form.caption}
              onChange={(event) => update('caption')(event.target.value)}
              placeholder="What is happening in this photograph?"
            />
          </div>

          <div>
            <label htmlFor="edit-category" className="field-label">
              Category
            </label>
            <select
              id="edit-category"
              className="field"
              value={form.category}
              onChange={(event) => update('category')(event.target.value)}
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-2.5">
            <SwitchRow
              checked={form.isPublished}
              onChange={update('isPublished')}
              title="Published on the website"
              description="Appears in the homepage carousel and public gallery."
            />
            <SwitchRow
              checked={form.isDemo}
              onChange={update('isDemo')}
              title="Demonstration image"
              description="Keep this on until an authentic Les Gazelles photograph is in place."
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-navy/8 pt-4">
            <Button type="button" variant="ghost" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" size="sm" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 size={13} className="animate-spin" aria-hidden="true" />
                  Saving…
                </>
              ) : (
                <>
                  <Save size={13} aria-hidden="true" />
                  Save changes
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
