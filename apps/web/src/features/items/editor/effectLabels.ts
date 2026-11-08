import type { ArmorClassFormula, D20Scope, EffectChange, StatChange } from '@dnd/domain';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** „Rüstungsklasse +1“, „Vorteil auf Rettungswürfe (Konstitution)“, „Resistenz gegen Gift“ */
export function effectText(change: EffectChange, t: Translate): string {
  switch (change.kind) {
    case 'stat':
      return statText(change, t);
    case 'd20Bonus':
      return t('itemEditor.effects.d20BonusText', { amount: signed(change.amount), scope: scopeText(change.scope, t) });
    case 'd20Dice':
      return t('itemEditor.effects.d20BonusText', {
        amount: signedDice(change.dice),
        scope: scopeText(change.scope, t),
      });
    case 'rollMode':
      return t(`itemEditor.effects.rollModeText.${change.mode}`, { scope: scopeText(change.scope, t) });
    case 'autoFail':
      return t('itemEditor.effects.autoFailText', { scope: scopeText(change.scope, t) });
    case 'armorClassFormula':
      return armorFormulaText(change.formula, t);
    case 'damageDefense':
      return t(`itemEditor.effects.defenseText.${change.defense}`, {
        type:
          change.damageType === 'all' ? t('itemEditor.effects.allDamage') : t(`items.damageTypes.${change.damageType}`),
      });
    case 'weaponBonus':
      return t('itemEditor.effects.weaponBonusText', {
        attack: signed(change.attack),
        damage: signed(change.damage),
        weapons: t(`itemEditor.effects.weaponConditions.${change.when}`),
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

function scopeText(scope: D20Scope, t: Translate): string {
  const test = t(`itemEditor.effects.tests.${scope.test ?? 'all'}`);
  return scope.ability === undefined ? test : `${test} (${t(`attributes.${scope.ability}`)})`;
}

function signed(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : `+${value}`;
}

function signedDice(dice: string): string {
  return dice.startsWith('-') ? `−${dice.slice(1)}` : `+${dice}`;
}
