# Design log

## Where we are
**Slice 0.1 (30 Dec 2026):** free flight over the Hudson in a dusk squall with the real skyline. Its one job is to find out whether the controls feel right on a phone.

## Decided
| # | Decision | Why |
|---|---|---|
| 1 | Three.js, custom shaders, Vite, GitHub Pages | Owner's brief |
| 2 | New York first, in depth | Owner's brief |
| 3 | Finger-drag steering, never tilt; plane levels out on release; auto throttle; one boost button | Owner's brief |
| 4 | Two automatic tiers: Ultra (60 fps) and Mobile (30+ fps) | Owner's brief |
| 5 | No plane-into-building impacts, no tower collapses, nothing that echoes 9/11 | Owner's hard rule |
| 6 | Storms, planes and cities are separate data modules | Owner's brief; allows later growth without a rewrite |

## Working choices (made to build the slice; change any of them)
| Choice | Reason |
|---|---|
| Real building, pier, street and terrain data (Overture/OpenStreetMap), both sides of the river | A real skyline beats an invented one, and it already covers setbacks and spires |
| City guard: near buildings the plane climbs over or turns away by itself | Makes rule 5 impossible to break, rather than a crash screen |
| Plane is a four-engine turboprop in the spirit of real hurricane hunters, own livery | Authentic, and does not read as an airliner |
| Drag up = climb | Most natural for a casual player; a pilot-style invert can be a setting |
| The joystick base follows the thumb | Reversing direction is instant, and the thumb never runs out of room |
| Held upright, the game draws itself sideways | Works even with the iPhone's rotation lock on |
| Dusk with a pale gap under the cloud to the west | Gives the storm depth and lets city lights carry the scene |
| Lightning favours the Empire State Building, One WTC and Hudson Yards | True to life, and a great shot. Strikes only: no damage to towers |
| Resolution scales itself to hold frame rate | Phones heat up and slow down |

## Proposed, not decided
- **The city goes dark as you near the core.** Blackouts spread block by block, so the lights are your distance gauge and the HUD can stay almost empty.
- **The eye is the reward.** Noise drops out, light breaks through, you get about 30 seconds of calm to drop the probe, then must go back through the far eyewall.
- **Damage changes how the plane flies and sounds**, instead of a health bar: a dead engine pulls to one side, ice makes it heavy, a cracked windshield spreads.
- **Chase-crew radio** as the only story voice.
- **Automatic replay clip** of the best ten seconds, framed like storm-chaser footage.
- **Pushback, storm order:** finish the hurricane before starting a second storm. Five half-real storms would be weaker than one great one.
- **Pushback, damage:** build it as a zone around the plane rather than citywide, or phones will not hold 30 fps.
- **Pushback, dust storm:** real haboobs do not hit New York. Hold it for a Phoenix map.

## Open questions
1. How should the plane feel: heavy research aircraft, or quick and agile?
2. What should failure be: limp home damaged, or lose the plane and restart?
3. How long is one run: about 3 minutes, or 8 to 10?
4. Dust storm: hold for a desert city, or stylise it for New York?

## Known gaps in slice 0.1
- Frame rate on a real iPhone is unmeasured.
- No storm core, probe, damage, bridges, trees, cars or streets yet.
- Facades are procedural; windows shimmer slightly at distance.
- River waves are shading only, so the surface looks flat very low down.
- The plane model is simple and needs a proper detail pass.
