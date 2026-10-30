'use client';

import { useTranslations } from 'next-intl';
import { ChoiceCard, ChoiceGrid } from '../wizard/ChoiceCard';
import type { LevelUpStepProps } from './levelUpInput';
import { withSubclass } from './levelUpDraft';

/** Die Unterklasse, sobald die Klasse sie mit dieser Stufe bekommt */
export function SubclassStep({ input, resolved, draft, onChange }: LevelUpStepProps) {
  const t = useTranslations('characters.levelUp');
  const { target } = draft.levelUp;
  const choice = target.kind === 'existing' ? resolved.build.classes[target.index]?.characterClass : undefined;
  const classId = target.kind === 'new' ? target.id : choice?.source === 'compendium' ? choice.id : null;
  const subclasses = classId === null ? [] : (input.options.subclasses[classId] ?? []);
  if (subclasses.length === 0) {
    return <p className="rounded-2xl border border-dashed p-6 text-muted-foreground">{t('noSubclasses')}</p>;
  }
  return (
    <ChoiceGrid label={t('steps.subclass')}>
      {subclasses.map((name) => (
        <ChoiceCard
          key={name}
          title={name}
          selected={draft.levelUp.subclass === name}
          onSelect={() => onChange(withSubclass(draft, name))}
        />
      ))}
    </ChoiceGrid>
  );
}
