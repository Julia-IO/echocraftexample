
## Localization
- Translatable content lives in 4 namespaces (common, blog, docs, tutorials); English sources are exported to `public/locales/en/<namespace>.html` via `bun scripts/export-locales.ts` — why: mirrors production i18n repos and keeps downloads identical to the repo files. Re-run the script after editing any strings file.
