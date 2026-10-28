import { describe, expect, it } from 'vitest';
import { parseConditionSections } from './conditionSections';

const nameOfHeading = (line: string) => /^#+ (.+)$/.exec(line)?.[1] ?? null;

describe('parseConditionSections', () => {
  it('liest Zustände als Markdown', () => {
    const lines = [
      '###### Vergiftet',
      '',
      '• Eine vergiftete Kreatur ist bei Angriffs- und',
      'Attributswürfen im Nachteil.',
    ];

    expect(parseConditionSections(lines, nameOfHeading)).toEqual([
      {
        key: 'poisoned',
        name: 'Vergiftet',
        description: '- Eine vergiftete Kreatur ist bei Angriffs- und Attributswürfen im Nachteil.',
      },
    ]);
  });

  it('ignoriert Überschriften, die kein Zustand sind', () => {
    const lines = [
      '###### Blind',
      'Kann nicht sehen.',
      '',
      '###### Fliegen',
      '',
      'Flugregeln.',
      '###### Taub',
      'Kann nicht hören.',
    ];

    expect(parseConditionSections(lines, nameOfHeading).map((condition) => condition.description)).toEqual([
      'Kann nicht sehen.\n\n**Fliegen**\n\nFlugregeln.',
      'Kann nicht hören.',
    ]);
  });

  it('beendet den letzten Zustand an der Endmarke', () => {
    const lines = ['###### Taub', 'Kann nicht hören.', '###### Fliegen', 'Flugregeln.'];

    const [deafened] = parseConditionSections(lines, nameOfHeading, (line) => line.startsWith('#'));

    expect(deafened?.description).toBe('Kann nicht hören.');
  });
});
