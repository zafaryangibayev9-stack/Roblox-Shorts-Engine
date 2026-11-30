# Roblox Shorts Engine

A code-drawn engine that turns a story script into a vertical or widescreen
"game-world" video: blocky avatars with continuous bending joints, vector
faces with full-emotion lip-sync, persistent 3D sets, walking NPCs and
driving cars, dynamic camera work, word captions, voice acting, and
multi-cue music and foley. It runs on `node`, `three.js`, a headless
browser, and `ffmpeg` — the person needs no Roblox Studio, Blender, or
coding.

Original creator & maintainer: **Bibek Debnath**

---

## Licensing

The project uses a **three-tier licensing system**. Read
[THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for the full component
list. The tiers are deliberately kept separate so that the engine, the
third-party assets inside it, and the videos you make with it never get
confused.

### Tier 1 — The engine

Licensing of the engine itself is governed by
[**LICENSE**](./LICENSE) (a custom, source-available license). Its key
terms:

- **Free to use, modify, and redistribute** — anyone may download, use,
  and modify the engine at no charge.
- **Redistribution must stay free** — the original or any modified engine
  may be redistributed, but it may **never be sold or charged for**. A
  downstream recipient can never have to pay to obtain a copy.
- **Keep the notices** — anyone redistributing or modifying the engine
  must preserve the original copyright, the LICENSE text, and attribution
  crediting **Bibek Debnath** as the original creator.
- **No false authorship** — you may not claim original authorship, strip
  the creator's attribution, or present the engine as your own original
  work.

The engine license is intentionally **not** MIT or Apache-2.0: those
standard licenses allow a modified copy to be sold, which is exactly the
case this license must rule out (free redistribution only).

### Tier 2 — Third-party components

Assets and dependencies that ship with, or are fetched by, the engine are
**owned by their respective creators** and are NOT part of the engine
license. This includes, but is not limited to:

- **Mr omi**'s MIT-licensed audio assets and audio scripts
  (`template/audio/`),
- **Montserrat** fonts (SIL Open Font License),
- **Poly Haven** sky HDRI and tree textures (CC0),
- **Polyfork** 3D models (CC BY 4.0, fetched on demand),
- Node dependencies: `three` (MIT), `puppeteer` (Apache-2.0),
  `ffmpeg-static` (FFmpeg build), `msedge-tts`.

Do **not** claim ownership of, or overwrite, any third-party license or
copyright notice. Preserve every third-party license and notice exactly as
it ships. Full details, links, and per-component rights are in
[THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).

### Tier 3 — Content you create

**Videos and other content you make with the engine are yours.** The
engine places no ownership claim, fee, watermark, or mandatory credit on
your output. You may use that content commercially **without
restriction**, including monetized YouTube videos, sponsorships,
advertising, and paid client work.

Attribution duties that *do* attach to your content are limited to
third-party assets you embed, and they are governed by the asset's own
license (for example, Polyfork models need no on-video credit for the
build, but must not be re-shared as files). The engine's normal usage
keeps you within those licenses.

---

## What's in the box

| Path | Purpose |
|---|---|
| `LICENSE` | The custom engine license (this document's Tier 1). |
| `README.md` | This file: the licensing system and overview. |
| `THIRD_PARTY_NOTICES.md` | Third-party components, owners, and licenses (Tier 2). |
| `roblox-shorts/SKILL.md` | Agent instructions: the 7-step video-production flow. |
| `roblox-shorts/{api,script,look,town-story,town-story-examples,examples}.md` | Story, shot, sound, and scene-API reference. |
| `roblox-shorts/template/` | The runnable engine: `render.mjs`, `voice.mjs`, `engine.js`, the `lib/blocky/` 3D engine, the Polyfork tools (`pf.mjs`, `assets.mjs`), Node installers, and bundled media. |

## Getting started

1. Read `roblox-shorts/SKILL.md` — it is the end-to-end workflow (set up,
   story, script, voice, build, render).
2. Copy `roblox-shorts/template/` into a working folder, install Node.js
   20+ (`template/install/node.sh` / `node.ps1`), then run
   `node setup.mjs`.
3. Voice routes: a free offline voice works out of the box; Fish Audio or
   ElevenLabs need an API key in `.env` (see `SKILL.md` → "Getting a
   voice key").

## Obligations quick-reference

- **Use the engine to make videos** → no action needed.
- **Modify or redistribute the engine** → keep the copyright notice,
  this LICENSE, and credit Bibek Debnath; keep it free.
- **Redistribute a third-party asset (e.g. a Polyfork `.glb`)** → follow
  that asset's own license (CC BY 4.0 → credit the author).
- **Publish a video** → it's yours; commercial use is unrestricted.
