'use client';

import {
  ABILITIES,
  type Ability,
  CHALLENGE_RATINGS,
  challengeRatingText,
  CREATURE_HIT_DIE,
  CREATURE_SIZES,
  CREATURE_TYPES,
  experienceForChallenge,
  MOVEMENT_MODES,
  SKILLS,
} from '@dnd/domain';
import { useTranslations } from 'next-intl';
import type { ComponentProps } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { signed } from '../../characters/wizard/wizardLabels';
import { CHECK, CHIP, FIELD, SECTION, SECTION_TITLE } from '../../items/editor/editorStyles';
import { Choice } from '../mechanics/fields';
import {
  CREATURE_TEXT_FIELDS,
  type CreatureDraft,
  type CreatureValues,
  skillBonus,
  withNextTraining,
} from './creatureDraft';

const NUMBER = new Intl.NumberFormat('de');
const DECIMAL = '\\d{1,3}([.,]\\d+)?';
const WHOLE = '\\d+';
const BONUS = '[+\\-]?\\d{1,2}';

interface SectionProps {
  readonly draft: CreatureDraft;
  readonly values: CreatureValues;
  readonly onChange: (changes: Partial<CreatureDraft>) => void;
}

export function BasicsSection({ draft, onChange }: Omit<SectionProps, 'values'>) {
  const t = useTranslations();
  return (
    <section aria-labelledby="basics-title" className={SECTION}>
      <h2 id="basics-title" className={SECTION_TITLE}>
        {t('itemEditor.basics')}
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <TextField
          label={t('itemEditor.name')}
          value={draft.name}
          onText={(name) => onChange({ name })}
          required
          maxLength={80}
          wide
        />
        <Choice
          label={t('monsters.filters.sizes')}
          value={draft.size}
          options={CREATURE_SIZES.map((size) => [size, t(`sizes.${size}`)])}
          onChange={(size) => onChange({ size })}
        />
        <Choice
          label={t('monsters.filters.types')}
          value={draft.type}
          options={CREATURE_TYPES.map((type) => [type, t(`monsters.types.${type}`)])}
          onChange={(type) => onChange({ type })}
        />
        <TextField
          label={t('creatureEditor.tags')}
          value={draft.tags}
          onText={(tags) => onChange({ tags })}
          maxLength={200}
        />
        <TextField
          label={t('creatureEditor.alignment')}
          value={draft.alignment}
          onText={(alignment) => onChange({ alignment })}
          maxLength={80}
        />
        <Choice
          label={t('monsters.filters.challenge')}
          value={String(draft.challengeRating)}
          options={CHALLENGE_RATINGS.map((rating) => [
            String(rating),
            `${challengeRatingText(rating)} · ${t('monsters.experience', { value: NUMBER.format(experienceForChallenge(rating)) })}`,
          ])}
          onChange={(rating) => onChange({ challengeRating: Number(rating) })}
        />
      </div>
    </section>
  );
}

/** Leere TP und Initiative folgen Trefferwürfeln und Geschicklichkeit; der Platzhalter zeigt den Wert. */
export function CombatSection({ draft, values, onChange }: SectionProps) {
  const t = useTranslations();
  return (
    <section aria-labelledby="combat-title" className={SECTION}>
      <h2 id="combat-title" className={SECTION_TITLE}>
        {t('creatureEditor.combat')}
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <TextField
          label={t('monsters.columns.armorClass')}
          value={draft.armorClass}
          onText={(armorClass) => onChange({ armorClass })}
          pattern={WHOLE}
          required
        />
        <TextField
          label={t('creatureEditor.armorNote')}
          value={draft.armorClassNote}
          onText={(armorClassNote) => onChange({ armorClassNote })}
          maxLength={200}
        />
        <TextField
          label={t('creatureEditor.hitDice', { die: CREATURE_HIT_DIE[draft.size] })}
          value={draft.hitDiceCount}
          onText={(hitDiceCount) => onChange({ hitDiceCount })}
          pattern="[1-9]\d?"
          required
        />
        <TextField
          label={t('monsters.columns.hitPoints')}
          value={draft.hitPoints}
          onText={(hitPoints) => onChange({ hitPoints })}
          pattern={WHOLE}
          placeholder={String(values.averageHitPoints)}
        />
        <TextField
          label={t('monsters.initiative')}
          value={draft.initiative}
          onText={(initiative) => onChange({ initiative })}
          pattern={BONUS}
          placeholder={signed(values.modifiers.dexterity)}
        />
        {MOVEMENT_MODES.map((mode) => (
          <TextField
            key={mode}
            label={t('creatureEditor.speed', { mode: t(`monsters.movement.${mode}`) })}
            value={draft.speeds[mode]}
            onText={(speed) => onChange({ speeds: { ...draft.speeds, [mode]: speed } })}
            pattern={DECIMAL}
            required={mode === 'walk'}
          />
        ))}
      </div>
      {draft.speeds.fly.trim() !== '' && (
        <label className={CHECK}>
          <input
            type="checkbox"
            checked={draft.hover}
            onChange={(event) => onChange({ hover: event.target.checked })}
            className="size-4 accent-primary"
          />
          {t('monsters.movement.hover')}
        </label>
      )}
    </section>
  );
}

export function AbilitiesSection({ draft, values, onChange }: SectionProps) {
  const t = useTranslations();
  const toggleSave = (ability: Ability) =>
    onChange({
      savingThrows: draft.savingThrows.includes(ability)
        ? draft.savingThrows.filter((other) => other !== ability)
        : [...draft.savingThrows, ability],
    });
  return (
    <section aria-labelledby="abilities-title" className={SECTION}>
      <h2 id="abilities-title" className={SECTION_TITLE}>
        {t('creatureEditor.abilities')}
      </h2>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {ABILITIES.map((ability) => (
          <div key={ability} className="flex flex-col items-center gap-1.5 rounded-xl border p-2">
            <span className="text-xs font-semibold text-muted-foreground">
              {t(`characters.abilityShort.${ability}`)}
            </span>
            <span className="text-xl font-semibold text-heading">{signed(values.modifiers[ability])}</span>
            <Input
              aria-label={t(`attributes.${ability}`)}
              value={draft.abilities[ability]}
              onChange={(event) => onChange({ abilities: { ...draft.abilities, [ability]: event.target.value } })}
              inputMode="numeric"
              pattern="[1-9]|[12]\d|30"
              required
              className="h-9 px-1 text-center"
            />
            <button
              type="button"
              aria-pressed={draft.savingThrows.includes(ability)}
              aria-label={t('creatureEditor.proficientSave', { ability: t(`attributes.${ability}`) })}
              onClick={() => toggleSave(ability)}
              className={`${CHIP} px-2 text-xs whitespace-nowrap`}
            >
              {t('monsters.savingThrow', { value: signed(values.savingThrows[ability]) })}
            </button>
          </div>
        ))}
      </div>
      <fieldset>
        <legend className="mb-2 text-xs text-muted-foreground">{t('monsters.fields.skills')}</legend>
        <div className="flex flex-wrap gap-1.5">
          {SKILLS.map((skill) => {
            const training = draft.skills[skill];
            return (
              <button
                key={skill}
                type="button"
                aria-pressed={training !== undefined}
                title={training === undefined ? undefined : t(`creatureEditor.training.${training}`)}
                onClick={() => onChange({ skills: withNextTraining(draft.skills, skill) })}
                className={`${CHIP} text-xs`}
              >
                {t(`skills.${skill}`)} {signed(skillBonus(skill, training, values))}
              </button>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}

export function PropertiesSection({ draft, onChange }: Omit<SectionProps, 'values'>) {
  const t = useTranslations();
  return (
    <section aria-labelledby="properties-title" className={SECTION}>
      <h2 id="properties-title" className={SECTION_TITLE}>
        {t('creatureEditor.properties')}
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {CREATURE_TEXT_FIELDS.map((field) => (
          <TextField
            key={field}
            label={t(`monsters.fields.${field}`)}
            value={draft.texts[field]}
            onText={(text) => onChange({ texts: { ...draft.texts, [field]: text } })}
            maxLength={400}
          />
        ))}
      </div>
    </section>
  );
}

function TextField(
  props: Omit<ComponentProps<typeof Input>, 'onChange' | 'value'> & {
    readonly label: string;
    readonly value: string;
    readonly onText: (text: string) => void;
    readonly wide?: boolean;
  },
) {
  const { label, onText, wide, ...input } = props;
  return (
    <label className={cn(FIELD, 'justify-end', wide === true && 'col-span-2')}>
      {label}
      <Input {...input} onChange={(event) => onText(event.target.value)} className="h-9" />
    </label>
  );
}
