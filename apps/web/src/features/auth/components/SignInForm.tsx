'use client';

import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { signInAction } from '../actions';

export function SignInForm({ next }: { readonly next: string | undefined }) {
  const t = useTranslations('auth');
  const [state, formAction, pending] = useActionState(signInAction, IDLE_FORM_STATE);
  const values = state.status === 'error' ? state.values : undefined;
  return (
    <form action={formAction} className="space-y-4">
      {next !== undefined && <input type="hidden" name="next" value={next} />}
      <div className="space-y-2">
        <Label htmlFor="email">{t('email')}</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required defaultValue={values?.email} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">{t('password')}</Label>
        <Input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <FormError state={state} />
      <Button type="submit" className="w-full" disabled={pending}>
        {t('submitSignIn')}
      </Button>
    </form>
  );
}
