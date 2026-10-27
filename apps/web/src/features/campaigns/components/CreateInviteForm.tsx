'use client';

import type { AssignableRole } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { NativeSelect } from '@/components/ui/native-select';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { createInviteAction } from '../actions';

const VALIDITY_DAYS = [1, 7, 30] as const;

export function CreateInviteForm(props: {
  readonly campaignId: string;
  readonly assignableRoles: readonly AssignableRole[];
}) {
  const t = useTranslations();
  const [state, formAction, pending] = useActionState(createInviteAction.bind(null, props.campaignId), IDLE_FORM_STATE);
  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="invite-role">{t('campaigns.invites.role')}</Label>
          <NativeSelect id="invite-role" name="role" defaultValue="player" className="w-full">
            {props.assignableRoles.map((role) => (
              <option key={role} value={role}>
                {t(`roles.${role}`)}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="space-y-2">
          <Label htmlFor="invite-validity">{t('campaigns.invites.validity')}</Label>
          <NativeSelect id="invite-validity" name="validity" defaultValue="7" className="w-full">
            {VALIDITY_DAYS.map((days) => (
              <option key={days} value={String(days)}>
                {t('campaigns.invites.validFor', { days })}
              </option>
            ))}
            <option value="never">{t('campaigns.invites.forever')}</option>
          </NativeSelect>
        </div>
        <div className="space-y-2">
          <Label htmlFor="invite-max-uses">{t('campaigns.invites.maxUses')}</Label>
          <NativeSelect id="invite-max-uses" name="maxUses" defaultValue="1" className="w-full">
            <option value="1">{t('campaigns.invites.uses', { count: 1 })}</option>
            <option value="5">{t('campaigns.invites.uses', { count: 5 })}</option>
            <option value="unlimited">{t('campaigns.invites.unlimitedUses')}</option>
          </NativeSelect>
        </div>
      </div>
      <FormError state={state} />
      <Button type="submit" disabled={pending}>
        {t('campaigns.invites.create')}
      </Button>
    </form>
  );
}
