// node render.mjs check                 list beats, styles and timing
// node render.mjs stills                one picture per beat (middle of each) + stills/sheet.jpg
// node render.mjs stills 1.5,4,9        pictures at those seconds of the whole video
// node render.mjs video                 out/video.mp4 with the full soundtrack (voice + a score + SFX + beds, made in code by
//                                        audio/soundtrack.mjs; story.sound sets it up). SFX are always in; music can be off
//                                        (sound.music: false) or a track the person owns (story.music).
// node render.mjs preview               serve the project, open the printed URL to watch it live
// node render.mjs history              the recent videos' places, themes and seeds (pick others for a new one)
// options for video: --until <sec> (render only the start, e.g. a preview loop), --out <file>, --silent (no audio)
// Every command checks the place plan (story.json "places") and the history; video refuses until both are clean.

import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { spawn, spawnSync } from 'node:child_process'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import { checkPlaces, checkRepeat, addHistory, printHistory } from './places-check.mjs'
import { ffmpegPath } from './lib/ffmpeg.mjs'
const FF = await ffmpegPath().catch(() => 'ffmpeg')   // the computer's ffmpeg, else the bundled copy (node setup.mjs)

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.png': 'image/png', '.jpg': 'image/jpeg', '.css': 'text/css', '.glb': 'model/gltf-binary' }

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x')
  const file = path.join(ROOT, decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname))
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end() }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); return res.end() }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' })
    res.end(buf)
  })
})

const cmd = process.argv[2] ?? 'help'
const hasFfmpeg = () => spawnSync(FF, ['-version']).status === 0

if (cmd === 'help') {
  console.log('Usage: node render.mjs check | stills [t1,t2,...] | video | preview | history')
  process.exit(0)
}
if (cmd === 'history') { printHistory(); process.exit(0) }

if (cmd === 'preview') {
  server.listen(Number(process.env.PORT ?? 5173), () => {
    console.log(`Open http://localhost:${server.address().port}/?play and click the page to play. Ctrl+C to stop.`)
  })
} else {
  let puppeteer
  try { puppeteer = (await import('puppeteer')).default } catch { console.error('Missing packages. Run: npm i'); process.exit(1) }
  await new Promise((r) => server.listen(0, '127.0.0.1', r))   // 127.0.0.1, not localhost: on Windows localhost can resolve to IPv6 (::1) and the page load aborts
  // The graphics card first (a software renderer takes hours on the same video), software only as the fallback.
  // FK_GL=software forces the fallback; FK_GL=<angle backend> tries that one first.
  const SOFT = 'swiftshader', hard = process.platform === 'darwin' ? ['metal'] : process.platform === 'win32' ? ['d3d11', 'gl'] : ['gl-egl', 'vulkan']
  const order = process.env.FK_GL === 'software' ? [SOFT] : [...(process.env.FK_GL ? [process.env.FK_GL] : []), ...hard, SOFT]
  let browser, lastErr, softGL = false
  for (const gl of order) {
    try {
      browser = await puppeteer.launch({ headless: true, protocolTimeout: 600000, args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-gpu', `--use-angle=${gl}`, ...(gl === SOFT ? ['--enable-unsafe-swiftshader'] : []), '--autoplay-policy=no-user-gesture-required'] })
      const probe = await browser.newPage()
      const name = await probe.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); if (!g) return null; const x = g.getExtension('WEBGL_debug_renderer_info'); return String(x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER)) })
      await probe.close()
      const soft = !name || /swiftshader|llvmpipe|software|basic render/i.test(name)
      if (soft && gl !== SOFT) { await browser.close(); browser = null; continue }   /* this backend gave no real graphics card: try the next */
      if (!name) { await browser.close(); browser = null; lastErr = new Error('no WebGL'); continue }
      softGL = soft; console.log(soft ? `drawing with: software (no usable graphics card found)` : `drawing with: ${name}`)
      break
    } catch (e) { lastErr = e; try { await browser?.close() } catch {} browser = null }
  }
  if (!browser) { console.error(`FAIL: the rendering browser could not start (${String(lastErr?.message).split('\n')[0]}). Run: node setup.mjs   (it installs the browser), then run the same command again.`); process.exit(1) }
  // No graphics card: the 3D picture is drawn at 60 % size and stretched (captions stay sharp), about 2-3 times faster.
  // --full keeps full size anyway; --lite forces the small size on any computer. --draft: half the frames, for a quick look.
  const LITE = process.argv.includes('--full') ? 1 : softGL || process.argv.includes('--lite') ? 0.6 : 1
  const draftFps = process.argv.includes('--draft') ? Math.max(12, Math.round((JSON.parse(fs.readFileSync(path.join(ROOT, 'story.json'), 'utf8')).fps ?? 30) / 2)) : 0
  // --res 720 (or 540): the whole video at that size: about twice as fast, a little softer. 1080 is the default.
  const resOpt = (() => { const i = process.argv.indexOf('--res'); return i > 0 ? Number(process.argv[i + 1]) : 0 })(), RES = [540, 720].includes(resOpt) ? resOpt : 0
  if (resOpt && !RES) console.log('--res takes 720 or 540 (1080 is the default); drawing at full size')
  const QUERY = '?' + [draftFps ? `fps=${draftFps}&fast=1` : '', LITE < 1 ? `lite=${LITE}&fast=1` : '', RES ? `res=${RES}` : '', process.env.FK_Q ?? ''].filter(Boolean).join('&')
  if (LITE < 1) console.log('no graphics card: drawing the 3D picture at 60 % size to save time (captions stay sharp; --full for full size, much slower)')
  const page = await browser.newPage()
  // Missing optional files (no voice yet, favicon) show up as 404s: not worth reporting.
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) console.error('[page]', m.text()); else if (/^(MOVED|CAM MOVED):/.test(m.text())) console.log(m.text()) })   // MOVED: someone placed inside a prop (game.js)
  page.on('pageerror', (e) => console.error('[page]', e.message))
  for (let tries = 1; ; tries++) {   // a page load aborted by a firewall or antivirus scan is retried, then explained
    try { await page.goto(`http://127.0.0.1:${server.address().port}/index.html${QUERY}`, { waitUntil: 'load', timeout: 120000 }); break }   // --draft: 30 frames a second (half the time), for a look before the final
    catch (e) { if (tries >= 4) { console.error(`FAIL: the renderer could not open its local page (${e.message}). Allow Node.js through the firewall/antivirus (it only talks to this computer: 127.0.0.1), then run the same command again.`); throw e }
      console.log(`page load failed (${e.message.split('\n')[0]}), retrying ${tries}/3...`); await new Promise((r) => setTimeout(r, 1500 * tries)) }
  }
  await page.waitForFunction(() => window.READY || window.FAILED, { timeout: 120000 })
  const failed = await page.evaluate(() => window.FAILED)
  if (failed) { console.error(failed); await browser.close(); server.close(); process.exit(1) }

  const [DUR, FPS, BEATS] = await page.evaluate(() => [window.DUR, window.FPS, window.BEATS])
  const frame = (t) => page.evaluate((v) => window.frame(v), t)
  const story = JSON.parse(fs.readFileSync(path.join(ROOT, 'story.json'), 'utf8'))
  // the place plan and the history: what the scene really built, against what the story says and the recent videos
  const [built, usedModels] = await page.evaluate(() => [window.FK_PLACES ?? [], [...(window.FK_MODELS ?? [])]])
  const pc = checkPlaces(story, built, usedModels, BEATS.length), rc = checkRepeat(story, built, usedModels, ROOT), placeErrors = [...pc.errors, ...rc.errors]
  for (const n of [...pc.notes, ...rc.notes]) console.log(`places: ${n}`)
  for (const e of placeErrors) console.log(`PLACES: ${e}`)
  if (cmd === 'video' && placeErrors.length) { console.log('REFUSED: fix the place plan above (or pick other places), then render again.'); await browser.close(); server.close(); process.exit(1) }

  if (cmd === 'check') {
    for (const b of BEATS) console.log(`${String(b.index + 1).padStart(2)}  ${b.start.toFixed(2)}s +${b.dur.toFixed(2)}s  ${b.style.padEnd(10)} ${b.scene.padEnd(10)} ${b.line ?? ''}`)
    console.log(`Total ${DUR.toFixed(2)}s at ${FPS} fps.`)
  } else if (cmd === 'stills') {
    await page.evaluate(() => { window.FK_STILLS = true }) // stills show collision problems as a red banner
    const dir = path.join(ROOT, 'stills')
    fs.rmSync(dir, { recursive: true, force: true })
    fs.mkdirSync(dir, { recursive: true })
    const custom = process.argv[3]
    const shots = custom
      ? custom.split(',').map(Number).map((t) => ({ t, name: `t${t.toFixed(2).padStart(6, '0')}.jpg` }))
      : BEATS.map((b) => ({ t: b.start + b.dur * 0.6, name: `beat${String(b.index + 1).padStart(2, '0')}.jpg` }))
    for (const s of shots) {
      fs.writeFileSync(path.join(dir, s.name), Buffer.from(await frame(s.t), 'base64'))
      { const iss = await page.evaluate(() => window.FK_ISSUES ?? []); for (const x of iss) console.log(`ISSUE at ${s.name}: ${x}`) }   // the agent reads these before the video
      console.log(`stills/${s.name}`)
    }
    // always one sheet of every still (the app shows stills/sheet.jpg), for beat stills and custom times alike
    if (hasFfmpeg()) {
      const cols = Math.min(shots.length, 6), rows = Math.ceil(shots.length / cols)
      const files = fs.readdirSync(dir).filter((f) => (custom ? /^t[\d.]+\.jpg$/ : /^beat\d+\.jpg$/).test(f)).sort()
      const listFile = path.join(dir, 'sheet-list.txt')
      fs.writeFileSync(listFile, files.map((f) => `file '${f}'`).join('\n'))
      spawnSync(FF, ['-v', 'error', '-y', '-r', '1', '-f', 'concat', '-safe', '0', '-i', listFile, '-vf', `scale=320:-1,tile=${cols}x${rows}:padding=6:color=black`, '-frames:v', '1', path.join(dir, 'sheet.jpg')])
      fs.rmSync(listFile, { force: true })
      console.log('stills/sheet.jpg  (all stills on one picture)')
    }
  } else if (cmd === 'video') {
    if (!hasFfmpeg()) { console.error('ffmpeg is missing. In the workspace folder run: node setup.mjs'); process.exit(1) }
    fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true })
    const opt = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null }
    const silent = process.argv.includes('--silent')
    const until = opt('--until') ? Math.min(DUR, Number(opt('--until'))) : DUR
    const voice = !silent && fs.existsSync(path.join(ROOT, 'voice/voice.mp3')) ? path.join(ROOT, 'voice/voice.mp3') : null
    const music = !silent && story.music && fs.existsSync(path.resolve(ROOT, story.music)) ? path.resolve(ROOT, story.music) : null
    // 1. the sound under the picture: the soundtrack made in code (voice + score or the person's music), or the voice and music as they are
    let base = null
    if (!silent) {
      // Music-only mode: loop the project's background track; do not generate speech, score, ambience or SFX.
      if (!voice && music) {
        const b = path.join(ROOT, 'out', 'base.wav'), mv = story.musicVolume ?? 0.65
        const fadeStart = Math.max(0, until - 1.5)
        const af = `volume=${mv},afade=t=in:st=0:d=0.5,afade=t=out:st=${fadeStart.toFixed(3)}:d=1.5`
        if (spawnSync(FF, ['-v', 'error', '-y', '-stream_loop', '-1', '-i', music, '-t', until.toFixed(3), '-af', af, '-ar', '44100', '-ac', '2', '-c:a', 'pcm_s16le', b]).status === 0) base = b
      } else {
        try { base = await (await import('./audio/soundtrack.mjs')).soundtrack(ROOT, story) } catch (e) { console.error('soundtrack failed, using the voice alone:', e.message) }
        if (!base && (voice || music)) {
          const mv = story.musicVolume ?? (voice ? 0.15 : 0.8), b = path.join(ROOT, 'out', 'base.wav'), a = []
          if (voice) a.push('-i', voice); if (music) a.push('-stream_loop', '-1', '-i', music)
          const f = voice && music ? `[1:a]volume=${mv}[m];[0:a][m]amix=inputs=2:duration=first:normalize=0[a]` : voice ? '[0:a]anull[a]' : `[0:a]volume=${mv}[a]`
          if (spawnSync(FF, ['-v', 'error', '-y', ...a, '-filter_complex', f, '-map', '[a]', '-t', until.toFixed(3), b]).status === 0) base = b
        }
      }
    }
    // 2. the picture, rendered silent; the directing helpers log what appears on screen as it goes (for the sound effects)
    const outFile = opt('--out') ? path.resolve(opt('--out')) : path.join(ROOT, 'out', 'video.mp4')
    const partFile = outFile.replace(/\.mp4$/, '') + '.part.mp4', pictureFile = outFile.replace(/\.mp4$/, '') + '.picture.mp4'
    const args = ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-t', until.toFixed(3), '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', '-color_range', 'tv', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', pictureFile]
    const N = Math.round(until * FPS), clips = [], events = []
    // 1b. the fast check pass: every frame's safety checks without drawing anything (seconds, not minutes). A problem
    // stops here, before the long render.
    { const t0 = Date.now(); let bad = []; console.log('checking every frame before drawing (nothing is drawn yet; usually under 2 minutes)...')
      for (let n0 = 0; n0 < N; n0 += 300) { bad = bad.concat(await page.evaluate((a, b) => window.checkFrames(a, b), n0, Math.min(N, n0 + 300))); process.stdout.write(`\rchecking ${Math.round((Math.min(N, n0 + 300) / N) * 100)}%`) }
      for (const [n, issues] of bad) { const b = BEATS.filter((x) => x.start <= n / FPS + 1e-6).pop(); clips.push({ t: n / FPS, beat: (b?.index ?? 0) + 1, issues }) }
      if (!bad.length) console.log(`\rchecked ${N} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s: clean`) }
    // 2b. the picture in 10-second pieces (out/.pieces). A render that was stopped (the computer slept, the session
    // restarted, the agent ran out of time) carries on from the last finished piece when the same command runs again;
    // any change to the story, the voice timing, the scenes or the engine starts it afresh.
    // 2a. how long will it take on this computer? Three frames from across the video are timed before the long render.
    if (!clips.length) { let ms = 0; for (const u of [0.2, 0.5, 0.8]) { const n = Math.floor(u * N); await frame(n / FPS); const a = Date.now(); await frame((n + 1) / FPS); ms += Date.now() - a }   /* the first frame of a place loads everything onto the graphics card (many times slower on a weak one): time the next one */
      const mins = (ms / 3) * N * 1.15 / 60000 + 0.5,   /* a margin for heavier scenes, plus the sound mix at the end */ eta = mins < 1.5 ? 'about a minute' : mins < 90 ? `about ${Math.round(mins)} minutes` : `about ${(mins / 60).toFixed(1)} hours`
      console.log(`ESTIMATE: ${eta} from now to finish this ${until.toFixed(0)} s video on this computer (${ms < 3000 ? (3000 / ms).toFixed(1) + ' frames a second' : (ms / 3000).toFixed(1) + ' s a frame'}${softGL ? ', no graphics card' : ''}).${mins > 25 && !draftFps ? ' For a quick look first: node render.mjs video --draft (half the frames, half the time).' : ''}`) }
    const skip = clips.length > 0, SEG = Math.max(1, Math.round(10 * FPS)), segDir = path.join(ROOT, 'out', '.pieces'), segs = []
    let code = skip ? 1 : 0
    if (!skip) {
      const { createHash } = await import('node:crypto'), h = createHash('sha1')
      const walk = (d) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : /\.(js|mjs|json)$/.test(e.name) ? [path.join(d, e.name)] : []) : []
      for (const f of [path.join(ROOT, 'story.json'), path.join(ROOT, 'voice/timing.json'), path.join(ROOT, 'voice/mouth.json'), path.join(ROOT, 'engine.js'), ...walk(path.join(ROOT, 'scenes')), ...walk(path.join(ROOT, 'lib'))].sort()) if (fs.existsSync(f)) h.update(f).update(fs.readFileSync(f))
      const print = h.update(`${RES}:${LITE}:${FPS}:${N}:${page.viewport()?.width ?? 0}`).digest('hex'), stamp = path.join(segDir, 'print.txt')
      if (!fs.existsSync(stamp) || fs.readFileSync(stamp, 'utf8') !== print) { fs.rmSync(segDir, { recursive: true, force: true }); fs.mkdirSync(segDir, { recursive: true }); fs.writeFileSync(stamp, print) }
      const t0 = Date.now(); let drawn = 0, kept = 0, lastTick = 0
      for (let n0 = 0, i = 0; n0 < N && code === 0; n0 += SEG, i++) {
        const n1 = Math.min(N, n0 + SEG), seg = path.join(segDir, `piece-${String(i).padStart(4, '0')}.mp4`), evf = seg.replace(/\.mp4$/, '.json'); segs.push(seg)
        if (fs.existsSync(seg) && fs.existsSync(evf)) { events.push(...JSON.parse(fs.readFileSync(evf, 'utf8'))); kept += n1 - n0; continue }
        if (kept && !drawn) console.log(`\rcarrying on from ${(n0 / FPS).toFixed(0)}s (the earlier part is already drawn)        `)
        const sa = args.slice(0, -1).filter((x, k, A) => x !== '-t' && A[k - 1] !== '-t'), ff = spawn(FF, [...sa, seg + '.tmp.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] }), evs = []
        for (let n = n0; n < n1; n++) {
          const buf = Buffer.from(await frame(n / FPS), 'base64')
          const [issues, ev] = await page.evaluate(() => [window.FK_ISSUES ?? [], window.FK_EVENTS ?? []])
          if (issues.length) { const b = BEATS.filter((x) => x.start <= n / FPS + 1e-6).pop(); clips.push({ t: n / FPS, beat: (b?.index ?? 0) + 1, issues }) }
          evs.push(...ev)
          if (!ff.stdin.write(buf)) await once(ff.stdin, 'drain')
          drawn++
          if (n % FPS === 0) { const now = Date.now(), recent = lastTick ? (now - lastTick) / FPS : 0; lastTick = now; const left = Math.max((now - t0) / drawn, recent) * (N - kept - drawn) * 1.15 / 60000;   /* the slower of the average and the last second's pace, plus a margin: later scenes are often heavier */ process.stdout.write(`\rrendering ${Math.round((n / N) * 100)}%  (${(n / FPS).toFixed(0)}s of ${DUR.toFixed(0)}s${drawn > FPS * 2 ? `, about ${left < 1 ? 'under a minute' : Math.round(left) + ' min'} left` : ''})   `) }
        }
        ff.stdin.end(); const [c] = await once(ff, 'close'); code = c
        if (c === 0 && !clips.length) { fs.renameSync(seg + '.tmp.mp4', seg); fs.writeFileSync(evf, JSON.stringify(evs)) } else fs.rmSync(seg + '.tmp.mp4', { force: true })
        events.push(...evs)
        if (clips.length) break
      }
      if (code === 0 && !clips.length) {   // join the pieces (no re-encode)
        const list = path.join(segDir, 'list.txt'); fs.writeFileSync(list, segs.map((f) => `file '${f.replace(/\\/g, '/').replace(/'/g, "'\\''")}'`).join('\n'))
        code = spawnSync(FF, ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-t', until.toFixed(3), pictureFile]).status ?? 1
      }
    }
    // collisions block the video: nothing may pass through anything. Group frames with the same problems.
    if (clips.length) {
      fs.rmSync(pictureFile, { force: true })
      console.log(`\nREFUSED: ${clips.length} frame(s) have parts passing through each other or the floor. Fix them, check with stills, render again.`)
      let last = ''
      for (const c of clips) { const k = c.beat + c.issues.join('|'); if (k !== last) console.log(`CLIP at ${c.t.toFixed(2)}s (beat ${c.beat}): ${c.issues.join('; ')}`); last = k }
      process.exitCode = 1
    } else if (code === 0) {
      // 3. the sound effects (one per thing that appears, out/sfx-plan.json), mixed onto the soundtrack, then picture + sound
      let audio = base, sfxCount = 0
      if (base && story.sfx !== false) {
        try {
          const { planSfx, savePlan } = await import('./audio/sfx-plan.mjs'), { mixSfx } = await import('./audio/sfx-mix.mjs')
          const plan = planSfx(events.filter((e) => e.at <= until)); savePlan(ROOT, plan); sfxCount = plan.length
          audio = mixSfx(base, voice, plan, path.join(ROOT, 'out', 'final.wav')); console.log(`\nsfx: ${plan.length} sounds (out/sfx-plan.json)`)
        } catch (e) { console.error('\nsfx skipped:', e.message) }
      }
      const mux = audio ? ['-i', pictureFile, '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest'] : ['-i', pictureFile, '-c', 'copy']
      const m = spawnSync(FF, ['-v', 'error', '-y', ...mux, '-movflags', '+faststart', partFile])
      fs.rmSync(pictureFile, { force: true })
      if (m.status === 0) {
        fs.renameSync(partFile, outFile); fs.rmSync(segDir, { recursive: true, force: true })
        const timingPath = path.join(ROOT, 'voice/timing.json')
        const timing = fs.existsSync(timingPath) ? JSON.parse(fs.readFileSync(timingPath, 'utf8')) : null
        const qc = {
          duration: Number(until.toFixed(3)), fps: FPS, frames: N, beats: BEATS.length,
          shots: events.filter((e) => e.type === 'cam').length || BEATS.length,
          clipCount: clips.length, sfxCount, res: RES || 1080, lite: LITE, draft: Boolean(draftFps),
          voice: timing ? { provider: timing.provider ?? null, duration: timing.duration ?? null, lines: timing.lines?.length ?? 0 } : null,
        }
        fs.writeFileSync(path.join(ROOT, 'out', 'qc-report.json'), JSON.stringify(qc, null, 2))
        if (until >= DUR - 0.01) addHistory(story, built, usedModels, ROOT)
        console.log(`\rDone: ${path.relative(ROOT, outFile)} (${until.toFixed(1)}s)            \nThe video is here: ${outFile}`)
      } else console.log('\nmuxing failed: ' + (m.stderr?.toString().slice(-300) ?? ''))
    }
    else console.log(`\nffmpeg failed (${code})`)
  }
  await browser.close()
  server.close()
}
