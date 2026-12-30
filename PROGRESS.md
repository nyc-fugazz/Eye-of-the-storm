# Progress

**Pick up here:** see "Next" at the bottom. Read CLAUDE.md, DESIGN.md and REFERENCE.md first.

Frame rates in `reviews/` come from a software renderer in the build machine. They compare builds; they are not phone or laptop speeds. The real number is the readout at the bottom left of the game.

## Log
### 30 Dec 2026, milestone 1: hurricane
- Hurricane module: rain bands, eyewall, open eye with sunlit walls, surge front up the harbor, 12 m swell, streets that flood at their real elevation.
- City: district blackouts, blown windows, peeled facades, water tanks, cranes, 30,000 trees, 16,000 cars that float, bridges, ships, the Statue.
- Mission: reach the eye, drop the probe (slow-motion shot), get out. Engines fail, glass cracks, radio calls, debrief.
- Plane rebuilt with panel lines, wet paint, landing beams, St. Elmo's fire.
- Scores (own judgement): realism 7, storm drama 8, ease of flying 7 (untested on a real thumb), performance unknown on device.
- Looks fake: mid-distance facades, near-flat rooftops, plain streets, low-rise New Jersey blocks.

### 30 Dec 2026, milestone 2: missions and the tornado
- **Fixed: phone steering was dead in milestone 1.** Tapping a menu card grabbed the joystick and never let go. The deploy now refuses to publish unless an emulated-touch run passes.
- Missions: Ride the surge, Mayday, Intercept, plus grades, style callouts and personal bests.
- Tornado: moving wedge on a real track, wall cloud, debris in orbit, damage scar, pods that spiral up the funnel.
- City guard no longer jolts the plane. Water foam no longer shows a repeating weave. Four ships that were sitting on land are back in the river.
- Bot results, skilled then hands-off: hurricane core A / not finished, surge A / D, mayday B / D; tornado intercept S / D, core A / not finished, mayday A / D.
- Scores (own judgement): realism 7.5, storm drama 9, ease of flying 7 (untested on a real thumb), performance unknown on device.
- Looks fake: mid-distance facades and streets, New Jersey low-rise, far horizon edge of the water behind the city.

### 30 Dec 2026, milestone 3: blizzard, dust storm, derecho
- All five storms fly, each with its own signature mission. Pack ice, icing, thundersnow, a rescue helicopter with a searchlight, a mile-high dust wall, a layered shelf cloud, charge columns before strikes.
- Fixed: flares and strobes vanished when only sky was behind them; far cloud showed through thick snow as dark "mountains"; dust shadows went black.
- Bot results, skilled then hands-off: blizzard escort B / D, core A / D, mayday S / D; dust skim S / D, core B / D; derecho strikes S / D, core A / D, mayday B / D.
- Scores (own judgement): realism 8, storm drama 9, ease of flying 7 (untested on a real thumb), performance unknown on device. Phone scenes draw 540k to 750k triangles in these storms.
- Looks fake: buildings up close and in the middle distance, plain streets, dust interior still a bit flat.

### 30 Dec 2026, milestone 4: the city and the camera
- Facades rebuilt: brick, limestone, white brick and four kinds of glass, piers, cornices, lights grouped by floor. Rooftops have plant and shadows.
- Film camera for mission openings, menu and debrief. It exposed upside-down lettering on the plane and a seam in the dust sky; both fixed.
- Performance has a second stage once resolution bottoms out (tests/quality.test.js, simulated frame times only).
- Bot check of all 14 storm and mission pairs: a skilled bot wins every one, a hands-off plane wins none. Dust core was too hard after its core moved; wear eased, then 4 wins in 4.
- Scores (own judgement): realism 8.5, storm drama 9, ease of flying 7 (untested on a real thumb), performance unknown on device.
- Looks fake: streets, New Jersey low-rise blocks, dust interior a bit flat, a dark patch in hurricane cloud during close lightning.

### 30 Dec 2026, milestone 5: streets
- All 1,931 km of real streets in the map area: wet asphalt, lane paint, lamplight and moving traffic (`tools/bake_roads.py`, `src/render/roads.js`, 212 KB).
- The tornado leaves a visible strip of rubble: torn-out road, stopped traffic, gutted blocks.
- Fixed: a small black square in the sky, caused by a broken number from tiny roof fragments. All world shaders now end in `safe()`.
- Scores (own judgement): realism 9, storm drama 9, ease of flying 7 (untested on a real thumb), performance unknown on device.
- Looks fake: New Jersey low-rise blocks, dust interior a bit flat, a dark patch in hurricane cloud (hurricane `streets` scene).

### 30 Dec 2026, sound and score fixes (owner's first feedback)
- Owner heard no sound. Fixed the likely causes: iPhone silent mode muting web audio, sound only being unlocked by one kind of tap, and a mix too low-pitched for phone speakers (that range is now 6 to 10 dB louder). Not confirmed on a real iPhone yet.
- Sound on/off button, limiter, propeller rasp. The touch test now checks sound starts, mutes, and comes back after an interruption.
- End screen shows the score split.

### 30 Dec 2026, milestone 6: likability pass (owner's second feedback)
- Controls: turning rebuilt, smaller stick, light aim help. Music: adaptive score per storm. Water: wind chop, whitecaps, foam.
- New: supercell, City Dash, Lights on, Free flight, balloons, chains, flying objects, surprise events, postcards, hangar, daily storm, dares, pause.
- Bot flights: every scored mission is winnable, none is won by sitting still. Damage was eased about 20 percent to get the hurricane core back to winnable.
- Unchecked on real hardware: frame rate, and how the music sounds.

## Next (pick up here)
1. Read the owner's answers to the questions in DESIGN.md. Phone frame rate comes first: if it is under 30, cut flying objects and wave count on Mobile before adding anything.
2. Tune the music from what the owner hears.
3. The dark patch in hurricane cloud, thin rings on the surge wave at low angles, New Jersey rooftops.
4. Automatic replay of the best moment, using `src/core/cine.js`.
