import React, { createContext, useContext, useState, useCallback } from 'react';
import { strings as defaultStrings } from './strings';
import { blogStrings as defaultBlogStrings } from './blogStrings';
import { docsStrings as defaultDocsStrings } from './docsStrings';
import { tutorialsStrings as defaultTutorialsStrings } from './tutorialsStrings';
import { parseTranslationHTML, deepMerge } from './parseTranslationHTML';

type Locale = 'en' | 'es';
type StringType = 'strings' | 'blog' | 'docs' | 'tutorials';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  strings: typeof defaultStrings;
  blogStrings: typeof defaultBlogStrings;
  docsStrings: typeof defaultDocsStrings;
  tutorialsStrings: typeof defaultTutorialsStrings;
  uploadTranslation: (file: File, type: StringType) => Promise<number>;
  clearTranslation: (type: StringType) => void;
  hasTranslation: (type: StringType) => boolean;
  hasSpanishTranslation: boolean;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => {},
  strings: defaultStrings,
  blogStrings: defaultBlogStrings,
  docsStrings: defaultDocsStrings,
  tutorialsStrings: defaultTutorialsStrings,
  uploadTranslation: async () => 0,
  clearTranslation: () => {},
  hasTranslation: () => false,
  hasSpanishTranslation: false,
});

const STORAGE_KEYS: Record<string, string> = {
  locale: 'echocraft-locale',
  strings: 'echocraft-es-strings',
  blog: 'echocraft-es-blog',
  docs: 'echocraft-es-docs',
  tutorials: 'echocraft-es-tutorials',
};

function loadStored(key: string) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    return (localStorage.getItem(STORAGE_KEYS.locale) as Locale) || 'en';
  });

  const [esStrings, setEsStrings] = useState(() => loadStored(STORAGE_KEYS.strings));
  const [esBlog, setEsBlog] = useState(() => loadStored(STORAGE_KEYS.blog));
  const [esDocs, setEsDocs] = useState(() => loadStored(STORAGE_KEYS.docs));
  const [esTutorials, setEsTutorials] = useState(() => loadStored(STORAGE_KEYS.tutorials));

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem(STORAGE_KEYS.locale, newLocale);
  }, []);

  const uploadTranslation = useCallback(async (file: File, type: StringType): Promise<number> => {
    const html = await file.text();
    const parsed = parseTranslationHTML(html);
    const count = Object.keys(parsed).length;
    localStorage.setItem(STORAGE_KEYS[type], JSON.stringify(parsed));

    switch (type) {
      case 'strings': setEsStrings(parsed); break;
      case 'blog': setEsBlog(parsed); break;
      case 'docs': setEsDocs(parsed); break;
      case 'tutorials': setEsTutorials(parsed); break;
    }

    return count;
  }, []);

  const clearTranslation = useCallback((type: StringType) => {
    localStorage.removeItem(STORAGE_KEYS[type]);
    switch (type) {
      case 'strings': setEsStrings(null); break;
      case 'blog': setEsBlog(null); break;
      case 'docs': setEsDocs(null); break;
      case 'tutorials': setEsTutorials(null); break;
    }
  }, []);

  const strings = locale === 'es' && esStrings ? deepMerge(defaultStrings, esStrings) : defaultStrings;
  const blogStrings = locale === 'es' && esBlog ? deepMerge(defaultBlogStrings, esBlog) : defaultBlogStrings;
  const docsStrings = locale === 'es' && esDocs ? deepMerge(defaultDocsStrings, esDocs) : defaultDocsStrings;
  const tutorialsStrings = locale === 'es' && esTutorials ? deepMerge(defaultTutorialsStrings, esTutorials) : defaultTutorialsStrings;

  const hasSpanishTranslation = !!(esStrings || esBlog || esDocs || esTutorials);

  const hasTranslation = useCallback((type: StringType): boolean => {
    switch (type) {
      case 'strings': return !!esStrings;
      case 'blog': return !!esBlog;
      case 'docs': return !!esDocs;
      case 'tutorials': return !!esTutorials;
    }
  }, [esStrings, esBlog, esDocs, esTutorials]);

  return (
    <LocaleContext.Provider value={{
      locale, setLocale,
      strings, blogStrings, docsStrings, tutorialsStrings,
      uploadTranslation, clearTranslation, hasTranslation, hasSpanishTranslation,
    }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
