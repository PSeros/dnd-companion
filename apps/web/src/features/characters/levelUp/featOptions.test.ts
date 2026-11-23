import { describe, expect, it } from 'vitest';
import { type FeatOption, featChoices, unmetPrerequisite } from './featOptions';

const feat = (name: string, changes: Partial<FeatOption> = {}): FeatOption => ({
  id: `2024:${name.toLowerCase()}`,
  slug: name.toLowerCase(),
  name,
  edition: '2024',
  featCategory: 'general',
  prerequisite: null,
  abilityIncrease: [],
  description: '',
  ...changes,
});

const FEATS = [
  feat('Ringer'),
  feat('Attributswerterhöhung', { slug: 'attributswerterhoehung' }),
  feat('Wachsam', { featCategory: 'origin' }),
  feat('Gabe des Schicksals', { featCategory: 'epicBoon' }),
];

const ABILITY_NAMES = {
  strength: 'Stärke',
  dexterity: 'Geschicklichkeit',
  constitution: 'Konstitution',
  intelligence: 'Intelligenz',
  wisdom: 'Weisheit',
  charisma: 'Charisma',
};
const SCORES = { strength: 8, dexterity: 14, constitution: 14, intelligence: 10, wisdom: 16, charisma: 11 };

describe('featChoices', () => {
  it('Given die Talente 2024, When auf Stufe 4 gewählt wird, Then stehen nur allgemeine zur Wahl', () => {
    const choices = featChoices(FEATS, { edition: '2024', grant: 'abilityScoreImprovement' });

    expect(choices.map(({ name }) => name)).toEqual(['Ringer']);
  });

  it('Given die Talente 2024, When auf Stufe 19 gewählt wird, Then kommen die epischen Gaben dazu', () => {
    const choices = featChoices(FEATS, { edition: '2024', grant: 'epicBoon' });

    expect(choices.map(({ name }) => name)).toEqual(['Gabe des Schicksals', 'Ringer']);
  });
});

describe('unmetPrerequisite', () => {
  it('Given Geschicklichkeit 14, When „Stärke oder Geschicklichkeit 13“ verlangt ist, Then ist sie erfüllt', () => {
    const unmet = unmetPrerequisite('min. 4. Stufe, min. Stärke oder Geschicklichkeit 13', {
      scores: SCORES,
      level: 4,
      abilityNames: ABILITY_NAMES,
    });

    expect(unmet).toBeNull();
  });

  it('Given Stärke 8, When „Mindestens Stärke 13“ verlangt ist, Then fehlt Stärke 13', () => {
    const unmet = unmetPrerequisite('Mindestens Stärke 13', { scores: SCORES, level: 4, abilityNames: ABILITY_NAMES });

    expect(unmet).toEqual({ kind: 'abilities', abilities: ['strength'], minimum: 13 });
  });

  it('Given Stufe 8, When die 19. Stufe verlangt ist, Then fehlt die Stufe', () => {
    const unmet = unmetPrerequisite('min. 19. Stufe, Merkmal Zauberwirken', {
      scores: SCORES,
      level: 8,
      abilityNames: ABILITY_NAMES,
    });

    expect(unmet).toEqual({ kind: 'level', level: 19 });
  });
});
