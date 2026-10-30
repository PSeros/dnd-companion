import { describe, expect, it } from 'vitest';
import { featLevelsOf } from './featLevels';

describe('featLevelsOf', () => {
  it('Given eine Klassentabelle mit Attributswerterhöhung und epischer Gabe, When gelesen wird, Then nennt sie beide Stufen', () => {
    const table = {
      columns: ['Übungsbonus', 'Klassenmerkmale'],
      rows: [
        ['+2', 'Kampfrausch'],
        ['+2', 'Attributswerterhöhung, Sturz abfedern'],
        ['+3', 'Epische Gabe'],
      ],
    };

    const levels = featLevelsOf(table);

    expect(levels).toEqual([
      { level: 2, grant: 'abilityScoreImprovement' },
      { level: 3, grant: 'epicBoon' },
    ]);
  });
});
