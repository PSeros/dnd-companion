'use client';

import { Ban } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { revokeInviteAction } from '../actions';

export function RevokeInviteButton(props: { readonly campaignId: string; readonly token: string }) {
  const t = useTranslations('campaigns.invites');
  const [state, formAction, pending] = useActionState(
    revokeInviteAction.bind(null, { campaignId: props.campaignId, token: props.token }),
    IDLE_FORM_STATE,
  );
  return (
    <form action={formAction}>
      <Button type="submit" variant="ghost" size="sm" className="text-muted-foreground" disabled={pending}>
        <Ban aria-hidden />
        {t('revoke')}
      </Button>
      <FormError state={state} />
    </form>
  );
}
