'use client';

import { MAX_PROFILE_LENGTH } from '@dnd/domain';
import { LogOut } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { FormError } from '../../shared/FormError';
import { FormSuccess } from '../../shared/FormSuccess';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { unassignCharacterAction, updateProfileAction } from '../actions';

export function ProfileForm({ characterId, profile }: { readonly characterId: string; readonly profile: string }) {
  const t = useTranslations('characters.sheet.profile');
  const [state, formAction, pending] = useActionState(updateProfileAction.bind(null, characterId), IDLE_FORM_STATE);
  return (
    <form action={formAction} className="space-y-3">
      <Textarea
        name="profile"
        aria-labelledby="public-profile"
        defaultValue={profile}
        maxLength={MAX_PROFILE_LENGTH}
        rows={12}
        placeholder={t('placeholder')}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending}>
          {t('save')}
        </Button>
        <span className="text-xs text-muted-foreground">{t('markdownHint')}</span>
        <FormSuccess state={state} />
      </div>
      <FormError state={state} />
    </form>
  );
}

export function LeaveCampaignButton({ characterId }: { readonly characterId: string }) {
  const t = useTranslations('characters.sheet.profile');
  const [state, formAction, pending] = useActionState(unassignCharacterAction.bind(null, characterId), IDLE_FORM_STATE);
  return (
    <form action={formAction} className="ml-auto">
      <Button type="submit" variant="ghost" size="sm" disabled={pending} className="text-muted-foreground">
        <LogOut aria-hidden />
        {t('leave')}
      </Button>
      <FormError state={state} />
    </form>
  );
}
