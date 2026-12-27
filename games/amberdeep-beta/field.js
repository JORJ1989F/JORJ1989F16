/* Amberdeep's field book: story captions, next maze, closest goals, a daily task and the cast. */
import { fieldbook } from './lib/fieldbook.js';
import { GOALS, OUTFITS, starsOf } from './source/src/data/goals.js';
import { MAZES } from './source/src/data/mazes.js';
import { MOLES, PLACES } from './source/src/data/rules.js';

const fill = b => ({ stars: {}, best: {}, seen: {}, relics: [0, 0, 0, 0, 0], unlocked: 1, loops: 0, goals: {}, ...b, tot: { dug: 0, crush: 0, dbl: 0, trip: 0, pops: 0, mazes: 0, time: 0, near: 0, beads: 0, chain: 0, perfect: 0, ...(b.tot || {}) } });
const slot = read => (read('amberdeep-beta.settings') || {}).slot || 1;
const seen = k => s => !!(s.seen && s.seen[k]);
const maze = id => MAZES.find(m => m.id === id);

fieldbook({
  id: 'amberdeep-beta', title: 'Hob’s field book', slot,
  load: read => fill(read('amberdeep-beta.book' + slot(read)) || {}),
  onMenu: () => (document.getElementById('ui') || {}).textContent?.trim().length > 0,
  notes: [
    [seen('intro'), 'Grandpa’s drawing', 'Hob follows the map down to find the amber lake, and finds that the garden is already taken.'],
    [seen('nap'), 'A light sleeper', 'Pip was asleep until Hob thumped past. Loud things wake him, and awake he is fast.'],
    [seen('theft'), 'The broken map', 'Somebody else wants that lake badly enough to take Hob’s way to it.'],
    [seen('tea'), 'Tea underground', 'Posy does not want the lake. Posy wants somebody to share a pot with.'],
    [seen('torn'), 'Two halves', 'The map tears. Neither half finds anything alone.'],
    [seen('bone'), 'Truffle’s bone', 'The guard of the fossil shelf is guarding something of his own.'],
    [seen('cold'), 'Why they chase', 'The moles are cold. It was never about the map: they want the warmth of the lake.'],
    [seen('warm'), 'A warm corner', 'Cinder has been walking in Hob’s steps because his tunnels are the warm ones.'],
    [seen('dark'), 'Lantern low', 'Past the amber the light gives out. Posy stays close.'],
    [seen('guide'), 'Old Burdock points', 'The mole who digs straight through everything knows the straight way down.'],
    [seen('lake'), 'The lake', 'There is room on the shore for everybody who was cold.']
  ],
  next: b => {
    const list = MAZES.filter(m => /^[gcfah]\d$/.test(m.id));
    const open = list.find(m => !b.stars[m.id]);
    const out = [];
    if (open) out.push('Next maze: ' + open.name + ' (' + PLACES['gcfah'.indexOf(open.id[0])].name + ').');
    else out.push('All five places are cleared. The night and storm shifts are next.');
    const thin = list.find(m => { const s = b.stars[m.id]; return s && (s.clear || 0) + (s.beads || 0) + (s.double || 0) + (s.clean || 0) < 3; });
    if (thin) out.push('Stars left behind in ' + thin.name + '. Go back for them when a chase there feels easy.');
    const coat = OUTFITS.find(o => !o.relic && o.s > starsOf(b));
    if (coat) out.push((coat.s - starsOf(b)) + ' more stars and Hob can wear the ' + coat.n.toLowerCase() + '.');
    return out;
  },
  goals: b => GOALS.map(g => ({ t: g[1] + ': ' + g[2], need: g[3], have: Math.min(g[3], g[4](b) || 0) })),
  daily: [
    ['Dig 300 cells', b => b.tot.dug, 300], ['Puff 5 moles', b => b.tot.pops, 5], ['Crush two at once, twice', b => b.tot.dbl, 2],
    ['Pick 100 samples', b => b.tot.beads, 100], ['Have 4 near misses', b => b.tot.near, 4]
  ],
  cast: [['Hob.', 'Wants to see the amber lake in his grandpa’s drawing.'], ['Posy.', 'Wants company.'],
    ...Object.values(MOLES).map(m => [m.name + '.', m.habit])]
});
