'use client';

import { KEYS, useStored } from './storage';

export type FavoriteKind = 'practice' | 'content' | 'point';
export type Favorites = Record<FavoriteKind, string[]>;

const EMPTY: Favorites = { practice: [], content: [], point: [] };

export function useFavorites() {
  const [favs, setFavs, clear] = useStored<Favorites>(KEYS.favorites, EMPTY);
  const safe: Favorites = { ...EMPTY, ...favs };
  return {
    favorites: safe,
    isSaved: (kind: FavoriteKind, id: string) => safe[kind].includes(id),
    toggle: (kind: FavoriteKind, id: string) =>
      setFavs({
        ...safe,
        [kind]: safe[kind].includes(id) ? safe[kind].filter((x) => x !== id) : [...safe[kind], id],
      }),
    clear,
  };
}
