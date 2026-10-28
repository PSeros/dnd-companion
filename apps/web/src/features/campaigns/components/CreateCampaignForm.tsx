'use client';

import { EDITIONS } from '@dnd/domain';
import { BookMarked, Plus } from 'lucide-react';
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
    <form action={formAction} className="space-y-6 rounded-xl border bg-card p-5 sm:p-6">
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
              className="flex cursor-pointer items-start gap-3 rounded-lg border bg-background/40 p-4 font-normal transition-colors hover:border-primary/40 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-secondary/60"
            >
              <RadioGroupItem id={`edition-${edition}`} value={edition} className="mt-0.5" />
              <span className="space-y-1">
                <span className="flex items-center gap-2 font-medium text-heading">
                  <BookMarked aria-hidden className="size-4 text-primary" />
                  {tEditions(edition)}
                </span>
                <span className="block text-sm text-muted-foreground">{t(`edition${edition}`)}</span>
              </span>
            </Label>
          ))}
        </RadioGroup>
        <p className="text-xs text-muted-foreground">{t('editionHint')}</p>
      </fieldset>
      <FormError state={state} />
      <Button type="submit" disabled={pending}>
        <Plus aria-hidden />
        {t('submit')}
      </Button>
    </form>
  );
}
