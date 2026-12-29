import { useEffect, useState } from 'react';
import { authApi } from '../lib/api';
import { saveVisitorToken } from '../lib/visitorAuth';
import Logo from '../components/ui/Logo';
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
export default function VisitorAuthPage({ mode = 'login' }) {
  const registering = mode === 'register';
  const [name,setName]=useState(''), [email,setEmail]=useState(''), [password,setPassword]=useState('');
  const [busy,setBusy]=useState(false), [error,setError]=useState('');
  async function finish(promise) {
    setBusy(true); setError('');
    try { const data=await promise; saveVisitorToken(data.token); window.location.assign('/account/'); }
    catch(err) { setError(err.message || 'Unable to sign in. Please try again.'); }
    finally { setBusy(false); }
  }
  async function submit(e) {
    e.preventDefault();
    await finish(registering ? authApi.visitorRegister(name,email,password) : authApi.visitorLogin(email,password));
  }
  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return undefined;
    let cancelled=false;
    const init=() => {
      if (cancelled || !window.google?.accounts?.id) return;
      window.google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,callback:({credential})=>finish(authApi.visitorGoogleLogin(credential))});
      const target=document.getElementById('visitor-google-button');
      if(target) window.google.accounts.id.renderButton(target,{theme:'outline',size:'large',shape:'pill',text:'continue_with',width:320});
    };
    const script=document.createElement('script');
    script.src='https://accounts.google.com/gsi/client'; script.async=true; script.defer=true; script.onload=init;
    document.head.appendChild(script);
    return ()=>{cancelled=true;};
  }, []);
  return <main className="min-h-screen bg-cream px-5 py-12"><div className="mx-auto max-w-md rounded-3xl border border-navy/10 bg-white p-7 shadow-soft sm:p-10">
    <a href="/"><Logo/></a><p className="eyebrow mt-9 text-royal">Visitor account</p>
    <h1 className="mt-3 font-display text-3xl text-navy">{registering?'Create your account':'Welcome back'}</h1>
    <p className="mt-2 text-sm text-ink/60">For parents, visitors and prospective families.</p>
    <form onSubmit={submit} className="mt-8 space-y-4">
      {registering&&<label className="block text-sm font-semibold text-navy">Full name<input className="field mt-2" required minLength="2" maxLength="80" value={name} onChange={e=>setName(e.target.value)} autoComplete="name"/></label>}
      <label className="block text-sm font-semibold text-navy">Email<input className="field mt-2" type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label>
      <label className="block text-sm font-semibold text-navy">Password<input className="field mt-2" type="password" required minLength="8" value={password} onChange={e=>setPassword(e.target.value)} autoComplete={registering?'new-password':'current-password'}/></label>
      {error&&<p role="alert" className="text-sm text-red-700">{error}</p>}
      <button disabled={busy} className="w-full rounded-full bg-royal px-5 py-3 text-sm font-bold text-white disabled:opacity-50">{busy?'Please wait…':registering?'Create account':'Sign in'}</button>
    </form>
    {GOOGLE_CLIENT_ID&&<><div className="my-5 flex items-center gap-3 text-xs text-ink/40"><span className="h-px flex-1 bg-navy/10"/><span>OR</span><span className="h-px flex-1 bg-navy/10"/></div><div id="visitor-google-button" className="flex justify-center"/></>}
    <p className="mt-6 text-center text-sm text-ink/60">{registering?'Already registered?':'New to Les Gazelles?'} <a className="font-bold text-royal" href={registering?'/sign-in/':'/sign-up/'}>{registering?'Sign in':'Create an account'}</a></p>
    <a className="mt-6 block text-center text-xs text-ink/40" href="/">Back to website</a>
  </div></main>;
}