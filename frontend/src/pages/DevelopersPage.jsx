import { useEffect, useState } from 'react';
import { Mail, Phone, Code2, Sparkles } from 'lucide-react';
import { developerApi } from '../lib/api';
import SectionHeading from '../components/ui/SectionHeading';

function initials(name='') { return name.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase(); }
export default function DevelopersPage() {
  const [data,setData]=useState(null); const [error,setError]=useState('');
  useEffect(()=>{developerApi.public().then(x=>setData(x.visible?x.section:null)).catch(()=>setError('The developer profiles are temporarily unavailable.'));},[]);
  return <div className="bg-cream min-h-[65vh]">
    <section className="relative overflow-hidden bg-deep py-20 text-white sm:py-28"><div className="container-wide relative">
      <p className="eyebrow text-gold-soft">The people behind the platform</p><h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">Meet Our <span className="text-gold">Developers</span></h1>
      <p className="mt-6 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">Meet the creative and technical team helping bring ideas to life through thoughtful digital solutions.</p>
    </div></section>
    <section className="container-wide py-16 sm:py-20">
      {error?<p className="text-center text-sm text-ink/55">{error}</p>:!data?<div className="py-12 text-center text-sm text-ink/45">This section is not currently published.</div>:<>
        <SectionHeading eyebrow="Our team" title={data.title||'Meet Our Developers'} description="A team combining software engineering, visual communication and creative design."/>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{data.developers.map((p)=><article key={p.id} className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-soft">
          <div className="relative flex h-64 items-center justify-center bg-gradient-to-br from-navy to-royal">{p.photoUrl?<img src={p.photoUrl} alt={p.name} className="h-full w-full object-cover"/>:<div className="grid h-28 w-28 place-items-center rounded-full border border-white/30 bg-white/10 font-display text-4xl text-white">{initials(p.name)}</div>}</div>
          <div className="p-6"><p className="text-[9px] font-bold uppercase tracking-[.18em] text-royal">{p.focus||'Development'}</p><h2 className="mt-2 font-display text-2xl text-navy">{p.name}</h2><p className="mt-1 text-xs font-bold text-gold">{p.role}</p><p className="mt-4 text-sm leading-7 text-ink/60">{p.bio||'Committed to building thoughtful digital experiences.'}</p>
          {p.skills?.length?<div className="mt-5 flex flex-wrap gap-2">{p.skills.map(s=><span key={s} className="rounded-full bg-cream px-3 py-1.5 text-[10px] font-semibold text-navy/65">{s}</span>)}</div>:null}
          {p.contact?<div className="mt-6 space-y-2 border-t border-navy/8 pt-4">{p.contact.split('|').map((v,i)=>{const value=v.trim();return value.includes('@')?<a key={i} href={'mailto:'+value} className="flex items-center gap-2 break-all text-xs text-navy/65 hover:text-royal"><Mail size={13}/>{value}</a>:<a key={i} href={'tel:'+value.replace(/[^+0-9]/g,'')} className="flex items-center gap-2 text-xs text-navy/65 hover:text-royal"><Phone size={13}/>{value}</a>})}</div>:null}
          </div></article>)}</div>
      </>}
    </section>
  </div>;
}