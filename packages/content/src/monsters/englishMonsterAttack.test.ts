import { describe, expect, it } from 'vitest';
import { parseEnglishMonsterAttack } from './englishMonsterAttack';

describe('parseEnglishMonsterAttack', () => {
  it('liest einen Nahkampfwaffenangriff im Stil von 2014', () => {
    expect(
      parseEnglishMonsterAttack(
        'Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 7 (2d4 + 2) piercing damage. If the target is a creature, it must succeed on a DC 11 Strength saving throw.',
      ),
    ).toEqual({
      kind: 'melee',
      attackBonus: 4,
      reach: '1,5 m',
      damage: [{ average: 7, dice: '2W4+2', type: 'piercing' }],
    });
  });

  it('liest einen Angriffswurf im Stil von 2024 mit zusätzlichem Schaden', () => {
    expect(
      parseEnglishMonsterAttack(
        'Melee or Ranged Attack Roll: +15, reach 10 ft. or range 120 ft. Hit: 22 (4d6 + 8) Slashing damage plus 36 (8d8) Radiant damage.',
      ),
    ).toEqual({
      kind: 'meleeOrRanged',
      attackBonus: 15,
      reach: '3 m oder Reichweite 36 m',
      damage: [
        { average: 22, dice: '4W6+8', type: 'slashing' },
        { average: 36, dice: '8W8', type: 'radiant' },
      ],
    });
  });

  it('rechnet Fernkampf-Reichweiten in Meter um', () => {
    expect(
      parseEnglishMonsterAttack(
        'Ranged Weapon Attack: +4 to hit, range 80/320 ft., one target. Hit: 5 (1d6 + 2) piercing damage.',
      )?.reach,
    ).toBe('24/96 m');
  });

  it('liest auch Texte ohne Doppelpunkt und ohne „Hit:“, wie Chatbots sie schreiben', () => {
    expect(
      parseEnglishMonsterAttack(
        'Melee Weapon Attack  +3  to hit, reach 5 ft., one target. 4  (1d6 + 1)  piercing damage.',
      ),
    ).toEqual({
      kind: 'melee',
      attackBonus: 3,
      reach: '1,5 m',
      damage: [{ average: 4, dice: '1W6+1', type: 'piercing' }],
    });
  });

  it('nimmt bei vielseitigen Waffen den ersten Schaden', () => {
    expect(
      parseEnglishMonsterAttack(
        'Melee Weapon Attack: +3 to hit, reach 5 ft., one target. Hit: 4 (1d6 + 1) piercing damage, or 5 (1d8 + 1) piercing damage if used with two hands.',
      )?.damage,
    ).toEqual([{ average: 4, dice: '1W6+1', type: 'piercing' }]);
  });

  it('liest einen Zauberangriff mit festem Schaden', () => {
    expect(
      parseEnglishMonsterAttack('Ranged Spell Attack: +5 to hit, range 60 ft., one target. Hit: 1 fire damage.')
        ?.damage,
    ).toEqual([{ average: 1, dice: null, type: 'fire' }]);
  });

  it('gibt null für Aktionen ohne Angriffswurf', () => {
    expect(
      parseEnglishMonsterAttack('The dragon exhales fire in a 60-foot cone. Each creature must make a DC 18 save.'),
    ).toBeNull();
  });
});
