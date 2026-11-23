import type {
  Ability,
  CreatureThreat,
  D20Scope,
  D20TestKind,
  D20Threat,
  DamageDefense,
  DamageType,
  EffectChange,
  EffectCondition,
  HalfRounding,
  NumericStat,
  Sense,
  Skill,
  SpecialMovementMode,
  StatOperation,
  WeaponCondition,
} from '@dnd/domain';

/** Was der Werte-Editor anbietet; Gegenstände nutzen nur einen Teil davon (die Domain prüft sie enger). */
export const CHANGE_KINDS = [
  'stat',
  'd20Bonus',
  'd20Dice',
  'rollMode',
  'damageDefense',
  'movement',
  'sense',
  'conditionImmunity',
  'weaponDamageDice',
  'weaponBonus',
  'minimumRoll',
  'halfProficiency',
  'criticalRange',
  'autoFail',
] as const;
export type ChangeKind = (typeof CHANGE_KINDS)[number];

/** Die Eingaben des Editors für die nächste Änderung; Zahlen bleiben Text, bis sie hinzugefügt wird. */
export interface ChangeInput {
  readonly kind: ChangeKind;
  readonly stat: NumericStat;
  readonly operation: StatOperation;
  readonly value: string;
  /** Höchstens bis dahin, nur beim Addieren; leer = ohne */
  readonly maximum: string;
  readonly dice: string;
  readonly test: D20TestKind | 'all';
  readonly ability: Ability | 'any';
  /** Nur bei Attributswürfen: eine Fertigkeit statt des ganzen Attributs (+1 auf Wahrnehmung) */
  readonly skill: Skill | 'any';
  /** Gilt nur gegen das hier und ist dann ein Hinweis am Wurf */
  readonly against: D20Threat | 'none';
  readonly mode: 'advantage' | 'disadvantage';
  readonly defense: DamageDefense;
  readonly damageType: DamageType | 'all';
  readonly movement: SpecialMovementMode;
  /** Meter oder „walking“ für „so schnell wie zu Fuß“ */
  readonly speed: string;
  readonly sense: Sense;
  readonly condition: EffectCondition;
  /** „weapon“: in der Schadensart der Waffe */
  readonly weaponDamageType: DamageType | 'weapon';
  readonly weapons: WeaponCondition | 'any';
  /** Zusatzschaden nur gegen diese Kreaturen */
  readonly creature: CreatureThreat | 'any';
  readonly onNatural20: boolean;
  readonly attack: string;
  readonly damage: string;
  readonly rounding: HalfRounding;
  /** Mindestwurf nur bei Würfen, in denen der Charakter geübt ist (Verlässliches Talent) */
  readonly proficientOnly: boolean;
}

export const START_INPUT: ChangeInput = {
  kind: 'stat',
  stat: 'armorClass',
  operation: 'add',
  value: '1',
  maximum: '',
  dice: '1W4',
  test: 'savingThrow',
  ability: 'any',
  skill: 'any',
  against: 'none',
  mode: 'advantage',
  defense: 'resistance',
  damageType: 'fire',
  movement: 'fly',
  speed: '9',
  sense: 'darkvision',
  condition: 'frightened',
  weaponDamageType: 'weapon',
  weapons: 'any',
  creature: 'any',
  onNatural20: false,
  attack: '0',
  damage: '2',
  rounding: 'down',
  proficientOnly: false,
};

/** „1W4“, für Abzüge „-1W4“ (Schwächen) */
const DICE = /^-?\d{1,2}W\d{1,3}$/;
/** Zusatzschaden auch als feste Zahl: „14“ bei einer natürlichen 20 */
const DAMAGE_DICE = /^-?\d{1,2}(W\d{1,3})?$/;

/** Die Änderung aus den Eingaben; null, solange Würfel nicht wie „1W4“ geschrieben sind */
export function changeOf(input: ChangeInput): EffectChange | null {
  return BUILDERS[input.kind](input);
}

const BUILDERS: Readonly<Record<ChangeKind, (input: ChangeInput) => EffectChange | null>> = {
  stat: (input) => ({
    kind: 'stat',
    stat: input.stat,
    operation: input.operation,
    value: whole(input.value),
    ...maximumOf(input),
  }),
  d20Bonus: (input) => ({ kind: 'd20Bonus', scope: scopeOf(input), amount: whole(input.value) }),
  d20Dice: (input) => withDice(input, DICE, (dice) => ({ kind: 'd20Dice', scope: scopeOf(input), dice })),
  rollMode: (input) => ({ kind: 'rollMode', scope: scopeOf(input), mode: input.mode }),
  damageDefense: (input) => ({ kind: 'damageDefense', defense: input.defense, damageType: input.damageType }),
  movement: (input) => ({
    kind: 'movement',
    mode: input.movement,
    value: input.speed === 'walking' ? 'walking' : metersOf(input.speed),
  }),
  sense: (input) => ({ kind: 'sense', sense: input.sense, value: metersOf(input.speed) }),
  conditionImmunity: (input) => ({ kind: 'conditionImmunity', condition: input.condition }),
  weaponDamageDice: (input) =>
    withDice(input, DAMAGE_DICE, (dice) => ({
      kind: 'weaponDamageDice',
      dice,
      damageType: input.weaponDamageType === 'weapon' ? null : input.weaponDamageType,
      ...(input.weapons === 'any' ? {} : { when: input.weapons }),
      ...(input.creature === 'any' ? {} : { against: input.creature }),
      ...(input.onNatural20 ? { onNatural20: true } : {}),
    })),
  weaponBonus: (input) => ({
    kind: 'weaponBonus',
    attack: whole(input.attack),
    damage: whole(input.damage),
    when: input.weapons === 'any' ? 'meleeWeapon' : input.weapons,
  }),
  minimumRoll: (input) =>
    withD20Face(input, (value) => ({
      kind: 'minimumRoll',
      scope: scopeOf(input),
      value,
      proficientOnly: input.proficientOnly,
    })),
  halfProficiency: (input) => ({ kind: 'halfProficiency', scope: scopeOf(input), rounding: input.rounding }),
  criticalRange: (input) => withD20Face(input, (minimum) => ({ kind: 'criticalRange', minimum })),
  autoFail: (input) => ({ kind: 'autoFail', scope: scopeOf(input) }),
};

/** Was eine Art beim Wechsel vorschlägt: Mindestwurf 10, kritisch ab 19 */
const KIND_DEFAULTS: Readonly<Partial<Record<ChangeKind, Partial<ChangeInput>>>> = {
  minimumRoll: { value: '10' },
  criticalRange: { value: '19' },
};

export function withKind(input: ChangeInput, kind: ChangeKind): ChangeInput {
  return { ...input, kind, ...KIND_DEFAULTS[kind] };
}

/** Eine Augenzahl des W20 von 2 bis 20; sonst null */
function withD20Face(input: ChangeInput, build: (face: number) => EffectChange): EffectChange | null {
  const face = whole(input.value);
  return face >= 2 && face <= 20 ? build(face) : null;
}

function withDice(input: ChangeInput, pattern: RegExp, build: (dice: string) => EffectChange): EffectChange | null {
  const dice = input.dice.trim().toUpperCase().replace('−', '-');
  return pattern.test(dice) ? build(dice) : null;
}

/** Ionenstein: +2, höchstens 20; eine Obergrenze gibt es nur beim Addieren. */
function maximumOf(input: ChangeInput): { readonly maximum?: number } {
  const maximum = whole(input.maximum);
  return input.operation === 'add' && input.maximum.trim() !== '' && maximum > 0 ? { maximum } : {};
}

/** Eine Fertigkeit gibt es nur bei Attributswürfen; sie legt das Attribut schon fest. */
function scopeOf(input: ChangeInput): D20Scope {
  if (input.test === 'abilityCheck' && input.skill !== 'any') {
    return { test: 'abilityCheck', skill: input.skill, ...againstOf(input) };
  }
  return {
    ...(input.test === 'all' ? {} : { test: input.test }),
    ...(input.ability === 'any' ? {} : { ability: input.ability }),
    ...againstOf(input),
  };
}

function againstOf(input: ChangeInput): Pick<D20Scope, 'against'> {
  return input.against === 'none' ? {} : { against: input.against };
}

function whole(text: string): number {
  return Math.trunc(Number(text.replace('−', '-')) || 0);
}

/** Deutsches Komma wie im Regelwerk („4,5“) */
function metersOf(text: string): number {
  return Math.max(0, Number(text.replace(',', '.')) || 0);
}
