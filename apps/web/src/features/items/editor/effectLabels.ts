import type { D20Scope, EffectChange } from '@dnd/domain';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** „Rüstungsklasse +1“, „Vorteil auf Rettungswürfe (Konstitution)“, „Resistenz gegen Gift“ */
export function effectText(change: EffectChange, t: Translate): string {
  switch (change.kind) {
    case 'stat':
      return t(`itemEditor.effects.statOperations.${change.operation}`, {
        stat: t(`itemEditor.effects.stats.${change.stat}`),
        value: change.operation === 'add' ? signed(change.value) : change.value,
      });
    case 'd20Bonus':
      return t('itemEditor.effects.d20BonusText', { amount: signed(change.amount), scope: scopeText(change.scope, t) });
    case 'rollMode':
      return t(`itemEditor.effects.rollModeText.${change.mode}`, { scope: scopeText(change.scope, t) });
    case 'damageDefense':
      return t(`itemEditor.effects.defenseText.${change.defense}`, {
        type:
          change.damageType === 'all' ? t('itemEditor.effects.allDamage') : t(`items.damageTypes.${change.damageType}`),
      });
    default:
      return '';
  }
}

function scopeText(scope: D20Scope, t: Translate): string {
  const test = t(`itemEditor.effects.tests.${scope.test ?? 'all'}`);
  return scope.ability === undefined ? test : `${test} (${t(`attributes.${scope.ability}`)})`;
}

function signed(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : `+${value}`;
}
