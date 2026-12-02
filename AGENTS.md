
## Localization
- Translatable content lives in 4 namespaces (common, blog, docs, tutorials); English sources are exported to `public/locales/en/<namespace>.html` via `bun scripts/export-locales.ts` — why: mirrors production i18n repos and keeps downloads identical to the repo files. Re-run the script after editing any strings file.
- Non-English locale files in `public/locales/<locale>/` are bundled via import.meta.glob and load automatically for every visitor; browser uploads override them per namespace — why: merged repo translations must show in prod after publish.
- Header language switcher is always a dropdown — why: any number of repo locale folders must fit.
