
# Refactor Localization System to Support Unlimited Locales

## Overview

Replace the hardcoded EN/ES system with a dynamic, map-based architecture that supports any number of languages. Translations are stored per locale code (e.g., `fr`, `de`, `ja`) and the language switcher dynamically shows all available locales.

## What Changes

### 1. `src/lib/localeContext.tsx` -- Core Refactor

**Current:** Four separate state variables (`esStrings`, `esBlog`, `esDocs`, `esTutorials`) and a `Locale` type locked to `'en' | 'es'`.

**New:**
- `Locale` type becomes `string` (any locale code like `fr`, `de`, `pt-BR`)
- Replace the four ES-specific state variables with a single map:
  ```
  translations: Record<string, Record<StringType, any>>
  ```
  e.g. `{ es: { strings: {...}, blog: {...} }, fr: { strings: {...} } }`
- `uploadTranslation` takes an additional `locale: string` parameter
- `clearTranslation` takes an additional `locale: string` parameter
- `hasTranslation` takes an additional `locale: string` parameter
- Replace `hasSpanishTranslation` with `availableLocales: string[]` -- a computed list of all locale codes that have at least one uploaded translation
- Storage keys become dynamic: `echocraft-{locale}-{type}` (e.g., `echocraft-fr-strings`)
- On init, scan localStorage for all keys matching `echocraft-*-*` to rebuild the translations map

### 2. `src/components/Header.tsx` -- Dynamic Language Switcher

**Current:** Hardcoded EN/ES toggle buttons.

**New:**
- Show "EN" as always-present base locale
- Dynamically render a button for each entry in `availableLocales`
- If there are many locales, use a dropdown menu instead of inline buttons (threshold: more than 3 locales use a `Select` dropdown, otherwise inline buttons)

### 3. Upload Components -- Add Locale Selector

**Files:** `BlogDownload.tsx`, `DownloadStrings.tsx`, `DocsDownload.tsx`, `TutorialsDownload.tsx`

**Current:** Upload goes directly to the ES slot.

**New:**
- Add a text input (or small select) next to the "Upload Translation" button where the user types/selects the target locale code (e.g., "es", "fr", "de")
- Default the input to the last-used locale or "es" for backward compatibility
- Pass the locale to the updated `uploadTranslation(file, type, locale)` call
- "Clear Translation" also needs a locale selector -- show a list of uploaded locales for that string type with individual clear buttons

### 4. localStorage Migration

- On first load, detect old-format keys (`echocraft-es-strings`, etc.) and keep them as-is since the new dynamic key format is identical
- No migration needed -- the old keys already follow the `echocraft-{locale}-{type}` pattern

## Technical Details

### Updated Context Interface
```typescript
type StringType = 'strings' | 'blog' | 'docs' | 'tutorials';

interface LocaleContextValue {
  locale: string;
  setLocale: (locale: string) => void;
  availableLocales: string[];  // replaces hasSpanishTranslation
  strings: typeof defaultStrings;
  blogStrings: typeof defaultBlogStrings;
  docsStrings: typeof defaultDocsStrings;
  tutorialsStrings: typeof defaultTutorialsStrings;
  uploadTranslation: (file: File, type: StringType, locale: string) => Promise<number>;
  clearTranslation: (type: StringType, locale: string) => void;
  hasTranslation: (type: StringType, locale: string) => boolean;
  getLocalesForType: (type: StringType) => string[];
}
```

### localStorage Scanning on Init
```typescript
function loadAllTranslations(): Record<string, Record<string, any>> {
  const translations: Record<string, Record<string, any>> = {};
  const prefix = 'echocraft-';
  const types = ['strings', 'blog', 'docs', 'tutorials'];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(prefix)) continue;
    // parse "echocraft-{locale}-{type}"
    for (const type of types) {
      if (key.endsWith(`-${type}`)) {
        const locale = key.slice(prefix.length, key.length - type.length - 1);
        if (locale && locale !== 'locale') {
          if (!translations[locale]) translations[locale] = {};
          translations[locale][type] = loadStored(key);
        }
      }
    }
  }
  return translations;
}
```

## Files Modified

| File | Change |
|------|--------|
| `src/lib/localeContext.tsx` | Core refactor: map-based translations, dynamic locale support |
| `src/components/Header.tsx` | Dynamic language switcher with all available locales |
| `src/components/BlogDownload.tsx` | Add locale input for upload/clear |
| `src/components/DownloadStrings.tsx` | Add locale input for upload/clear |
| `src/components/DocsDownload.tsx` | Add locale input for upload/clear |
| `src/components/TutorialsDownload.tsx` | Add locale input for upload/clear |
