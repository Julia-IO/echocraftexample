

# Fix Hardcoded English Strings in Footer Resources Section

## Problem

The Footer's "Resources" section has four links ("Documentation", "Tutorials", "Blog", "Community") with hardcoded English text. These don't use the localization system, so they remain in English even when the user switches to Spanish.

These links were intentionally kept out of the `resources.links` array in `strings.ts` because they use `<Link>` components for routing (unlike other footer links that are plain `<a>` tags). However, their display text still needs to be translatable.

## Solution

Add individual string keys for each resource link in `strings.ts`, then reference them in the Footer component.

### 1. `src/lib/strings.ts` — Add resource link labels

Add named keys to the `resources` section of the footer:

```
resources: {
  title: "Resources",
  links: [],
  documentation: "Documentation",
  tutorials: "Tutorials",
  blog: "Blog",
  community: "Community",
}
```

### 2. `src/components/Footer.tsx` — Use localized strings

Replace the four hardcoded strings with references to `footer.sections.resources.documentation`, `.tutorials`, `.blog`, and `.community`.

### Technical Details

- The `resources.links` array stays empty (it's iterated with `.map()` for generic `<a>` links)
- The four named keys are used directly in the JSX for the `<Link>` and `<a>` elements
- No changes to the parser or locale context needed — the existing `data-key` dot-notation system will handle these new keys automatically when exporting/importing translations

