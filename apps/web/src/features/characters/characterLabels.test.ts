import { describe, expect, it } from 'vitest';
import { characterLine } from './characterLabels';

describe('characterLine', () => {
  it('nennt Volk und Klassen mit Stufe', () => {
    const line = characterLine({
      species: 'Hochelf',
      classes: [
        { name: 'Magier', level: 3 },
        { name: 'Kleriker', level: 1 },
      ],
    });

    expect(line).toBe('Hochelf · Magier 3 / Kleriker 1');
  });

  it('lässt ein fehlendes Volk weg', () => {
    expect(characterLine({ species: null, classes: [{ name: 'Barbar', level: 1 }] })).toBe('Barbar 1');
  });
});
