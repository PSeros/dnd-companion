import type { MonsterData } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import type { ClashEntity } from './clashEntity';
import { monsterFromClash } from './monsterFromClash';

/** Das Beispiel aus CLASH!, so wie ChatGPT es schreibt – mit Leerzeichen hinter „Small“ und ohne „Hit:“ */
const EVIL_CLERIC: ClashEntity = {
  unitName: 'Evil Cleric',
  unitDesc: 'This is a priest. He is evil.',
  maxHP: 18,
  armorClass: 15,
  unitType: 'Humanoid',
  unitSize: 'Small ',
  strScore: 12,
  strSave: 1,
  dexScore: 16,
  dexSave: 3,
  conScore: 13,
  conSave: 1,
  intScore: 12,
  intSave: 1,
  wisScore: 13,
  wisSave: 1,
  chaScore: 7,
  chaSave: -2,
  damageVulnerabilities: 'Fire',
  damageImmunities: 'Poison',
  damageResistances: 'Radiant',
  conditionImmunities: 'Charm',
  challengeRating: '0.25',
  experiencePoints: 0,
  alignment: 'Chaotic Evil ',
  standardActions: [
    {
      name: 'Bite',
      desc: 'Melee Weapon Attack  +3  to hit, reach 5 ft., one target. 4  (1d6 + 1)  piercing damage.',
    },
  ],
  legendaryDescription: '',
  legendaryActions: [],
  specialAbilities: [],
  bonusActions: [],
  spellActions: [
    { name: 'Spellcasting', desc: 'The cleric is a 5th-level spellcaster.' },
    { name: 'Level 0 Spells (undefined Slots)', desc: 'Guidance, Thaumaturgy' },
  ],
  reactions: [{ name: 'Barbed Tail', desc: 'When a creature provokes an opportunity attack …' }],
  senses: 'Darkvision 60 ft.',
  skills: '',
  languages: 'Abyssal',
  speedWalk: 0,
  speedFly: 0,
  speedClimb: 0,
  speedBurrow: 0,
  speedSwim: 30,
};

function converted(entity: ClashEntity): MonsterData {
  const conversion = monsterFromClash(entity);
  if (!conversion.ok) {
    throw new Error(`Nicht übersetzbar: ${conversion.problem.kind}`);
  }
  return conversion.monster;
}

describe('monsterFromClash', () => {
  it('Given das CLASH!-Beispiel, When übersetzt, Then stimmen Name, Werte und Einordnung', () => {
    const monster = converted(EVIL_CLERIC);

    expect({
      name: monster.name,
      typeText: monster.typeText,
      sizes: monster.sizes,
      type: monster.type,
      alignment: monster.alignment,
      armorClass: monster.armorClass,
      hitPoints: monster.hitPoints,
      initiative: monster.initiative,
      challengeRating: monster.challengeRating,
      proficiencyBonus: monster.proficiencyBonus,
      vulnerabilities: monster.vulnerabilities,
      description: monster.description,
    }).toEqual({
      name: 'Evil Cleric',
      typeText: 'Small Humanoid',
      sizes: ['small'],
      type: 'humanoid',
      alignment: 'Chaotic Evil',
      armorClass: 15,
      hitPoints: 18,
      initiative: 3,
      challengeRating: 0.25,
      proficiencyBonus: 2,
      vulnerabilities: 'Fire',
      description: 'This is a priest. He is evil.',
    });
  });

  it('Given Bewegung in Fuß, When übersetzt, Then in Metern', () => {
    expect(converted(EVIL_CLERIC).speeds).toEqual({ walk: 0, swim: 9 });
  });

  it('Given 0 Erfahrungspunkte, When übersetzt, Then gelten die des Herausforderungsgrads', () => {
    expect(converted(EVIL_CLERIC).experience).toBe(50);
  });

  it('Given einen englischen Angriff, When übersetzt, Then hat die Aktion Angriffswerte', () => {
    expect(converted(EVIL_CLERIC).actions[0]?.attack).toEqual({
      kind: 'melee',
      attackBonus: 3,
      reach: '1,5 m',
      damage: [{ average: 4, dice: '1W6+1', type: 'piercing' }],
    });
  });

  it('Given Zauberzeilen mit „undefined Slots“, When übersetzt, Then stehen sie bereinigt bei den Merkmalen', () => {
    expect(converted(EVIL_CLERIC).traits.map((trait) => trait.name)).toEqual(['Spellcasting', 'Level 0 Spells']);
  });

  it('Given Sinne ohne passive Wahrnehmung, When übersetzt, Then 10 plus Weisheitsmodifikator', () => {
    const monster = converted(EVIL_CLERIC);

    expect([monster.senses, monster.passivePerception]).toEqual(['Darkvision 60 ft.', 11]);
  });

  it('Given die passive Wahrnehmung in den Sinnen, When übersetzt, Then wird sie herausgelöst', () => {
    const monster = converted({ ...EVIL_CLERIC, senses: 'Darkvision 60 ft., passive Perception 15' });

    expect([monster.senses, monster.passivePerception]).toEqual(['Darkvision 60 ft.', 15]);
  });

  it('Given Fertigkeiten als Text, When übersetzt, Then bekannte Fertigkeiten mit Bonus', () => {
    const monster = converted({ ...EVIL_CLERIC, skills: 'Perception +4, Sleight of Hand +5, Flirting +9' });

    expect(monster.skills).toEqual([
      { skill: 'perception', bonus: 4 },
      { skill: 'sleightOfHand', bonus: 5 },
    ]);
  });

  it('Given nur Name, TP und RK, When übersetzt, Then gelten die Standardwerte', () => {
    const monster = converted({ unitName: 'Schatten', maxHP: 16, armorClass: 12 });

    expect({
      sizes: monster.sizes,
      type: monster.type,
      speeds: monster.speeds,
      dexterity: monster.abilities.dexterity,
      dexteritySave: monster.savingThrows.dexterity,
      challengeRating: monster.challengeRating,
      actions: monster.actions,
    }).toEqual({
      sizes: ['medium'],
      type: 'humanoid',
      speeds: { walk: 9 },
      dexterity: 10,
      dexteritySave: 0,
      challengeRating: 0,
      actions: [],
    });
  });

  it('Given deutsche Größe und deutschen Typ, When übersetzt, Then werden sie erkannt', () => {
    const monster = converted({ ...EVIL_CLERIC, unitSize: 'Klein', unitType: 'Humanoide (Goblinoide)' });

    expect([monster.sizes, monster.type, monster.tags]).toEqual([['small'], 'humanoid', ['Goblinoide']]);
  });

  it('Given HG „1/2“, When übersetzt, Then 0,5', () => {
    expect(converted({ ...EVIL_CLERIC, challengeRating: '1/2' }).challengeRating).toBe(0.5);
  });

  it('Given Trefferwürfel mit „d“, When übersetzt, Then in deutscher Schreibweise', () => {
    expect(converted({ ...EVIL_CLERIC, hitDice: '4d6 + 4' }).hitDice).toBe('4W6+4');
  });

  it('Given eine unbekannte Größe, When übersetzt, Then meldet es die Größe', () => {
    expect(monsterFromClash({ ...EVIL_CLERIC, unitSize: 'Smol' })).toEqual({
      ok: false,
      problem: { kind: 'size', value: 'Smol' },
    });
  });

  it('Given einen unbekannten Typ, When übersetzt, Then meldet es den Typ', () => {
    expect(monsterFromClash({ ...EVIL_CLERIC, unitType: 'Priest' })).toEqual({
      ok: false,
      problem: { kind: 'type', value: 'Priest' },
    });
  });

  it('Given einen unmöglichen Herausforderungsgrad, When übersetzt, Then meldet es ihn', () => {
    expect(monsterFromClash({ ...EVIL_CLERIC, challengeRating: '0.3' })).toEqual({
      ok: false,
      problem: { kind: 'challengeRating', value: '0.3' },
    });
  });
});
