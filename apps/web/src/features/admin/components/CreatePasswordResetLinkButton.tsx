'use client';

import { KeyRound } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { createPasswordResetLinkAction } from '../actions';

export function CreatePasswordResetLinkButton({ userId }: { readonly userId: string }) {
  const t = useTranslations('admin.accounts');
  const [state, formAction, pending] = useActionState(createPasswordResetLinkAction, IDLE_FORM_STATE);
  return (
    <form action={formAction} className="space-y-2">
      <input type="hidden" name="userId" value={userId} />
      <Button type="submit" variant="outline" size="sm" disabled={pending}>
        <KeyRound aria-hidden />
        {t('createResetLink')}
      </Button>
      <FormError state={state} />
    </form>
  );
}
