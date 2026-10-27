'use client';

import { EDITIONS } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { FormError } from '../../shared/FormError';
import { IDLE_FORM_STATE } from '../../shared/formState';
import { createCampaignAction } from '../actions';

export function CreateCampaignForm() {
  const t = useTranslations('campaigns.create');
  const tEditions = useTranslations('editions');
  const [state, formAction, pending] = useActionState(createCampaignAction, IDLE_FORM_STATE);
  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">{t('name')}</Label>
        <Input id="name" name="name" required maxLength={80} placeholder={t('namePlaceholder')} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">{t('description')}</Label>
        <Textarea
          id="description"
          name="description"
          maxLength={2000}
          rows={4}
          placeholder={t('descriptionPlaceholder')}
        />
      </div>
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">{t('edition')}</legend>
        <RadioGroup name="edition" defaultValue="2014" className="grid gap-3 sm:grid-cols-2">
          {EDITIONS.map((edition) => (
            <Label
              key={edition}
              htmlFor={`edition-${edition}`}
              className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 font-normal has-[[data-state=checked]]:border-primary"
            >
              <RadioGroupItem id={`edition-${edition}`} value={edition} className="mt-0.5" />
              <span className="space-y-1">
                <span className="block font-medium">{tEditions(edition)}</span>
                <span className="block text-sm text-muted-foreground">{t(`edition${edition}`)}</span>
              </span>
            </Label>
          ))}
        </RadioGroup>
        <p className="text-xs text-muted-foreground">{t('editionHint')}</p>
      </fieldset>
      <FormError state={state} />
      <Button type="submit" disabled={pending}>
        {t('submit')}
      </Button>
    </form>
  );
}
