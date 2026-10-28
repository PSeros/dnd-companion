'use client';

import { Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState, useState } from 'react';
import { Button } from '@/components/ui/button';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { deleteHomebrewAction } from '../actions';

/** Zweistufig statt Browser-Dialog: erst fragen, dann löschen. */
export function DeleteHomebrewButton({ entryId }: { readonly entryId: string }) {
  const t = useTranslations('homebrew');
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, pending] = useActionState(deleteHomebrewAction.bind(null, entryId), IDLE_FORM_STATE);
  if (!confirming) {
    return (
      <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={() => setConfirming(true)}>
        <Trash2 aria-hidden />
        {t('delete')}
      </Button>
    );
  }
  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <Button type="submit" variant="destructive" size="sm" disabled={pending}>
        <Trash2 aria-hidden />
        {t('confirmDelete')}
      </Button>
      <Button type="button" variant="ghost" size="sm" onClick={() => setConfirming(false)}>
        {t('cancel')}
      </Button>
      <FormError state={state} />
    </form>
  );
}
