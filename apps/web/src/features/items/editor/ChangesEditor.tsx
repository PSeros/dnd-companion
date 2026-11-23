'use client';

import {
  ABILITIES,
  type Ability,
  CREATURE_THREATS,
  type CreatureThreat,
  D20_TESTS,
  D20_THREATS,
  type D20Threat,
  DAMAGE_DEFENSES,
  DAMAGE_TYPES,
  type DamageType,
  EFFECT_CONDITIONS,
  type EffectChange,
  NUMERIC_STATS,
  SENSES,
  type Skill,
  SKILLS,
  WEAPON_CONDITIONS,
  type WeaponCondition,
} from '@dnd/domain';
import { Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { type ChangeInput, type ChangeKind, changeOf, START_INPUT, withKind } from './changeInput';
import { CHECK, FIELD, SELECT } from './editorStyles';
import { effectText } from './effectLabels';

const OPERATIONS = ['add', 'set', 'atLeast', 'multiply'] as const;
const MOVEMENTS = ['fly', 'climb', 'swim', 'burrow'] as const;

type Translate = ReturnType<typeof useTranslations>;
type InputsProps = { readonly input: ChangeInput; readonly onChange: (changes: Partial<ChangeInput>) => void };

/**
 * Änderungen am Bogen sammeln: oben die gewählten, darunter eine Zeile für die nächste. Gegenstand und Homebrew teilen
 * sich den Editor; `kinds` legt fest, welche Arten es gibt.
 */
export function ChangesEditor(props: {
  readonly legend: string;
  readonly kinds: readonly ChangeKind[];
  readonly changes: readonly EffectChange[];
  readonly onChange: (changes: readonly EffectChange[]) => void;
  /** Steht an jeder Zeile, etwa „wenn eingestimmt“ */
  readonly note?: string;
}) {
  const t = useTranslations();
  const [input, setInput] = useState<ChangeInput>(withKind(START_INPUT, props.kinds[0] ?? 'stat'));
  const set = (changes: Partial<ChangeInput>) => setInput({ ...input, ...changes });
  const next = changeOf(input);
  const Inputs = INPUTS[input.kind];
  return (
    <fieldset className="space-y-3">
      <legend className="mb-2 text-xs text-muted-foreground">{props.legend}</legend>
      {props.changes.length > 0 && (
        <ul className="space-y-1.5">
          {props.changes.map((change, index) => (
            <li key={index} className="flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm">
              <span className="min-w-0 flex-1 text-heading">{effectText(change, t)}</span>
              {props.note !== undefined && (
                <span className="rounded-md border px-2 py-0.5 text-xs text-muted-foreground">{props.note}</span>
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
        <Choice
          label={t('itemEditor.effects.kind')}
          value={input.kind}
          options={props.kinds.map((kind) => [kind, t(`itemEditor.effects.kinds.${kind}`)])}
          onChange={(kind) => setInput(withKind(input, kind))}
        />
        <Inputs input={input} onChange={set} />
        <Button
          type="button"
          variant="outline"
          disabled={next === null}
          onClick={() => next !== null && props.onChange([...props.changes, next])}
        >
          <Plus aria-hidden />
          {t('itemEditor.effects.add')}
        </Button>
      </div>
    </fieldset>
  );
}

const INPUTS: Readonly<Record<ChangeKind, (props: InputsProps) => ReactNode>> = {
  stat: StatInputs,
  d20Bonus: (props) => (
    <>
      <TextField field="value" label="value" {...props} />
      <ScopeInputs {...props} />
    </>
  ),
  d20Dice: (props) => (
    <>
      <TextField field="dice" label="dice" {...props} />
      <ScopeInputs {...props} />
    </>
  ),
  rollMode: RollModeInputs,
  damageDefense: DefenseInputs,
  movement: MovementInputs,
  sense: SenseInputs,
  conditionImmunity: ConditionInputs,
  weaponDamageDice: WeaponDiceInputs,
  weaponBonus: WeaponBonusInputs,
  minimumRoll: MinimumRollInputs,
  halfProficiency: HalfProficiencyInputs,
  criticalRange: (props) => <TextField field="value" label="criticalFace" {...props} />,
  autoFail: ScopeInputs,
};

function StatInputs({ input, onChange }: InputsProps) {
  const t = useTranslations('itemEditor.effects');
  return (
    <>
      <Choice
        label={t('stat')}
        value={input.stat}
        options={NUMERIC_STATS.map((stat) => [stat, t(`stats.${stat}`)])}
        onChange={(stat) => onChange({ stat })}
      />
      <Choice
        label={t('operation')}
        value={input.operation}
        options={OPERATIONS.map((operation) => [operation, t(`operations.${operation}`)])}
        onChange={(operation) => onChange({ operation })}
      />
      <TextField field="value" label="value" input={input} onChange={onChange} />
      {input.operation === 'add' && <TextField field="maximum" label="maximum" input={input} onChange={onChange} />}
    </>
  );
}

function RollModeInputs(props: InputsProps) {
  const t = useTranslations('itemEditor.effects');
  return (
    <>
      <Choice
        label={t('mode')}
        value={props.input.mode}
        options={(['advantage', 'disadvantage'] as const).map((mode) => [mode, t(`modes.${mode}`)])}
        onChange={(mode) => props.onChange({ mode })}
      />
      <ScopeInputs {...props} />
    </>
  );
}

function MinimumRollInputs(props: InputsProps) {
  const t = useTranslations('itemEditor.effects');
  return (
    <>
      <TextField field="value" label="minimumFace" {...props} />
      <ScopeInputs {...props} />
      <label className={`${CHECK} pb-2`}>
        <input
          type="checkbox"
          checked={props.input.proficientOnly}
          onChange={(event) => props.onChange({ proficientOnly: event.target.checked })}
          className="size-4 accent-primary"
        />
        {t('proficientOnly')}
      </label>
    </>
  );
}

function HalfProficiencyInputs(props: InputsProps) {
  const t = useTranslations('itemEditor.effects');
  return (
    <>
      <Choice
        label={t('rounding')}
        value={props.input.rounding}
        options={(['down', 'up'] as const).map((rounding) => [rounding, t(`roundings.${rounding}`)])}
        onChange={(rounding) => props.onChange({ rounding })}
      />
      <ScopeInputs {...props} />
    </>
  );
}

function DefenseInputs({ input, onChange }: InputsProps) {
  const t = useTranslations();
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
        options={[['all', t('itemEditor.effects.allDamage')], ...damageTypeOptions(t)]}
        onChange={(damageType) => onChange({ damageType })}
      />
    </>
  );
}

function MovementInputs({ input, onChange }: InputsProps) {
  const t = useTranslations();
  return (
    <>
      <Choice
        label={t('itemEditor.effects.movement')}
        value={input.movement}
        options={MOVEMENTS.map((mode) => [mode, t(`monsters.movement.${mode}`)])}
        onChange={(movement) => onChange({ movement })}
      />
      <Choice
        label={t('itemEditor.effects.speed')}
        value={input.speed === 'walking' ? 'walking' : 'meters'}
        options={[
          ['meters', t('itemEditor.effects.meters')],
          ['walking', t('itemEditor.effects.walkingSpeed')],
        ]}
        onChange={(choice) => onChange({ speed: choice === 'walking' ? 'walking' : '9' })}
      />
      {input.speed !== 'walking' && <TextField field="speed" label="metersValue" input={input} onChange={onChange} />}
    </>
  );
}

function SenseInputs({ input, onChange }: InputsProps) {
  const t = useTranslations('itemEditor.effects');
  return (
    <>
      <Choice
        label={t('sense')}
        value={input.sense}
        options={SENSES.map((sense) => [sense, t(`senses.${sense}`)])}
        onChange={(sense) => onChange({ sense })}
      />
      <TextField field="speed" label="metersValue" input={input} onChange={onChange} />
    </>
  );
}

function ConditionInputs({ input, onChange }: InputsProps) {
  const t = useTranslations();
  return (
    <Choice
      label={t('itemEditor.effects.condition')}
      value={input.condition}
      options={EFFECT_CONDITIONS.map((condition) => [condition, t(`characters.sheet.conditionNames.${condition}`)])}
      onChange={(condition) => onChange({ condition })}
    />
  );
}

function WeaponDiceInputs(props: InputsProps) {
  const t = useTranslations();
  return (
    <>
      <TextField field="dice" label="dice" {...props} />
      <Choice
        label={t('itemEditor.damageType')}
        value={props.input.weaponDamageType}
        options={[['weapon', t('itemEditor.effects.weaponDamageType')], ...damageTypeOptions(t)]}
        onChange={(weaponDamageType) => props.onChange({ weaponDamageType })}
      />
      <Choice
        label={t('itemEditor.effects.weapons')}
        value={props.input.weapons}
        options={[['any', t('itemEditor.effects.anyWeapon')], ...weaponOptions(t)]}
        onChange={(weapons) => props.onChange({ weapons })}
      />
      <Choice
        label={t('itemEditor.effects.against')}
        value={props.input.creature}
        options={[
          ['any', t('itemEditor.effects.againstAlways')],
          ...CREATURE_THREATS.map((threat): [CreatureThreat, string] => [threat, threatLabel(threat, t)]),
        ]}
        onChange={(creature) => props.onChange({ creature })}
      />
      <label className={`${CHECK} pb-2`}>
        <input
          type="checkbox"
          checked={props.input.onNatural20}
          onChange={(event) => props.onChange({ onNatural20: event.target.checked })}
          className="size-4 accent-primary"
        />
        {t('items.onNatural20')}
      </label>
    </>
  );
}

/** Ein Bonus braucht eine Waffenbedingung; ohne Wahl gilt er für Nahkampfwaffen. */
function WeaponBonusInputs(props: InputsProps) {
  const t = useTranslations();
  return (
    <>
      <TextField field="attack" label="attack" {...props} />
      <TextField field="damage" label="damage" {...props} />
      <Choice
        label={t('itemEditor.effects.weapons')}
        value={props.input.weapons === 'any' ? 'meleeWeapon' : props.input.weapons}
        options={weaponOptions(t)}
        onChange={(weapons) => props.onChange({ weapons })}
      />
    </>
  );
}

/** Bei Attributswürfen auch eine Fertigkeit; sie legt das Attribut fest, darum fällt das Attributfeld dann weg. */
function ScopeInputs({ input, onChange }: InputsProps) {
  const t = useTranslations();
  const skillChosen = input.test === 'abilityCheck' && input.skill !== 'any';
  return (
    <>
      <Choice
        label={t('itemEditor.effects.test')}
        value={input.test}
        options={(['all', ...D20_TESTS] as const).map((test) => [test, t(`itemEditor.effects.tests.${test}`)])}
        onChange={(test) => onChange({ test })}
      />
      {input.test === 'abilityCheck' && (
        <Choice
          label={t('itemEditor.effects.skill')}
          value={input.skill}
          options={[
            ['any', t('itemEditor.effects.anySkill')],
            ...SKILLS.map((skill): [Skill, string] => [skill, t(`skills.${skill}`)]).toSorted((first, second) =>
              first[1].localeCompare(second[1], 'de'),
            ),
          ]}
          onChange={(skill) => onChange({ skill })}
        />
      )}
      {!skillChosen && (
        <Choice
          label={t('itemEditor.effects.ability')}
          value={input.ability}
          options={[
            ['any', t('itemEditor.effects.anyAbility')],
            ...ABILITIES.map((ability): [Ability, string] => [ability, t(`attributes.${ability}`)]),
          ]}
          onChange={(ability) => onChange({ ability })}
        />
      )}
      <Choice
        label={t('itemEditor.effects.against')}
        value={input.against}
        options={[
          ['none', t('itemEditor.effects.againstAlways')],
          ...D20_THREATS.map((threat): [D20Threat, string] => [threat, threatLabel(threat, t)]),
        ]}
        onChange={(against) => onChange({ against })}
      />
    </>
  );
}

type TextFieldName = 'value' | 'maximum' | 'dice' | 'speed' | 'attack' | 'damage';

function TextField(props: InputsProps & { readonly field: TextFieldName; readonly label: string }) {
  const t = useTranslations('itemEditor.effects');
  return (
    <label className={FIELD}>
      {t(props.label)}
      <Input
        inputMode={props.field === 'dice' ? 'text' : 'decimal'}
        value={props.input[props.field]}
        onChange={(event) => props.onChange({ [props.field]: event.target.value })}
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

function weaponOptions(t: Translate): [WeaponCondition, string][] {
  return WEAPON_CONDITIONS.map((when) => [when, t(`itemEditor.effects.weaponConditions.${when}`)]);
}

/** „gegen Gift“, „zum Halten der Konzentration“ */
function threatLabel(threat: D20Threat, t: Translate): string {
  return t(`itemEditor.effects.threats.${threat}`);
}

function damageTypeOptions(t: Translate): [DamageType, string][] {
  return DAMAGE_TYPES.map((type) => [type, t(`items.damageTypes.${type}`)]);
}
