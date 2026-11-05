'use client';

import { useLayoutEffect, useRef } from 'react';

const DURATION_MS = 350;

/**
 * Lässt Elemente von ihrem alten an ihren neuen Platz gleiten, statt zu springen: Wer dran war, wandert nach hinten.
 * Gibt eine Ref-Funktion je Schlüssel zurück.
 */
export function useFlipAnimation(order: string): (key: string) => (element: HTMLElement | null) => void {
  const elements = useRef(new Map<string, HTMLElement>());
  const positions = useRef(new Map<string, number>());
  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const [key, element] of elements.current) {
      const left = element.getBoundingClientRect().left;
      const before = positions.current.get(key);
      positions.current.set(key, left);
      if (!reduced && before !== undefined && before !== left) {
        element.animate([{ transform: `translateX(${before - left}px)` }, { transform: 'translateX(0)' }], {
          duration: DURATION_MS,
          easing: 'ease-out',
        });
      }
    }
  }, [order]);
  return (key) => (element) => {
    if (element === null) {
      elements.current.delete(key);
    } else {
      elements.current.set(key, element);
    }
  };
}
