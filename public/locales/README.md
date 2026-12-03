# Echocraft locales

Four modular translation files (namespaces), one folder per locale:

| File | Content | Upload card |
|---|---|---|
| `common.html` | Homepage, header, pricing, footer | Homepage |
| `blog.html` | Blog articles | /blog |
| `docs.html` | Documentation | /docs |
| `tutorials.html` | Tutorials | /tutorials |

Workflow: copy `en/` to a new folder (e.g. `es/`), translate only the text values
(keep every `data-key` / `key` untouched), then upload each file on its page with the
locale code (e.g. `es`) and pick that language in the header.

Regenerate the English sources after changing strings: `bun scripts/export-locales.ts`
