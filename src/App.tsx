import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { TRANSLATIONS, type Language } from './data/translations';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Subjects } from './components/Subjects';
import { WhyUs } from './components/WhyUs';
import { EducatorCard } from './components/EducatorCard';
import { ContactFooter } from './components/ContactFooter';
import { FloatingControls } from './components/FloatingControls';
import { PencilTrailCanvas } from './components/PencilTrailCanvas';

const STORAGE_KEY = 'grammar-garden-lang';

const SCRIPT_FONT_URLS: Partial<Record<Language, string>> = {
  bn: 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@500;600;700&family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap',
  hi: 'https://fonts.googleapis.com/css2?family=Hind:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap',
};

function ensureScriptFont(lang: Language) {
  const url = SCRIPT_FONT_URLS[lang];
  if (!url) return;
  const id = `font-sheet-${lang}`;
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = url;
  document.head.appendChild(link);
}

function getInitialLang(): Language {
  if (typeof window === 'undefined') return 'en';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'en' || saved === 'bn' || saved === 'hi') {
    return saved;
  }
  return 'en';
}

export function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.classList.remove('font-en', 'font-bn', 'font-hi');
    html.classList.add(`font-${lang}`);
    ensureScriptFont(lang);
    document.title = t.meta.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    const localeMap: Record<Language, string> = {
      en: 'en_IN',
      bn: 'bn_IN',
      hi: 'hi_IN',
    };

    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.title);
    setMeta('meta[property="og:description"]', t.meta.description);
    setMeta('meta[property="og:locale"]', localeMap[lang]);
    setMeta('meta[name="twitter:title"]', t.meta.title);
    setMeta('meta[name="twitter:description"]', t.meta.description);

    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang, t.meta.title, t.meta.description]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip">
        <Navbar lang={lang} onChangeLang={setLang} t={t} />
        <main>
          <Hero lang={lang} t={t} />
          <Subjects lang={lang} t={t} />
          <WhyUs lang={lang} t={t} />
          <EducatorCard lang={lang} t={t} />
          <ContactFooter lang={lang} t={t} />
        </main>
        <FloatingControls t={t} />
        <PencilTrailCanvas />
      </div>
    </MotionConfig>
  );
}

export default App;
