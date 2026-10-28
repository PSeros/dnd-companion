'use client';

import { MAX_SPELL_LEVEL, SPELL_SCHOOLS, SPELLCASTING_CLASSES, type SpellData, type SpellSchool } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { OptionSelect } from '@/components/ui/option-select';
import { FIELD } from '../homebrewFormData';
import { CheckboxField } from './CheckboxField';

const LEVELS = Array.from({ length: MAX_SPELL_LEVEL + 1 }, (_, level) => String(level));

export function SpellFields({ initial }: { readonly initial: SpellData }) {
  const t = useTranslations();
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={FIELD.level}>{t('homebrew.form.level')}</Label>
          <OptionSelect
            id={FIELD.level}
            name={FIELD.level}
            defaultValue={String(initial.level)}
            options={LEVELS.map((level) => ({ value: level, label: t('spells.level', { level: Number(level) }) }))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={FIELD.school}>{t('homebrew.form.school')}</Label>
          <OptionSelect<SpellSchool>
            id={FIELD.school}
            name={FIELD.school}
            defaultValue={initial.school}
            options={SPELL_SCHOOLS.map((school) => ({ value: school, label: t(`spells.schools.${school}`) }))}
          />
        </div>
        <TextField name={FIELD.castingTime} label={t('spells.fields.castingTime')} value={initial.castingTime} />
        <TextField name={FIELD.range} label={t('spells.fields.range')} value={initial.range} />
        <TextField name={FIELD.duration} label={t('spells.fields.duration')} value={initial.duration} />
      </div>
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">{t('spells.fields.components')}</legend>
        <div className="flex flex-wrap gap-4">
          <CheckboxField name={FIELD.verbal} label={t('homebrew.form.verbal')} checked={initial.components.verbal} />
          <CheckboxField name={FIELD.somatic} label={t('homebrew.form.somatic')} checked={initial.components.somatic} />
          <CheckboxField
            name={FIELD.material}
            label={t('homebrew.form.material')}
            checked={initial.components.material !== null}
          />
        </div>
        <Input
          name={FIELD.materialText}
          aria-label={t('homebrew.form.materialText')}
          placeholder={t('homebrew.form.materialText')}
          maxLength={200}
          defaultValue={initial.components.material ?? ''}
        />
      </fieldset>
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">{t('spells.filters.flags')}</legend>
        <div className="flex flex-wrap gap-4">
          <CheckboxField name={FIELD.ritual} label={t('spells.ritual')} checked={initial.ritual} />
          <CheckboxField name={FIELD.concentration} label={t('spells.concentration')} checked={initial.concentration} />
        </div>
      </fieldset>
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">{t('spells.fields.classes')}</legend>
        <div className="flex flex-wrap gap-4">
          {SPELLCASTING_CLASSES.map((spellClass) => (
            <CheckboxField
              key={spellClass}
              name={FIELD.classes}
              value={spellClass}
              label={t(`spells.classes.${spellClass}`)}
              checked={initial.classes.includes(spellClass)}
            />
          ))}
        </div>
      </fieldset>
    </>
  );
}

function TextField(props: { readonly name: string; readonly label: string; readonly value: string }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={props.name}>{props.label}</Label>
      <Input id={props.name} name={props.name} required maxLength={200} defaultValue={props.value} />
    </div>
  );
}
