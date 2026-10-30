import { describe, expect, it } from 'vitest';
import { parseLevelUpInput } from './levelUpSchema';

const input = {
  levelUp: {
    target: { kind: 'existing', index: 0 },
    hitPointRoll: 4,
    subclass: null,
    feat: { kind: 'abilityScoreImprovement', abilities: ['wisdom'] },
    skills: [],
    featureChoices: [{ featureId: 'srd51:hexenmeister-schauerliche-anrufungen', picks: [] }],
  },
  spells: { learn: ['srd51:shillelagh'], forget: [] },
};

describe('parseLevelUpInput', () => {
  it('Given einen vollständigen Aufstieg, When er geprüft wird, Then kommt er unverändert durch', () => {
    const parsed = parseLevelUpInput(input);

    expect(parsed).toEqual(input);
  });

  it('Given eine Attributswerterhöhung auf drei Attribute, When geprüft wird, Then wird sie abgelehnt', () => {
    const feat = { kind: 'abilityScoreImprovement', abilities: ['wisdom', 'dexterity', 'charisma'] };

    const parsed = parseLevelUpInput({ ...input, levelUp: { ...input.levelUp, feat } });

    expect(parsed).toBeNull();
  });
});
