'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { type LiveChannel, type LiveRequest, LiveSync } from './liveSync';

const INPUT_EVENTS = ['pointerdown', 'pointermove', 'keydown', 'wheel'] as const;

/**
 * Hört auf die Ereignisse des Servers und lädt die Seite neu, wenn sich etwas ändert; Eingaben in Formularen bleiben
 * dabei erhalten. Verborgene Tabs bleiben getrennt, damit die Datenbank nicht für ein weggelegtes Handy wach bleibt.
 */
export function LiveConnection(props: { readonly cursor: number; readonly fast: boolean }) {
  const router = useRouter();
  const [sync] = useState(() => new LiveSync({ connect: openEventSource, refresh: () => router.refresh() }, props));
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
  return null;
}

function openEventSource(request: LiveRequest, onEvent: (id: number) => void): LiveChannel {
  const source = new EventSource(`/api/live?after=${request.after}&fast=${request.fighting ? 1 : 0}`);
  source.onmessage = (event) => onEvent(Number(event.lastEventId));
  return source;
}
