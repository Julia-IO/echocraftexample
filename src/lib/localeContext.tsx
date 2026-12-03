import React, { createContext, useContext, useState, useCallback, useMemo, useLayoutEffect } from 'react';
import { strings as defaultStrings } from './strings';
import { blogStrings as defaultBlogStrings } from './blogStrings';
import { docsStrings as defaultDocsStrings } from './docsStrings';
import { tutorialsStrings as defaultTutorialsStrings } from './tutorialsStrings';
import { parseTranslationHTML, deepMerge } from './parseTranslationHTML';

import { applyMarketTheme } from './marketTheme';

type StringType = 'strings' | 'blog' | 'docs' | 'tutorials';
const STRING_TYPES: StringType[] = ['strings', 'blog', 'docs', 'tutorials'];
const STORAGE_PREFIX = 'echocraft-';
const LOCALE_KEY = 'echocraft-locale';

interface LocaleContextValue {
  locale: string;
  setLocale: (locale: string) => void;
  availableLocales: string[];
  strings: typeof defaultStrings;
  blogStrings: typeof defaultBlogStrings;
  docsStrings: typeof defaultDocsStrings;
  tutorialsStrings: typeof defaultTutorialsStrings;
  uploadTranslation: (file: File, type: StringType, locale: string) => Promise<number>;
  clearTranslation: (type: StringType, locale: string) => void;
  hasTranslation: (type: StringType, locale: string) => boolean;
  getLocalesForType: (type: StringType) => string[];
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => {},
  availableLocales: [],
  strings: defaultStrings,
  blogStrings: defaultBlogStrings,
  docsStrings: defaultDocsStrings,
  tutorialsStrings: defaultTutorialsStrings,
  uploadTranslation: async () => 0,
  clearTranslation: () => {},
  hasTranslation: () => false,
  getLocalesForType: () => [],
});

function storageKey(locale: string, type: StringType): string {
  return `${STORAGE_PREFIX}${locale}-${type}`;
}

function loadStored(key: string) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

// Locale files committed to the repo (public/locales/<locale>/<namespace>.html) are bundled at build time
const bundledFiles = import.meta.glob('/public/locales/*/*.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const NAMESPACE_TO_TYPE: Record<string, StringType> = { common: 'strings', blog: 'blog', docs: 'docs', tutorials: 'tutorials' };

function loadBundledTranslations(): Record<string, Partial<Record<StringType, any>>> {
  const out: Record<string, Partial<Record<StringType, any>>> = {};
  for (const [path, html] of Object.entries(bundledFiles)) {
    const m = path.match(/\/locales\/([^/]+)\/([^/]+)\.html$/);
    if (!m || m[1] === 'en') continue;
    const type = NAMESPACE_TO_TYPE[m[2]];
    if (!type) continue;
    try {
      (out[m[1]] ??= {})[type] = parseTranslationHTML(html);
    } catch { /* skip unparsable file */ }
  }
  return out;
}

function loadAllTranslations(): Record<string, Partial<Record<StringType, any>>> {
  // Bundled repo files first; browser uploads override them per namespace
  const translations: Record<string, Partial<Record<StringType, any>>> = loadBundledTranslations();
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(STORAGE_PREFIX)) continue;
    for (const type of STRING_TYPES) {
      if (key.endsWith(`-${type}`)) {
        const locale = key.slice(STORAGE_PREFIX.length, key.length - type.length - 1);
        if (locale && locale !== 'locale') {
          if (!translations[locale]) translations[locale] = {};
          translations[locale][type] = loadStored(key);
        }
        break;
      }
    }
  }
  return translations;
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<string>(() => {
    return localStorage.getItem(LOCALE_KEY) || 'en';
  });

  useLayoutEffect(() => {
    applyMarketTheme(locale);
  }, [locale]);

  const [translations, setTranslations] = useState<Record<string, Partial<Record<StringType, any>>>>(() => loadAllTranslations());

  const setLocale = useCallback((newLocale: string) => {
    setLocaleState(newLocale);
    localStorage.setItem(LOCALE_KEY, newLocale);
  }, []);

  const uploadTranslation = useCallback(async (file: File, type: StringType, targetLocale: string): Promise<number> => {
    const html = await file.text();
    const parsed = parseTranslationHTML(html);
    const count = Object.keys(parsed).length;
    localStorage.setItem(storageKey(targetLocale, type), JSON.stringify(parsed));
    setTranslations(prev => ({
      ...prev,
      [targetLocale]: { ...prev[targetLocale], [type]: parsed },
    }));
    return count;
  }, []);

  const clearTranslation = useCallback((type: StringType, targetLocale: string) => {
    localStorage.removeItem(storageKey(targetLocale, type));
    setTranslations(prev => {
      const updated = { ...prev };
      if (updated[targetLocale]) {
        const localeData = { ...updated[targetLocale] };
        delete localeData[type];
        if (Object.keys(localeData).length === 0) {
          delete updated[targetLocale];
        } else {
          updated[targetLocale] = localeData;
        }
      }
      return updated;
    });
  }, []);

  const hasTranslation = useCallback((type: StringType, targetLocale: string): boolean => {
    return !!translations[targetLocale]?.[type];
  }, [translations]);

  const getLocalesForType = useCallback((type: StringType): string[] => {
    return Object.keys(translations).filter(loc => !!translations[loc][type]);
  }, [translations]);

  const availableLocales = useMemo(() => Object.keys(translations).sort(), [translations]);

  const currentTranslations = locale !== 'en' ? translations[locale] : undefined;
  const strings = currentTranslations?.strings ? deepMerge(defaultStrings, currentTranslations.strings) : defaultStrings;
  const blogStrings = currentTranslations?.blog ? deepMerge(defaultBlogStrings, currentTranslations.blog) : defaultBlogStrings;
  const docsStrings = currentTranslations?.docs ? deepMerge(defaultDocsStrings, currentTranslations.docs) : defaultDocsStrings;
  const tutorialsStrings = currentTranslations?.tutorials ? deepMerge(defaultTutorialsStrings, currentTranslations.tutorials) : defaultTutorialsStrings;

  return (
    <LocaleContext.Provider value={{
      locale, setLocale, availableLocales,
      strings, blogStrings, docsStrings, tutorialsStrings,
      uploadTranslation, clearTranslation, hasTranslation, getLocalesForType,
    }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
