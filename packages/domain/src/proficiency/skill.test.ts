import { describe, expect, it } from 'vitest';
import { SKILL_ABILITIES, SKILLS } from './skill';

describe('Fertigkeiten', () => {
  it('kennt alle 18 Fertigkeiten', () => {
    expect(SKILLS).toHaveLength(18);
  });

  it('ordnet Heimlichkeit der Geschicklichkeit zu', () => {
    expect(SKILL_ABILITIES.stealth).toBe('dexterity');
  });
});
