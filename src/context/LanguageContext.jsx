import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { en } from '../data/en';
import { hi } from '../data/hi';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'angaar_lang';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage restrictions
    }
  }, [lang]);

  const value = useMemo(() => {
    const t = lang === 'hi' ? hi : en;
    const toggleLang = () => setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
    const pick = (bilingualObj) => {
      if (!bilingualObj) return '';
      if (typeof bilingualObj === 'string') return bilingualObj;
      return bilingualObj[lang] || bilingualObj.en || '';
    };
    return { lang, setLang, toggleLang, t, pick };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
