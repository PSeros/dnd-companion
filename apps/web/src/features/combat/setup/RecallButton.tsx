'use client';

import { Swords } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { recallEncounterAction } from '../actions';

export function RecallButton(props: {
  readonly campaignId: string;
  readonly encounterId: string;
  readonly name: string;
  readonly disabled: boolean;
}) {
  const t = useTranslations('combat.setup');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  return (
    <span className="inline-flex flex-col items-end gap-1">
      <Button
        className="h-11 font-bold"
        aria-label={t('recallNamed', { name: props.name })}
        disabled={props.disabled || pending}
        onClick={() =>
          startTransition(async () => {
            const state = await recallEncounterAction(props.campaignId, props.encounterId);
            setError(state.status === 'error' ? state.message : null);
          })
        }
      >
        <Swords aria-hidden />
        {t('recall')}
      </Button>
      {error !== null && (
        <span role="alert" className="text-sm text-destructive">
          {error}
        </span>
      )}
    </span>
  );
}
