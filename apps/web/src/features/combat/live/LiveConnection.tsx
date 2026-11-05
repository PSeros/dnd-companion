'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

const REFRESH_DELAY_MS = 200;

/**
 * Hört auf die Ereignisse des Servers und lädt die Seite neu, wenn sich etwas ändert; Eingaben in Formularen bleiben
 * dabei erhalten. Verborgene Tabs bleiben getrennt, damit die Datenbank nicht für ein weggelegtes Handy wach bleibt.
 */
export function LiveConnection(props: { readonly cursor: number; readonly fast: boolean }) {
  const router = useRouter();
  const cursor = useRef(props.cursor);
  useEffect(() => {
    cursor.current = Math.max(cursor.current, props.cursor);
  }, [props.cursor]);
  useEffect(() => {
    let source: EventSource | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const refreshSoon = () => {
      clearTimeout(timer);
      timer = setTimeout(() => router.refresh(), REFRESH_DELAY_MS);
    };
    const connect = () => {
      source = new EventSource(`/api/live?after=${cursor.current}&fast=${props.fast ? 1 : 0}`);
      source.onmessage = (event) => {
        cursor.current = Math.max(cursor.current, Number(event.lastEventId));
        refreshSoon();
      };
    };
    const onVisibility = () => {
      source?.close();
      source = null;
      if (document.visibilityState === 'visible') {
        connect();
        refreshSoon();
      }
    };
    if (document.visibilityState === 'visible') {
      connect();
    }
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      clearTimeout(timer);
      source?.close();
    };
  }, [props.fast, router]);
  return null;
}
