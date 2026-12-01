import { useEffect, useState } from 'react';
import { useLocation } from '@tanstack/react-router';
import type { NotFoundViewModel } from '../types';
import {
  formatMissingPath,
  nextNotFoundExcuse,
  notFoundCounterNote,
  notFoundPokeReaction,
  resolveInitialNotFoundExcuse
} from '../services/not-found.service';

export function useNotFoundPage(): NotFoundViewModel {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [excuse, setExcuse] = useState(() => resolveInitialNotFoundExcuse(pathname));
  const [clickCount, setClickCount] = useState(0);
  const [pokeCount, setPokeCount] = useState(0);

  useEffect(() => {
    setExcuse(resolveInitialNotFoundExcuse(pathname));
    setClickCount(0);
    setPokeCount(0);
  }, [pathname]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = '404 — Lạc đường rồi | BAS Confession';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const cycleExcuse = () => {
    setExcuse((current) => nextNotFoundExcuse(current.id));
    setClickCount((count) => count + 1);
  };

  const pokeEmblem = () => {
    setPokeCount((count) => count + 1);
    cycleExcuse();
  };

  return {
    displayPath: formatMissingPath(pathname),
    excuse,
    clickCount,
    pokeCount,
    counterNote: notFoundCounterNote(clickCount),
    pokeReaction: notFoundPokeReaction(pokeCount),
    cycleExcuse,
    pokeEmblem
  };
}
