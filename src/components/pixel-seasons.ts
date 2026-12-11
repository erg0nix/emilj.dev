export type Blob = { r: number } & ({ x: number } | { every: number }) & ({ top: number } | { bottom: number });

export type Region = {
  blobs: Blob[];
  keys: string;
  accents?: string;
  accentRate?: number;
};

export type Particles = {
  count: number;
  vx: number;
  vy: number;
  sway: number;
  keys: string;
};

export type Scene = {
  colors: Record<string, [light: string, dark: string]>;
  regions: Region[];
  water?: string;
  rays?: string;
  shade?: string;
  particles: Particles[];
};

const GROUND: Blob[] = [
  { x: 0.9, bottom: 55, r: 260 },
  { x: 0.1, bottom: 0, r: 200 },
  { x: 0.55, bottom: 200, r: 115 },
];

const TOP: Blob[] = [
  { every: 95, top: 0, r: 95 },
  { x: 1, top: 14, r: 140 },
];

export const SCENES: Record<string, Scene> = {
  winter: {
    colors: {
      i: ['#cfdcee', '#2a3a52'],
      I: ['#b4c8e4', '#3b5272'],
      W: ['#ffffff', '#c9dcf2'],
      e: ['#a9c7b2', '#22382b'],
      g: ['#4f8a62', '#2f5e40'],
      G: ['#1f4a30', '#3f8a5a'],
      r: ['#c0392b', '#e05a4a'],
      y: ['#e0a800', '#f2cb40'],
      b: ['#345f97', '#6d94cf'],
      n: ['#7a4e2d', '#9a6a40'],
      S: ['#ffffff', '#e8f0fa'],
    },
    regions: [
      { blobs: GROUND, keys: 'iIW' },
      { blobs: TOP, keys: 'egG', accents: 'rybn', accentRate: 0.14 },
    ],
    particles: [{ count: 45, vx: 0, vy: 1.2, sway: 0.6, keys: 'S' }],
  },

  spring: {
    colors: {
      l: ['#b9d9b0', '#2c4a33'],
      L: ['#7fb36f', '#3f6b47'],
      D: ['#3f7d3a', '#5f9a5a'],
      q: ['#f8d5df', '#4a2a36'],
      P: ['#f4b0c5', '#a85a78'],
      p: ['#e57a9c', '#e07a9a'],
      b: ['#6b4a32', '#8a6446'],
      w: ['#ffffff', '#fde7ee'],
      y: ['#e8c340', '#f2cb40'],
    },
    regions: [
      { blobs: GROUND, keys: 'lLD' },
      { blobs: TOP, keys: 'qPp', accents: 'bbw', accentRate: 0.12 },
    ],
    particles: [
      { count: 22, vx: -0.4, vy: 0.9, sway: 1.4, keys: 'pP' },
      { count: 16, vx: 0.3, vy: -0.4, sway: 0.8, keys: 'y' },
    ],
  },

  summer: {
    colors: {
      s: ['#efdca6', '#3a4a40'],
      g: ['#9cc98a', '#3d6b40'],
      G: ['#4f9a55', '#5aa860'],
      a: ['#7fc4e0', '#1f5a7a'],
      A: ['#3a8fc4', '#2a7aa8'],
      d: ['#1f5f99', '#3a95c8'],
      f: ['#ffffff', '#d8f0ff'],
      R: ['#fbe9a8', '#2f3d3a'],
      Y: ['#fff3b0', '#8a7a3a'],
      y: ['#f2cb40', '#f2cb40'],
      h: ['#f3dc8c', '#8a7a3a'],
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
      o: ['#e8a05a', '#5a3018'],
      O: ['#c8642a', '#8a4a1e'],
      n: ['#7a4a2a', '#b8642a'],
      r: ['#b8402a', '#c85a3a'],
      y: ['#f2cb40', '#f2cb40'],
      u: ['#dcc3aa', '#1c120b'],
      U: ['#a07e64', '#140c07'],
      K: ['#5a3a2a', '#0a0604'],
    },
    regions: [
      { blobs: GROUND, keys: 'oOn', accents: 'y', accentRate: 0.06 },
      { blobs: TOP, keys: 'uUK', accents: 'y', accentRate: 0.03 },
    ],
    shade: 'K',
    particles: [{ count: 30, vx: -0.5, vy: 1.8, sway: 1.5, keys: 'oOrn' }],
  },
};
