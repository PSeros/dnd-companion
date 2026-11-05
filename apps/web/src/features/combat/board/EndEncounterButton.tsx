'use client';

import { Square } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { endEncounterAction } from '../actions';
import { iconButton } from '../controlStyles';

/** Zweistufig: Ein Verklicken am Tisch soll den Kampf nicht beenden. */
export function EndEncounterButton({ campaignId }: { readonly campaignId: string }) {
  const t = useTranslations('combat');
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();
  if (!confirming) {
    return (
      <button type="button" aria-label={t('end')} onClick={() => setConfirming(true)} className={iconButton('damage')}>
        <Square aria-hidden className="size-4" />
      </button>
    );
  }
  return (
    <span className="flex items-center gap-1.5">
      <Button
        variant="destructive"
        disabled={pending}
        onClick={() => startTransition(() => endEncounterAction(campaignId).then(() => undefined))}
      >
        {t('confirmEnd')}
      </Button>
      <Button variant="ghost" onClick={() => setConfirming(false)}>
        {t('cancel')}
      </Button>
    </span>
  );
}
