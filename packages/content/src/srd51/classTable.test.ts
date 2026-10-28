import { describe, expect, it } from 'vitest';
import { classTableLevels } from './classTable';

describe('classTableLevels', () => {
  it('braucht keine Kopfzeile, weil die Merkmale in der ersten Zelle mit Wörtern stehen', () => {
    const lines = [
      '| Übungs-Stufe bonus | Merkmale |',
      '| --- | --- |',
      '| 1. | +2 | Zauberwirken, Göttliche Domäne | 3 | 2 |',
    ];

    expect(Object.fromEntries(classTableLevels(lines))).toEqual({ Zauberwirken: 1, 'Göttliche Domäne': 1 });
  });

  it('ordnet jedem Merkmal die Stufe seiner ersten Nennung zu', () => {
    const lines = [
      'Barbar',
      '',
      '| Stufe | Übungsbonus | Merkmale | Kampfrausch-Anzahl |',
      '| --- | --- | --- | --- |',
      '| 1. | +2 | Kampfrausch, Ungerüstete Verteidigung | 2 |',
      '| 4. | +2 | Attributswerterhöhung | 3 |',
      '| 8. | +3 | Attributswerterhöhung | 4 |',
      '| 9. | +4 | Brutaler kritischer Treffer (1 Würfel) | 4 |',
    ];

    expect(Object.fromEntries(classTableLevels(lines))).toEqual({
      Kampfrausch: 1,
      'Ungerüstete Verteidigung': 1,
      Attributswerterhöhung: 4,
      'Brutaler kritischer Treffer': 9,
    });
  });
});
