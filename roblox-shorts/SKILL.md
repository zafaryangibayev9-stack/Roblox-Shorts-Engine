---
name: roblox-shorts
description: Use when someone asks to make a Roblox short, a Roblox story video (family comedy like "My sister can UNDO anything", a town-rule "In this town" story, scary, school drama, sci-fi/superhero action, or their own script), a blocky game-world story video for YouTube Shorts, TikTok, Reels or widescreen YouTube, or says "make me a roblox story". Also use to set up, voice, preview, fix or re-render one of these videos, or to help get a Fish Audio or ElevenLabs key for the voice. Version 4.1.
---

# Roblox shorts (version 4.1)

A vertical or widescreen story video in a blocky game world: block avatars with continuous curved-bending joints (no fingers, zero joint gaps), vector faces with full-emotion lip-sync, subtle floating character nametags, persistent 3D sets/worlds, people walking and cars driving, dynamic camera movement, word captions, voice acting, multi-cue music and foley SFX. Everything is drawn in code by the three.js engine in `template/`. The person needs no Roblox Studio, no Blender and no coding.

This skill is complete on its own: it sets up everything it needs, it does the voice itself (`voice.mjs`) and it renders itself (`render.mjs`). Never search a marketplace, install other skills or use the computer's built-in voices for it.

The person only makes choices. You run every command and write every file. Explain in plain words, never show code unless asked. Never ask the person to paste a key into the chat.

## The flow

Do the steps in order. A step marked **STOP** ends your turn: show the thing, ask, and wait. If the person already gave a rule, a story or a script, skip to the step after it. If they say "just make it", pick your top idea and the default voice, and stop only at step 6.

| # | Step | The person gets | Stop? |
|---|---|---|---|
| 1 | Set up (first time only) | "Ready" | no |
| 2 | Story ideas | 10 ideas, your top 3 | **STOP: they pick one** |
| 3 | Script | the full script and its length | **STOP: they approve or edit** |
| 4 | Voice | segmented emotion script (or sample clip) | **STOP: they generate & confirm / approve voice** |
| 5 | Plan | cast, places, moods in 5–8 lines | no |
| 6 | Build and check | a sheet of stills | **STOP: they approve the look** |
| 7 | Render | the video file | **STOP: what to change?** |

### 1. Set up (first time only)

The workspace is the folder `roblox-shorts` in the person's home folder (`~/roblox-shorts` on Mac, `%USERPROFILE%\roblox-shorts` on Windows). If it already has `node_modules` and `setup.mjs`, **compare its `VERSION` file with this skill's `template/VERSION`**. The same: skip to step 2. Missing or different (the person updated the skill): update the workspace first: copy every file from `template/` over the workspace, **replacing** what is there, except `story.json`, `.env`, `history.json` and the folders `scenes/`, `voice/`, `out/`, `stills/` and `models/` (those are the person's). Then run `node setup.mjs` (step 3) and continue. Say "Updated your workspace to the new version". Without this the old engine stays and none of the fixes apply.

1. **Node.js.** Run this skill's Node check, which installs Node.js for this user only when the computer has none (no admin needed):
   - Mac or Linux: `bash <this skill>/template/install/node.sh`
   - Windows: `powershell -NoProfile -ExecutionPolicy Bypass -File <this skill>\template\install\node.ps1`

   Its last line is `NODE=<path>`. Use that path as `node` (and the `npm` next to it) for every command in this skill. A line starting with `FAILED:` says what to tell the person.
2. Copy everything inside this skill's `template/` folder into the workspace. Never copy over a file that is already there (the person's `.env`, `history.json` and finished videos stay).
3. In the workspace run `node setup.mjs`. It installs three.js, a browser for drawing the frames, ffmpeg and the free voice (a few minutes and about 400 MB the first time), draws one test picture and prints `READY`. A line starting with `FAIL` says what to do. **Run it in the foreground and wait for it** (give the command a 20-minute limit); never start it in the background and tell the person you will notify them: you would never see it finish. Tell the person first: "Installing now. This takes 5 to 15 minutes depending on your internet." If nothing new is printed for 5 minutes, stop it and run `node setup.mjs` again: it is safe to repeat and carries on with what is already downloaded.
4. **The voice key.** Ask which voice they'll use: ElevenLabs (free plan, its own voices), Fish Audio's "Roblox rant" (by hand on a free account, or automatic with an API key that has credit), or both. Every route except the plain free voice needs an ElevenLabs key: Fish gives no word times and the skill gets them from ElevenLabs. If `node voice.mjs check` shows no key: create `.env` in the workspace and open it for them (Mac: `touch ~/roblox-shorts/.env && open -e ~/roblox-shorts/.env`; Windows: `notepad %USERPROFILE%\roblox-shorts\.env`), tell them to put one line `ELEVENLABS_API_KEY=<their key>` (and `FISH_AUDIO_API_KEY=<key>` if they have Fish credit), save, and say "done". Never ask for the key in the chat. If they have no key yet, walk them through **Getting a voice key** below. Run `check` again and confirm it says `set`.
5. Tell the person "Ready".

**One video at a time.** The video is built in the workspace itself (`story.json`, `voice/`, `scenes/<name>.js`, `stills/`, `out/`). Before starting a new story when the workspace already has one, move that video's `story.json`, `voice/`, `out/`, `stills/` and its scene file into `done/<its short name>/`, and put back the template's example `story.json`.

### 2. Story ideas (STOP)

**First ask which kind of story, unless they already said** (they named a kind, gave an idea or brought a script). Ask it in one message, as a numbered list they can answer with a number:

1. **Family comedy** (recommended: the most viral kind, "My sister can UNDO anything!")
2. **Town rule** ("In this town, every compliment makes you taller")
3. **Scary or mystery**
4. **School drama**
5. **Chant trend** ("My grandma won't stop hussing. Huss! Huss! Huss!": a move everyone does on the beat)
6. **My own idea or script**

Also ask the length in the same message (15, 30, 45 or 60 seconds; 45 is the default). Then: 1 → shape F in `script.md`. 2 → `town-story.md`. 3 and 4 → the matching shapes in `script.md`. 5 → shape G in `script.md` and "Chant sync" in `api.md`. 6 → their words, section 0 of `script.md`. The 10 ideas you show next are all of the kind they picked.

For a town-rule story ("In this town…", shape A), follow `town-story.md` here for steps 2 and 3 (its finished scripts are in `town-story-examples.md`). For everything else (shape F, family comedy, is the default) read `script.md` here (section 0 decides whose story it is). **A script the person brought is voiced word for word**: only split it into lines, suggest at most 3 changes and make none without a yes. With nothing given, show 10 ideas as a table (the opening line, what you see, who it is about, the last line, which shape) across at least 3 of the seven shapes in `script.md` (lead with shape F, family comedy), mark your top 3 with one line each on why, and ask which one. Offer "or tell me your own story". `examples.md` has finished scripts; never reuse them.

### 3. Script (STOP)

Write it for the length they want (default 45 s; shape F: words = seconds × 5, other shapes × 4.3). For a short one (15–25 s) use the premise + two proofs + one encounter with a roast + the twist: 5–9 lines. Show plain lines with the title and the word count, and ask: "Change anything, or shall I voice it?"

### 4. Voice (STOP)

Write `story.json` in the workspace: copy the shape of the template's `story.json`, one beat per spoken sentence or phrase, every beat `"style": "town"`, without the `"example"` and `"seconds"` fields. Include per-beat `"speaker"`, `"emotion"`, `"delivery"`, and `"pauseAfter"` (`"tight"`, `"breath"`, `"beat"`, or `"twist"`) when lines shift tone or speaker.

Ask whether the person wants to **generate the voice lines themselves** (recommended for custom Fish Audio / ElevenLabs web voices without API credit) or have the skill generate audio via API:

1. **Person generates voice in segments (default when user wants control over voice acting):**
   - Run `node voice.mjs segments` (add `--tags fish` to include inline `[emotion]` markers or `--tags plain` for clean text).
   - It creates `voice/segments/segments.md` (full guide with speaker, emotion, delivery notes, and pause length), `voice/segments/01.txt .. NN.txt`, and `voice/segments/plan.json`.
   - Show the segmented script table to the user (**STOP**), tell them to generate the clips into `voice/segments/audio/` (e.g., `01.wav`/`01.mp3` ... `NN.mp3`, or batch chunks into `voice/fish/` / Downloads), and wait for their confirmation.
   - Once ready, run `node voice.mjs import` (or `node voice.mjs import --wait` if they drop Fish chunks into Downloads). `import` trims, normalizes, stitches `voice/voice.mp3` with semantic pauses, builds `voice/mouth.json`, and creates `voice/timing.json` (using ElevenLabs Forced Alignment when an `ELEVENLABS_API_KEY` is present, or speech-envelope energy alignment via `audio/align.mjs` otherwise).
2. **Automatic API voice:** Run `node voice.mjs check`.
   - **Fish Audio API key set:** uses Fish Audio ("Roblox Rant" default).
   - **ElevenLabs API key set:** uses ElevenLabs with `previous_text`/`next_text` continuity.
   - **Else free voice:** works offline, lower acting quality.
   - Run `node voice.mjs sample --text "<first two lines>"` if requested, then `node voice.mjs make --pause 0.08` and verify the words-per-minute pace matches `script.md`.

### 5. Plan (no stop)

Tell the person in 5–8 lines, then build without waiting:
- **The cast:** each character's look (`skin`, `rig` (`'block'` or `'woman'`), `faceStyle` (`'cartoon' | 'anime' | 'comic'`), `irisColor`, `top` including `graphic` / `varsity` / `labcoat` / `apron` / `armor`, `hair` UGC style like `'anime_spiky' | 'spiky_up' | 'long_bangs' | 'braid' | 'bob' | 'parted_bangs'`, `wristText`). Every main character gets one distinct silhouette and colour.
- **The places:** run `node render.mjs history` to see recent videos. Give every line a place the story asks for. Build each one, in this order:
  1. **A built-in Roblox set** (`set:<kind>`): `classroom`, `cafeteria`, `bedroom`, `kitchen`, `station`, `cemetery`, `arena`, `hospital` via `robloxSet({ kind, at, seed, night })`. Clean Roblox proportions matching the cast.
  2. **A kit** (`kit:<kit-id>`): `node pf.mjs kits <words>` lists Polyfork's ~55 free themed kits; `kitPlace({ kit, mode: 'room' | 'yard', seed })` builds it (`api.md`, "Places from kits").
  3. **A world** (`world:<kind>`): `suburb`, `meadow`, `plaza` or `city`.
  4. **A room** (`room:<kind>`): `living`, `classroom`, `diner`, `library`, `bedroom`.
  5. **By hand** (`hand`, with a `why`): only for what nothing else has.
  Write the plan into `story.json` `"places"` (`api.md`, "The place plan"). Pick a theme (`sunny`, `pastel`, `autumn`, `snow`, `night`) and a seed history doesn't show.
- **Camera & acting:** set explicit camera movement on shots (`d.cam(..., { move: 'static' | 'push' | 'pull' | 'orbit' | 'handheld' })` or `d.camCurve`), keep characters grounded by default and apply `d.emote(c, ...)` for emotional acting (`cry_wipe`, `cover_mouth`, `shock`, `crossed_arms`, `sit_desk`), `d.nameTag`, `d.hudCounter`, `d.comicCallout`, or `d.pollCard` when the story asks for them.
- **Effects, line by line:** `d.appear`, `d.vanish`, `d.knock` + `d.shake`, `d.burst('sparkle' | 'notes' | 'feathers' | 'confetti')`, `d.insert`, `d.fall`/`d.jump`, `d.drive`, `d.deform`, `d.knockback`.
- **Moods & audio cues:** per-shot `state.tone` (`night`, `danger`, `memory`, `warm`, `cold`), `"caption": { "preset": "deadzone_caps" | "story_highlight" | "comic_clean" | "legacy" }`, and multi-cue music via `sound.cues` / beat `music: "stop"`.
- **The models:** every named object (`a locker`, `a hospital bed`) is built cleanly or fetched via `node pf.mjs search <words>` + `node pf.mjs get <id>` and listed in the place's `"models"`.

### 6. Build and check (STOP)

Write `scenes/<name>.js`. Read `look.md` (shot rules) and `api.md` (what you can call) first, and start from `scenes/example-game.js` (the game layer, shot presets, effects) and `scenes/balloons.js` for the pattern: the world is built once in `create`, and `update` has one block per line with 2–3 sub-shots cut on spoken words. Copy its helpers, never its story, cast or places. Point every beat's `"scene"` at your file.

1. `node render.mjs check` lists the lines and their timing.
2. **Never leave a static face frozen across long beats (>3–4s):** use `d.cut(...)` on spoken words every 2.5–4s to switch angles (speaker -> visual subject/prop/hologram -> listener reaction -> two-shot) and pair shots with subtle explicit camera moves (`push`, `pull`, `orbit`, `arc`, `camCurve`, `camSpline`). Call `d.allowEmpty()` on reaction/prop cutaways.
3. Mark non-solid holograms, energy beams, and carried gear with `userData.carried = true` so `camClear` does not deflect the camera behind bystanders.
4. `node render.mjs stills <t1,t2,...>` (or `node render.mjs stills` for beat midpoints + `stills/sheet.jpg`). Read `stills/sheet.jpg` yourself and fix what's wrong before showing it:
   - every face readable, nothing cut off, nobody hidden behind a prop, another actor (`FRAME: ... blocks camera view` / `camera inside`), or a caption (keep bottom clear)
   - the thing each line talks about is visibly shown in the picture, and every action it names happens cleanly
   - a `CLIP` line means something passes through something: change the pose or move people at least 4.4 studs apart
   - nobody walks backward or on the spot, nobody stands inside a hedge, fence, wall or prop, no car touches a car or a person, nothing stands between the camera and the subject
   - **nobody is stuck:** compare stills a second apart; a falling, flying or walking character must be somewhere else in each one (look.md, "Falls, jumps, flights"). Sample 3–4 stills inside every action, not only one per line.
5. Show the person the sheet and ask what to change. Change only what they name, then make stills for those lines again.

### 7. Render (STOP)

`node render.mjs video`. It first checks every frame without drawing, refuses while any frame has a `CLIP` or `FRAME:` problem (`CLIP at <time> (beat N): …`): fix those and run it again. Then it prints `ESTIMATE: about N minutes from now to finish this video on this computer` and draws, printing the time left. **Tell the person that estimate before you wait.** Over 15 minutes, offer choices clearly: 1. full quality (`1080`, as estimated); 2. **faster (`--res 720`)**; 3. **fastest low-res draft (`--res 540 --lite --draft`)** (`324p` 3D scaled to `540p` with crisp captions at half FPS/`15 fps` and `fast=1`, ideal for quick motion/audio checks before final render). Stop the running render, then run again with their choice. **If the render is stopped for any reason** (your command timed out, the session restarted, the computer slept), run the same command again: it carries on from the last finished 10 seconds, it never starts over. Never tell the person a render was lost. It ends with `The video is here: <full path>`: give the person that exact path and ask what to change. You can't see motion or hear sound: tell them to watch and listen once.

Optional live view: `node render.mjs preview` (start it in the background); the person opens the printed address and clicks to play with sound.

## Getting a voice key

Keys live in a file named `.env` in the workspace folder, one per line. Create the file for the person (`touch ~/roblox-shorts/.env` then `open -e ~/roblox-shorts/.env` on Mac; on Windows `notepad %USERPROFILE%\roblox-shorts\.env`), and tell them to paste the line, save and close it. **Never ask them to paste a key into the chat.** Then run `node voice.mjs check` to confirm it says `set`.

**Fish Audio** (the "Roblox Rant" voice these shorts are known for). A free Fish account works **by hand** (step 4, "Fish by hand": about 7 minutes of speech a month, personal use). For the skill to do it automatically, the API needs credit:
1. Go to https://fish.audio and sign up (Google sign-in works).
2. Open https://fish.audio/app/api-keys and click **Create** (or **New API Key**). Copy the key.
3. Fish charges per use: add a little credit on the billing page if the account has none (a short costs cents).
4. In `.env` add: `FISH_AUDIO_API_KEY=<the key>`

**ElevenLabs:**
1. Go to https://elevenlabs.io and sign up (the free plan works for testing).
2. In the left menu, **Developers** → **API Keys** → **Create Key**. Name it, then set **Text to Speech: Access**, **Voices: Write**, **Voice Generation: Access** and **Forced Alignment: Access** (the exact word times for a Fish voice made by hand). Everything else stays No Access. **Create Key**, then **Copy**.
3. In `.env` add: `ELEVENLABS_API_KEY=<the key>`

If both are set, Fish is used unless `story.json` says `"voice": { "provider": "elevenlabs", "id": "<voice id>" }`.

**The "Roblox Rant" voice on ElevenLabs (a clone):** the free ElevenLabs plan can't use shared voices, so the raw voice
file is in the Discord (#free-skills). With an ElevenLabs plan that allows Instant Voice Clone:
1. ElevenLabs → **Voices** → **Create a voice** → **Instant Voice Clone**, upload the raw voice file, tick that you have the
   right to use it (the voice's maker allows it), name it "Roblox Rant", save.
2. Open the new voice, copy its **Voice ID**.
3. Put it in `story.json`: `"voice": { "provider": "elevenlabs", "id": "<that id>" }`.

**Voice errors:** `NO_KEY` or `AUTH_FAILED`: the key is missing or wrong; make a new one. `OUT_OF_CREDITS` (or HTTP 402/429 about quota): the plan is out of characters or credit; say so plainly and offer the free voice or the other provider.

## Rules that don't bend

- **Stop at every STOP.** No voice credits and no build time on a story the person hasn't approved.
- **The person's own script is never rewritten** without their yes.
- **Every video is new:** new rule, new names, new cast, new places, a new theme or seed. The place plan and `history.json` enforce it; never work round a refusal by renaming a place or faking `"repeat"`.
- **Never turn off the frame check** or hide a character from it to get a render through. Fix the pose.
- **Nothing passes through anything.** Parked cars stay in the parking lanes (x 5.3 and 15.7, away from z 0); driven cars use the middle lanes (one lane at x 10.5 with Polyfork cars; otherwise x 9 and 12.2). Two people side by side stand 4.4 studs apart or more. People stand on open ground; someone meant to lean on or sit in something sets `c.touching = true` for that frame.
- **Extras and traffic come from `life()`** (NPCs walk clear lanes, cars drive spaced in one lane). Never hand-place extras on lawns or by hedges.
- **Walking moves people:** `d.walk(...)` in a straight line, `d.walkTo(...)` whenever something stands in the way; never `c.walk()` alone (that is a moonwalk).
- **Frame people with `d.shot(...)`** (face, medium, wide, low, top, ots, two); the framing check refuses a speaker out of frame or an empty shot (`d.allowEmpty()` for a shot of a thing).
- **Use the game layer, it's what makes it look like the game:** `d.walkTo` when someone goes somewhere, `d.jump`/`d.fall` for anything in the air, `d.appear`/`d.vanish` + `d.burst` for magic, `d.drive` for cars, `d.knock` for things hit, `d.insert` for a clock or a note. `scenes/example-game.js` shows each one; copy the patterns, never the story.
- **Falls and jumps use the engine:** `d.fall(...)` and `d.jump(...)` (real arcs that land on the true surface). Never animate a fall by hand.
- **`MOVED:` lines after `stills`** mean someone was placed inside a prop: fix their spot in the scene.
- **Things move like things:** a door swings on its hinge, a car drives or brakes to a stop, nothing appears out of nowhere inside a shot.
- **The camera never sits behind a prop.**
- **Sound effects** follow look.md (Sound): one sound per thing that appears, a whoosh only on a change of place, never louder than the voice. Read `out/sfx-plan.json` after every render.
- **Safe for kids:** no one is hurt on screen, no swearing, no real brands or real people on signs or in captions.
- **Say what you checked.** You see stills, not motion or sound.

## Settings in story.json

`"captions": false` (use the scene's `drawReferenceCaptions` / `captions` overlay), `"keys": [...]` (highlighted key words), `"caption": { "preset": "deadzone_caps" | "story_highlight" | "comic_clean" | "legacy" }`. Music: `"music": "audio/bg.mp3"`, `"musicVolume": 0.12`, `"sound": { "bed": "none", "music": -14, "cues": [{ "at": 0, "mood": "tense" }] }`; per-beat `"music": "stop"` for sudden silence drops; `"sfx": false` turns off foley. Voice: `"voice": { "provider": "fish" | "elevenlabs" | "free", "id": "<voice id>" }`, plus per-beat `"speaker"`, `"emotion"`, `"delivery"`, `"pauseAfter"`.

## Files

- `script.md`: how to write the story (seven shapes; F, family comedy, is the default; G is the chant trend). `examples.md`: finished scripts.
- `town-story.md`, `town-story-examples.md`: the town-rule story method ("In this town…"), built in: no second skill to install.
- `look.md`: pacing, shots, acting, captions and sound, measured from viral shorts.
- `api.md`: characters, faces, lip-sync, worlds, kits, models, light, camera, captions, the frame check.
- `template/`: the workspace: `setup.mjs`, `voice.mjs`, `mouth.mjs`, `render.mjs`, `pf.mjs`, the engine, `lib/blocky/`, music and sound effects, textures, fonts, the example `scenes/balloons.js` + `story.json`, `install/node.sh|ps1`.

## When something fails

- `Missing packages` or a module not found: run `node setup.mjs` again in the workspace.
- `voice/timing.json has N lines but story.json has M beats`: the lines changed after voicing; run `node voice.mjs make` again.
- `Failed to fetch dynamically imported module`: a beat names a scene file that doesn't exist.
- **Slow render:** every command prints `drawing with: …`. A graphics card's name there means it is in use (a 30 s video takes minutes). `drawing with: software` means no usable graphics card was found: the render then draws the 3D picture at 60 % size with lighter shadows by itself (about 3-4 times faster than full size, nearly the same look, captions stay sharp), and still takes much longer than with a card. Read the `ESTIMATE:` line to the person, offer `--draft` and a shorter video, and suggest updating the graphics driver. `--full` forces full size (several times slower). `FK_GL=d3d11` (Windows), `FK_GL=gl` or `FK_GL=vulkan` before the command tries one backend first; `FK_GL=software` forces the slow safe one if frames come out black or wrong.
- **`npm install did not finish` / `ENOTFOUND` / `ECONNRESET`:** a dropped connection. `setup.mjs` already retries 3 times; if it still fails, check the internet and run `node setup.mjs` again.
- **`FAIL: the rendering browser could not start`:** run `node setup.mjs` (it installs the browser), then the same command again.
- **`net::ERR_ABORTED` or `FAIL: the renderer could not open its local page`** (Windows): a firewall or antivirus is blocking Node.js from talking to this computer. The render already retries 3 times. Tell the person: allow Node.js through Windows Firewall / their antivirus (it only talks to 127.0.0.1), then run the same command again.
- **Stills work but the video doesn't:** read the `CLIP`, `FRAME`, `BIG` and `ISSUE` lines it prints, fix those shots, make stills of them again, then the video.
- **`ElevenLabs alignment not used: HTTP 401`:** the ElevenLabs key has no "Forced Alignment" access. The voice still works (lines are cut at the pauses); for exact word times, make a key with Forced Alignment on (Getting a voice key).
- **`OUT_OF_CREDITS`, an upgrade pop-up on fish.audio, or HTTP 402/429:** the voice account is out of credit or free minutes. Say so plainly and offer: the other provider, Fish by hand on another free account, or the free voice.
- **`NO_FILES` (Fish by hand):** the pieces weren't downloaded yet, or the browser saves somewhere else: put them in `voice/fish/` (any names, any order of download is fine as long as piece 1 was downloaded first), then run `node voice.mjs import`.
- **`PLACES: ... same as` / `REFUSED: fix the place plan`:** this video repeats a recent one. Pick another world kind, theme, seed or kit (never rename to dodge it).
- **The agent tool says "Our servers are experiencing high traffic" (Antigravity):** that is the tool's server, not this skill. Wait a minute and say "continue"; nothing is lost.
- **Windows: "Do you want to create this file?" when the `.env` opens in Notepad:** click Yes.
