'use client';

import { Ban } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { FormError } from '../FormError';
import { type FormState, IDLE_FORM_STATE } from '../formState';

export function RevokeInviteButton(props: { readonly action: (previous: FormState) => Promise<FormState> }) {
  const t = useTranslations('campaigns.invites');
  const [state, formAction, pending] = useActionState(props.action, IDLE_FORM_STATE);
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
