'use client';

import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MIN_PASSWORD_LENGTH } from '@/server/authService';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { resetPasswordAction } from '../actions';

export function ResetPasswordForm({ token }: { readonly token: string }) {
  const t = useTranslations('auth');
  const [state, formAction, pending] = useActionState(resetPasswordAction.bind(null, token), IDLE_FORM_STATE);
  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="password">{t('reset.newPassword')}</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={MIN_PASSWORD_LENGTH}
          required
          aria-describedby="password-hint"
        />
        <p id="password-hint" className="text-xs text-muted-foreground">
          {t('passwordHint', { min: MIN_PASSWORD_LENGTH })}
        </p>
      </div>
      <FormError state={state} />
      <Button type="submit" className="w-full" disabled={pending}>
        {t('reset.submit')}
      </Button>
    </form>
  );
}
