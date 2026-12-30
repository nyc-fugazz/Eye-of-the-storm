// Mission registry. A mission is one flying problem: it says where to go, when you are doing it right, and how well you did.
//   fits(storm)      can this storm host it?
//   start(m)         set up state on the running mission `m`; may return a start position
//   step(m, dt)      runs every frame in flight
//   target(m)        { x, y, z, label, dist } for the on-screen marker, or null
//   meter(m)         { text, v 0..1, hot } for the bar at the top, or null
//   score(m)         0..1, how well the job itself went
//   end(m)           optional tidy-up when the flight is over or replaced
//   stats(m), debrief(m, won)   what the debrief says
import core from './core.js';
import surge from './surge.js';
import mayday from './mayday.js';
import intercept from './intercept.js';
import escort from './escort.js';
import skim from './skim.js';
import strikes from './strikes.js';
import tour from './tour.js';
import lights from './lights.js';
import free from './free.js';
export const MISSIONS = [tour, lights, intercept, skim, strikes, escort, core, surge, mayday, free];
export const missionsFor = (storm) => MISSIONS.filter((j) => j.fits(storm));
