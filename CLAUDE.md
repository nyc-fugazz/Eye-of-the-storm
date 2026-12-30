# Eye of the Storm: read this first

A hyper-realistic 3D storm-flying game in the browser (Three.js with custom shaders, Vite), playable on a phone and a laptop, published to GitHub Pages at https://nyc-fugazz.github.io/Eye-of-the-storm/

Read DESIGN.md next. It holds every decision, open question and known gap.

## Working with the owner
- They are on a phone only, with no computer. Handle everything technical. When they must do something on GitHub, say exactly what to tap.
- Be a design partner: ask a few sharp questions at a time, propose ideas they have not thought of, push back when something will hurt the game, and record every decision in DESIGN.md.
- **"Go work overnight" was given on 30 Dec 2026.** Do not ask the owner anything. Make the call, log it in DESIGN.md, keep going.
- This repo is public (free GitHub Pages needs that). Never commit personal, employer or client information.

## The overnight loop
1. Read CLAUDE.md, DESIGN.md, PROGRESS.md and REFERENCE.md.
2. Pick the single highest-impact improvement and build it.
3. `node tools/review.mjs`: runs the game in a laptop viewport and an iPhone landscape viewport, saves screenshots and frame rates to `reviews/<timestamp>/`.
4. Critique the screenshots harshly against real storm photos and footage (what makes them look real lives in REFERENCE.md). Score realism, storm drama, ease of flying and performance 1 to 10, list what looks fake, fix the worst first.
5. Commit after every working step. Never leave the game broken; if something breaks, revert. Push `main` and run `npm run deploy` after each milestone so the live link updates.
6. Update PROGRESS.md with what changed, scores and next steps, then keep going. It must always say exactly where to pick up.

Build order: flight feel and the plane, hurricane, NYC and storm damage, tornado, blizzard, dust storm, derecho, then endless polish.

## The vision
- Fly a storm-research plane through extreme weather over New York City. One city built in real depth first; more cities and planes later.
- Storm types, each its own module: hurricane (flagship: rain bands, eyewall, calm eye), tornado supercell, blizzard/nor'easter, dust storm, derecho.
- Simple loop: reach the core, drop a probe, get out. The plane takes damage.
- Super realistic: AAA trailer crossed with real storm-chaser footage. Volumetric clouds, real rain, lightning inside clouds, huge scale.
- Real storm damage that worsens near the core: windows blowing out, signs and facades ripping off, water towers toppling, cranes folding, trees snapping, transformer flashes, blackouts, storm surge flooding streets and lifting cars, flying debris.
- Dead simple controls. Phone: one thumb on a floating joystick, let go and the plane levels out, auto throttle, one boost button, landscape. Laptop: mouse or arrows, space to boost.
- Two automatic quality tiers: Ultra on laptop at 60 fps, Mobile at 30+ fps on a recent iPhone.
- No leaderboards, accounts or multiplayer yet. Planes, storms and cities stay separate data-driven modules so those can be added without a rewrite.

## Hard rules
1. No plane-into-building impacts, no tower collapses, nothing that echoes 9/11. The city guard in `src/core/flight.js` enforces the first; `npm test` must prove it after any change to flight, planes or city data.
2. Phone steering is by dragging a finger, never by tilting the phone.

## Map of the code
- `src/planes/`, `src/storms/`, `src/cities/`: data modules. A new plane, storm or city is a new file here.
- `src/core/`: flight model (pure maths, tested in Node), input, quality tiers, sound, data loading.
- `src/render/`: `pipeline.js` (frame order, clouds, post), `city.js`, `water.js`, `rain.js`, `lightning.js`, `env.js` (shared weather uniforms).
- `public/data/*.pak`: baked city and noise. Rebuild with `tools/fetch_data.py`, `tools/bake_city.py`, `tools/bake_noise.py`.

World frame: metres, +x east, +z south, y up, origin mid-Hudson off W 44th St. World materials write distance from camera into alpha; additive ones must use `DIST_BLEND` so they do not overwrite it.

## Commands
- `npm install`, `npm run dev`, `npm test`, `npm run build`
- `npm run deploy`: tests, builds, publishes to the `gh-pages` branch. Commit and push `main` too.
- URL switches: `?q=ultra` or `?q=mobile` forces a tier; `?manual` exposes `window.game` and stops the loop, for screenshots.
- Look at screenshots of any visual change before publishing. Headless Chromium renders in software, so it proves looks and logic, never frame rate. Frame rate comes from the readout at the top right on the owner's phone.
