
# Add Multi-Language Support (EN + ES) with HTML Upload

## Overview
Add the ability to upload Spanish (es-ES) translated HTML files and switch between English and Spanish across the entire site. The downloaded HTML files serve as the translation template -- translators fill in the Spanish values, then upload them back to the site.

## Architecture

```text
+------------------+       +-------------------+
|  LocaleContext    |       |  localStorage     |
|  - locale (en/es) |<----->|  - current locale |
|  - strings        |       |  - es-ES strings  |
|  - blogStrings    |       |  - es-ES blog     |
|  - docsStrings    |       |  - es-ES docs     |
|  - tutStrings     |       |  - es-ES tutorials|
+------------------+       +-------------------+
        |
        v
  All components consume
  strings from context
  instead of direct imports
```

## Implementation Steps

### 1. Create Locale Context Provider (`src/lib/localeContext.tsx`)
- React Context holding current locale (`en` | `es`) and all string objects (main, blog, docs, tutorials)
- Default to English (the hardcoded originals)
- Store uploaded Spanish translations and selected locale in `localStorage` for persistence
- Provide a `setLocale()` function and an `uploadTranslation(file, type)` function
- The upload function parses the HTML table (key-value rows) and reconstructs a nested object matching the original structure

### 2. Create HTML Parser Utility (`src/lib/parseTranslationHTML.ts`)
- Parse an uploaded HTML file's table rows to extract `key` and `value` pairs
- Reconstruct a nested object from dot-notation keys (e.g., `hero.headline` becomes `{ hero: { headline: "..." } }`)
- Handle array keys like `pillars.items[0].title`
- Merge with the English fallback so untranslated keys default to English

### 3. Add Language Switcher to Header
- Small dropdown or toggle button (EN | ES) in the header
- Shows current locale with a globe icon
- Only shows ES option when at least one Spanish translation has been uploaded

### 4. Add Upload UI to Each Download Section
- Next to each "Download HTML" button, add an "Upload Translation" button
- File input accepts `.html` files
- On upload, parse the HTML and store in the locale context
- Show a toast confirmation with the number of strings imported
- Four upload points: main strings, blog, docs, tutorials

### 5. Update All Components to Use Context
- Replace all direct imports of `strings`, `blogStrings`, `docsStrings`, `tutorialsStrings` with the context hook `useLocale()`
- Affected files (~14 components/pages):
  - Header, Hero, Pillars, Pricing, FeatureComparison, CTA, Footer, DownloadStrings (main strings)
  - Blog page, BlogPost, BlogDownload (blog strings)
  - DocsContent, DocsDownload (docs strings)
  - TutorialsContent, TutorialsDownload (tutorials strings)

### 6. Wrap App with LocaleProvider
- Add `<LocaleProvider>` wrapper in `App.tsx` around the router

## Technical Details

**HTML Parsing Logic:**
The downloaded HTML has a table with rows like:
```text
<td class="key">hero.headline</td>
<td class="value">Tu Estudio Completo...</td>
```
The parser will use DOMParser to extract these rows and rebuild the nested object structure.

**Deep Merge with Fallback:**
Spanish translations are deep-merged with English defaults, so any missing keys gracefully fall back to English.

**localStorage Keys:**
- `echocraft-locale`: current locale string
- `echocraft-es-strings`: JSON of main strings
- `echocraft-es-blog`: JSON of blog strings
- `echocraft-es-docs`: JSON of docs strings
- `echocraft-es-tutorials`: JSON of tutorials strings

## Files to Create
- `src/lib/localeContext.tsx` -- Context provider + hook
- `src/lib/parseTranslationHTML.ts` -- HTML-to-object parser

## Files to Modify
- `src/App.tsx` -- Wrap with LocaleProvider
- `src/components/Header.tsx` -- Add language switcher
- `src/components/DownloadStrings.tsx` -- Add upload button
- `src/components/BlogDownload.tsx` -- Add upload button
- `src/components/DocsDownload.tsx` -- Add upload button
- `src/components/TutorialsDownload.tsx` -- Add upload button
- All components importing strings directly (~10 files) -- Switch to useLocale() hook
