import { describe, expect, it } from 'vitest';
import { parseItemTypeLine } from './itemTypeLine';

describe('parseItemTypeLine', () => {
  it('Given eine Waffe mit Einstimmung, When gelesen, Then mit Art, Seltenheit und Einstimmung', () => {
    expect(parseItemTypeLine('Waffe (beliebiges Schwert), selten (erfordert Einstimmung)')).toEqual({
      category: 'weapon',
      variant: 'beliebiges Schwert',
      rarity: 'rare',
      bonusRarities: [],
      attunement: true,
      attunementRequirement: null,
      rest: '',
    });
  });

  it('Given eine Einstimmung mit Voraussetzung, When gelesen, Then steht sie dabei', () => {
    const result = parseItemTypeLine('Zauberstab, selten (erfordert Einstimmung durch einen Zauberwirker)');

    expect([result?.category, result?.attunementRequirement]).toEqual(['wand', 'durch einen Zauberwirker']);
  });

  it('Given „+1, +2 oder +3“, When gelesen, Then je Bonus eine Seltenheit', () => {
    const result = parseItemTypeLine(
      'Rüstung (leicht, mittelschwer oder schwer), selten (+1), sehr selten (+2) oder legendär (+3)',
    );

    expect(result?.bonusRarities).toEqual([
      { bonus: 1, rarity: 'rare' },
      { bonus: 2, rarity: 'veryRare' },
      { bonus: 3, rarity: 'legendary' },
    ]);
  });

  it('Given mehrere Seltenheiten ohne Bonus, When gelesen, Then variiert sie', () => {
    const result = parseItemTypeLine(
      'Wundersamer Gegenstand, selten (Silber oder Messing), sehr selten (Bronze) oder legendär (Eisen)',
    );

    expect(result?.rarity).toBe('varies');
  });

  it('Given eine Typzeile mit angeklebtem Text, When gelesen, Then kommt der Text zurück', () => {
    const result = parseItemTypeLine(
      'Ring, ungewöhnlich Wenn du diesen Ring trägst, hast du eine Schwimmbewegungsrate.',
    );

    expect([result?.rarity, result?.attunement, result?.rest]).toEqual([
      'uncommon',
      false,
      'Wenn du diesen Ring trägst, hast du eine Schwimmbewegungsrate.',
    ]);
  });

  it.each(['Großes Konstrukt, gesinnungslos', '**Mehrfachangriff:** Die Kreatur greift zweimal an.', ''])(
    'Given „%s“, When gelesen, Then ist das keine Typzeile',
    (line) => {
      expect(parseItemTypeLine(line)).toBeNull();
    },
  );
});
