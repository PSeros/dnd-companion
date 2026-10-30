import { describe, expect, it } from 'vitest';
import { missingMulticlassAbilities, multiclassSkillChoice } from './multiclass';

const SCORES = { strength: 8, dexterity: 14, constitution: 14, intelligence: 10, wisdom: 12, charisma: 11 };

describe('missingMulticlassAbilities', () => {
  it('Given Geschicklichkeit 14 und Weisheit 12, When Mönch geprüft wird, Then fehlt Weisheit', () => {
    const missing = missingMulticlassAbilities({ key: 'monk', primaryAbilities: ['dexterity', 'wisdom'] }, SCORES);

    expect(missing).toEqual(['wisdom']);
  });

  it('Given Stärke 8 und Geschicklichkeit 14, When Kämpfer geprüft wird, Then genügt Geschicklichkeit', () => {
    const missing = missingMulticlassAbilities({ key: 'fighter', primaryAbilities: ['strength', 'dexterity'] }, SCORES);

    expect(missing).toEqual([]);
  });
});

describe('multiclassSkillChoice', () => {
  it('Given den Waldläufer, When er als weitere Klasse kommt, Then gibt es eine Fertigkeit aus seiner Liste', () => {
    const choice = multiclassSkillChoice({
      key: 'ranger',
      skillChoice: { count: 3, options: ['stealth', 'survival'] },
    });

    expect(choice).toEqual({ count: 1, options: ['stealth', 'survival'] });
  });

  it('Given den Kleriker, When er als weitere Klasse kommt, Then bringt er keine Fertigkeit mit', () => {
    const choice = multiclassSkillChoice({ key: 'cleric', skillChoice: { count: 2, options: ['history'] } });

    expect(choice).toBeNull();
  });
});
