'use client';

import { useEffect } from 'react';
import type { LiveInterest } from './liveSync';
import { useLive } from './LiveProvider';

/** Lädt die Seite neu, wenn zu einem der Themen etwas geschieht; Eingaben in Formularen bleiben dabei erhalten. */
export function LiveWatch(props: { readonly interests: readonly LiveInterest[]; readonly cursor?: number }) {
  const { sync } = useLive();
  const { cursor } = props;
  const key = props.interests.join();
  useEffect(() => sync.watch({ interests: key.split(',') as LiveInterest[], cursor }), [sync, key, cursor]);
  return null;
}
