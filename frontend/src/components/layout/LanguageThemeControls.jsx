import { useEffect, useState } from 'react';

const labels = {
  en: { Home: 'Home', About: 'About', Academics: 'Academics', Teachers: 'Teachers', Admissions: 'Admissions', 'News & Events': 'News & Events', Gallery: 'Gallery', Contact: 'Contact', 'Apply Now': 'Apply Now' },
  rw: { Home: 'Ahabanza', About: 'Ibyerekeye ishuri', Academics: 'Amasomo', Teachers: 'Abarimu', Admissions: 'Kwiyandikisha', 'News & Events': 'Amakuru n’ibikorwa', Gallery: 'Amafoto', Contact: 'Twandikire', 'Apply Now': 'Saba kwiga' },
  fr: { Home: 'Accueil', About: 'À propos', Academics: 'Programmes', Teachers: 'Enseignants', Admissions: 'Admissions', 'News & Events': 'Actualités et événements', Gallery: 'Galerie', Contact: 'Contact', 'Apply Now': 'Postuler' },
};
export function translatedLabel(label, language) {
  return labels[language]?.[label] || label;
}
export default function LanguageThemeControls({ compact = false }) {
  const [language, setLanguage] = useState('en');
  useEffect(() => {
    const sync = () => setLanguage(localStorage.getItem('lg_language') || 'en');
    sync();
    window.addEventListener('lg-preferences-changed', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('lg-preferences-changed', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  const updateLanguage = (event) => {
    localStorage.setItem('lg_language', event.target.value);
    setLanguage(event.target.value);
    document.documentElement.lang = event.target.value;
    window.dispatchEvent(new Event('lg-preferences-changed'));
  };
  return (
    <div className="flex items-center gap-2">
      <label className="sr-only" htmlFor={compact ? 'mobile-language' : 'site-language'}>Website language</label>
      <select id={compact ? 'mobile-language' : 'site-language'} aria-label="Website language" value={language} onChange={updateLanguage} className="rounded-full border border-navy/15 bg-white px-3 py-2 text-[10px] font-bold text-navy shadow-sm">
        <option value="en">EN</option><option value="rw">KIN</option><option value="fr">FR</option>
      </select>
    </div>
  );
}
