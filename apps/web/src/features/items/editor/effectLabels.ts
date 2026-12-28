import type { ArmorClassFormula, D20Scope, EffectChange, StatChange } from '@dnd/domain';
import { speedText } from '../../compendium/presenters/characterOptionLabels';

type Translate = (key: string, values?: Record<string, string | number>) => string;

type D20Change = Extract<
  EffectChange,
  { readonly kind: 'd20Bonus' | 'd20Dice' | 'rollMode' | 'autoFail' | 'halfProficiency' | 'minimumRoll' }
>;
type WeaponChange = Extract<EffectChange, { readonly kind: 'weaponBonus' | 'weaponDamageDice' | 'criticalRange' }>;
type HealingChange = Extract<EffectChange, { readonly kind: 'healingBonus' | 'maximumHealing' }>;
type ValueChange = Exclude<EffectChange, D20Change | WeaponChange | HealingChange>;

const D20_KINDS: readonly EffectChange['kind'][] = [
  'd20Bonus',
  'd20Dice',
  'rollMode',
  'autoFail',
  'halfProficiency',
  'minimumRoll',
];
const WEAPON_KINDS: readonly EffectChange['kind'][] = ['weaponBonus', 'weaponDamageDice', 'criticalRange'];

/** „Rüstungsklasse +1“, „Vorteil auf Rettungswürfe (Konstitution)“, „Resistenz gegen Gift“ */
export function effectText(change: EffectChange, t: Translate): string {
  if (isD20Change(change)) {
    return d20Text(change, t);
  }
  if (isHealingChange(change)) {
    return healingText(change, t);
  }
  return isWeaponChange(change) ? weaponText(change, t) : valueText(change, t);
}

function isD20Change(change: EffectChange): change is D20Change {
  return D20_KINDS.includes(change.kind);
}

function isWeaponChange(change: EffectChange): change is WeaponChange {
  return WEAPON_KINDS.includes(change.kind);
}

function isHealingChange(change: EffectChange): change is HealingChange {
  return change.kind === 'healingBonus' || change.kind === 'maximumHealing';
}

function healingText(change: HealingChange, t: Translate): string {
  return change.kind === 'maximumHealing'
    ? t('itemEditor.effects.maximumHealingText')
    : t('itemEditor.effects.healingBonusText', {
        base: change.bonus.base,
        perSpellLevel: change.bonus.perSpellLevel,
      });
}

function d20Text(change: D20Change, t: Translate): string {
  const scope = scopeText(change.scope, t);
  switch (change.kind) {
    case 'd20Bonus':
      return t('itemEditor.effects.d20BonusText', { amount: signed(change.amount), scope });
    case 'd20Dice':
      return t('itemEditor.effects.d20BonusText', { amount: signedDice(change.dice), scope });
    case 'rollMode':
      return t(`itemEditor.effects.rollModeText.${change.mode}`, { scope });
    case 'autoFail':
      return t('itemEditor.effects.autoFailText', { scope });
    case 'halfProficiency':
      return t(`itemEditor.effects.halfProficiencyText.${change.rounding}`, { scope });
    case 'minimumRoll':
      return t(`itemEditor.effects.minimumRollText.${change.proficientOnly ? 'proficient' : 'any'}`, {
        value: change.value,
        scope,
      });
  }
}

function weaponText(change: WeaponChange, t: Translate): string {
  switch (change.kind) {
    case 'weaponBonus':
      return weaponBonusText(change, t);
    case 'criticalRange':
      return t('itemEditor.effects.criticalRangeText', { value: change.minimum });
    case 'weaponDamageDice':
      return weaponDiceText(change, t);
  }
}

/** Was null ist, nennt der Text nicht: „+2 auf Schaden mit Nahkampfwaffen mit Stärke“ */
function weaponBonusText(change: Extract<EffectChange, { readonly kind: 'weaponBonus' }>, t: Translate): string {
  const weapons = t(`itemEditor.effects.weaponConditions.${change.when}`);
  if (change.attack === 0) {
    return t('itemEditor.effects.weaponDamageText', { damage: signed(change.damage), weapons });
  }
  if (change.damage === 0) {
    return t('itemEditor.effects.weaponAttackText', { attack: signed(change.attack), weapons });
  }
  return t('itemEditor.effects.weaponBonusText', {
    attack: signed(change.attack),
    damage: signed(change.damage),
    weapons,
  });
}

/** Mit Waffenbedingung heißt es „bei Treffern mit Nahkampfwaffen“, sonst „bei Waffentreffern“. */
function weaponDiceText(change: Extract<EffectChange, { readonly kind: 'weaponDamageDice' }>, t: Translate): string {
  const dice = signedDice(change.dice);
  const when = change.when === undefined ? '' : 'When';
  const weapons = change.when === undefined ? '' : t(`itemEditor.effects.weaponConditions.${change.when}`);
  const text =
    change.damageType === null
      ? t(`itemEditor.effects.weaponDice${when}Text`, { dice, weapons })
      : t(`itemEditor.effects.weaponTypedDice${when}Text`, {
          dice,
          weapons,
          type: t(`items.damageTypes.${change.damageType}`),
        });
  return [
    text,
    ...(change.against === undefined ? [] : [t(`itemEditor.effects.threats.${change.against}`)]),
    ...(change.onNatural20 === true ? [t('items.onNatural20')] : []),
  ].join(' ');
}

function valueText(change: ValueChange, t: Translate): string {
  switch (change.kind) {
    case 'stat':
      return statText(change, t);
    case 'armorClassFormula':
      return armorFormulaText(change.formula, t);
    case 'damageDefense':
      return t(`itemEditor.effects.defenseText.${change.defense}`, {
        type:
          change.damageType === 'all' ? t('itemEditor.effects.allDamage') : t(`items.damageTypes.${change.damageType}`),
      });
    case 'movement':
      return t('itemEditor.effects.movementText', {
        mode: t(`monsters.movement.${change.mode}`),
        value: change.value === 'walking' ? t('itemEditor.effects.walkingSpeed') : speedText(change.value),
      });
    case 'sense':
      return t('itemEditor.effects.senseText', {
        sense: t(`itemEditor.effects.senses.${change.sense}`),
        value: speedText(change.value),
      });
    case 'conditionImmunity':
      return t('itemEditor.effects.conditionImmunityText', {
        condition: t(`characters.sheet.conditionNames.${change.condition}`),
      });
  }
}

function statText(change: StatChange, t: Translate): string {
  const text = t(`itemEditor.effects.statOperations.${change.operation}`, {
    stat: t(`itemEditor.effects.stats.${change.stat}`),
    value: change.operation === 'add' ? signed(change.value) : change.value,
  });
  return change.maximum === undefined ? text : t('itemEditor.effects.maximumText', { text, maximum: change.maximum });
}

function armorFormulaText(formula: ArmorClassFormula, t: Translate): string {
  return t('itemEditor.effects.statOperations.set', {
    stat: t('itemEditor.effects.stats.armorClass'),
    value: [String(formula.base), ...formula.abilities.map((ability) => t(`attributes.${ability}`))].join(' + '),
  });
}

/** „Rettungswürfe (Konstitution) gegen Gift“ */
function scopeText(scope: D20Scope, t: Translate): string {
  const tested = testText(scope, t);
  return scope.against === undefined
    ? tested
    : t('itemEditor.effects.againstText', { scope: tested, threat: t(`itemEditor.effects.threats.${scope.against}`) });
}

/** Die Fertigkeit ist genauer als ihr Attribut und steht darum statt ihm in Klammern. */
function testText(scope: D20Scope, t: Translate): string {
  const test = t(`itemEditor.effects.tests.${scope.test ?? 'all'}`);
  if (scope.skill !== undefined) {
    return `${test} (${t(`skills.${scope.skill}`)})`;
  }
  return scope.ability === undefined ? test : `${test} (${t(`attributes.${scope.ability}`)})`;
}

function signed(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : `+${value}`;
}

function signedDice(dice: string): string {
  return dice.startsWith('-') ? `−${dice.slice(1)}` : `+${dice}`;
}
