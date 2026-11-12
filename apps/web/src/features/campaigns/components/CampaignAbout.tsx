'use client';

import { Pencil, ScrollText } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useActionState, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FormError } from '../../shared/FormError';
import { type FormState, IDLE_FORM_STATE } from '../../shared/formState';
import { updateCampaignDetailsAction } from '../actions';

interface CampaignAboutProps {
  readonly campaignId: string;
  readonly name: string;
  readonly description: string;
  readonly canEdit: boolean;
}

/** „Über das Abenteuer“ auf der Übersicht; die Spielleitung ändert dort Name und Beschreibung. */
export function CampaignAbout(props: CampaignAboutProps) {
  const t = useTranslations('campaigns.overview');
  const [editing, setEditing] = useState(false);
  return (
    <section className="min-w-0 flex-1 rounded-xl border bg-card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <ScrollText aria-hidden className="size-5 text-primary" />
          {t('about')}
        </h2>
        {props.canEdit && !editing && (
          <Button type="button" variant="ghost" size="icon" aria-label={t('edit')} onClick={() => setEditing(true)}>
            <Pencil aria-hidden />
          </Button>
        )}
      </div>
      {editing ? (
        <DetailsForm {...props} onDone={() => setEditing(false)} />
      ) : (
        <p className="mt-3 max-w-prose whitespace-pre-line text-foreground/85">
          {props.description === '' ? t('noDescription') : props.description}
        </p>
      )}
    </section>
  );
}

function DetailsForm(props: CampaignAboutProps & { readonly onDone: () => void }) {
  const t = useTranslations('campaigns');
  const save = async (previous: FormState, formData: FormData) => {
    const state = await updateCampaignDetailsAction(props.campaignId, previous, formData);
    if (state.status === 'success') {
      props.onDone();
    }
    return state;
  };
  const [state, formAction, pending] = useActionState(save, IDLE_FORM_STATE);
  return (
    <form action={formAction} className="mt-3 space-y-4">
      <div className="space-y-2">
        <Label htmlFor="campaign-name">{t('create.name')}</Label>
        <Input id="campaign-name" name="name" required maxLength={80} defaultValue={props.name} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="campaign-description">{t('create.description')}</Label>
        <Textarea
          id="campaign-description"
          name="description"
          maxLength={2000}
          rows={6}
          defaultValue={props.description}
        />
      </div>
      <FormError state={state} />
      <div className="flex gap-2">
        <Button type="submit" disabled={pending}>
          {t('overview.save')}
        </Button>
        <Button type="button" variant="outline" onClick={props.onDone}>
          {t('overview.cancel')}
        </Button>
      </div>
    </form>
  );
}
