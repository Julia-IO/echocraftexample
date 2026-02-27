

# Fix Blog Localization HTML Export — Conflicting Tag Names

## Problem

The blog HTML export uses `<meta>`, `<body>`, and `<title>` as custom semantic tags for blog content. These are standard HTML elements with special parsing rules:

- `<meta>` is a **void element** (self-closing) — its children get ejected from the tree
- `<body>` conflicts with the page's actual `<body>` element
- `<title>` is parsed as the document title, not as a content element

When a translated HTML file is uploaded and parsed with `DOMParser`, the DOM structure is corrupted. All the metadata text (author, date, category, etc.) ends up as loose text nodes, and `querySelectorAll('[data-key]')` either misses elements or grabs garbled content.

## Solution

Rename all conflicting custom tag names in the blog HTML export to avoid clashing with standard HTML elements. Also add a "Clear Translation" button so users can reset a bad import.

## Changes

### 1. `src/lib/blogStrings.ts` — Rename conflicting tags

| Current tag | New tag |
|---|---|
| `<title>` | `<post-title>` |
| `<meta>` | `<post-meta>` |
| `<body>` (paragraph) | `<body-text>` |

Update the `generateBlogHTML()` function to use these new tag names in both the HTML structure and the CSS styles.

### 2. `src/lib/parseTranslationHTML.ts` — No changes needed

The parser uses `querySelectorAll('[data-key]')` which is tag-agnostic, so renaming tags requires no parser changes.

### 3. `src/components/BlogDownload.tsx` — Add "Clear Translation" button

Add a button to clear the stored blog translation from localStorage, so users can reset after a bad import. This will use a new `clearTranslation` function from the locale context.

### 4. `src/lib/localeContext.tsx` — Add clearTranslation function

Add a `clearTranslation(type: StringType)` method to the context that removes the stored translation from localStorage and resets the corresponding state.

### 5. Other download components — Add clear buttons

Add the same "Clear Translation" button to `DownloadStrings.tsx`, `DocsDownload.tsx`, and `TutorialsDownload.tsx` for consistency.

