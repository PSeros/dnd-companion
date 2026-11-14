'use client';

import {
  ABILITIES,
  type Ability,
  type ActionDuration,
  type ActionTargets,
  EFFECT_CONDITIONS,
  type EffectCondition,
  type ItemAction,
} from '@dnd/domain';
import { Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CHANGE_KINDS } from '../../items/editor/changeInput';
import { ChangesEditor } from '../../items/editor/ChangesEditor';
import { CHECK, FIELD } from '../../items/editor/editorStyles';
import { ChipGroup } from '../../items/editor/WeaponFields';
import { Choice, ChipToggles, NumberField } from './fields';
import { ANY_CREATURE, type MechanicsOwner, removedAt, replacedAt } from './mechanicsDraft';

type Action<K extends ItemAction['kind']> = Extract<ItemAction, { readonly kind: K }>;

interface FieldsProps<K extends ItemAction['kind']> {
  readonly owner: MechanicsOwner;
  readonly action: Action<K>;
  readonly onChange: (action: Action<K>) => void;
}

/** Die Felder eines Bausteins, der beim Wirken, Auslösen oder Benutzen etwas tut */
export function ActionFields(props: {
  readonly owner: MechanicsOwner;
  readonly action: ItemAction;
  readonly creatures: readonly string[];
  readonly onChange: (action: ItemAction) => void;
}) {
  const { owner, action, onChange } = props;
  switch (action.kind) {
    case 'effect':
      return <EffectFields owner={owner} action={action} onChange={onChange} />;
    case 'heal':
      return <HealFields owner={owner} action={action} onChange={onChange} />;
    case 'temporaryHitPoints':
      return <TemporaryHitPointsFields owner={owner} action={action} onChange={onChange} />;
    case 'removeConditions':
      return <CureFields owner={owner} action={action} onChange={onChange} />;
    case 'summon':
      return <SummonFields owner={owner} action={action} creatures={props.creatures} onChange={onChange} />;
  }
}

function EffectFields({ owner, action, onChange }: FieldsProps<'effect'>) {
  const t = useTranslations('homebrew.mechanics');
  const tConditions = useTranslations('characters.sheet.conditionNames');
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <TargetsField owner={owner} targets={action.targets} onChange={(targets) => onChange({ ...action, targets })} />
        <DurationField duration={action.duration} onChange={(duration) => onChange({ ...action, duration })} />
      </div>
      <ChangesEditor
        legend={t('changesOnTargets')}
        kinds={CHANGE_KINDS}
        changes={action.changes}
        onChange={(changes) => onChange({ ...action, changes })}
      />
      <div className="flex">
        <Choice
          label={t('condition')}
          value={action.condition ?? 'none'}
          options={[
            ['none', t('none')],
            ...EFFECT_CONDITIONS.map((condition): [EffectCondition, string] => [condition, tConditions(condition)]),
          ]}
          onChange={(condition) => onChange(condition === 'none' ? withoutCondition(action) : { ...action, condition })}
        />
      </div>
      {owner === 'spell' && <HigherSlotsField action={action} onChange={onChange} />}
      <VariantsField action={action} onChange={onChange} />
    </>
  );
}

function withoutCondition({ condition: _condition, ...rest }: Action<'effect'>): Action<'effect'> {
  return rest;
}

/** Ab einem Platz-Grad gelten andere Werte statt der festen (der höchste passende gewinnt) */
function HigherSlotsField({ action, onChange }: Omit<FieldsProps<'effect'>, 'owner'>) {
  const t = useTranslations('homebrew.mechanics');
  const slots = action.higherSlots ?? [];
  const set = (higherSlots: typeof slots) => onChange({ ...action, higherSlots });
  return (
    <div className="space-y-3">
      {slots.map((slot, index) => (
        <div key={index} className="space-y-3 rounded-lg border p-3">
          <div className="flex items-end gap-2">
            <NumberField
              label={t('fromSlot')}
              value={slot.minSlot}
              range={[2, 9]}
              onChange={(minSlot) => set(replacedAt(slots, index, { ...slot, minSlot }))}
            />
            <RemoveButton
              label={t('removeHigherSlot', { slot: slot.minSlot })}
              onClick={() => set(removedAt(slots, index))}
            />
          </div>
          <ChangesEditor
            legend={t('changesInstead')}
            kinds={CHANGE_KINDS}
            changes={slot.changes}
            onChange={(changes) => set(replacedAt(slots, index, { ...slot, changes }))}
          />
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={() => set([...slots, { minSlot: 2, changes: [] }])}>
        <Plus aria-hidden />
        {t('addHigherSlot')}
      </Button>
    </div>
  );
}

/** Beim Wirken wird genau eine Variante gewählt; ihre Werte kommen zu den festen dazu. */
function VariantsField({ action, onChange }: Omit<FieldsProps<'effect'>, 'owner'>) {
  const t = useTranslations('homebrew.mechanics');
  const variants = action.variants ?? [];
  const set = (next: typeof variants) => onChange({ ...action, variants: next });
  return (
    <div className="space-y-3">
      {variants.map((variant, index) => (
        <div key={index} className="space-y-3 rounded-lg border p-3">
          <div className="flex items-end gap-2">
            <label className={`${FIELD} flex-1`}>
              {t('variantName')}
              <Input
                value={variant.name}
                maxLength={80}
                onChange={(event) => set(replacedAt(variants, index, { ...variant, name: event.target.value }))}
                className="h-9"
              />
            </label>
            <RemoveButton
              label={t('removeVariant', { name: variant.name })}
              onClick={() => set(removedAt(variants, index))}
            />
          </div>
          <ChangesEditor
            legend={t('changesOfVariant')}
            kinds={CHANGE_KINDS}
            changes={variant.changes}
            onChange={(changes) => set(replacedAt(variants, index, { ...variant, changes }))}
          />
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => set([...variants, { name: t('variantDefault', { number: variants.length + 1 }), changes: [] }])}
      >
        <Plus aria-hidden />
        {t('addVariant')}
      </Button>
    </div>
  );
}

function HealFields({ owner, action, onChange }: FieldsProps<'heal'>) {
  const t = useTranslations('homebrew.mechanics');
  const { targets, amount } = action;
  const fixed = typeof amount === 'number' ? amount : null;
  return (
    <>
      <TargetsField owner={owner} targets={targets} onChange={(next) => onChange({ ...action, targets: next })} />
      <div className="flex flex-wrap items-end gap-3">
        <AmountModes
          owner={owner}
          mode={amountModeOf(amount)}
          onChange={(mode) =>
            onChange(
              mode === 'spentCharges'
                ? { kind: 'heal', targets, amount: 'spentCharges' }
                : { kind: 'heal', targets, amount: mode === 'entered' ? 'entered' : 10 },
            )
          }
        />
        {fixed !== null && (
          <NumberField
            label={t('amount')}
            value={fixed}
            range={[1, 1000]}
            onChange={(next) => onChange({ ...action, amount: next })}
          />
        )}
        {owner === 'spell' && fixed !== null && 'perSlotAbove' in action && (
          <NumberField
            label={t('perSlotAmount')}
            value={action.perSlotAbove ?? 0}
            range={[0, 100]}
            onChange={(perSlotAbove) => onChange({ kind: 'heal', targets, amount: fixed, perSlotAbove })}
          />
        )}
      </div>
    </>
  );
}

const FORMULA = { perLevel: 0, ability: null, base: 5 } as const;

function TemporaryHitPointsFields({ owner, action, onChange }: FieldsProps<'temporaryHitPoints'>) {
  const t = useTranslations('homebrew.mechanics');
  const tAbilities = useTranslations('attributes');
  const { targets, amount } = action;
  const formula = typeof amount === 'object' ? amount : null;
  const setFormula = (changes: Partial<NonNullable<typeof formula>>) =>
    formula !== null && onChange({ kind: 'temporaryHitPoints', targets, amount: { ...formula, ...changes } });
  return (
    <>
      <TargetsField owner={owner} targets={targets} onChange={(next) => onChange({ ...action, targets: next })} />
      <div className="flex flex-wrap items-end gap-3">
        <AmountModes
          owner={owner}
          mode={amountModeOf(amount)}
          onChange={(mode) =>
            onChange(
              mode === 'spentCharges'
                ? { kind: 'temporaryHitPoints', targets, amount: 'spentCharges' }
                : { kind: 'temporaryHitPoints', targets, amount: mode === 'entered' ? 'entered' : FORMULA },
            )
          }
        />
        {formula !== null && (
          <>
            <NumberField
              label={t('base')}
              value={formula.base ?? 0}
              range={[0, 500]}
              onChange={(base) => setFormula({ base })}
            />
            <Choice
              label={t('plusAbility')}
              value={formula.ability ?? 'none'}
              options={[
                ['none', t('none')],
                ...ABILITIES.map((ability): [Ability, string] => [ability, tAbilities(ability)]),
              ]}
              onChange={(ability) => setFormula({ ability: ability === 'none' ? null : ability })}
            />
            <NumberField
              label={t('perLevel')}
              value={formula.perLevel}
              range={[0, 10]}
              onChange={(perLevel) => setFormula({ perLevel })}
            />
            {owner === 'spell' && (
              <NumberField
                label={t('perSlotAmount')}
                value={formula.perSlotAbove ?? 0}
                range={[0, 100]}
                onChange={(perSlotAbove) => setFormula({ perSlotAbove })}
              />
            )}
          </>
        )}
      </div>
    </>
  );
}

function CureFields({ owner, action, onChange }: FieldsProps<'removeConditions'>) {
  const t = useTranslations('homebrew.mechanics');
  const tConditions = useTranslations('characters.sheet.conditionNames');
  return (
    <>
      <TargetsField owner={owner} targets={action.targets} onChange={(targets) => onChange({ ...action, targets })} />
      <ChipToggles
        label={t('conditions')}
        values={action.conditions}
        options={EFFECT_CONDITIONS.map((condition) => [condition, tConditions(condition)])}
        onChange={(conditions) => conditions.length > 0 && onChange({ ...action, conditions })}
      />
      <ChipGroup
        label={t('pickLabel')}
        options={(['all', 'one'] as const).map((value) => ({ value, label: t(`pick.${value}`) }))}
        value={action.pick}
        onChange={(pick) => onChange({ ...action, pick })}
      />
    </>
  );
}

function SummonFields(props: FieldsProps<'summon'> & { readonly creatures: readonly string[] }) {
  const t = useTranslations('homebrew.mechanics');
  const { owner, action, onChange } = props;
  const [name, setName] = useState('');
  const add = () => {
    if (name.trim() !== '' && !action.creatures.includes(name.trim())) {
      onChange({ ...action, creatures: [...action.creatures, name.trim()] });
    }
    setName('');
  };
  return (
    <>
      <div className="space-y-2">
        <span className="text-xs text-muted-foreground">{t('creatures')}</span>
        <ul className="flex flex-wrap gap-1.5">
          {action.creatures.map((creature) => (
            <li key={creature} className="flex items-center gap-1 rounded-full border px-3 py-1 text-sm">
              {creature}
              <RemoveButton
                label={t('removeCreature', { name: creature })}
                onClick={() =>
                  onChange({ ...action, creatures: action.creatures.filter((other) => other !== creature) })
                }
              />
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <Input
            aria-label={t('creature')}
            list="homebrew-creatures"
            value={name}
            placeholder={t('creaturePlaceholder')}
            onChange={(event) => setName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                add();
              }
            }}
            className="h-9 max-w-xs"
          />
          <datalist id="homebrew-creatures">
            {props.creatures.map((creature) => (
              <option key={creature} value={creature} />
            ))}
          </datalist>
          <Button type="button" variant="outline" onClick={add}>
            <Plus aria-hidden />
            {t('addCreature')}
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <NumberField
          label={t('count')}
          value={action.count}
          range={[1, 50]}
          onChange={(count) => onChange({ ...action, count })}
        />
        {owner === 'spell' && (
          <NumberField
            label={t('perSlotCount')}
            value={action.perSlotAbove ?? 0}
            range={[0, 10]}
            onChange={(perSlotAbove) => onChange({ ...action, perSlotAbove })}
          />
        )}
        <label className={CHECK}>
          <input
            type="checkbox"
            checked={action.exclusive}
            onChange={(event) => onChange({ ...action, exclusive: event.target.checked })}
            className="size-4 accent-primary"
          />
          {t('exclusive')}
        </label>
      </div>
    </>
  );
}

type TargetMode = 'self' | 'allies' | 'any';

function TargetsField(props: {
  readonly owner: MechanicsOwner;
  readonly targets: ActionTargets;
  readonly onChange: (targets: ActionTargets) => void;
}) {
  const t = useTranslations('homebrew.mechanics');
  const { targets } = props;
  const mode: TargetMode = targets.self === true ? 'self' : targets.allies >= ANY_CREATURE ? 'any' : 'allies';
  const switchTo = (next: TargetMode) =>
    props.onChange(
      next === 'self'
        ? { allies: 1, perSlotAbove: 0, self: true }
        : { allies: next === 'any' ? ANY_CREATURE : 1, perSlotAbove: targets.perSlotAbove },
    );
  return (
    <div className="space-y-2">
      <span className="text-xs text-muted-foreground">{t('targets')}</span>
      <ChipGroup
        label={t('targets')}
        options={(['self', 'allies', 'any'] as const).map((value) => ({ value, label: t(`targetModes.${value}`) }))}
        value={mode}
        onChange={switchTo}
      />
      <div className="flex flex-wrap items-end gap-3">
        {mode === 'allies' && (
          <NumberField
            label={t('upTo')}
            value={targets.allies}
            range={[1, 20]}
            onChange={(allies) => props.onChange({ ...targets, allies })}
          />
        )}
        {props.owner === 'spell' && mode === 'allies' && (
          <NumberField
            label={t('perSlotTargets')}
            value={targets.perSlotAbove}
            range={[0, 10]}
            onChange={(perSlotAbove) => props.onChange({ ...targets, perSlotAbove })}
          />
        )}
      </div>
    </div>
  );
}

type DurationMode = 'rounds' | 'longRest' | 'untilEnded';

function DurationField(props: {
  readonly duration: ActionDuration;
  readonly onChange: (duration: ActionDuration) => void;
}) {
  const t = useTranslations('homebrew.mechanics');
  const { duration } = props;
  const mode: DurationMode =
    duration.rounds !== null ? 'rounds' : duration.endsOnRest === undefined ? 'untilEnded' : 'longRest';
  const switchTo = (next: DurationMode) => {
    const base = { concentration: duration.concentration };
    props.onChange(
      next === 'rounds'
        ? { ...base, rounds: 10 }
        : { ...base, rounds: null, ...(next === 'longRest' ? { endsOnRest: 'longRest' } : {}) },
    );
  };
  return (
    <div className="space-y-2">
      <span className="text-xs text-muted-foreground">{t('duration')}</span>
      <ChipGroup
        label={t('duration')}
        options={(['rounds', 'longRest', 'untilEnded'] as const).map((value) => ({
          value,
          label: t(`durationModes.${value}`),
        }))}
        value={mode}
        onChange={switchTo}
      />
      <div className="flex flex-wrap items-end gap-3">
        {duration.rounds !== null && (
          <NumberField
            label={t('rounds')}
            value={duration.rounds}
            range={[1, 14_400]}
            onChange={(rounds) => props.onChange({ ...duration, rounds })}
          />
        )}
        <label className={`${CHECK} pb-2`}>
          <input
            type="checkbox"
            checked={duration.concentration}
            onChange={(event) => props.onChange({ ...duration, concentration: event.target.checked })}
            className="size-4 accent-primary"
          />
          {t('concentration')}
        </label>
      </div>
    </div>
  );
}

type AmountMode = 'entered' | 'fixed' | 'spentCharges';

function amountModeOf(amount: string | number | object): AmountMode {
  return amount === 'entered' || amount === 'spentCharges' ? amount : 'fixed';
}

/** Eingetippt oder fest; an Gegenständen auch so viel, wie Ladungen verbraucht wurden (Seelenamulett) */
function AmountModes(props: {
  readonly owner: MechanicsOwner;
  readonly mode: AmountMode;
  readonly onChange: (mode: AmountMode) => void;
}) {
  const t = useTranslations('homebrew.mechanics');
  const modes: readonly AmountMode[] =
    props.owner === 'item' ? ['entered', 'fixed', 'spentCharges'] : ['entered', 'fixed'];
  return (
    <ChipGroup
      label={t('amount')}
      options={modes.map((value) => ({ value, label: t(`amountModes.${value}`) }))}
      value={props.mode}
      onChange={props.onChange}
    />
  );
}

function RemoveButton(props: { readonly label: string; readonly onClick: () => void }) {
  return (
    <Button type="button" variant="ghost" size="icon" aria-label={props.label} onClick={props.onClick}>
      <X aria-hidden />
    </Button>
  );
}
