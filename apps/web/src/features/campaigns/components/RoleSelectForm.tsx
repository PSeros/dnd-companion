'use client';

import type { AssignableRole } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { NativeSelect } from '@/components/ui/native-select';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { changeMemberRoleAction } from '../actions';

export function RoleSelectForm(props: {
  readonly campaignId: string;
  readonly memberId: string;
  readonly memberName: string;
  readonly currentRole: AssignableRole;
  readonly assignableRoles: readonly AssignableRole[];
}) {
  const t = useTranslations();
  const action = changeMemberRoleAction.bind(null, { campaignId: props.campaignId, memberId: props.memberId });
  const [state, formAction, pending] = useActionState(action, IDLE_FORM_STATE);
  return (
    <form action={formAction} className="flex flex-col items-end gap-2">
      <NativeSelect
        name="role"
        defaultValue={props.currentRole}
        disabled={pending}
        aria-label={`${t('campaigns.members.changeRole')}: ${props.memberName}`}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      >
        {props.assignableRoles.map((role) => (
          <option key={role} value={role}>
            {t(`roles.${role}`)}
          </option>
        ))}
      </NativeSelect>
      <FormError state={state} />
    </form>
  );
}
