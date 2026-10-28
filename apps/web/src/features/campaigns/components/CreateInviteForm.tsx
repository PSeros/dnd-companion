'use client';

import type { AssignableRole } from '@dnd/domain';
import { Link2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { OptionSelect } from '@/components/ui/option-select';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { createInviteAction } from '../actions';
import { RoleIcon } from './RoleBadge';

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
          <OptionSelect
            id="invite-role"
            name="role"
            defaultValue="player"
            className="w-full"
            options={props.assignableRoles.map((role) => ({
              value: role,
              label: t(`roles.${role}`),
              icon: <RoleIcon role={role} />,
            }))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="invite-validity">{t('campaigns.invites.validity')}</Label>
          <OptionSelect
            id="invite-validity"
            name="validity"
            defaultValue="7"
            className="w-full"
            options={[
              ...VALIDITY_DAYS.map((days) => ({
                value: String(days),
                label: t('campaigns.invites.validFor', { days }),
              })),
              { value: 'never', label: t('campaigns.invites.forever') },
            ]}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="invite-max-uses">{t('campaigns.invites.maxUses')}</Label>
          <OptionSelect
            id="invite-max-uses"
            name="maxUses"
            defaultValue="1"
            className="w-full"
            options={[
              { value: '1', label: t('campaigns.invites.uses', { count: 1 }) },
              { value: '5', label: t('campaigns.invites.uses', { count: 5 }) },
              { value: 'unlimited', label: t('campaigns.invites.unlimitedUses') },
            ]}
          />
        </div>
      </div>
      <FormError state={state} />
      <Button type="submit" disabled={pending}>
        <Link2 aria-hidden />
        {t('campaigns.invites.create')}
      </Button>
    </form>
  );
}
