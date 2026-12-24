import { useEffect, useRef, useState } from 'react';
import { Camera, ImagePlus, Loader2, ShieldCheck, Upload, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { CATEGORIES } from '../../lib/site';
import { photoApi } from '../../lib/api';
import { clearSession, getToken } from '../../lib/auth';
import Button from '../ui/Button';

const MAX_BYTES = 15 * 1024 * 1024;

export default function PhotoUploadForm({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState('Learning Activities');
  const [isPublished, setIsPublished] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);
  const previewRef = useRef(null);

  useEffect(
    () => () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    },
    []
  );

  const chooseFile = (nextFile) => {
    if (!nextFile) return;
    if (!nextFile.type.startsWith('image/')) {
      toast.error('Please choose a JPG, PNG, WebP or AVIF photograph.');
      return;
    }
    if (nextFile.size > MAX_BYTES) {
      toast.error('That photograph is larger than 15 MB. Please choose a smaller file.');
      return;
    }
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    const url = URL.createObjectURL(nextFile);
    previewRef.current = url;
    setPreviewUrl(url);
    setFile(nextFile);
  };

  const clearFile = () => {
    if (previewRef.current) {
      URL.revokeObjectURL(previewRef.current);
      previewRef.current = null;
    }
    setPreviewUrl(null);
    setFile(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const resetForm = () => {
    clearFile();
    setTitle('');
    setCaption('');
    setCategory('Learning Activities');
    setIsPublished(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!file) {
      toast.error('Please choose a photograph to upload.');
      return;
    }
    if (!title.trim()) {
      toast.error('Please add a short title for the photograph.');
      return;
    }

    const formData = new FormData();
    formData.append('photo', file);
    formData.append('title', title.trim());
    formData.append('caption', caption.trim());
    formData.append('category', category);
    formData.append('isPublished', String(isPublished));

    setUploading(true);
    try {
      await photoApi.create(formData, getToken());
      toast.success(isPublished ? 'Photograph published to the website.' : 'Photograph saved as a draft.');
      resetForm();
      await onUploaded?.();
    } catch (requestError) {
      if (requestError.status === 401) {
        clearSession();
        window.location.assign('/admin');
        return;
      }
      toast.error(requestError.message || 'The photograph could not be uploaded.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <section className="mt-7 overflow-hidden rounded-[26px] border border-navy/10 bg-white shadow-soft">
      <div className="flex flex-col gap-3 border-b border-navy/8 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="flex items-center gap-2 font-display text-xl text-navy sm:text-2xl">
            <ImagePlus size={19} className="text-royal" strokeWidth={1.7} aria-hidden="true" />
            Upload a photograph
          </h2>
          <p className="mt-1 text-xs leading-5 text-ink/45">
            Add a real Les Gazelles photograph with a caption. It appears on the website immediately
            when published.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-navy/45">
          <Camera size={11} aria-hidden="true" />
          Staff upload
        </span>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-[0.82fr_1.18fr]">
        <div className="relative min-h-[280px] border-b border-navy/8 bg-cream/40 lg:border-b-0 lg:border-r">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              chooseFile(event.dataTransfer.files?.[0]);
            }}
            className={`group flex h-full min-h-[280px] w-full flex-col items-center justify-center gap-3 px-6 py-10 text-center transition ${
              dragging ? 'bg-gold/15' : 'hover:bg-cream/80'
            }`}
          >
            {previewUrl ? (
              <>
                <img
                  src={previewUrl}
                  alt="Selected photograph preview"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute inset-0 bg-deep/45" aria-hidden="true" />
                <span className="relative inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-navy">
                  <Upload size={13} aria-hidden="true" />
                  Change photograph
                </span>
              </>
            ) : (
              <>
                <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-navy shadow-sm ring-1 ring-navy/10 transition group-hover:scale-105">
                  <Upload size={21} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-navy">
                  Click to choose or drop a photograph
                </span>
                <span className="text-[11px] text-ink/40">
                  JPG, PNG, WebP or AVIF · up to 15 MB
                </span>
                <span className="mt-1 rounded-full bg-gold/15 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.12em] text-navy/55">
                  Preview appears here
                </span>
              </>
            )}
          </button>

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="hidden"
            onChange={(event) => chooseFile(event.target.files?.[0])}
          />

          {previewUrl ? (
            <button
              type="button"
              onClick={clearFile}
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-deep/60 text-white backdrop-blur transition hover:bg-deep"
              aria-label="Remove selected photograph"
            >
              <X size={16} />
            </button>
          ) : null}
        </div>

        <div className="grid gap-4 p-5 sm:p-6">
          <div>
            <label htmlFor="upload-title" className="field-label">
              Title
            </label>
            <input
              id="upload-title"
              className="field"
              placeholder="e.g. Morning reading in the nursery classroom"
              maxLength={120}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="upload-caption" className="field-label">
                Caption
              </label>
              <span className="text-[9px] text-ink/30">{caption.length}/400</span>
            </div>
            <textarea
              id="upload-caption"
              className="field resize-none"
              rows={3}
              maxLength={400}
              placeholder="Describe what is happening in the photograph."
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="upload-category" className="field-label">
                Category
              </label>
              <select
                id="upload-category"
                className="field"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {CATEGORIES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <label className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-navy/10 bg-cream/50 px-3.5 py-3 transition hover:border-navy/20">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(event) => setIsPublished(event.target.checked)}
                  className="peer sr-only"
                />
                <span
                  className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
                    isPublished ? 'bg-navy' : 'bg-navy/20'
                  }`}
                  aria-hidden="true"
                >
                  <span
                    className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
                      isPublished ? 'left-[18px]' : 'left-0.5'
                    }`}
                  />
                </span>
                <span>
                  <span className="block text-xs font-semibold text-navy">Publish now</span>
                  <span className="block text-[10px] text-ink/40">Visible on the website</span>
                </span>
              </label>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-navy/8 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-1.5 text-[10px] leading-4 text-ink/40">
              <ShieldCheck size={12} className="mt-0.5 shrink-0 text-royal" aria-hidden="true" />
              Only upload authentic school photographs. Large images are optimised automatically.
            </p>
            <Button type="submit" size="sm" disabled={uploading} className="shrink-0">
              {uploading ? (
                <>
                  <Loader2 size={13} className="animate-spin" aria-hidden="true" />
                  Uploading…
                </>
              ) : (
                <>
                  <Upload size={13} aria-hidden="true" />
                  Upload photograph
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </section>
  );
}
