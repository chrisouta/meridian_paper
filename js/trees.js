// Where every tree and plant of the Paper museum stands: [x, y, z, turn, size]. greenery.js plants them, the scene builder makes the trunks solid.
export const rnd = s => { let a = s * 7919 + 13; return () => (a = (a * 16807) % 2147483647) / 2147483647; };
export function planting() { const r = rnd(11), oak = [], oak2 = []; for (const s of [-1, 1]) for (const [x, z, k] of [[14.5, 77, .9], [21.5, 72.5, 1.02], [33.5, 44, 1.15], [41, 51, 1.25], [34.5, 59, 1.1], [47, 63, 1.3], [36, 73, 1.18], [50, 78, 1.2], [55, 47, 1.2], [58, 58, 1.15]]) (r() > .5 ? oak : oak2).push([s * (x + r() * .8), -1.6, z + r() * .8, r() * 6.28, k]);
  return [['oak', 'P', oak], ['oak2', 'P', oak2], ['cedar', 'P', [[57, -1.6, 30, 1, 1.0], [-57, -1.6, 30, 2, 1.05]]], ['pachira', 'P', POTS.map(([x, z], i) => [x, .72, z, i * 1.7, 1.2])], ['pine', 'PL', [[9.6, .1, -46.4, 1.2, .52]]], ['fern', 'PL', FERN.map(([x, z], i) => [x, .12, z, i * 2.3, .85 + r() * .4])], ['shrub', 'PL', [[4.2, .1, -39.0, .4, .62], [7.6, .1, -38.7, 2.2, .7], [10.8, .1, -39.1, 4, .62]]]]; }
export const POTS = [[-9.3, 23.6], [-6.9, 23.6], [6.9, 23.6], [9.3, 23.6]];
const FERN = [[-6.4, -39.2], [-5.4, -38.1], [-4.3, -39.5], [-3.3, -38.3], [7.4, -47.4], [11.3, -45.4], [7.6, -45.3], [5.9, -38.0], [9.3, -39.8]];
// how thick a trunk is where people walk, for size 1
export const TRUNK = { oak: .24, oak2: .24, cedar: .35, pine: .2 };
