
## Localization
- Translatable content lives in 4 namespaces (common, blog, docs, tutorials); English sources are exported to `public/locales/en/<namespace>.html` via `bun scripts/export-locales.ts` — why: mirrors production i18n repos and keeps downloads identical to the repo files. Re-run the script after editing any strings file.
- Non-English locale files in `public/locales/<locale>/` are bundled via import.meta.glob and load automatically for every visitor; browser uploads override them per namespace — why: merged repo translations must show in prod after publish.
- Header language switcher is always a dropdown — why: any number of repo locale folders must fit.

## Market design
- Resolve market presentation centrally from locale using `src/lib/marketTheme.ts` and document `data-market`; translations remain text-only — why: new GitHub locales inherit a safe default without CSS embedded in translation files.
- Define all market colors and typography in `src/index.css`; scope studio previews with `.studio-theme` — why: market marketing palettes never recolor the product UI.
- Use the shared `BrandMark` for the echo symbol and fixed Latin wordmark — why: localized content cannot alter brand identity.
