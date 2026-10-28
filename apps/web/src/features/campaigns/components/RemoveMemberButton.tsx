'use client';

import { LogOut, UserMinus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState, useState } from 'react';
import { Button } from '@/components/ui/button';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { removeMemberAction } from '../actions';

/** Zweistufig statt Browser-Dialog: erst fragen, dann entfernen. */
export function RemoveMemberButton(props: {
  readonly campaignId: string;
  readonly memberId: string;
  readonly isViewer: boolean;
}) {
  const t = useTranslations('campaigns.members');
  const [confirming, setConfirming] = useState(false);
  const action = removeMemberAction.bind(null, { campaignId: props.campaignId, memberId: props.memberId });
  const [state, formAction, pending] = useActionState(action, IDLE_FORM_STATE);
  const Icon = props.isViewer ? LogOut : UserMinus;
  if (!confirming) {
    return (
      <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={() => setConfirming(true)}>
        <Icon aria-hidden />
        {props.isViewer ? t('leave') : t('remove')}
      </Button>
    );
  }
  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <Button type="submit" variant="destructive" size="sm" disabled={pending}>
        <Icon aria-hidden />
        {props.isViewer ? t('confirmLeave') : t('confirmRemove')}
      </Button>
      <Button type="button" variant="ghost" size="sm" onClick={() => setConfirming(false)}>
        {t('cancel')}
      </Button>
      <FormError state={state} />
    </form>
  );
}
