import { describe, expect, it } from 'vitest';
import { parseMonsterAttack } from './monsterAttack';

describe('parseMonsterAttack', () => {
  it('liest einen Nahkampfwaffenangriff aus dem SRD 5.1', () => {
    expect(
      parseMonsterAttack(
        'Nahkampfwaffenangriff: +4 auf Treffer, Reichweite 1,5 m, ein Ziel. Treffer: 7 (2W4+2) Stichschaden. Wenn das Ziel eine Kreatur ist, muss es einen SG-11-Stärkerettungswurf bestehen.',
      ),
    ).toEqual({
      kind: 'melee',
      attackBonus: 4,
      reach: '1,5 m',
      damage: [{ average: 7, dice: '2W4+2', type: 'piercing' }],
    });
  });

  it('liest einen Angriffswurf aus dem SRD 5.2.1 mit zusätzlichem Schaden', () => {
    expect(
      parseMonsterAttack(
        'Nah- oder Fernkampfangriffswurf: +15, Reichweite 3 m oder Reichweite 36 m. Treffer: 22 (4W6+8) Hiebschaden plus 36 (8W8) gleißender Schaden.',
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

  it('nimmt bei vielseitigen Waffen den ersten Schaden', () => {
    expect(
      parseMonsterAttack(
        'Nahkampfwaffenangriff: +3 auf Treffer, Reichweite 1,5 m, ein Ziel. Treffer: 4 (1W6+1) Stichschaden oder 5 (1W8+1) Stichschaden bei zweihändiger Führung.',
      )?.damage,
    ).toEqual([{ average: 4, dice: '1W6+1', type: 'piercing' }]);
  });

  it('liest festen Schaden ohne Würfel', () => {
    expect(parseMonsterAttack('Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 1 Stichschaden.')?.damage).toEqual([
      { average: 1, dice: null, type: 'piercing' },
    ]);
  });

  it('übergeht einen Zusatz in Klammern hinter dem Angriffsbonus', () => {
    expect(
      parseMonsterAttack(
        'Nahkampfangriffswurf: +5 (im Vorteil, wenn das Ziel gepackt ist), Reichweite 1,5 m. Treffer: 7 (1W8+3) Stichschaden.',
      )?.attackBonus,
    ).toBe(5);
  });

  it('gibt null zurück, wenn die Aktion kein Angriff ist', () => {
    expect(parseMonsterAttack('Der Bär führt zwei Angriffe aus.')).toBeNull();
  });
});
