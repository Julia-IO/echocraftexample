# Echocraft locales

Four modular translation files (namespaces), one folder per locale:

| File | Content | Upload card |
|---|---|---|
| `common.html` | Homepage, header, pricing, footer | Homepage |
| `blog.html` | Blog page title, subtitle and labels | /blog |
| `docs.html` | Documentation | /docs |
| `tutorials.html` | Tutorials | /tutorials |

Workflow: copy `en/` to a new folder (e.g. `es/`), translate only the text values
(keep every `data-key` / `key` untouched), then upload each file on its page with the
locale code (e.g. `es`) and pick that language in the header.

Regenerate the English sources after changing strings: `bun scripts/export-locales.ts`

## Blog articles (one file per article)

Add a new article by dropping one file into `public/locales/en/blogs/<slug>.html`.
The filename is the URL: `blogs/mastering-with-ai.html` → `/blog/mastering-with-ai`.
Translations go to `public/locales/<locale>/blogs/<same-slug>.html`; a missing translation shows English.
Only articles with an English file are listed, newest `datetime` first. Publish after merging.

Copy `en/blogs/unleash-your-creativity.html` as a template. Translate text only; keep tags,
`level`, `data-icon` (music, mic, sliders, users, sparkles, share) and `datetime` (YYYY-MM-DD) as they are.

```html
<article>
  <post-title>…</post-title>
  <post-excerpt>…</post-excerpt>
  <post-meta>
    <author>…</author>
    <date datetime="2025-02-05">February 5, 2025</date>
    <read-time>…</read-time>
    <category>…</category>
    <hero-alt>…</hero-alt>
  </post-meta>
  <content>
    <intro>…</intro>
    <heading level="2" data-icon="music">…</heading>
    <body-text>…</body-text>
  </content>
  <cta><cta-text>…</cta-text><cta-button>…</cta-button></cta>
</article>
```
