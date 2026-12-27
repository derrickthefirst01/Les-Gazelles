import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Loader2, LockKeyhole, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import Logo from '../components/ui/Logo';
import Button from '../components/ui/Button';
import { authApi } from '../lib/api';
import { isSessionValid, saveSession } from '../lib/auth';

const HIGHLIGHTS = [
  'Upload real school photographs with captions',
  'Publish or unpublish photos instantly',
  'Replace demonstration images with authentic ones',
  'Changes appear live on the homepage',
];

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isSessionValid()) {
    window.location.replace('/admin/photos/');
    return null;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const data = await authApi.login(email, password);
      saveSession(data.token, data.admin?.email || email);
      toast.success('Welcome back.');
      window.location.assign('/admin/photos/');
    } catch (requestError) {
      setError(requestError.message || 'Sign-in failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-deep p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          className="pointer-events-none absolute inset-0 opacity-80"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 15%, rgba(255,255,255,0.14) 0, transparent 42%), radial-gradient(circle at 85% 80%, rgba(255,255,255,0.05) 0, transparent 45%)',
          }}
          aria-hidden="true"
        />
        <div className="relative">
          <Logo variant="light" />
          <p className="mt-16 text-[10px] font-bold uppercase tracking-[0.22em] text-gold-soft">
            School staff sign-in
          </p>
          <h1 className="mt-4 max-w-md font-display text-4xl leading-[1.12]">
            The school&apos;s photographs, published in minutes.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/55">
            This private area is for Les Gazelles staff. Manage the live photo library that appears
            on the homepage carousel and gallery.
          </p>

          <ul className="mt-9 space-y-3.5">
            {HIGHLIGHTS.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3 text-sm text-white/70">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                  <ShieldCheck size={12} strokeWidth={2.4} aria-hidden="true" />
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold">Authentic photos only</p>
          <p className="mt-2 text-xs leading-6 text-white/45">
            Demonstration images are clearly labelled on the public website. Uploading a real school
            photograph automatically removes that label.
          </p>
        </div>
      </aside>

      <main className="flex flex-col">
        <div className="flex items-center justify-between px-5 py-5 sm:px-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <a
            href="/"
            className="ml-auto inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-navy/50 transition hover:text-navy"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            Back to website
          </a>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 pb-16 pt-4 sm:px-8">
          <div className="w-full max-w-md">
            <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-navy/50">
              <LockKeyhole size={12} aria-hidden="true" />
              Administrator access
            </span>
            <h2 className="mt-5 font-display text-3xl text-navy sm:text-4xl">School staff sign-in</h2>
            <p className="mt-3 text-sm leading-6 text-ink/55">
              Use the administrator email and password provided to the school.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div>
                <label htmlFor="admin-email" className="field-label">
                  Email address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="field"
                  placeholder="admin@lesgazelles.rw"
                  aria-invalid={Boolean(error)}
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="field-label">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="field pr-12"
                    placeholder="Enter your password"
                    aria-invalid={Boolean(error)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-navy/40 transition hover:bg-navy/5 hover:text-navy"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error ? (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700"
                >
                  {error}
                </p>
              ) : null}

              <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                    Signing in…
                  </>
                ) : (
                  'Sign in'
                )}
              </Button>
            </form>

            <p className="mt-6 text-center text-[10px] leading-5 text-ink/35">
              This area is for authorised school staff only. Photographs uploaded here are published
              directly to the public website.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
