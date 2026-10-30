import { describe, expect, it } from 'vitest';
import { validCustomItem } from './customItem';
import type { CustomItem } from './inventory';
import { InvalidInventoryEntryError } from './inventoryCommands';

const letter: CustomItem = {
  name: '  Versiegelter Brief ',
  category: 'gear',
  rarity: null,
  weight: null,
  attunement: false,
  charges: null,
  container: false,
  description: 'An Hauptmann Grimsdottir.',
};

describe('validCustomItem', () => {
  it('Given ein Name mit Leerraum, When geprüft wird, Then ist er gekürzt', () => {
    expect(validCustomItem(letter).name).toBe('Versiegelter Brief');
  });

  it.each([{ name: ' ' }, { weight: -1 }, { charges: 0 }, { charges: 1.5 }])(
    'Given %o, When geprüft wird, Then ist der Gegenstand ungültig',
    (changes) => {
      expect(() => validCustomItem({ ...letter, ...changes })).toThrow(InvalidInventoryEntryError);
    },
  );
});
