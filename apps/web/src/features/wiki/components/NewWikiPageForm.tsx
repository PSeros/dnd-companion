'use client';

import type { WikiTemplate } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { OptionSelect } from '@/components/ui/option-select';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { createWikiPageAction } from '../actions';

const NO_TEMPLATE = 'none';

export function NewWikiPageForm(props: {
  readonly campaignId: string;
  readonly templates: readonly WikiTemplate[];
  readonly initialTitle: string;
}) {
  const t = useTranslations('wiki');
  const [state, formAction, pending] = useActionState(
    createWikiPageAction.bind(null, props.campaignId),
    IDLE_FORM_STATE,
  );
  const templateOptions = [
    { value: NO_TEMPLATE, label: t('noTemplate') },
    ...props.templates.map((template) => ({ value: template.id as string, label: template.name })),
  ];
  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-4 rounded-xl border bg-card p-5">
      <h1 className="text-2xl font-semibold">{t('newPage')}</h1>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="wiki-title">{t('newPageTitle')}</Label>
        <Input id="wiki-title" name="title" required maxLength={200} defaultValue={props.initialTitle} autoFocus />
      </div>
      <div className="flex flex-wrap gap-4">
        <div className="flex min-w-48 flex-1 flex-col gap-1.5">
          <Label htmlFor="wiki-template">{t('template')}</Label>
          <OptionSelect id="wiki-template" name="templateId" options={templateOptions} defaultValue={NO_TEMPLATE} />
        </div>
        <div className="flex min-w-48 flex-1 flex-col gap-1.5">
          <Label htmlFor="wiki-visibility">{t('visibility.label')}</Label>
          <OptionSelect
            id="wiki-visibility"
            name="visibility"
            defaultValue="party"
            options={[
              { value: 'party', label: t('visibility.party') },
              { value: 'private', label: t('visibility.private') },
            ]}
          />
        </div>
      </div>
      <FormError state={state} />
      <div>
        <Button type="submit" disabled={pending}>
          {t('create')}
        </Button>
      </div>
    </form>
  );
}
