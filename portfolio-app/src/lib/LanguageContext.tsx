import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { dictionaries, type Dictionary, type Locale } from './dictionaries';

interface LanguageContextType {
  locale: Locale;
  t: Dictionary;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'pt';
    const saved = localStorage.getItem('language');
    return saved === 'en' ? 'en' : 'pt';
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem('language', locale);
  }, [locale]);

  const toggleLanguage = () => {
    setLocale((prev) => (prev === 'pt' ? 'en' : 'pt'));
  };

  return (
    <LanguageContext.Provider value={{ locale, t: dictionaries[locale], toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
