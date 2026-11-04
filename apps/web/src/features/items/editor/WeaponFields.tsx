'use client';

import { ABILITIES, type Ability, DAMAGE_TYPES, type DamageType, WEAPON_PROPERTIES } from '@dnd/domain';
import { Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CHIP, FIELD, SECTION, SECTION_TITLE, SELECT } from './editorStyles';
import {
  DICE_PATTERN,
  type WeaponDraft,
  withDamagePart,
  withDamagePartChanged,
  withoutDamagePart,
  withPropertyToggled,
} from './itemDraft';

/** Schaden als Liste: der erste Teil bekommt den Attributsmodifikator, alle weiteren kommen ohne dazu. */
export function WeaponFields(props: {
  readonly weapon: WeaponDraft;
  readonly showsMastery: boolean;
  readonly onChange: (weapon: WeaponDraft) => void;
}) {
  const t = useTranslations();
  const { weapon, onChange } = props;
  const set = (changes: Partial<WeaponDraft>) => onChange({ ...weapon, ...changes });
  const usesRange = weapon.kind === 'ranged' || weapon.properties.includes('thrown');
  return (
    <section aria-labelledby="weapon-title" className={SECTION}>
      <h2 id="weapon-title" className={SECTION_TITLE}>
        {t('itemEditor.weapon')}
      </h2>
      <div className="flex flex-wrap gap-2">
        <ChipGroup
          label={t('itemEditor.weaponCategory')}
          options={(['simple', 'martial'] as const).map((value) => ({ value, label: t(`itemEditor.${value}`) }))}
          value={weapon.category}
          onChange={(category) => set({ category })}
        />
        <ChipGroup
          label={t('itemEditor.attackKind')}
          options={(['melee', 'ranged'] as const).map((value) => ({ value, label: t(`itemEditor.${value}`) }))}
          value={weapon.kind}
          onChange={(kind) => set({ kind })}
        />
      </div>
      <fieldset className="space-y-2">
        <legend className="mb-2 text-xs text-muted-foreground">{t('itemEditor.damage')}</legend>
        {weapon.damage.map((part, index) => (
          <div key={index} className="grid grid-cols-[5.5rem_minmax(0,9rem)_1fr_auto] items-center gap-2">
            <Input
              aria-label={`${t('itemEditor.dice')} ${index + 1}`}
              value={part.dice}
              onChange={(event) =>
                onChange(withDamagePartChanged(weapon, index, { ...part, dice: event.target.value }))
              }
              pattern={DICE_PATTERN}
              title={t('itemEditor.diceHint')}
              required
              className="h-9"
            />
            <select
              aria-label={`${t('itemEditor.damageType')} ${index + 1}`}
              value={part.type}
              onChange={(event) =>
                onChange(withDamagePartChanged(weapon, index, { ...part, type: event.target.value as DamageType }))
              }
              className={SELECT}
            >
              {DAMAGE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {t(`items.damageTypes.${type}`)}
                </option>
              ))}
            </select>
            <span className="truncate text-xs text-muted-foreground">
              {index === 0 ? t('itemEditor.baseDamage') : t('itemEditor.extraDamage')}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={t('itemEditor.removeDamage', { number: index + 1 })}
              onClick={() => onChange(withoutDamagePart(weapon, index))}
            >
              <X aria-hidden />
            </Button>
          </div>
        ))}
        <Button type="button" variant="outline" size="sm" onClick={() => onChange(withDamagePart(weapon, 'poison'))}>
          <Plus aria-hidden />
          {t('itemEditor.addDamage')}
        </Button>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-xs text-muted-foreground">{t('itemEditor.properties.label')}</legend>
        <div className="flex flex-wrap gap-1.5">
          {WEAPON_PROPERTIES.map((property) => (
            <button
              key={property}
              type="button"
              aria-pressed={weapon.properties.includes(property)}
              onClick={() => onChange(withPropertyToggled(weapon, property))}
              className={CHIP}
            >
              {t(`itemEditor.properties.${property}`)}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-4">
        <AbilitySelect value={weapon.ability} onChange={(ability) => set({ ability })} />
        {weapon.properties.includes('versatile') && (
          <label className={FIELD}>
            {t('itemEditor.versatileDice')}
            <Input
              value={weapon.versatileDice}
              onChange={(event) => set({ versatileDice: event.target.value })}
              pattern={DICE_PATTERN}
              title={t('itemEditor.diceHint')}
              placeholder="1W10"
              className="h-9"
            />
          </label>
        )}
        {usesRange && (
          <>
            <label className={FIELD}>
              {t('itemEditor.rangeNormal')}
              <Input
                type="number"
                min={1}
                max={1000}
                value={weapon.rangeNormal}
                onChange={(event) => set({ rangeNormal: event.target.value })}
                className="h-9"
              />
            </label>
            <label className={FIELD}>
              {t('itemEditor.rangeLong')}
              <Input
                type="number"
                min={1}
                max={1000}
                value={weapon.rangeLong}
                onChange={(event) => set({ rangeLong: event.target.value })}
                className="h-9"
              />
            </label>
          </>
        )}
        {props.showsMastery && (
          <label className={FIELD}>
            {t('itemEditor.mastery')}
            <Input
              value={weapon.mastery}
              onChange={(event) => set({ mastery: event.target.value })}
              maxLength={80}
              className="h-9"
            />
          </label>
        )}
      </div>
    </section>
  );
}

/** „Automatisch“ folgt den Regeln (Finesse, Fernkampf, Pakt der Klinge); sonst gilt das gewählte Attribut immer. */
function AbilitySelect(props: {
  readonly value: Ability | null;
  readonly onChange: (ability: Ability | null) => void;
}) {
  const t = useTranslations();
  return (
    <label className={FIELD}>
      {t('itemEditor.attackAbility')}
      <select
        value={props.value ?? ''}
        onChange={(event) => props.onChange(event.target.value === '' ? null : (event.target.value as Ability))}
        className={SELECT}
      >
        <option value="">{t('itemEditor.attackAbilityAuto')}</option>
        {ABILITIES.map((ability) => (
          <option key={ability} value={ability}>
            {t(`attributes.${ability}`)}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ChipGroup<T extends string>(props: {
  readonly label: string;
  readonly options: readonly { readonly value: T; readonly label: string }[];
  readonly value: T;
  readonly onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={props.label} className="flex flex-wrap gap-1.5">
      {props.options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === props.value}
          onClick={() => props.onChange(option.value)}
          className={CHIP}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
