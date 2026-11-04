'use client';

import { Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { deleteCampaignItemAction } from './actions';

/** Löschen in zwei Schritten, damit ein verirrter Klick nichts löscht – ohne Browser-Dialog. */
export function DeleteCampaignItemButton(props: { readonly campaignId: string; readonly itemId: string }) {
  const t = useTranslations('campaigns.items');
  const [confirming, setConfirming] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const base = 'inline-flex min-h-9 items-center gap-1.5 rounded-md border px-3 text-sm';
  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className={`${base} border-destructive/50 text-destructive hover:bg-destructive/10`}
      >
        <Trash2 aria-hidden className="size-4" />
        {t('delete')}
      </button>
    );
  }
  const remove = () =>
    startTransition(async () => {
      const state = await deleteCampaignItemAction(props.campaignId, props.itemId);
      setStatus(state.status === 'error' ? state.message : null);
    });
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={remove}
        disabled={pending}
        className={`${base} border-destructive bg-destructive text-white`}
      >
        {t('deleteConfirm')}
      </button>
      <button type="button" onClick={() => setConfirming(false)} className={`${base} text-muted-foreground`}>
        {t('deleteCancel')}
      </button>
      {status !== null && (
        <span role="status" className="text-sm text-destructive">
          {status}
        </span>
      )}
    </span>
  );
}
