'use client';

import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MIN_PASSWORD_LENGTH } from '@/server/authService';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { registerAction } from '../actions';

export function RegisterForm({ next }: { readonly next: string | undefined }) {
  const t = useTranslations('auth');
  const [state, formAction, pending] = useActionState(registerAction, IDLE_FORM_STATE);
  const values = state.status === 'error' ? state.values : undefined;
  return (
    <form action={formAction} className="space-y-4">
      {next !== undefined && <input type="hidden" name="next" value={next} />}
      <div className="space-y-2">
        <Label htmlFor="name">{t('name')}</Label>
        <Input
          id="name"
          name="name"
          autoComplete="nickname"
          placeholder={t('namePlaceholder')}
          required
          maxLength={50}
          defaultValue={values?.name}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">{t('email')}</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required defaultValue={values?.email} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">{t('password')}</Label>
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
        {t('submitRegister')}
      </Button>
    </form>
  );
}
