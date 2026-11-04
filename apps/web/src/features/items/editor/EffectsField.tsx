'use client';

import {
  ABILITIES,
  type Ability,
  D20_TESTS,
  type D20Scope,
  type D20TestKind,
  DAMAGE_DEFENSES,
  DAMAGE_TYPES,
  type DamageDefense,
  type DamageType,
  type EffectChange,
  NUMERIC_STATS,
  type NumericStat,
} from '@dnd/domain';
import { Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FIELD, SELECT } from './editorStyles';
import { effectText } from './effectLabels';

const EFFECT_KINDS = ['stat', 'd20Bonus', 'rollMode', 'damageDefense'] as const;
type EffectKind = (typeof EFFECT_KINDS)[number];
const OPERATIONS = ['add', 'set', 'atLeast'] as const;

interface EffectInput {
  readonly kind: EffectKind;
  readonly stat: NumericStat;
  readonly operation: (typeof OPERATIONS)[number];
  readonly value: string;
  readonly test: D20TestKind | 'all';
  readonly ability: Ability | 'any';
  readonly mode: 'advantage' | 'disadvantage';
  readonly defense: DamageDefense;
  readonly damageType: DamageType | 'all';
}

const START: EffectInput = {
  kind: 'stat',
  stat: 'armorClass',
  operation: 'add',
  value: '1',
  test: 'savingThrow',
  ability: 'any',
  mode: 'advantage',
  defense: 'resistance',
  damageType: 'fire',
};

/** Was der Gegenstand am Körper (und eingestimmt, wenn er es verlangt) am Bogen ändert */
export function EffectsField(props: {
  readonly changes: readonly EffectChange[];
  readonly attunement: boolean;
  readonly onChange: (changes: readonly EffectChange[]) => void;
}) {
  const t = useTranslations();
  const [input, setInput] = useState<EffectInput>(START);
  const set = (changes: Partial<EffectInput>) => setInput({ ...input, ...changes });
  return (
    <fieldset className="space-y-3">
      <legend className="mb-2 text-xs text-muted-foreground">{t('itemEditor.effects.label')}</legend>
      {props.changes.length > 0 && (
        <ul className="space-y-1.5">
          {props.changes.map((change, index) => (
            <li key={index} className="flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm">
              <span className="min-w-0 flex-1 text-heading">{effectText(change, t)}</span>
              {props.attunement && (
                <span className="rounded-md border px-2 py-0.5 text-xs text-muted-foreground">
                  {t('itemEditor.effects.whenAttuned')}
                </span>
              )}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={t('itemEditor.effects.remove', { name: effectText(change, t) })}
                onClick={() => props.onChange(props.changes.filter((_, position) => position !== index))}
              >
                <X aria-hidden />
              </Button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-end gap-2 rounded-lg border border-dashed p-3">
        <label className={FIELD}>
          {t('itemEditor.effects.kind')}
          <select
            value={input.kind}
            onChange={(event) => set({ kind: event.target.value as EffectKind })}
            className={SELECT}
          >
            {EFFECT_KINDS.map((kind) => (
              <option key={kind} value={kind}>
                {t(`itemEditor.effects.kinds.${kind}`)}
              </option>
            ))}
          </select>
        </label>
        <EffectInputs input={input} onChange={set} />
        <Button type="button" variant="outline" onClick={() => props.onChange([...props.changes, changeOf(input)])}>
          <Plus aria-hidden />
          {t('itemEditor.effects.add')}
        </Button>
      </div>
    </fieldset>
  );
}

function EffectInputs(props: {
  readonly input: EffectInput;
  readonly onChange: (changes: Partial<EffectInput>) => void;
}) {
  const t = useTranslations();
  const { input, onChange } = props;
  switch (input.kind) {
    case 'stat':
      return (
        <>
          <Choice
            label={t('itemEditor.effects.stat')}
            value={input.stat}
            options={NUMERIC_STATS.map((stat) => [stat, t(`itemEditor.effects.stats.${stat}`)])}
            onChange={(stat) => onChange({ stat })}
          />
          <Choice
            label={t('itemEditor.effects.operation')}
            value={input.operation}
            options={OPERATIONS.map((operation) => [operation, t(`itemEditor.effects.operations.${operation}`)])}
            onChange={(operation) => onChange({ operation })}
          />
          <NumberInput input={input} onChange={onChange} />
        </>
      );
    case 'd20Bonus':
      return (
        <>
          <NumberInput input={input} onChange={onChange} />
          <ScopeInputs input={input} onChange={onChange} />
        </>
      );
    case 'rollMode':
      return (
        <>
          <Choice
            label={t('itemEditor.effects.mode')}
            value={input.mode}
            options={(['advantage', 'disadvantage'] as const).map((mode) => [
              mode,
              t(`itemEditor.effects.modes.${mode}`),
            ])}
            onChange={(mode) => onChange({ mode })}
          />
          <ScopeInputs input={input} onChange={onChange} />
        </>
      );
    case 'damageDefense':
      return (
        <>
          <Choice
            label={t('itemEditor.effects.defense')}
            value={input.defense}
            options={DAMAGE_DEFENSES.map((defense) => [defense, t(`itemEditor.effects.defenses.${defense}`)])}
            onChange={(defense) => onChange({ defense })}
          />
          <Choice
            label={t('itemEditor.damageType')}
            value={input.damageType}
            options={[
              ['all', t('itemEditor.effects.allDamage')],
              ...DAMAGE_TYPES.map((type): [DamageType, string] => [type, t(`items.damageTypes.${type}`)]),
            ]}
            onChange={(damageType) => onChange({ damageType })}
          />
        </>
      );
  }
}

function ScopeInputs(props: {
  readonly input: EffectInput;
  readonly onChange: (changes: Partial<EffectInput>) => void;
}) {
  const t = useTranslations();
  return (
    <>
      <Choice
        label={t('itemEditor.effects.test')}
        value={props.input.test}
        options={(['all', ...D20_TESTS] as const).map((test) => [test, t(`itemEditor.effects.tests.${test}`)])}
        onChange={(test) => props.onChange({ test })}
      />
      <Choice
        label={t('itemEditor.effects.ability')}
        value={props.input.ability}
        options={[
          ['any', t('itemEditor.effects.anyAbility')],
          ...ABILITIES.map((ability): [Ability, string] => [ability, t(`attributes.${ability}`)]),
        ]}
        onChange={(ability) => props.onChange({ ability })}
      />
    </>
  );
}

function NumberInput(props: {
  readonly input: EffectInput;
  readonly onChange: (changes: Partial<EffectInput>) => void;
}) {
  const t = useTranslations('itemEditor.effects');
  return (
    <label className={FIELD}>
      {t('value')}
      <Input
        type="number"
        min={-30}
        max={100}
        value={props.input.value}
        onChange={(event) => props.onChange({ value: event.target.value })}
        className="h-9 w-20"
      />
    </label>
  );
}

function Choice<T extends string>(props: {
  readonly label: string;
  readonly value: T;
  readonly options: readonly (readonly [T, string])[];
  readonly onChange: (value: T) => void;
}) {
  return (
    <label className={FIELD}>
      {props.label}
      <select value={props.value} onChange={(event) => props.onChange(event.target.value as T)} className={SELECT}>
        {props.options.map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}

function changeOf(input: EffectInput): EffectChange {
  const value = Math.trunc(Number(input.value) || 0);
  switch (input.kind) {
    case 'stat':
      return { kind: 'stat', stat: input.stat, operation: input.operation, value };
    case 'd20Bonus':
      return { kind: 'd20Bonus', scope: scopeOf(input), amount: value };
    case 'rollMode':
      return { kind: 'rollMode', scope: scopeOf(input), mode: input.mode };
    case 'damageDefense':
      return { kind: 'damageDefense', defense: input.defense, damageType: input.damageType };
  }
}

function scopeOf(input: EffectInput): D20Scope {
  return {
    ...(input.test === 'all' ? {} : { test: input.test }),
    ...(input.ability === 'any' ? {} : { ability: input.ability }),
  };
}
