'use client';

import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { acceptInviteAction } from '../actions';

export function AcceptInviteForm({ token }: { readonly token: string }) {
  const t = useTranslations('invite');
  const [state, formAction, pending] = useActionState(acceptInviteAction.bind(null, token), IDLE_FORM_STATE);
  return (
    <form action={formAction} className="space-y-3">
      <FormError state={state} />
      <Button type="submit" disabled={pending} className="w-full">
        {t('accept')}
      </Button>
    </form>
  );
}
