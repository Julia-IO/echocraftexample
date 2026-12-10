# EchoCraft Localization Hub

> **About this project:** Echocraft is a fictional music production app company. It is not a real product. We use this website to run experiments on Zero Touch AI localization pipelines using [Black Ice](https://black-ice.ai).

I am going to create a fake website for a fake brand called ECHOCRAF.

I will use it for a course about localization with AI.

I want to show an English version, but have all the strings ready to download in html format as we will use it to localize it to other markets.

We will build an ontology, so use this info

# **ECHOCRAF**

Tagline:

Where ideas become sound.

Positioning:

Echocraft is a cloud-based music creation and collaboration platform that blends AI-assisted composition, virtual instruments, recording, mixing, and real-time collaboration into one ecosystem.

Think: digital studio + AI co-composer + band workspace.

# **🎼 Product Pillars (Top Ontology Domains)**

- Creation
- Recording
- Instruments
- Mixing & Mastering
- Collaboration
- Learning
- Distribution
- AI Composition

# **🧩 Core Feature Catalog (Master List)**

**Creation**

- MIDI Editor
- Piano Roll
- Pattern Sequencer
- Arrangement Timeline

**Recording**

- Multitrack Recording
- Audio Comping
- Punch-In Recording

**Instruments**

- Virtual Synths
- Drum Machines
- Sample Library
- Instrument Presets

**Mixing & Mastering**

- EQ & Compression
- Effects Rack
- Mastering Chain
- Loudness Analyzer

**Collaboration**

- Real-Time Jam Sessions
- Shared Projects
- Version History
- Comments & Markers

**Learning**

- Interactive Lessons
- Chord Explorer
- Scale Assistant

**Distribution**

- Export WAV/MP3/FLAC
- One-Click Distribution to Platforms
- Track Metadata Editor

**AI Composition**

- Melody Generator
- Chord Progression Generator
- Drum Pattern Generator
- Style Transfer

# **📦 Plan Architecture**

Two audience tiers:

- Creator (individual musicians)
- Studio (bands / teams)

Three plan tiers:

- Starter
- Pro
- Max

# **🎹 ECHOCRAFT CREATOR**

For solo musicians and producers.

**1) Creator Starter**

Make your first tracks

Included:

- MIDI Editor
- Pattern Sequencer
- 10 Virtual Instruments
- Multitrack Recording (8 tracks)
- Export MP3

Limits:

- 1 user
- 3 projects

**2) Creator Pro**

Full songwriting workflow

Everything in Starter, plus:

- Piano Roll
- Arrangement Timeline
- 40 Virtual Instruments
- Sample Library (20 GB)
- Multitrack Recording (32 tracks)
- Effects Rack
- Melody Generator

Limits:

- 1 user
- 50 projects

**3) Creator Max**

No creative limits

Everything in Pro, plus:

- Unlimited Instruments
- Sample Library (200 GB)
- Mastering Chain
- Style Transfer
- Chord Progression Generator
- Export WAV/FLAC

Limits:

- 1 user
- Unlimited projects

# **🎤 ECHOCRAFT STUDIO**

For bands, producers, and teams.

**1) Studio Starter**

Create together

Included:

- All Creator Starter features
- Shared Projects
- Comments & Markers
- Version History

Limits:

- Up to 5 users
- 10 shared projects

**2) Studio Pro**

Collaborative production

Everything in Studio Starter, plus:

- All Creator Pro features
- Real-Time Jam Sessions
- Multitrack Recording (64 tracks)
- Sample Library (100 GB)

Limits:

- Up to 10 users
- 100 shared projects

**3) Studio Max**

Professional environment

Everything in Studio Pro, plus:

- All Creator Max features
- Unlimited Jam Sessions
- Loudness Analyzer
- One-Click Distribution
- Track Metadata Editor

Limits:

- Up to 25 users
- Unlimited shared projects

# **🧠 Website Comparison Snapshot**

| **Feature** | **Cr Starter** | **Cr Pro** | **Cr Max** | **St Starter** | **St Pro** | **St Max** |
| --- | --- | --- | --- | --- | --- | --- |
| MIDI Editor | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| Melody Generator | – | ✔ | ✔ | – | ✔ | ✔ |
| Mastering Chain | – | – | ✔ | – | – | ✔ |
| Real-Time Jam | – | – | – | – | ✔ | ✔ |
| One-Click Distribution | – | – | – | – | – | ✔ |

# **➕ Add-Ons**

- Extra Sample Storage (+500 GB)
- Vintage Instrument Pack
- Cinematic Sound Pack
- Additional User Seats

# **🌍 Market / License Variations (Examples)**

- Distribution feature unavailable in some countries
- Certain sound packs licensed only in specific regions
- AI Style Transfer disabled in selected markets

Perfect for modeling availability constraints.

# **🧱 Ontology-Friendly Skeleton**

brand:

name: Echocraft

audience_tiers:

- creator

- studio

plan_tiers:

- starter

- pro

- max

domains:

- creation

- recording

- instruments

- mixing_mastering

- collaboration

- learning

- distribution

- ai_composition

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://echocraftexample.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e85b29cf-e838-45ef-9ae5-e09a63ed3d6d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```


## Market design and translation workflow

The shared design system is separate from translations. Colors, surfaces, typography, spacing, and contrast live in `src/index.css`; `src/lib/marketTheme.ts` selects the market styling whenever the visitor changes language.

| GitHub locale folder | Website presentation |
| --- | --- |
| `en`, `en-US` | Night background, Pulse orange buttons, Wave accents |
| `es`, `es-ES` | Arena light background, Marea teal accents |
| `ja`, `ja-JP` | White/Mist surfaces, Wave deep accents, Noto Sans JP and increased line spacing |
| `fr`, `de`, or other unspecified markets | Shared Night default until a market style is defined |

The echo symbol, lowercase Latin wordmark, orange buttons with dark labels, and control geometry stay shared. Studio previews stay dark in every market. The design guide's illustrative offers, taxes, and extra content do not replace the site's existing product facts.

1. Add a folder under `public/locales/<locale>/` in GitHub.
2. Add translated `common.html`, `blog.html`, `docs.html`, and `tutorials.html`, preserving the source keys. These are content files, not stylesheet files; inline styles do not control the site.
3. Merge the change and wait for it to sync to Lovable.
4. **Publish the updated site.** A GitHub merge alone does not update the live deployment.
5. In a private browser window, select the locale in the language dropdown and check the translated pages.

Missing strings fall back to English while the selected market styling remains active. To define a new market palette, add central CSS tokens and a matching entry in the market resolver; never duplicate page layouts or place style rules in translated HTML.

## Market rewrite workflow (blog)

When a **new English article** lands on `main` in `public/locales/en/blogs/<slug>.html`, the
`Market rewrite (blog)` GitHub Action writes a version of it for every target market and opens **one pull request
per article**, labeled `market-rewrite` and `needs-review`.

It is a market rewrite, not a translation: same intent and page structure, local cultural references, market SEO
keywords, and only plans and features that Black Ice marks as available in that market. Unavailable ones are removed and
the sentence is rewritten. Black Ice terminology and the market profile are mandatory.

| What | Where |
|---|---|
| Target markets, model, options | `.github/market-rewrite.config.json` |
| Rewriting instructions (tune freely) | `.github/prompts/market-rewrite.md` (fix-up pass: `market-rewrite-fix.md`) |
| Black Ice MCP server | `.github/mcp/black-ice.json` |
| Workflow | `.github/workflows/market-rewrite.yml` |
| Deterministic scripts (detect, structure, validation, PR body) | `scripts/market-rewrite/` |

### Trigger
- **Automatic:** push a new file to `public/locales/en/blogs/` on `main`. Only *added* articles are processed
  (`includeModified: false`), and a market that already has a file for that slug is skipped, so hand-edited
  versions are never overwritten.
  Technically, the push run only detects the article and starts a *manual* run of the same workflow
  (`claude-code-action` doesn't support push events), so you'll see two runs; the second one does the work.
- **Manual rerun:** GitHub → Actions → *Market rewrite (blog)* → *Run workflow*. Enter the slug(s), e.g.
  `unleash-your-creativity`, and optionally the market(s), e.g. `ja-JP`. A manual run **overwrites** existing market files
  (in the PR, not on `main`).

### What happens per article × market
1. The English file's structure (elements, order, attributes) is extracted as a hard contract.
2. Claude writes an intent map, loads the Black Ice market profile, checks availability and terms, researches local
   search keywords on the web, and rewrites the article.
3. A script (no model) validates: identical structure, `data-slug` and `lang`, no `not_available` plan/feature
   (Black Ice), no forbidden terms (`validate_translation`), no leftover source-market references. On failure,
   Claude gets one fix-up pass, then it is validated again.
4. Markets that pass go into the PR; markets that fail are listed in the PR description and the run is marked failed.
   The site's tests and build must pass before the PR is opened.

### Review
The PR description shows, per market: removed plans/features and why, cultural references replaced, chosen
keywords with sources, terms not found in Black Ice, and points for human review. The full intent map, SEO research
and validation results are artifacts on the workflow run. Merging publishes the versions after the next deploy.

Known limit: the unavailable-feature scan matches Black Ice names and approved terms. A reworded mention
(e.g. "sesiones de jam" for *Jam Session*) is caught only through the concepts the model reports, so reviewers
should still read the "Removed" list against the text.

### Setup (one time)
- Secret `BLACK_ICE_API_KEY`: Black Ice API key.
- Variable `ANTHROPIC_FEDERATION_RULE_ID`: the Anthropic federation rule for this repo (rule `echocraftexample-gha`,
  subject `repo:Julia-IO/echocraftexample:ref:refs/heads/main`). No Anthropic API key is stored.
- Settings → Actions → General → *Allow GitHub Actions to create and approve pull requests* must be on.
