# Fix validation failures: {{SLUG}} → {{LOCALE}} ({{MARKET_NAME}})

Your market rewrite of `{{SOURCE_PATH}}` at `{{OUTPUT_PATH}}` failed automatic validation.
The results are in `{{WORK_DIR}}/validation.json`. Read it, then fix **every failed check**:

- **structure / slug**: make the output match `{{WORK_DIR}}/skeleton.json` exactly (same elements, order and
  attributes; `<html lang="{{LOCALE}}">`). Only text may differ from `{{SOURCE_PATH}}`.
- **reports**: write the missing or invalid JSON files in `{{WORK_DIR}}/` (formats are in `.github/prompts/market-rewrite.md`).
- **availability**: remove every mention of the listed concepts and rewrite those sentences so they keep their
  intent without them. Never invent a substitute. Check with Black Ice `check_market_availability` (locale `{{BLACK_ICE_LOCALE}}`).
- **terminology**: replace forbidden variants with the approved Black Ice term (`check_term`, then `validate_translation`).
- **leftovers**: replace the listed source-market references with market-appropriate ones.

Keep everything that passed. Update `report.json` and `intent-map.json` to match your changes.
Do not create or modify any other file.
