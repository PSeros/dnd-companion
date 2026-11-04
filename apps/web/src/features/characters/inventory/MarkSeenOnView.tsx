'use client';

import type { InventoryEntryId } from '@dnd/domain';
import { useEffect } from 'react';
import { changeInventoryAction } from './actions';

/** Öffnet der Besitzer die Karte eines neu erhaltenen Gegenstands, verschwindet die Marke „Neu“. */
export function MarkSeenOnView(props: { readonly characterId: string; readonly entryId: InventoryEntryId }) {
  const { characterId, entryId } = props;
  useEffect(() => {
    void changeInventoryAction(characterId, { kind: 'markSeen', entryId });
  }, [characterId, entryId]);
  return null;
}
