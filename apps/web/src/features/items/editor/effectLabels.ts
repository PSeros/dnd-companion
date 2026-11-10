import type { ArmorClassFormula, D20Scope, EffectChange, StatChange } from '@dnd/domain';
import { speedText } from '../../compendium/presenters/characterOptionLabels';

type Translate = (key: string, values?: Record<string, string | number>) => string;

type D20Change = Extract<EffectChange, { readonly kind: 'd20Bonus' | 'd20Dice' | 'rollMode' | 'autoFail' }>;
type WeaponChange = Extract<EffectChange, { readonly kind: 'weaponBonus' | 'weaponDamageDice' }>;
type ValueChange = Exclude<EffectChange, D20Change | WeaponChange>;

const D20_KINDS: readonly EffectChange['kind'][] = ['d20Bonus', 'd20Dice', 'rollMode', 'autoFail'];
const WEAPON_KINDS: readonly EffectChange['kind'][] = ['weaponBonus', 'weaponDamageDice'];

/** „Rüstungsklasse +1“, „Vorteil auf Rettungswürfe (Konstitution)“, „Resistenz gegen Gift“ */
export function effectText(change: EffectChange, t: Translate): string {
  if (isD20Change(change)) {
    return d20Text(change, t);
  }
  return isWeaponChange(change) ? weaponText(change, t) : valueText(change, t);
}

function isD20Change(change: EffectChange): change is D20Change {
  return D20_KINDS.includes(change.kind);
}

function isWeaponChange(change: EffectChange): change is WeaponChange {
  return WEAPON_KINDS.includes(change.kind);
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
  }
}

function weaponText(change: WeaponChange, t: Translate): string {
  if (change.kind === 'weaponBonus') {
    return t('itemEditor.effects.weaponBonusText', {
      attack: signed(change.attack),
      damage: signed(change.damage),
      weapons: t(`itemEditor.effects.weaponConditions.${change.when}`),
    });
  }
  return change.damageType === null
    ? t('itemEditor.effects.weaponDiceText', { dice: signedDice(change.dice) })
    : t('itemEditor.effects.weaponTypedDiceText', {
        dice: signedDice(change.dice),
        type: t(`items.damageTypes.${change.damageType}`),
      });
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
  }
}

function statText(change: StatChange, t: Translate): string {
  return t(`itemEditor.effects.statOperations.${change.operation}`, {
    stat: t(`itemEditor.effects.stats.${change.stat}`),
    value: change.operation === 'add' ? signed(change.value) : change.value,
  });
}

function armorFormulaText(formula: ArmorClassFormula, t: Translate): string {
  return t('itemEditor.effects.statOperations.set', {
    stat: t('itemEditor.effects.stats.armorClass'),
    value: [String(formula.base), ...formula.abilities.map((ability) => t(`attributes.${ability}`))].join(' + '),
  });
}

/** Die Fertigkeit ist genauer als ihr Attribut und steht darum statt ihm in Klammern. */
function scopeText(scope: D20Scope, t: Translate): string {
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
