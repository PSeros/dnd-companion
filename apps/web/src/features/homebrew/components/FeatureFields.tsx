'use client';

import {
  ABILITIES,
  CHARACTER_CLASSES,
  FEAT_CATEGORIES,
  FEATURE_KINDS,
  type FeatureData,
  type FeatureKind,
} from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { OptionSelect } from '@/components/ui/option-select';
import { FIELD, NO_SELECTION } from '../homebrewFormData';
import { CheckboxField } from './CheckboxField';

export function FeatureFields({ initial }: { readonly initial: FeatureData }) {
  const t = useTranslations();
  const [kind, setKind] = useState<FeatureKind>(initial.kind);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor={FIELD.featureKind}>{t('homebrew.form.featureKind')}</Label>
        <OptionSelect<FeatureKind>
          id={FIELD.featureKind}
          name={FIELD.featureKind}
          value={kind}
          onValueChange={setKind}
          options={FEATURE_KINDS.map((value) => ({ value, label: t(`abilities.kinds.${value}`) }))}
        />
      </div>
      {kind === 'feat' ? (
        <div className="space-y-2">
          <Label htmlFor={FIELD.featCategory}>{t('abilities.filters.featCategories')}</Label>
          <OptionSelect
            id={FIELD.featCategory}
            name={FIELD.featCategory}
            defaultValue={initial.featCategory ?? NO_SELECTION}
            options={[
              { value: NO_SELECTION, label: t('homebrew.form.none') },
              ...FEAT_CATEGORIES.map((value) => ({ value, label: t(`abilities.featCategories.${value}`) })),
            ]}
          />
        </div>
      ) : (
        <div className="space-y-2">
          <Label htmlFor={FIELD.origin}>{t('homebrew.form.origin')}</Label>
          <Input
            id={FIELD.origin}
            name={FIELD.origin}
            maxLength={80}
            placeholder={t('homebrew.form.originPlaceholder')}
            defaultValue={initial.origin}
          />
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor={FIELD.characterClass}>{t('abilities.filters.classes')}</Label>
        <OptionSelect
          id={FIELD.characterClass}
          name={FIELD.characterClass}
          defaultValue={initial.characterClass ?? NO_SELECTION}
          options={[
            { value: NO_SELECTION, label: t('homebrew.form.none') },
            ...CHARACTER_CLASSES.map((value) => ({ value, label: t(`classes.${value}`) })),
          ]}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={FIELD.featureLevel}>{t('homebrew.form.featureLevel')}</Label>
        <Input
          id={FIELD.featureLevel}
          name={FIELD.featureLevel}
          type="number"
          min={1}
          max={20}
          defaultValue={initial.level ?? ''}
        />
      </div>
      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor={FIELD.prerequisite}>{t('abilities.prerequisite')}</Label>
        <Input
          id={FIELD.prerequisite}
          name={FIELD.prerequisite}
          maxLength={200}
          defaultValue={initial.prerequisite ?? ''}
        />
      </div>
      {kind === 'feat' && (
        <fieldset className="space-y-3 sm:col-span-2">
          <legend className="text-sm font-medium">{t('homebrew.form.abilityIncrease')}</legend>
          <div className="flex flex-wrap gap-4">
            {ABILITIES.map((ability) => (
              <CheckboxField
                key={ability}
                name={FIELD.abilityIncrease}
                value={ability}
                label={t(`attributes.${ability}`)}
                checked={initial.abilityIncrease?.includes(ability) ?? false}
              />
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}
