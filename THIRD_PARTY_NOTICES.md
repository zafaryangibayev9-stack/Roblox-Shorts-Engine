# Third-Party Notices

This project bundles or fetches third-party assets and dependencies.
**They are owned by their respective creators and are NOT governed by the
engine license in [LICENSE](./LICENSE).** This file records who owns each
component, which license governs it, and the obligations that come with it.
Do not claim ownership of, or overwrite, any notice on this list.

The original creator of the engine is credited in [LICENSE](./LICENSE).

---

## 1. Audio — Mr omi

- **Location:** `roblox-shorts/template/audio/`
  - `bg.mp3` (background music)
  - `sfx-kit/*.wav` (break, camera, click, drop, hit, pop, snap, ting,
    whoosh-1/2/3)
  - `dsp.mjs`, `instruments.mjs`, `sfx*.mjs`, `soundtrack.mjs`, `align.mjs`
    (audio synthesis / alignment code)
- **License:** MIT
- **Copyright:** `Copyright (c) 2026 Mr omi`
- **Where the notice lives:**
  `roblox-shorts/template/audio/LICENSE-claude-animated-shorts`
- **Rights:** free use, modification, and redistribution, commercial
  included.
- **Obligation:** if you redistribute these audio files or scripts, include
  the MIT license text and copyright notice. (No obligation for a video
  merely rendered with them.)

## 2. Fonts — Montserrat (SIL)

- **Location:** `roblox-shorts/template/fonts/`
  - `Montserrat-Bold.ttf`, `Montserrat-SemiBold.ttf`
- **License:** SIL Open Font License 1.1
- **Copyright:** `Copyright 2024 The Montserrat.Git Project Authors
  (https://github.com/JulietaUla/Montserrat.git)`
- **Where the notice lives:** `roblox-shorts/template/fonts/OFL.txt`
- **Rights:** free use, embedding, and redistribution.
- **Obligations:** do not sell the font by itself; keep the OFL when
  redistributing the font files; do not use reserved font names for
  derivatives; do not promote a derivative using the authors' names.

## 3. Sky & trees — Poly Haven

- **Location:** `roblox-shorts/template/textures/`
  - `sky/day.hdr` (photo HDRI sky)
  - `trees/*.png` + `trees/trees.json` (photo tree cut-outs, 3 views each)
- **License:** CC0 (Creative Commons Zero — public domain)
- **Copyright:** None (dedicated to the public domain by Poly Haven)
- **Where the notice lives:** `roblox-shorts/template/lib/blocky/places.js`
  (code comment, lines 42–43); source https://polyhaven.com
- **Rights:** use, modify, and redistribute freely, including commercial;
  no attribution required.

## 4. Surface textures (color & normal tiles)

- **Location:** `roblox-shorts/template/textures/*.jpg`
  (asphalt, brick, cobble, concrete, fabric, grass, planks, plastic, sand,
  shingle, snow, stone, tiles, wood — each with a `_n.jpg` normal map)
- **License:** **No license file is present.** `roblox-shorts/template/textures/LICENSE.txt`
  describes the files but does not name a license or owner.
- **Ownership:** treated as the engine creator's own asset by default;
  redistribution terms are **UNVERIFIED**.
- **Rights:** fine to use to *render a video*; redistribution of the
  files is not clearly licensed.
- **Open issue:** add a license/ownership line for these textures so the
  tier is unambiguous (see "Unresolved issues", below).

## 5. 3D models — Polyfork

- **Location:** fetched on demand to `models/` (via `pf.mjs`) or `assets/`
  (via `assets.mjs`); **not** bundled with the engine.
- **License:** CC BY 4.0 (the raw `.glb` files)
- **Where the notice lives:** `roblox-shorts/template/pf.mjs` (line 10) and
  `roblox-shorts/template/assets.mjs` (lines 7–9); source
  https://polyfork.dev
- **Rights:** free to *build* with commercially; no on-video attribution
  for the build.
- **Obligation:** do **not** re-share the `.glb` files. If a model file is
  ever redistributed, CC BY 4.0 requires crediting the model author. The
  engine keeps model files project-local and never bundles them.

## 6. Node dependencies (installed at runtime, not shipped)

Declared in `roblox-shorts/template/package.json`; `node_modules/` is not
included in the project.

| Dependency | License | Notes |
|---|---|---|
| `three` | MIT | 3D engine. |
| `puppeteer` | Apache-2.0 | Drives a downloaded Chromium (Chromium is BSD-3-Clause + a patent grant). |
| `ffmpeg-static` | GPLv3 / LGPL (FFmpeg build) | A bundled FFmpeg binary. Using it as an external process to encode video is standard; do not link the GPL binary into a proprietary executable you sell. |
| `msedge-tts` | Permissive (community) | Wraps Microsoft's consumer Edge online TTS endpoint — see below. |

### 6a. Microsoft Edge TTS (the "free" voice route)

- **Accessed via:** `roblox-shorts/template/voice.mjs` (`freeTts`) and the
  `msedge-tts` dependency.
- **What it is:** a reverse-engineered consumer web service (Microsoft Edge
  browser online speech), **not** a public licensed API.
- **Ownership of output:** the neural voices are Microsoft's; no commercial
  license is granted by calling the endpoint.
- **Obligation / risk:** fine for drafts and low-volume personal use;
  automated, high-volume, or commercial production use is **not licensed**
  and may breach the underlying service's terms. Treat this route as
  non-commercial.

## 7. Text-to-speech providers (external, key-gated)

| Provider | API used | Default voice | Commercial-use basis |
|---|---|---|---|
| **Fish Audio** | `api.fish.audio/v1/tts` | `e0fbbf9e…` ("Roblox Rant"), model `s2.1-pro` | Free account ≈ 7 min/mo (personal). API auto-synthesis needs **credit**. Commercial publishing of generated audio is governed by the account's plan. |
| **ElevenLabs** | `api.elevenlabs.io/v1/text-to-speech`, `/forced-alignment` | `pNInz6obpgDQGcFmaJgB`, model `eleven_multilingual_v2` | Free plan is for testing; commercial use needs a **paid tier**. You own the generated audio when you own the text *and* the voice rights. |

**"Roblox Rant" cloned voice:** `SKILL.md` states the raw voice file is
shared out-of-band (Discord **#free-skills**) and that a voice clone
requires an ElevenLabs plan that permits Instant Voice Clone plus the
maker's consent. This is a **cloned voice** — a right-of-publicity / voice
IP matter; the consent is *claimed*, not verifiable from these files. Use
your own or a properly licensed voice for commercial work.

---

## Unresolved / verification-pending issues

1. **`textures/*.jpg` surface tiles** — no license named; ownership/
   redistribution terms unverified (§4).
2. **Per-model Polyfork licenses** — assumed uniformly CC BY 4.0 per the
   engine's own notes; spot-check any specific model before redistributing
   its file (§5).
3. **Fish / ElevenLabs output ownership** — depends on the live ToS and
   your plan tier; confirm before monetizing generated voice (§7).
4. **Engine license is new** — the engine's own source previously shipped
   with no license file. This file set adds the [LICENSE](./LICENSE) and
   the README; confirm the creator's intent that the custom terms above are
   the correct grant.

> This file is a record of obligations, not legal advice. Verify the
> current terms of each named owner before commercial redistribution.
