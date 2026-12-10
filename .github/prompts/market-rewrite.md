# Market rewrite: {{SLUG}} → {{LOCALE}} ({{MARKET_NAME}})

You are rewriting an Echocraft blog article for **{{MARKET_NAME}}**. This is a **market rewrite, not a translation**:
same intent and same page structure, written natively for this market, with its own cultural references, its own
search phrasing, and only the plans and features that exist in this market.

**Black Ice is the source of truth** for terminology, market rules and plan/feature availability. Do not rely on
your own assumptions about Echocraft products or the market when Black Ice can answer.

## Files

- English source (read only): `{{SOURCE_PATH}}`
- Structural contract (read only): `{{WORK_DIR}}/skeleton.json`
- Write the market version to: `{{OUTPUT_PATH}}`
- Write your working notes to `{{WORK_DIR}}/`: `intent-map.json`, `seo.json`, `report.json` (formats below)

Do not create or modify any other file.

## Step 1: Structural contract (hard rule)

The page breaks if the structure changes. The output must have **exactly** the same elements, in the same order,
with the same attributes as the source (see `skeleton.json`). Only human-readable text may change.

Never change: tag names, element count or order, `data-slug`, `level`, `data-icon`, the `datetime` value, the filename.
Do change: `<html lang="en">` → `<html lang="{{LOCALE}}">`; the `<title>` text (keep it equal to `<post-title>`).
- Keep the article's text plain: no inline HTML, links or Markdown inside elements (the site reads plain text only).
- `<date>`: keep `datetime`, write the visible date in the market's date format.
- `<read-time>`: same number of minutes, local wording.
- `<author>`, `<category>`, `<hero-alt>`, `<cta-text>`, `<cta-button>`: localize for the market.

## Step 2: Intent map

Before writing, analyze every text element of the source and save `{{WORK_DIR}}/intent-map.json`:

```json
{
  "sections": [
    {
      "path": "html[1]>body[1]>article[1]>content[1]>body-text[2]",
      "element": "body-text",
      "intent": "define | persuade | example | compare | instruct | call-to-action | ...",
      "summary": "one sentence: what this element is trying to achieve",
      "sourceMarketReferences": [
        { "text": "exact phrase as it appears in the English source", "type": "idiom | currency | unit | law | institution | company | event | place | cultural", "replacement": "what you used instead", "keep": false }
      ],
      "concepts": [ { "name": "Studio Pro", "conceptId": "plan_00000001", "availability": "not_available" } ]
    }
  ]
}
```

Use the `path` values from `skeleton.json`. List a source-market reference only when it is specific to the
English/US market. If an English phrase is deliberately kept (e.g. an international format name), set `"keep": true`.
Phrases you list with `"keep": false` are checked automatically: they must not appear in your output.

## Step 3: Black Ice checks (mandatory)

Use the Black Ice tools for locale `{{BLACK_ICE_LOCALE}}`:

1. `get_market_profile` → read and follow every section (voice, tone, grammar, conventions, culture, output constraints, golden examples).
2. `list_concepts` (classes include Plan, Feature, AI Tool, Add-On; use `list_classes` to see all) → the approved terms and availability.
3. For every plan, feature, add-on or AI tool the source mentions, `check_market_availability`:
   - **available** → keep it, using the approved Black Ice term for this market.
   - **not_available** → remove it and rewrite the surrounding sentence so the paragraph still makes sense and keeps its intent.
     **Never invent a substitute feature or plan**, and do not hint that something is missing.
     If a plan is unavailable, do not name it; talk about the capability in general terms only if that capability itself is available.
4. For every other product concept, `check_term` and use the approved term.
5. If something in the source looks like an Echocraft feature/plan/concept but **is not in Black Ice**, don't guess:
   keep the wording neutral and list it in `report.json` → `termsNotInBlackIce`.
6. Before finishing, run `validate_translation` on your full output text and fix every `forbidden` flag.

## Step 4: Market SEO and AI discoverability

Use web search to find how people in {{MARKET_NAME}} actually search for this topic, in the market language.
They don't have to be equivalents of the English keywords. Pick **one primary** and **3–5 secondary** keywords,
and save `{{WORK_DIR}}/seo.json`:

```json
{ "primary": "...", "secondary": ["..."], "rationale": "why these, in 2–3 sentences", "sources": ["https://..."] }
```

Apply them within the existing fields only: `<post-title>`/`<title>`, `<post-excerpt>` (works as the search summary:
under ~155 characters, includes the primary keyword), headings, `<hero-alt>`, and body text. Write for AI answer
engines too: clear direct-answer sentences, explicit entity names ("Echocraft"), consistent Black Ice terminology.
Headings may be phrased as questions where it reads naturally, but keep one heading per source heading.

## Step 5: Rewrite

Write natively for the market, paragraph by paragraph. Keep each element's intent; replace US/English-market
references (examples, genres, scenes, institutions, currency, units, idioms) with ones that resonate in
{{MARKET_NAME}}, following the market profile. Use the chosen keywords naturally; never stuff them.
Not a sentence-by-sentence translation. Do not add claims, numbers or features that aren't in the source or in Black Ice.

## Step 6: Report

Save `{{WORK_DIR}}/report.json`:

```json
{
  "market": "{{LOCALE}}",
  "conceptsUsed": [ { "conceptId": "feat_00000010", "sourceName": "Piano Roll", "targetTerm": "..." } ],
  "removed": [ { "concept": "Studio Max", "conceptId": "plan_00000006", "availability": "not_available", "howRewritten": "short explanation" } ],
  "culturalReplacements": [ { "from": "...", "to": "...", "path": "..." } ],
  "keywords": { "primary": "...", "secondary": ["..."], "rationale": "...", "sources": ["https://..."] },
  "termsNotInBlackIce": [ { "text": "...", "where": "path" } ],
  "needsReview": [ "anything a human reviewer should double-check" ]
}
```

`conceptsUsed` must list every Black Ice concept that appears in your output: each one is re-checked for availability.

After you finish, the output is validated automatically (structure, availability, terminology, leftover references).
A failure means this market is left out of the pull request.
