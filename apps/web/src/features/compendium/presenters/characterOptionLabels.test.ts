import { SKILLS } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { abilityIncreaseText, sizesText, skillChoiceText, speedText } from './characterOptionLabels';

const MESSAGES: Readonly<Record<string, string>> = {
  'attributes.strength': 'Stärke',
  'attributes.charisma': 'Charisma',
  'attributes.dexterity': 'Geschicklichkeit',
  'skills.athletics': 'Athletik',
  'skills.intimidation': 'Einschüchtern',
  'skills.animalHandling': 'Mit Tieren umgehen',
  'sizes.medium': 'Mittelgroß',
  'sizes.small': 'Klein',
  'characterOptions.or': 'oder',
};

const t = (key: string, values: Record<string, string | number> = {}) =>
  MESSAGES[key] ?? `${key}(${Object.values(values).join('|')})`;

describe('speedText', () => {
  it('schreibt Meter mit deutschem Komma', () => {
    expect([speedText(9), speedText(7.5)]).toEqual(['9 m', '7,5 m']);
  });
});

describe('sizesText', () => {
  it('verbindet wählbare Größen mit „oder“', () => {
    expect(sizesText(['medium', 'small'], t)).toBe('Mittelgroß oder Klein');
  });
});

describe('skillChoiceText', () => {
  it('nennt die Auswahl alphabetisch nach deutschem Namen', () => {
    const choice = { count: 2, options: ['intimidation', 'animalHandling', 'athletics'] as const };

    expect(skillChoiceText(choice, t)).toBe(
      'characterOptions.skillChoice(2|Athletik, Einschüchtern, Mit Tieren umgehen)',
    );
  });

  it('spricht bei freier Wahl von beliebigen Fertigkeiten', () => {
    expect(skillChoiceText({ count: 3, options: SKILLS }, t)).toBe('characterOptions.anySkills(3)');
  });
});

describe('abilityIncreaseText', () => {
  it('nennt feste Erhöhungen und die freie Wahl', () => {
    const text = abilityIncreaseText({ fixed: { charisma: 2 }, choice: { count: 2, amount: 1 } }, t);

    expect(text).toBe('Charisma +2, characterOptions.abilityChoice(2|1)');
  });

  it('fasst gleiche Erhöhungen aller Attribute zusammen', () => {
    const fixed = { strength: 1, dexterity: 1, constitution: 1, intelligence: 1, wisdom: 1, charisma: 1 };

    expect(abilityIncreaseText({ fixed, choice: null }, t)).toBe('characterOptions.allAbilities(1)');
  });
});
