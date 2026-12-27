'use client';

import { useEffect } from 'react';
import type { LiveSync } from './liveSync';

const INPUT_EVENTS = ['pointerdown', 'pointermove', 'keydown', 'wheel'] as const;

/**
 * Hört auf die Ereignisse des Servers, solange der Benutzer angemeldet ist. Verborgene Tabs bleiben getrennt, damit die
 * Datenbank nicht für ein weggelegtes Handy wach bleibt.
 */
export function useLiveConnection(sync: LiveSync, props: { readonly cursor: number; readonly fast: boolean }): void {
  useEffect(() => sync.showing(props.cursor), [sync, props.cursor]);
  useEffect(() => sync.fight(props.fast), [sync, props.fast]);
  useEffect(() => {
    const onVisibility = () => (document.visibilityState === 'visible' ? sync.show() : sync.hide());
    const onInput = () => sync.input();
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    INPUT_EVENTS.forEach((type) => document.addEventListener(type, onInput, { passive: true }));
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      INPUT_EVENTS.forEach((type) => document.removeEventListener(type, onInput));
      sync.stop();
    };
  }, [sync]);
}
