'use client';

import type { InventoryEntryId } from '@dnd/domain';
import { Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { InventoryButton } from './InventoryButton';

/** Entfernen in zwei Schritten, damit ein verirrter Klick nichts löscht – ohne Browser-Dialog. */
export function RemoveEntryButton(props: { readonly characterId: string; readonly entryId: InventoryEntryId }) {
  const t = useTranslations('characters.inventory');
  const [confirming, setConfirming] = useState(false);
  const base = 'inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 text-sm';
  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className={`${base} border-destructive/50 text-destructive hover:bg-destructive/10`}
      >
        <Trash2 aria-hidden className="size-3.5" />
        {t('remove')}
      </button>
    );
  }
  return (
    <span className="inline-flex items-center gap-2">
      <InventoryButton
        characterId={props.characterId}
        change={{ kind: 'remove', entryId: props.entryId }}
        className={`${base} border-destructive bg-destructive text-white`}
      >
        {t('removeConfirm')}
      </InventoryButton>
      <button type="button" onClick={() => setConfirming(false)} className={`${base} text-muted-foreground`}>
        {t('removeCancel')}
      </button>
    </span>
  );
}
