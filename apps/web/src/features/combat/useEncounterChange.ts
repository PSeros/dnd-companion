'use client';

import type { EncounterChange } from '@dnd/application';
import { useTransition, useState } from 'react';
import { changeEncounterAction } from './actions';

export interface EncounterCommands {
  readonly run: (change: EncounterChange, onDone?: () => void) => void;
  readonly pending: boolean;
  readonly error: string | null;
}

/** Schickt Kommandos an den Server; die Seite zeigt danach den neuen Stand. */
export function useEncounterChange(target: {
  readonly campaignId: string;
  readonly encounterId: string;
}): EncounterCommands {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const run = (change: EncounterChange, onDone?: () => void) =>
    startTransition(async () => {
      const state = await changeEncounterAction(
        { campaignId: target.campaignId, encounterId: target.encounterId },
        change,
      );
      setError(state.status === 'error' ? state.message : null);
      if (state.status !== 'error') {
        onDone?.();
      }
    });
  return { run, pending, error };
}
