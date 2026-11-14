'use client';

import {
  type ItemAction,
  type ItemPower,
  type ItemPowerCost,
  type ItemPowerEffect,
  type NumericStat,
  type StatChange,
  NUMERIC_STATS,
  RECHARGE_TRIGGERS,
} from '@dnd/domain';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { ActionFields } from '../../homebrew/mechanics/ActionFields';
import { Block, Choice, clamped, NumberField } from '../../homebrew/mechanics/fields';
import { ACTION_KINDS, newAction, removedAt, replacedAt } from '../../homebrew/mechanics/mechanicsDraft';
import { effectText } from './effectLabels';
import { CHIP, FIELD } from './editorStyles';

/** Was die Auswahlfelder vorschlagen: Namen aus Zauberliste und Bestiarium */
export interface ItemMechanicsOptions {
  readonly spells: readonly string[];
  readonly creatures: readonly string[];
}

type EffectKind = ItemPowerEffect['kind'];
type CostKind = ItemPowerCost['kind'];

const NEW_EFFECTS: Readonly<Record<EffectKind, ItemPowerEffect>> = {
  spell: { kind: 'spell', spell: '' },
  actions: { kind: 'actions', actions: [] },
  adjustment: { kind: 'adjustment', change: { kind: 'stat', stat: 'constitution', operation: 'add', value: 2 } },
};

const NEW_COSTS: Readonly<Record<CostKind, ItemPowerCost>> = {
  free: { kind: 'free' },
  consume: { kind: 'consume' },
  charges: { kind: 'charges', amount: 1 },
  chosenCharges: { kind: 'chosenCharges', min: 1, max: 3 },
  allCharges: { kind: 'allCharges' },
};

/** Eine Eigenschaft zum Benutzen: Name, was sie tut, was sie kostet und ob sie einen eigenen Vorrat hat */
export function PowerFields(props: {
  readonly power: ItemPower;
  readonly hasCharges: boolean;
  readonly options: ItemMechanicsOptions;
  readonly onChange: (power: ItemPower) => void;
}) {
  const t = useTranslations('itemEditor.mechanics');
  const { power, onChange } = props;
  return (
    <>
      <div className="flex flex-wrap items-end gap-3">
        <label className={FIELD}>
          {t('powerName')}
          <Input
            value={power.name}
            maxLength={80}
            required
            onChange={(event) => onChange({ ...power, name: event.target.value })}
            className="h-9 w-48"
          />
        </label>
        <Choice
          label={t('effect')}
          value={power.effect.kind}
          options={(['actions', 'spell', 'adjustment'] as const).map((kind) => [kind, t(`effects.${kind}`)])}
          onChange={(kind) => onChange({ ...power, effect: NEW_EFFECTS[kind] })}
        />
      </div>
      <EffectFields
        effect={power.effect}
        options={props.options}
        onChange={(effect) => onChange({ ...power, effect })}
      />
      <CostFields power={power} hasCharges={props.hasCharges} onChange={onChange} />
      <UsesFields power={power} onChange={onChange} />
    </>
  );
}

function EffectFields(props: {
  readonly effect: ItemPowerEffect;
  readonly options: ItemMechanicsOptions;
  readonly onChange: (effect: ItemPowerEffect) => void;
}) {
  const { effect, onChange } = props;
  switch (effect.kind) {
    case 'spell':
      return <SpellFields effect={effect} spells={props.options.spells} onChange={onChange} />;
    case 'actions':
      return <ActionsFields effect={effect} creatures={props.options.creatures} onChange={onChange} />;
    case 'adjustment':
      return <AdjustmentFields effect={effect} onChange={onChange} />;
  }
}

type SpellEffect = Extract<ItemPowerEffect, { readonly kind: 'spell' }>;

/** Grad, SG und Angriff nur, wenn der Gegenstand sie fest vorgibt; sonst gelten die Werte des Charakters. */
function SpellFields(props: {
  readonly effect: SpellEffect;
  readonly spells: readonly string[];
  readonly onChange: (effect: SpellEffect) => void;
}) {
  const t = useTranslations();
  const { effect, onChange } = props;
  const setOptional = (field: SpellValue, value: number | null) => onChange(withSpellValue(effect, field, value));
  return (
    <div className="flex flex-wrap items-end gap-3">
      <label className={FIELD}>
        {t('homebrew.mechanics.spellName')}
        <Input
          list="item-spells"
          value={effect.spell}
          required
          maxLength={80}
          placeholder={t('homebrew.mechanics.spellPlaceholder')}
          onChange={(event) => onChange({ ...effect, spell: event.target.value })}
          className="h-9 w-56"
        />
        <datalist id="item-spells">
          {props.spells.map((spell) => (
            <option key={spell} value={spell} />
          ))}
        </datalist>
      </label>
      <OptionalNumber
        label={t('itemEditor.mechanics.level')}
        value={effect.level}
        range={[0, 9]}
        onChange={(value) => setOptional('level', value)}
      />
      <OptionalNumber
        label={t('itemEditor.mechanics.saveDc')}
        value={effect.saveDc}
        range={[1, 30]}
        onChange={(value) => setOptional('saveDc', value)}
      />
      <OptionalNumber
        label={t('itemEditor.mechanics.attackBonus')}
        value={effect.attackBonus}
        range={[-20, 20]}
        onChange={(value) => setOptional('attackBonus', value)}
      />
    </div>
  );
}

type SpellValue = 'level' | 'saveDc' | 'attackBonus';

/** Ein leeres Feld gibt den Wert nicht vor. */
function withSpellValue(effect: SpellEffect, field: SpellValue, value: number | null): SpellEffect {
  const values = { level: effect.level, saveDc: effect.saveDc, attackBonus: effect.attackBonus, [field]: value };
  return {
    kind: 'spell',
    spell: effect.spell,
    ...(values.level == null ? {} : { level: values.level }),
    ...(values.saveDc == null ? {} : { saveDc: values.saveDc }),
    ...(values.attackBonus == null ? {} : { attackBonus: values.attackBonus }),
  };
}

type ActionsEffect = Extract<ItemPowerEffect, { readonly kind: 'actions' }>;

/** Ohne Wirkung zählt Benutzen nur die Kosten; die Wirkung bleibt Text. */
function ActionsFields(props: {
  readonly effect: ActionsEffect;
  readonly creatures: readonly string[];
  readonly onChange: (effect: ActionsEffect) => void;
}) {
  const t = useTranslations('homebrew.mechanics');
  const { effect, onChange } = props;
  const set = (actions: readonly ItemAction[]) => onChange({ kind: 'actions', actions });
  return (
    <div className="space-y-3">
      {effect.actions.map((action, index) => (
        <Block
          key={index}
          title={t('blocks.action', { moment: t('summary.onUse'), kind: t(`add.${action.kind}`) })}
          onRemove={() => set(removedAt(effect.actions, index))}
        >
          <ActionFields
            owner="item"
            action={action}
            creatures={props.creatures}
            onChange={(next) => set(replacedAt(effect.actions, index, next))}
          />
        </Block>
      ))}
      <div className="flex flex-wrap gap-1.5">
        {ACTION_KINDS.map((kind) => (
          <button
            key={kind}
            type="button"
            onClick={() => set([...effect.actions, newAction(kind, 'item')])}
            className={CHIP}
          >
            <Plus aria-hidden className="size-3.5" />
            {t(`add.${kind}`)}
          </button>
        ))}
      </div>
    </div>
  );
}

type AdjustmentEffect = Extract<ItemPowerEffect, { readonly kind: 'adjustment' }>;

/** Dauerhaft als eigene Anpassung am Charakter (Handbuch der körperlichen Gesundheit: KO +2, höchstens 30) */
function AdjustmentFields(props: {
  readonly effect: AdjustmentEffect;
  readonly onChange: (effect: AdjustmentEffect) => void;
}) {
  const t = useTranslations();
  const { change } = props.effect;
  if (change.kind !== 'stat' || change.operation !== 'add') {
    return <p className="text-sm text-heading">{effectText(change, t)}</p>;
  }
  const set = (changes: Partial<typeof change>) =>
    props.onChange({ kind: 'adjustment', change: { ...change, ...changes } });
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Choice
        label={t('itemEditor.effects.stat')}
        value={change.stat}
        options={NUMERIC_STATS.map((stat): [NumericStat, string] => [stat, t(`itemEditor.effects.stats.${stat}`)])}
        onChange={(stat) => set({ stat })}
      />
      <NumberField
        label={t('itemEditor.effects.value')}
        value={change.value}
        range={[-100, 100]}
        onChange={(value) => set({ value })}
      />
      <OptionalNumber
        label={t('itemEditor.effects.maximum')}
        value={change.maximum}
        range={[1, 30]}
        onChange={(maximum) => props.onChange({ kind: 'adjustment', change: withMaximum(change, maximum) })}
      />
    </div>
  );
}

function withMaximum({ maximum: _old, ...change }: StatChange, maximum: number | null): StatChange {
  return maximum === null ? change : { ...change, maximum };
}

/** Ladungen kosten nur Gegenstände mit Ladungen; Zauber auch mehr je höherem Grad. */
function CostFields(props: {
  readonly power: ItemPower;
  readonly hasCharges: boolean;
  readonly onChange: (power: ItemPower) => void;
}) {
  const t = useTranslations('itemEditor.mechanics');
  const { power, onChange } = props;
  const { cost } = power;
  const kinds: readonly CostKind[] = props.hasCharges
    ? ['free', 'consume', 'charges', 'chosenCharges', 'allCharges']
    : ['free', 'consume'];
  const set = (next: ItemPowerCost) => onChange({ ...power, cost: next });
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Choice
        label={t('cost')}
        value={cost.kind}
        options={kinds.map((kind) => [kind, t(`costs.${kind}`)])}
        onChange={(kind) => set(NEW_COSTS[kind])}
      />
      {cost.kind === 'charges' && <ChargeCostFields cost={cost} spell={power.effect.kind === 'spell'} onChange={set} />}
      {cost.kind === 'chosenCharges' && (
        <>
          <NumberField
            label={t('from')}
            value={cost.min}
            range={[1, 100]}
            onChange={(min) => set({ ...cost, min, max: Math.max(min, cost.max) })}
          />
          <NumberField
            label={t('to')}
            value={cost.max}
            range={[cost.min, 100]}
            onChange={(max) => set({ ...cost, max })}
          />
        </>
      )}
    </div>
  );
}

type ChargeCost = Extract<ItemPowerCost, { readonly kind: 'charges' }>;

function ChargeCostFields(props: {
  readonly cost: ChargeCost;
  readonly spell: boolean;
  readonly onChange: (cost: ChargeCost) => void;
}) {
  const t = useTranslations('itemEditor.mechanics');
  const { cost, onChange } = props;
  const base = withoutLevelCost(cost);
  return (
    <>
      <NumberField
        label={t('count')}
        value={cost.amount}
        range={[0, 100]}
        onChange={(amount) => onChange({ ...cost, amount })}
      />
      {props.spell && (
        <>
          <OptionalNumber
            label={t('perLevelAbove')}
            value={cost.perLevelAbove}
            range={[1, 100]}
            onChange={(perLevelAbove) =>
              onChange(perLevelAbove === null ? base : { ...cost, perLevelAbove, maxLevel: cost.maxLevel ?? 9 })
            }
          />
          {cost.perLevelAbove !== undefined && (
            <NumberField
              label={t('maxLevel')}
              value={cost.maxLevel ?? 9}
              range={[1, 9]}
              onChange={(maxLevel) => onChange({ ...cost, maxLevel })}
            />
          )}
        </>
      )}
    </>
  );
}

function withoutLevelCost({ perLevelAbove: _per, maxLevel: _max, ...cost }: ChargeCost): ChargeCost {
  return cost;
}

/** Ein eigener Vorrat ohne Ladungen, etwa einmal je Morgengrauen */
function UsesFields(props: { readonly power: ItemPower; readonly onChange: (power: ItemPower) => void }) {
  const t = useTranslations();
  const { power, onChange } = props;
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Choice
        label={t('itemEditor.mechanics.uses')}
        value={power.uses === undefined ? 'none' : 'own'}
        options={(['none', 'own'] as const).map((kind) => [kind, t(`itemEditor.mechanics.usesKinds.${kind}`)])}
        onChange={(kind) =>
          onChange(kind === 'none' ? withoutUses(power) : { ...power, uses: { count: 1, recharge: 'dawn' } })
        }
      />
      {power.uses !== undefined && (
        <>
          <NumberField
            label={t('itemEditor.mechanics.count')}
            value={power.uses.count}
            range={[1, 20]}
            onChange={(count) => power.uses !== undefined && onChange({ ...power, uses: { ...power.uses, count } })}
          />
          <Choice
            label={t('itemEditor.mechanics.usesRecharge')}
            value={power.uses.recharge}
            options={RECHARGE_TRIGGERS.map((recharge) => [recharge, t(`homebrew.mechanics.recharge.${recharge}`)])}
            onChange={(recharge) =>
              power.uses !== undefined && onChange({ ...power, uses: { ...power.uses, recharge } })
            }
          />
        </>
      )}
    </div>
  );
}

function withoutUses({ uses: _uses, ...power }: ItemPower): ItemPower {
  return power;
}

/** Leer heißt: nicht vorgegeben. */
function OptionalNumber(props: {
  readonly label: string;
  readonly value: number | undefined;
  readonly range: readonly [number, number];
  readonly onChange: (value: number | null) => void;
}) {
  const [min, max] = props.range;
  return (
    <label className={FIELD}>
      {props.label}
      <Input
        type="number"
        min={min}
        max={max}
        value={props.value ?? ''}
        onChange={(event) => {
          const text = event.target.value.trim();
          props.onChange(text === '' ? null : clamped(text, props.range));
        }}
        className="h-9 w-20"
      />
    </label>
  );
}
