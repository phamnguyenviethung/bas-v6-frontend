import { Avatar, Style } from '@dicebear/core';
import notionists from '@dicebear/styles/notionists.json' with { type: 'json' };
import lorelei from '@dicebear/styles/lorelei.json' with { type: 'json' };
import shapes from '@dicebear/styles/shapes.json' with { type: 'json' };

const styles = { notionists: new Style(notionists), lorelei: new Style(lorelei), shapes: new Style(shapes) };
export type LibraryAvatarStyle = keyof typeof styles;
/** Render the selected DiceBear definitions locally; no network or personal-data seed is needed. */
export function libraryAvatarImage(style: LibraryAvatarStyle, seed: string) {
  return new Avatar(styles[style], { seed }).toDataUri();
}
export function resolveAvatarImage(source?: string | null): string | undefined {
  if (!source) return;
  try {
    const url = new URL(source);
    const match = url.pathname.match(/^\/10\.x\/(notionists|lorelei|shapes)\/svg$/);
    const seed = url.searchParams.get('seed');
    if (url.origin === 'https://api.dicebear.com' && match && seed && /^[a-zA-Z0-9_-]{1,100}$/.test(seed))
      return libraryAvatarImage(match[1] as LibraryAvatarStyle, seed);
  } catch {
    /* Uploaded blobs/data images and other trusted profile sources pass through. */
  }
  return source;
}
