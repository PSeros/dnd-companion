'use client';

import type { AssignableRole } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useActionState, useEffect, useRef, useState } from 'react';
import { OptionSelect } from '@/components/ui/option-select';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { changeMemberRoleAction } from '../actions';
import { RoleIcon } from './RoleBadge';

/** Speichert sofort beim Auswählen – erst nach dem Rendern, damit das Formular den neuen Wert enthält. */
export function RoleSelectForm(props: {
  readonly campaignId: string;
  readonly memberId: string;
  readonly memberName: string;
  readonly currentRole: AssignableRole;
  readonly assignableRoles: readonly AssignableRole[];
}) {
  const t = useTranslations();
  const formRef = useRef<HTMLFormElement>(null);
  const [role, setRole] = useState<AssignableRole>(props.currentRole);
  const action = changeMemberRoleAction.bind(null, { campaignId: props.campaignId, memberId: props.memberId });
  const [state, formAction, pending] = useActionState(action, IDLE_FORM_STATE);

  useEffect(() => {
    if (role !== props.currentRole) {
      formRef.current?.requestSubmit();
    }
  }, [role, props.currentRole]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col items-end gap-2">
      <OptionSelect
        name="role"
        value={role}
        onValueChange={setRole}
        disabled={pending}
        size="sm"
        className="w-48"
        ariaLabel={`${t('campaigns.members.changeRole')}: ${props.memberName}`}
        options={props.assignableRoles.map((assignable) => ({
          value: assignable,
          label: t(`roles.${assignable}`),
          icon: <RoleIcon role={assignable} />,
        }))}
      />
      <FormError state={state} />
    </form>
  );
}
