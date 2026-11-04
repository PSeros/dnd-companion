import { describe, expect, it } from 'vitest';
import { NO_ARMOR } from '../armor/wornArmor';
import { freshCharacterState } from '../character/characterState';
import { rulesetFor } from '../ruleset/rulesetFor';
import type { SheetInput } from '../sheet/sheetInput';
import { computeWildShapeSheet, type WildShapeStatBlock } from './wildShapeSheet';

/** Druidin der 4. Stufe in Lederrüstung */
const druid: SheetInput = {
  abilityScores: { strength: 10, dexterity: 14, constitution: 14, intelligence: 10, wisdom: 17, charisma: 12 },
  classes: [{ name: 'Druide', level: 4, hitDie: 8, spellcasting: { ability: 'wisdom', progression: 'full' } }],
  savingThrowProficiencies: ['intelligence', 'wisdom'],
  skillProficiencies: { perception: 'proficient', athletics: 'proficient' },
  baseSpeed: 9,
  hitPointBase: 23,
  armorClassFormulas: [{ name: 'Lederrüstung', base: 11, abilities: ['dexterity'] }],
  features: [],
  resources: [],
  overrides: { strength: 20 },
  armor: NO_ARMOR,
  weaponEffects: [],
};

const wolf: WildShapeStatBlock = {
  name: 'Wolf',
  abilities: { strength: 14, dexterity: 15, constitution: 12, intelligence: 3, wisdom: 12, charisma: 6 },
  armorClass: 12,
  speeds: { walk: 12 },
  savingThrows: { strength: 2, dexterity: 2, constitution: 1, intelligence: -4, wisdom: 1, charisma: -2 },
  skills: [
    { skill: 'perception', bonus: 5 },
    { skill: 'stealth', bonus: 4 },
  ],
  initiative: 2,
};

const state = freshCharacterState(31);
const shaped = computeWildShapeSheet(druid, { state, ruleset: rulesetFor('2024'), form: wolf });

describe('computeWildShapeSheet', () => {
  it('Given eine Druidin als Wolf, When der Bogen berechnet wird, Then kommen STÄ, GES und KON vom Wolf', () => {
    expect([
      shaped.abilities.strength.score,
      shaped.abilities.dexterity.score,
      shaped.abilities.constitution.score,
    ]).toEqual([14, 15, 12]);
  });

  it('Given eine Druidin als Wolf, When der Bogen berechnet wird, Then behält sie ihre Weisheit', () => {
    expect(shaped.abilities.wisdom.score).toBe(17);
  });

  it('Given eine Druidin in Lederrüstung, When sie ein Wolf ist, Then gilt die RK des Wolfs', () => {
    expect(shaped.armorClass).toBe(12);
  });

  it('Given eine Druidin als Wolf, When der Bogen berechnet wird, Then läuft sie mit der Bewegungsrate des Wolfs', () => {
    expect(shaped.speed).toBe(12);
  });

  it('Given eine Druidin als Wolf, When der Bogen berechnet wird, Then bleibt ihr Trefferpunktemaximum', () => {
    expect(shaped.hitPoints.maximum).toBe(31);
  });

  it('Given geübte Athletik, When sie ein Wolf ist, Then rechnet die Übung mit der Stärke des Wolfs', () => {
    expect(shaped.skills.athletics.modifier).toBe(4);
  });

  it('Given der Wolf hat Heimlichkeit +4, When die Druidin ungeübt ist, Then gilt der Wert des Wolfs', () => {
    expect(shaped.skills.stealth.modifier).toBe(4);
  });

  it('Given der Wolf hat Wahrnehmung +5, When die Druidin selbst +5 hat, Then bleibt die passive Wahrnehmung 15', () => {
    expect(shaped.skills.perception.passive).toBe(15);
  });

  it('Given ein geübter Weisheitsrettungswurf, When sie ein Wolf ist, Then zählt der eigene höhere Wert', () => {
    expect(shaped.savingThrows.wisdom.modifier).toBe(5);
  });
});
