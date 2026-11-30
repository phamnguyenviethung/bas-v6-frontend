import { Avatar, Style } from '@dicebear/core';
import { isAvatarStyle, type LibraryAvatarStyle } from '../config/avatar-catalog';
export type { LibraryAvatarStyle } from '../config/avatar-catalog';
const loaders = {
  'adventurer-neutral': () => import('@dicebear/styles/adventurer-neutral.json'),
  adventurer: () => import('@dicebear/styles/adventurer.json'),
  'avataaars-neutral': () => import('@dicebear/styles/avataaars-neutral.json'),
  avataaars: () => import('@dicebear/styles/avataaars.json'),
  'big-ears-neutral': () => import('@dicebear/styles/big-ears-neutral.json'),
  'big-ears': () => import('@dicebear/styles/big-ears.json'),
  'big-smile': () => import('@dicebear/styles/big-smile.json'),
  blobs: () => import('@dicebear/styles/blobs.json'),
  'bottts-neutral': () => import('@dicebear/styles/bottts-neutral.json'),
  bottts: () => import('@dicebear/styles/bottts.json'),
  cameo: () => import('@dicebear/styles/cameo.json'),
  clay: () => import('@dicebear/styles/clay.json'),
  constellation: () => import('@dicebear/styles/constellation.json'),
  critters: () => import('@dicebear/styles/critters.json'),
  'croodles-neutral': () => import('@dicebear/styles/croodles-neutral.json'),
  croodles: () => import('@dicebear/styles/croodles.json'),
  cutouts: () => import('@dicebear/styles/cutouts.json'),
  disco: () => import('@dicebear/styles/disco.json'),
  dylan: () => import('@dicebear/styles/dylan.json'),
  'fun-emoji': () => import('@dicebear/styles/fun-emoji.json'),
  gaze: () => import('@dicebear/styles/gaze.json'),
  glass: () => import('@dicebear/styles/glass.json'),
  glyphs: () => import('@dicebear/styles/glyphs.json'),
  icons: () => import('@dicebear/styles/icons.json'),
  identicon: () => import('@dicebear/styles/identicon.json'),
  'initial-face': () => import('@dicebear/styles/initial-face.json'),
  initials: () => import('@dicebear/styles/initials.json'),
  landscape: () => import('@dicebear/styles/landscape.json'),
  'line-face': () => import('@dicebear/styles/line-face.json'),
  loops: () => import('@dicebear/styles/loops.json'),
  'lorelei-neutral': () => import('@dicebear/styles/lorelei-neutral.json'),
  lorelei: () => import('@dicebear/styles/lorelei.json'),
  marbles: () => import('@dicebear/styles/marbles.json'),
  micah: () => import('@dicebear/styles/micah.json'),
  miniavs: () => import('@dicebear/styles/miniavs.json'),
  moods: () => import('@dicebear/styles/moods.json'),
  'notionists-neutral': () => import('@dicebear/styles/notionists-neutral.json'),
  notionists: () => import('@dicebear/styles/notionists.json'),
  'open-peeps': () => import('@dicebear/styles/open-peeps.json'),
  patchwork: () => import('@dicebear/styles/patchwork.json'),
  personas: () => import('@dicebear/styles/personas.json'),
  'pixel-art-neutral': () => import('@dicebear/styles/pixel-art-neutral.json'),
  'pixel-art': () => import('@dicebear/styles/pixel-art.json'),
  pixelbot: () => import('@dicebear/styles/pixelbot.json'),
  planets: () => import('@dicebear/styles/planets.json'),
  rings: () => import('@dicebear/styles/rings.json'),
  shadows: () => import('@dicebear/styles/shadows.json'),
  'shape-grid': () => import('@dicebear/styles/shape-grid.json'),
  shapes: () => import('@dicebear/styles/shapes.json'),
  slice: () => import('@dicebear/styles/slice.json'),
  sprouts: () => import('@dicebear/styles/sprouts.json'),
  squircles: () => import('@dicebear/styles/squircles.json'),
  stack: () => import('@dicebear/styles/stack.json'),
  stripes: () => import('@dicebear/styles/stripes.json'),
  thumbs: () => import('@dicebear/styles/thumbs.json'),
  'toon-head': () => import('@dicebear/styles/toon-head.json'),
  triangles: () => import('@dicebear/styles/triangles.json'),
  'voxel-art': () => import('@dicebear/styles/voxel-art.json'),
  'voxel-bot': () => import('@dicebear/styles/voxel-bot.json'),
  waves: () => import('@dicebear/styles/waves.json'),
  weave: () => import('@dicebear/styles/weave.json')
};
const cache = new Map<LibraryAvatarStyle, Promise<Style>>();
function loadStyle(style: LibraryAvatarStyle) {
  let loading = cache.get(style);
  if (!loading) {
    loading = loaders[style]().then((definition) => new Style(definition.default));
    cache.set(style, loading);
    void loading.catch(() => {
      cache.delete(style);
    });
  }
  return loading;
}
/** Definitions are loaded once per style; seeds never leave the browser. */
export async function libraryAvatarImage(style: LibraryAvatarStyle, seed: string) {
  return new Avatar(await loadStyle(style), { seed }).toDataUri();
}
export async function resolveAvatarImage(source?: string | null): Promise<string | undefined> {
  if (!source) return;
  try {
    const url = new URL(source);
    const match = url.pathname.match(/^\/10\.x\/([a-z0-9-]+)\/svg$/);
    const seed = url.searchParams.get('seed');
    if (
      url.origin === 'https://api.dicebear.com' &&
      match &&
      isAvatarStyle(match[1]) &&
      seed &&
      /^[a-zA-Z0-9_-]{1,100}$/.test(seed)
    )
      return libraryAvatarImage(match[1], seed);
  } catch {
    /* Other trusted profile sources pass through. */
  }
  return source;
}
