# Design log

## Where we are
Six storms and ten mission types, playable on phone and laptop. PROGRESS.md has the running log and the exact next step.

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

## Calls made overnight (30 Dec 2026, "don't ask me anything")
| Call | Why |
|---|---|
| Storm first, then mission, then fly: two taps | Every storm can host several missions without a wall of buttons |
| Missions are flying problems, never new buttons | One thumb plus boost is the whole control scheme |
| **Ride the surge**: hold station on the crest of a 30 m surge from the harbor to the bridge | Boost finally has a job: the wave accelerates and you have to keep up |
| **Mayday**: six drifting crews fire red flares; low, close passes drop a raft | Gives a reason to fly low in the dark, and a human stake |
| **Intercept**: plant pods ahead of the tornado; three have to go up the funnel | You must predict it, not chase it |
| **Into the core** stays, one version per storm | The flagship run |
| Grade S to D from the job (70), airframe (20) and style (10); best kept on the device only | Replay value with no accounts or leaderboards |
| Style callouts: skimming waves, close strikes, flat out through the wall | Rewards nerve. Never rewards flying near buildings |
| Surge is 30 m and runs at plane speed in its mission | Not physical. A real surge is a few metres and slow. Chosen for spectacle, only in that mission |
| Tornado runs 27 m/s, on a fixed track with wobble, and leaves a permanent scar | Damage needs memory or it heals behind the storm |
| Tornado strips facades, windows, cranes, tanks and trees. No building falls | Hard rule 1 |
| City guard rebuilt: it plans only turns the plane can really fly, with a wide margin for planning and a tighter one enforced | The old one could yank the plane up at 640 m/s. Now 75 m/s at worst in the same test |
| Hurricane eye is 1.75 km across, far smaller than life | Keeps a run near three minutes |
| Failure is "Signal lost" and static, never a shown crash | Tone, and hard rule 1 |
| Dust storm will be built, stylised for New York | It is in the owner's build order, which settles the earlier pushback |
| Blizzard adds icing: ice builds on the wings, frosts the lens and drags the plane down. A burst of boost shakes it off | A new reason to use the one button, and it needs no explaining |
| **Lead them out**: find a lost rescue helicopter in the whiteout and lead it to a pad on Governors Island. It loses you if you run ahead | A mission about flying gently, the opposite of the others |
| **Skim the wall**: run the face of the dust wall, close enough to scan, without being swallowed | The best view in the game is also the job |
| **Strike hunter**: charge glows blue before each strike; be close when it goes, not under it | Turns lightning from decoration into the target |
| No Mayday in the dust storm | Once the wall lands nobody can see the crews. It was luck, not skill |
| Dust wall is about a mile high, and the derecho fires far more lightning than life | Spectacle first. The shapes follow real photos |
| Missions open with a sweep round the nose; menu and debrief use rotating film shots. Steering works from the first frame | The plane and the storm deserve to be seen from somewhere other than behind |
| City lights dim in the daylight storms; walls get real masonry and glass types | Even glitter on every tower was the most fake thing on screen |
| If a phone still struggles at the lowest resolution, city distance and cloud detail step down, then come back | Real frame rate is unknown, so the game has to find its own level |
| Every real street is drawn, with traffic as moving lights that thins out and stalls as damage rises | Makes the city look inhabited, and gives another distance gauge to the core |
| Sound plays even in the iPhone's silent mode, with a Sound on/off button on the menus (M on a laptop) | Half the storm is sound, and most phones live in silent mode. The button is the way to keep it quiet |
| The end screen splits the score into mission, airframe and style | The owner asked how scoring works; the game never said |
| Every deploy must pass the flight tests and an emulated-touch run | Milestone 1 shipped with dead phone steering: a menu tap never released the joystick. Fixed the same night |

## Likability pass (30 Dec 2026, owner's second round of feedback)
| Call | Why |
|---|---|
| Turn rate is set by the thumb, not by textbook bank physics. Half stick now turns round in about 8 seconds, was 35 | Owner found it hard to turn. Partial stick was barely turning at all, and boosting made it worse |
| Light aim help toward the target, only while steering | Easier without playing itself. The bot that sits still wins no scored mission |
| Strike hunter puts strikes well off to the side; Intercept needs two pods, not one | Both could be won now and then by flying straight ahead |
| Difficulty comes from weather, flying objects and clocks, not from the controls | Owner wants it easier to fly but still challenging |
| Music is written in code, one key, tempo and tune per storm, with layers that follow the danger | No licences, no downloads, and it reacts to play. Own on/off button |
| Water: sharp wind waves, whitecaps and foam webs on top of the swell | Smooth swell alone looked like plastic |
| **Supercell** over Manhattan in clear air | The one storm where you see the whole city |
| The supercell must stay a wide, dark, flat ceiling. Never a column or pale plume | An early version looked like smoke over Lower Manhattan. Rejected under rule 5. Check this after any change to it |
| **City Dash** (16 rings across three boroughs), **Lights on** (relight eight neighborhoods at night), **Free flight** | Missions that leave the Hudson |
| Weather balloons to collect in every mission: 25 each, 200 for a whole string, a gold one gives 8 seconds of overcharge | Owner asked for collectibles alongside the mission |
| Chains multiply points up to five times and lapse after 7 seconds; near misses pay only while steering | First version went to ten times, and doing nothing outscored flying the mission |
| Big recognisable things in the air: water towers, billboards, trees, empty cabs, containers, hot dog carts, scaffolding | Owner asked for more objects blown around. Cabs are empty; no people are ever shown |
| Surprise events: debris burst, microburst, lightning barrage, waterspouts, a runaway parade pigeon | No two flights the same |
| Reasons to return: 16 landmark postcards, seven paint jobs, a daily storm with a twist and a streak, "Challenge a friend" links | All kept on the device. The link holds only storm, mission and score, nothing about the player |
| Random debris hits you cannot see are cut by more than half; the objects you can see and dodge do the damage | Half the hurricane's damage was luck. Losing should feel like your fault |
| One World Trade is not a postcard | Rule 5: nothing should pay a player to fly at it |
| Hurricane core run follows the river low until the last stretch | It used to climb into gray cloud and lose the skyline |

## Proposed, not decided
- **Automatic replay clip** of the best ten seconds, framed like storm-chaser footage.

## Open questions for the owner
1. Does the plane turn the way you want now?
2. What frame rate does the bottom-left readout show in the hurricane and near the tornado?
3. Which mission do you replay, and which do you skip?
4. Is the music right: tune, energy, volume against the storm?

## Known gaps
- Frame rate on a real phone or laptop has never been measured. The new objects and water add to the load.
- The music has been measured (levels, balance) but never listened to by a person.
- Streets have lanes and traffic lights in motion but no crossings; cars seen from very low are only lamps and a few parked bodies.
- Low-rise blocks in New Jersey are simple boxes.
