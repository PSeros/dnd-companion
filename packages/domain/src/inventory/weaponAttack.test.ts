import { describe, expect, it } from 'vitest';
import type { Item, WeaponStats } from '../compendium/item';
import { NO_ITEM_MECHANICS } from '../compendium/itemMechanics';
import { isTrainedWith, weaponAttackOf } from './weaponAttack';

function aWeapon(name: string, stats: Partial<WeaponStats>, changes: Partial<Item> = {}): Item {
  return {
    id: `2014:${name}`,
    slug: name,
    source: 'srd51',
    edition: '2014',
    name,
    category: 'weapon',
    rarity: null,
    variant: null,
    attunement: false,
    attunementRequirement: null,
    cost: null,
    weight: 1,
    bundle: 1,
    weapon: {
      category: 'simple',
      kind: 'melee',
      damage: { dice: '1W6', type: 'slashing' },
      extraDamage: [],
      ability: null,
      versatileDice: null,
      range: null,
      properties: [],
      propertiesText: '',
      mastery: null,
      ...stats,
    },
    armor: null,
    bonus: null,
    container: null,
    contents: [],
    charges: null,
    mechanics: NO_ITEM_MECHANICS,
    description: '',
    ...changes,
  };
}

const sheet = {
  abilities: {
    strength: { score: 16, modifier: 3 },
    dexterity: { score: 12, modifier: 1 },
    constitution: { score: 16, modifier: 3 },
    intelligence: { score: 10, modifier: 0 },
    wisdom: { score: 12, modifier: 1 },
    charisma: { score: 8, modifier: -1 },
  },
  proficiencyBonus: 3,
  attackRolls: { bonus: 0, dice: [], mode: 'normal' as const, autoFail: false, conditional: [] },
  weaponEffects: [],
  extraWeaponDamage: [],
  criticalRange: 20,
};

const ARCHERY = { name: 'Bogenschießen', attack: 2, damage: 0, when: 'rangedWeapon' } as const;
const DUELING = { name: 'Duellieren', attack: 0, damage: 2, when: 'oneHandedMeleeWeapon' } as const;

const longsword = aWeapon('Langschwert', {
  category: 'martial',
  damage: { dice: '1W8', type: 'slashing' },
  versatileDice: '1W10',
  properties: ['versatile'],
});

describe('weaponAttackOf', () => {
  it('Given ein Langschwert und Stärke 16, When angegriffen wird, Then +6 und 1W8+3, zweihändig 1W10+3', () => {
    const result = weaponAttackOf(longsword, sheet, { proficient: true });

    expect(result).toEqual({
      ability: 'strength',
      proficient: true,
      attackBonus: 6,
      damage: { dice: '1W8', modifier: 3, type: 'slashing' },
      versatileDamage: { dice: '1W10', modifier: 3, type: 'slashing' },
      extraDamage: [],
      damageHints: [],
      criticalRange: 20,
    });
  });

  it('Given ein Pakt-Schwert und Charisma 18, When angegriffen wird, Then zählt Charisma statt Stärke', () => {
    const warlock = { ...sheet, abilities: { ...sheet.abilities, charisma: { score: 18, modifier: 4 } } };
    const blade = aWeapon('Paktklinge', { properties: ['pactOfTheBlade'] });

    expect(weaponAttackOf(blade, warlock, { proficient: true })?.ability).toBe('charisma');
  });

  it('Given ein Pakt-Schwert und Charisma 8, When angegriffen wird, Then bleibt es bei Stärke', () => {
    const blade = aWeapon('Paktklinge', { properties: ['pactOfTheBlade'] });

    expect(weaponAttackOf(blade, sheet, { proficient: true })?.ability).toBe('strength');
  });

  it('Given ein Stab mit fest eingestellter Weisheit, When angegriffen wird, Then zählt Weisheit (+1) auch ohne Finesse', () => {
    const staff = aWeapon('Hirtenstab', { ability: 'wisdom' });

    const result = weaponAttackOf(staff, sheet, { proficient: true });

    expect([result?.ability, result?.attackBonus]).toEqual(['wisdom', 4]);
  });

  it('Given ein Dolch mit 1W4 Gift Zusatzschaden, When angegriffen wird, Then kommt das Gift ohne Modifikator dazu', () => {
    const fang = aWeapon('Giftzahn', { extraDamage: [{ dice: '1W4', type: 'poison' }] }, { bonus: 1 });

    const result = weaponAttackOf(fang, sheet, { proficient: true });

    expect([result?.damage, result?.extraDamage]).toEqual([
      { dice: '1W6', modifier: 4, type: 'slashing' },
      [{ dice: '1W4', type: 'poison' }],
    ]);
  });

  it('Given Göttliche Gunst und Vergrößern, When angegriffen wird, Then kommen beide Würfel dazu, Vergrößern in der Schadensart der Waffe', () => {
    const extraWeaponDamage = [
      { dice: '1W4', type: 'radiant' },
      { dice: '1W4', type: null },
    ] as const;

    const result = weaponAttackOf(aWeapon('Kurzschwert', {}), { ...sheet, extraWeaponDamage }, { proficient: true });

    expect(result?.extraDamage).toEqual([
      { dice: '1W4', type: 'radiant' },
      { dice: '1W4', type: 'slashing' },
    ]);
  });

  it('Given ein Netz ohne Schaden und Göttliche Gunst, When angegriffen wird, Then gibt es keinen Zusatzschaden', () => {
    const net = aWeapon('Netz', { damage: null });
    const extraWeaponDamage = [{ dice: '1W4', type: 'radiant' }] as const;

    expect(weaponAttackOf(net, { ...sheet, extraWeaponDamage }, { proficient: true })?.extraDamage).toEqual([]);
  });

  it('Given eine schwere Armbrust, When angegriffen wird, Then zählt Geschicklichkeit', () => {
    const crossbow = aWeapon('Schwere Armbrust', { kind: 'ranged', damage: { dice: '1W10', type: 'piercing' } });

    expect(weaponAttackOf(crossbow, sheet, { proficient: true })?.attackBonus).toBe(4);
  });

  it('Given ein Dolch mit Finesse, When angegriffen wird, Then zählt das bessere Attribut', () => {
    const dagger = aWeapon('Dolch', { properties: ['finesse', 'light', 'thrown'] });

    expect(weaponAttackOf(dagger, sheet, { proficient: true })?.ability).toBe('strength');
  });

  it('Given eine Waffe +2 ohne Übung, When angegriffen wird, Then zählt der Bonus, der Übungsbonus nicht', () => {
    const magic = aWeapon('Streitaxt', {}, { bonus: 2, rarity: 'rare' });

    const result = weaponAttackOf(magic, sheet, { proficient: false });

    expect([result?.attackBonus, result?.damage?.modifier]).toEqual([5, 5]);
  });
});

describe('isTrainedWith', () => {
  it.each([
    ['Einfache Waffen, Kriegswaffen', longsword, true],
    ['Einfache Waffen', longsword, false],
    ['Einfache Waffen, Handarmbrüste, Langschwerter, Rapiere, Kurzschwerter', longsword, true],
    ['Dolche, Kampfstäbe, leichte Armbrüste, Schleudern, Wurfpfeile', aWeapon('Armbrust (leicht)', {}), true],
    ['Dolche, Kampfstäbe, leichte Armbrüste, Schleudern, Wurfpfeile', aWeapon('Schwere Armbrust', {}), false],
    ['Dolche, Kampfstäbe, Knüppel', aWeapon('Zweihandknüppel', {}), false],
    ['Einfache Waffen, Handarmbrüste', aWeapon('Armbrust (Handarmbrust)', { category: 'martial' }), true],
    ['Einfache Waffen, Handarmbrüste', aWeapon('Armbrust (schwer)', { category: 'martial' }), false],
    [
      'Einfache Waffen und Kriegswaffen mit der Eigenschaft Finesse oder Leicht',
      aWeapon('Rapier', { category: 'martial', properties: ['finesse'] }),
      true,
    ],
    ['Einfache Waffen und Kriegswaffen mit der Eigenschaft Leicht', longsword, false],
  ] as const)('Given „%s“, When %s geprüft wird, Then geübt = %s', (text, weapon, expected) => {
    expect(isTrainedWith(weapon, [text])).toBe(expected);
  });

  it('Given Bogenschießen, When mit einer Armbrust und einem Langschwert angegriffen wird, Then trifft nur die Armbrust besser', () => {
    const crossbow = aWeapon('Schwere Armbrust', { kind: 'ranged', damage: { dice: '1W10', type: 'piercing' } });
    const archer = { ...sheet, weaponEffects: [ARCHERY] };

    const bonuses = [crossbow, longsword].map(
      (weapon) => weaponAttackOf(weapon, archer, { proficient: true })?.attackBonus,
    );

    expect(bonuses).toEqual([6, 6]);
  });

  it('Given Duellieren, When ein Zweihandschwert geführt wird, Then gibt es keinen Schadensbonus', () => {
    const greatsword = aWeapon('Zweihandschwert', { properties: ['heavy', 'twoHanded'] });
    const duelist = { ...sheet, weaponEffects: [DUELING] };

    const modifiers = [longsword, greatsword].map(
      (weapon) => weaponAttackOf(weapon, duelist, { proficient: true })?.damage?.modifier,
    );

    expect(modifiers).toEqual([5, 3]);
  });

  it('Given Meister großer Waffen, When ein Zweihandschwert und ein Langschwert geführt werden, Then trifft nur das schwere schlechter', () => {
    const greatsword = aWeapon('Zweihandschwert', { properties: ['heavy', 'twoHanded'] });
    const master = {
      ...sheet,
      weaponEffects: [{ name: 'Meister', attack: -5, damage: 10, when: 'heavyWeapon' as const }],
    };

    const bonuses = [greatsword, longsword].map(
      (weapon) => weaponAttackOf(weapon, master, { proficient: true })?.attackBonus,
    );

    expect(bonuses).toEqual([1, 6]);
  });

  it('Given Wurfwaffenkampf, When ein Speer und ein Langschwert geführt werden, Then trifft nur der Speer härter', () => {
    const spear = aWeapon('Speer', { properties: ['thrown', 'versatile'] });
    const thrower = {
      ...sheet,
      weaponEffects: [{ name: 'Wurf', attack: 0, damage: 2, when: 'thrownWeapon' as const }],
    };

    const modifiers = [spear, longsword].map(
      (weapon) => weaponAttackOf(weapon, thrower, { proficient: true })?.damage?.modifier,
    );

    expect(modifiers).toEqual([5, 3]);
  });

  it('Given Kampfrausch, When ein Dolch mit Geschicklichkeit geführt wird, Then gibt es keinen Schadensbonus', () => {
    const nimble = { ...sheet, abilities: { ...sheet.abilities, dexterity: { score: 18, modifier: 4 } } };
    const dagger = aWeapon('Dolch', { properties: ['finesse'] });
    const raging = {
      ...nimble,
      weaponEffects: [{ name: 'Rausch', attack: 0, damage: 2, when: 'strengthMeleeWeapon' as const }],
    };

    const modifiers = [dagger, longsword].map(
      (weapon) => weaponAttackOf(weapon, raging, { proficient: true })?.damage?.modifier,
    );

    expect(modifiers).toEqual([4, 5]);
  });

  it('Given gleißende Zusatzwürfel nur im Nahkampf, When mit einer Armbrust angegriffen wird, Then kommen sie nicht dazu', () => {
    const crossbow = aWeapon('Leichte Armbrust', { kind: 'ranged', damage: { dice: '1W8', type: 'piercing' } });
    const smiting = {
      ...sheet,
      extraWeaponDamage: [{ dice: '1W8', type: 'radiant' as const, when: 'meleeWeapon' as const }],
    };

    const extra = [crossbow, longsword].map(
      (weapon) => weaponAttackOf(weapon, smiting, { proficient: true })?.extraDamage,
    );

    expect(extra).toEqual([[], [{ dice: '1W8', type: 'radiant' }]]);
  });

  it('Given eine Flammenzunge mit eingeschaltetem Feuer, When mit ihr angegriffen wird, Then kommen 2W6 Feuer dazu', () => {
    const tongue = aWeapon('Flammenzunge', {});

    const result = weaponAttackOf(tongue, sheet, {
      proficient: true,
      ownChanges: [{ kind: 'weaponDamageDice', dice: '2W6', damageType: 'fire', when: 'thisWeapon' }],
    });

    expect(result?.extraDamage).toEqual([{ dice: '2W6', type: 'fire' }]);
  });

  it('Given Feuer nur für diese Waffe auf dem Bogen, When mit einer anderen Waffe angegriffen wird, Then kommt es nicht dazu', () => {
    const burning = {
      ...sheet,
      extraWeaponDamage: [{ dice: '2W6', type: 'fire' as const, when: 'thisWeapon' as const }],
    };

    expect(weaponAttackOf(longsword, burning, { proficient: true })?.extraDamage).toEqual([]);
  });

  it('Given +1 Angriff nur für eine andere Waffe auf dem Bogen, When angegriffen wird, Then zählt er nicht', () => {
    const other = { ...sheet, weaponEffects: [{ name: 'Fremd', attack: 1, damage: 0, when: 'thisWeapon' as const }] };

    expect(weaponAttackOf(longsword, other, { proficient: true })?.attackBonus).toBe(6);
  });

  it('Given +1 Angriff nur für diese Waffe, When mit ihr angegriffen wird, Then zählt er', () => {
    const result = weaponAttackOf(longsword, sheet, {
      proficient: true,
      ownChanges: [{ kind: 'weaponBonus', attack: 1, damage: 0, when: 'thisWeapon' }],
    });

    expect(result?.attackBonus).toBe(7);
  });

  it('Given +2 Schaden nur mit Bögen, When mit Langbogen und leichter Armbrust angegriffen wird, Then nur beim Bogen', () => {
    const bow = aWeapon('Langbogen', { kind: 'ranged', properties: ['ammunition', 'heavy', 'twoHanded'] });
    const crossbow = aWeapon('Leichte Armbrust', {
      kind: 'ranged',
      properties: ['ammunition', 'loading', 'twoHanded'],
    });
    const archer = { ...sheet, weaponEffects: [{ name: 'Armschienen', attack: 0, damage: 2, when: 'bow' as const }] };

    const modifiers = [bow, crossbow].map(
      (weapon) => weaponAttackOf(weapon, archer, { proficient: true })?.damage?.modifier,
    );

    expect(modifiers).toEqual([3, 1]);
  });

  it('Given 3W6 nur gegen Drachen, When angegriffen wird, Then ist es ein Hinweis und kein Zusatzschaden', () => {
    const result = weaponAttackOf(longsword, sheet, {
      proficient: true,
      ownChanges: [{ kind: 'weaponDamageDice', dice: '3W6', damageType: null, when: 'thisWeapon', against: 'dragons' }],
    });

    expect([result?.extraDamage, result?.damageHints]).toEqual([
      [],
      [{ dice: '3W6', type: 'slashing', against: 'dragons' }],
    ]);
  });

  it('Given 3W6 nekrotisch bei einer natürlichen 20, When angegriffen wird, Then ist es ein Hinweis', () => {
    const result = weaponAttackOf(longsword, sheet, {
      proficient: true,
      ownChanges: [
        { kind: 'weaponDamageDice', dice: '3W6', damageType: 'necrotic', when: 'thisWeapon', onNatural20: true },
      ],
    });

    expect(result?.damageHints).toEqual([{ dice: '3W6', type: 'necrotic', onNatural20: true }]);
  });

  it('Given 1W8 nur beim Werfen, When mit einem Wurfhammer angegriffen wird, Then ist es ein Hinweis', () => {
    const hammer = aWeapon('Wurfhammer', { damage: { dice: '1W4', type: 'bludgeoning' }, properties: ['thrown'] });
    const thrower = { ...sheet, extraWeaponDamage: [{ dice: '1W8', type: null, when: 'thrownAttack' as const }] };

    expect(weaponAttackOf(hammer, thrower, { proficient: true })?.damageHints).toEqual([
      { dice: '1W8', type: 'bludgeoning', thrown: true },
    ]);
  });
});
