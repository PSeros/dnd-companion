import { describe, expect, it } from 'vitest';
import { effectText } from './effectLabels';

const t = (key: string, values: Record<string, string | number> = {}) => `${key}(${Object.values(values).join('|')})`;
const ATTACK_ROLLS = 'itemEditor.effects.tests.attackRoll()';

describe('effectText', () => {
  it('Given Bonuswürfel, Then stehen sie mit Vorzeichen da', () => {
    const text = effectText({ kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' }, t);

    expect(text).toBe(`itemEditor.effects.d20BonusText(+1W4|${ATTACK_ROLLS})`);
  });

  it('Given Abzugswürfel, Then steht das Minuszeichen da', () => {
    const text = effectText({ kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '-1W4' }, t);

    expect(text).toBe(`itemEditor.effects.d20BonusText(−1W4|${ATTACK_ROLLS})`);
  });

  it('Given automatisches Scheitern, Then nennt es die Würfe', () => {
    const text = effectText({ kind: 'autoFail', scope: { test: 'attackRoll' } }, t);

    expect(text).toBe(`itemEditor.effects.autoFailText(${ATTACK_ROLLS})`);
  });

  it('Given eine Rüstungsformel, Then stehen Grundwert und Attribut da', () => {
    const formula = { name: 'Magierrüstung', base: 13, abilities: ['dexterity'] } as const;

    const text = effectText({ kind: 'armorClassFormula', formula }, t);

    expect(text).toBe(
      'itemEditor.effects.statOperations.set(itemEditor.effects.stats.armorClass()|13 + attributes.dexterity())',
    );
  });

  it('Given ein Waffenbonus, Then stehen Angriff, Schaden und Waffen da', () => {
    const text = effectText({ kind: 'weaponBonus', attack: -2, damage: 4, when: 'rangedWeapon' }, t);

    expect(text).toBe('itemEditor.effects.weaponBonusText(−2|+4|itemEditor.effects.weaponConditions.rangedWeapon())');
  });

  it('Given nur Schaden ohne Angriffsbonus (Kampfrausch), Then nennt der Text nur den Schaden', () => {
    const text = effectText({ kind: 'weaponBonus', attack: 0, damage: 2, when: 'strengthMeleeWeapon' }, t);

    expect(text).toBe(
      'itemEditor.effects.weaponDamageText(+2|itemEditor.effects.weaponConditions.strengthMeleeWeapon())',
    );
  });

  it('Given Stärke +2 bis höchstens 20, Then steht die Obergrenze dabei', () => {
    const text = effectText({ kind: 'stat', stat: 'strength', operation: 'add', value: 2, maximum: 20 }, t);

    expect(text).toBe(
      'itemEditor.effects.maximumText(itemEditor.effects.statOperations.add(itemEditor.effects.stats.strength()|+2)|20)',
    );
  });

  it('Given Zusatzschaden gegen Konstrukte bei natürlicher 20, Then stehen beide Bedingungen dabei', () => {
    const change = {
      kind: 'weaponDamageDice',
      dice: '7',
      damageType: null,
      against: 'constructs',
      onNatural20: true,
    } as const;

    const text = effectText(change, t);

    expect(text).toBe(
      'itemEditor.effects.weaponDiceText(+7|) itemEditor.effects.threats.constructs() items.onNatural20()',
    );
  });
});
