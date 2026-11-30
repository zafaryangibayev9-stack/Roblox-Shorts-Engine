# Look and shot rules

Measured on two viral shorts (a 4.4-million-view one with 75 shots in 100 seconds, and one with 72 shots in 114 seconds). These numbers are what make a video feel like the real thing.

## Pacing
- **0.9–1.7 seconds per shot (40–65 shots/min).** Faster story or montage: 0.9–1.3s; story-driven dialogue beat: 1.2–1.7s. Never hold a single static shot past 2.5 seconds (except the ending card).
- **Cut on phrases, not just sentences.** One spoken line gets 2–3 sub-shots via `d.cut(...)` switched cleanly on spoken words: wide establish -> close-up reaction -> prop insert or counter-angle.
- **Anchor edits in real world-building.** Across a 90–180s story, visit 4–7 persistent places (`set:classroom`, `set:cafeteria`, `set:bedroom`, `world:suburb`, etc.).

## Shots
- **Vary distance, height, and angle on every cut:** wide (`58°` FOV), medium (`46°`), close (`36°`), low hero angle, top-down insert, or over-the-shoulder (`ots`). Never two identical framings in a row.
- **Explicit camera motion (not unprompted wander):** `d.cam` and `d.shot` stay rock-solid static by default (`move: 'static'`) for clean cut rhythm. Pass `{ move: 'push' }` (3–8% slow zoom/dolly) on ~40% of dramatic shots, `{ move: 'pull' }`, `{ move: 'orbit' }`, `{ move: 'handheld' }`, or keyframes via `d.camCurve(keys)` / `d.track(c)` / `d.whip(...)`.
- **Close-ups and vertical deadzone:** aim slightly below the head so the face sits in `y = 22–52%` of the frame, keeping the bottom `58–74%` clear for captions.
- **Foreground-protected depth of field:** pass `dof` to `renderShot` on close-ups and `d.focusProp(prop)` on focal props; keep wide establishing shots sharp (`dof: null`).

## Acting
- **Living conversational posture (`act.js`):** active speakers gesture naturally with curved forearms, torso lean, and head emphasis aligned to word cadence (`beat`); listeners automatically turn toward the speaker, breathe, and nod gently rather than staring frozen.
- **Intentional emotes (`d.emote`):** trigger clear storytelling body language per shot when needed: `shock`, `happy`, `angry`, `sad`, `worried`, `smug`, `explain`, `cry_wipe`, `hold_sign`, `cover_mouth`, `crossed_arms`, `sit_desk`.
- **Deformation & impact (`d.deform`, `d.knockback`):** slapstick neck stretches (`{ neck: 2.5 }`), squash landings, or launched knockbacks automatically bypass false clipping errors when active.
- **Continuous physics (`d.fall`, `d.jump`) & crowd life (`life()`):** use engine paths across beat boundaries so motion never freezes mid-cut.

## Characters
- **Continuous curved joints & clean hands (`classic.js`):** both `'block'` and `'woman'` rigs use one continuous 22-slice beveled mesh per limb (`createBendableLimb`) that bends along a smooth circular curve at elbows and knees with zero two-piece joint gaps, and clean rounded-block hands with **no separate fingers or claws**. `'woman'` keeps a subtly tapered torso (`0.06`–`0.12` beveled edges, unified satin PBR `roughness: 0.48, clearcoat: 0.14`).
- **UGC Hair (`hair.js`):** choose real layered styles (`anime_spiky`, `spiky_up`, `long_bangs` with optional `streakColor`/`streakSide`, `braid`, `bob`, `parted_bangs`, `pompadour`, `wavy_long`, `bun`, `grandma`).
- **Crisp outfits & gear (`outfits.js`):** `varsity`, `labcoat`, `apron`, `armor`, `zip`, `denim`, `uniform`, `graphic` prints, glowing `wristText` displays, `customArmL`/`customArmR` drawers (continuous sleeved or bionic arms), `mirrorGlasses`, `propellerHat`, `fireHelmet`, `cardboardSign`, `mallet`.

## Faces
- `face-compositor.js` renders anti-aliased `1024x512` textures across `faceStyle: 'cartoon' | 'anime' | 'comic'`, live `irisColor`, `eyeGlow`, `tear`, `blush`, `sweat`, `soot`, and crisp vector lip-sync across **all** dramatic & conversational faces (`stern`, `content`, `nervous`, `squeeze`, `sleepy`, `shock`, `scared`, `shout`, `scream`, `neutral`, `smile`, `sad`, `angry`, `worried`, etc.).
- Change faces on the spoken trigger word, scaling intensity naturally rather than locking static faces.

## Places and light
- **Cohesive Roblox sets (`robloxSet`):** use `set:classroom`, `set:cafeteria`, `set:bedroom`, `set:kitchen`, `set:station`, `set:cemetery`, `set:arena`, `set:hospital` (plus props `digitalClock`, `wallCalendar`, `notebookProp`, `tombstone`) for clean interior/architectural sets, or `kitPlace` / `world` for exterior worlds.
- **Real contact shadows & ACES Filmic HDR:** key lights cast `1024x1024` shadows onto interiors; `renderShot` runs ACES Filmic tone mapping and high-threshold emissive bloom (`threshold: 1.06`) so neons/screens glow without washing out characters.

## Captions & Overlays
- Choose one `story.caption.preset` for the whole video (`overlays.js`):
  - `'deadzone_caps'` (default): 1–2 uppercase words at `y = 0.68`, heavy outline + drop shadow, 80ms pop-in, rotating highlight colors.
  - `'story_highlight'`: 2–3 words at `y = 0.60`, active-word gold fill + semantic colors.
  - `'comic_clean'`: 1–2 punchy comic words at `y = 0.62`.
  - `'legacy'`: lowercase minimal look at `y = 0.66`.
- Story overlays: subtle floating pill badges (`d.nameTag(c, name, { color, subtle: true })`—default subtle translucent capsule above visible characters), `d.hudCounter(label, cur, total)`, `d.comicCallout(text, x, y, color)`, and `d.pollCard({ prompt, a, b })` for cliffhanger/Part-1 endings.

## Sound
- **Clean voice + ducked multi-cue score:** target `-14 LUFS` integrated loudness (`-1 dBTP`), with voice clear on top (`-4.5 dB` dynamic ducking). Use `sound.cues` for multi-track narrative shifts or `beat.music: 'stop'` for dead-silence reveal drops.
- **Purposeful foley only (zero cut ticks):** normal visual cuts are clean and silent. SFX fire only for real on-screen motion, impacts, props, or location changes (`whoosh`, `boing`, `splat`, `slot_ding`, `glass_break`, `car_skid`, `power_down`, `clock_tick`, `plasma`, `shield_clang`, `explosion`, `punch`, `portal`, `ding`, `boom`, `hit`, etc.), capped by `0.18s` minimum gap. Inspect `out/sfx-plan.json` after rendering.

## What five viral shorts measured (pick the row closest to your story)
| Story | Length | Shots | Typical shot | Camera | Captions |
|---|---|---|---|---|---|
| Rescue-tool rule story | 100 s | 75 | 1.0–1.4 s | cuts, slow push-ins | 1–2 words, lowercase, yellow key words |
| Greedy narrator | 107 s | 72 (40 a minute) | 1.5 s | cuts only, a new angle on every word group | 1 word at a time, white |
| Town afraid for the wrong reason | 118 s | 49 cuts + 34 camera moves | 1.3 s between changes | glides and orbits inside a place, top-down for games and crowds | 2–3 words, one coloured key word, a different colour per line |
| Dark newcomer twist | 43 s | 20 | 1.7 s | handheld tilt, low angles, top-down for the lonely shot | 2 lines: white words over one key phrase in caps, colour changes per line |
| Cliffhanger | 30 s | 16 | 1.75 s | a crowd walking at the camera, big inserts of the rule object | a phrase, key word in caps, red |

- **Faster story, more shots:** a 250-words-a-minute story cuts every 1.0–1.5 s; a slow 170 one may hold 1.7 s. Never slower than that.
- **The first 3 seconds have 2–3 changes** and show the rule on a person, not an empty street.
- **The opening list:** each town habit gets its own place and its own 1–2 s shot (stilts, a rope bridge, a zipline, a dog on stilts).
- **Caption styles** are set in `story.json` under `"caption"` (see api.md). Keep one style for the whole video.

## Things these stories need (build them, don't avoid them)
- **A label over a head** (a button, a number, a name): a `sign()` parented above the head, turned to the camera.
- **A world with one colour rule** (everything grey until painted): recolour the town's materials once in `create`, and change single meshes when the story paints them.
- **Animals and creatures** (a dog, a mouse, a robot, a giant): build from blocks with a face, legs that swing, and a size the story needs. A monster is shown as a shape, a shadow or an eye, never hurting anyone.
- **Tall or strange ways to move** (stilts, ziplines, rope bridges, riding a creature): mark the rider `airborne` and move the prop with them.
- **Effects from blocks:** a puff of smoke (white balls that grow and fade), paint splats (flat coloured discs), a person dissolving (small cubes flying up while they shrink), a white-out (fog near 0 with a white colour).
- **Inside places with their own mood:** a warm living room, a red diner, a dark purple library. Change the light and fog per shot.
