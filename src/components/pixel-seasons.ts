// Seasonal scenes for PixelField. Everything stays abstract: dithered blob
// regions in seasonal colors, with occasional accent pixels, plus particles.
//
// Colors are referenced by single-character keys, defined per scene as
// [light theme, dark theme].

// x is a fraction of the width; top/bottom and r are pixels, so the scene does
// not grow or shrink with the column.
export type Blob = { x: number; r: number } & ({ top: number } | { bottom: number });

export type Region = {
  blobs: Blob[];
  keys: string; // 3 keys, faint to strong
  accents?: string; // keys sprinkled into the strongest cells
  accentRate?: number; // share of strongest cells that become accents
};

export type Particles = {
  count: number;
  vx: number; // cells per second, + is right
  vy: number; // cells per second, + is down
  sway: number; // side-to-side amplitude in cells
  keys: string; // picked per particle
};

export type Scene = {
  colors: Record<string, [light: string, dark: string]>;
  regions: Region[]; // drawn in order; the first one also reacts to the cursor
  water?: string; // 3 keys, shallow to deep, for a wavy band at the bottom; 'f' is foam
  rays?: string; // key for sun rays from the top-right corner
  shade?: string; // key for darkness creeping in from the edges
  particles: Particles[];
};

// Ground blobs shared by all seasons, anchored to the bottom edge.
const GROUND: Blob[] = [
  { x: 0.9, bottom: 55, r: 260 },
  { x: 0.1, bottom: 0, r: 200 },
  { x: 0.55, bottom: 200, r: 115 },
];

// A band along the top edge, reaching about 70px down (the columns have 96px top padding),
// with a larger patch in the right corner.
const TOP: Blob[] = [
  ...[0, 1, 2, 3, 4, 5, 6].map(i => ({ x: i / 6, top: 0, r: 95 })),
  { x: 1, top: 14, r: 140 },
];

export const SCENES: Record<string, Scene> = {
  winter: {
    colors: {
      i: ['#cfdcee', '#2a3a52'], // ice
      I: ['#b4c8e4', '#3b5272'],
      W: ['#ffffff', '#c9dcf2'],
      e: ['#a9c7b2', '#22382b'], // fir
      g: ['#4f8a62', '#2f5e40'],
      G: ['#1f4a30', '#3f8a5a'],
      r: ['#c0392b', '#e05a4a'], // ornaments
      y: ['#e0a800', '#f2cb40'],
      b: ['#345f97', '#6d94cf'],
      n: ['#7a4e2d', '#9a6a40'], // pinecones
      S: ['#ffffff', '#e8f0fa'], // snow
    },
    regions: [
      { blobs: GROUND, keys: 'iIW' },
      { blobs: TOP, keys: 'egG', accents: 'rybn', accentRate: 0.14 },
    ],
    particles: [{ count: 45, vx: 0, vy: 1.2, sway: 0.6, keys: 'S' }],
  },

  spring: {
    colors: {
      l: ['#b9d9b0', '#2c4a33'], // meadow
      L: ['#7fb36f', '#3f6b47'],
      D: ['#3f7d3a', '#5f9a5a'],
      q: ['#f8d5df', '#4a2a36'], // blossom
      P: ['#f4b0c5', '#a85a78'],
      p: ['#e57a9c', '#e07a9a'],
      b: ['#6b4a32', '#8a6446'], // branch
      w: ['#ffffff', '#fde7ee'],
      y: ['#e8c340', '#f2cb40'], // pollen
    },
    regions: [
      { blobs: GROUND, keys: 'lLD' },
      { blobs: TOP, keys: 'qPp', accents: 'bbw', accentRate: 0.12 },
    ],
    particles: [
      { count: 22, vx: -0.4, vy: 0.9, sway: 1.4, keys: 'pP' }, // petals fall
      { count: 16, vx: 0.3, vy: -0.4, sway: 0.8, keys: 'y' }, // pollen drifts up
    ],
  },

  summer: {
    colors: {
      s: ['#efdca6', '#3a4a40'], // sand and trees
      g: ['#9cc98a', '#3d6b40'],
      G: ['#4f9a55', '#5aa860'],
      a: ['#7fc4e0', '#1f5a7a'], // ocean
      A: ['#3a8fc4', '#2a7aa8'],
      d: ['#1f5f99', '#3a95c8'],
      f: ['#ffffff', '#d8f0ff'], // foam
      R: ['#fbe9a8', '#2f3d3a'], // rays
      Y: ['#fff3b0', '#8a7a3a'], // sun glow
      y: ['#f2cb40', '#f2cb40'],
      h: ['#f3dc8c', '#8a7a3a'], // heat shimmer
    },
    regions: [
      { blobs: GROUND, keys: 'sgG' },
      { blobs: TOP, keys: 'RYy' },
    ],
    water: 'aAd',
    rays: 'R',
    particles: [{ count: 20, vx: 0, vy: -1.4, sway: 0.5, keys: 'h' }],
  },

  autumn: {
    colors: {
      o: ['#e8a05a', '#5a3018'], // leaf piles
      O: ['#c8642a', '#8a4a1e'],
      n: ['#7a4a2a', '#b8642a'],
      r: ['#b8402a', '#c85a3a'], // red leaves
      y: ['#f2cb40', '#f2cb40'], // glowing pumpkin pixels
      u: ['#dcc3aa', '#1c120b'], // darkness, faint to strong
      U: ['#a07e64', '#140c07'],
      K: ['#5a3a2a', '#0a0604'],
    },
    regions: [
      { blobs: GROUND, keys: 'oOn', accents: 'y', accentRate: 0.06 },
      { blobs: TOP, keys: 'uUK', accents: 'y', accentRate: 0.03 }, // darkness from the top, with glowing eyes
    ],
    shade: 'K',
    particles: [{ count: 30, vx: -0.5, vy: 1.8, sway: 1.5, keys: 'oOrn' }],
  },
};
