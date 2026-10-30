import { describe, expect, it } from 'vitest';
import type { ClassTable } from '../compendium/classDescription';
import type { ClassResource } from '../compendium/classResource';
import { classResourcesAt } from './classResources';

const table: ClassTable = {
  columns: ['Übungsbonus', 'Kampfrausch-Anzahl'],
  rows: [
    ['+2', '2'],
    ['+2', '2'],
    ['+2', '3'],
    ['+6', 'Unbegrenzt'],
  ],
};

const resource = (changes: Partial<ClassResource>): ClassResource => ({
  id: 'barbarian.rage',
  name: 'Kampfrausch',
  levels: { from: 1, to: 20 },
  uses: { kind: 'column', column: 'Kampfrausch-Anzahl' },
  recharges: [{ on: 'longRest', amount: 'all' }],
  ...changes,
});

describe('classResourcesAt', () => {
  it('Given eine Spalte der Klassentabelle, When Stufe 3 erreicht ist, Then gilt deren Wert', () => {
    const resources = classResourcesAt([resource({})], { level: 3, table });

    expect(resources).toEqual([
      { id: 'barbarian.rage', name: 'Kampfrausch', maximum: 3, recharges: [{ on: 'longRest', amount: 'all' }] },
    ]);
  });

  it('Given „Unbegrenzt“ in der Tabelle, When gelesen wird, Then gibt es keinen Pool zum Abhaken', () => {
    const resources = classResourcesAt([resource({})], { level: 4, table });

    expect(resources).toEqual([]);
  });

  it('Given Anzahlen ab bestimmten Stufen, When Stufe 17 erreicht ist, Then gilt die letzte erreichte', () => {
    const actionSurge = resource({
      id: 'fighter.actionSurge',
      uses: {
        kind: 'steps',
        steps: [
          [2, 1],
          [17, 2],
        ],
      },
    });

    const [result] = classResourcesAt([actionSurge], { level: 17, table });

    expect(result?.maximum).toBe(2);
  });

  it('Given ein Merkmal ab Stufe 2, When der Charakter Stufe 1 hat, Then fehlt es', () => {
    const actionSurge = resource({ levels: { from: 2, to: 20 }, uses: { kind: 'steps', steps: [[2, 1]] } });

    const resources = classResourcesAt([actionSurge], { level: 1, table });

    expect(resources).toEqual([]);
  });

  it('Given ein Vielfaches der Stufe, When Stufe 3 erreicht ist, Then ist der Vorrat so groß', () => {
    const layOnHands = resource({ uses: { kind: 'perLevel', factor: 5 } });

    const [result] = classResourcesAt([layOnHands], { level: 3, table });

    expect(result?.maximum).toBe(15);
  });

  it('Given den Charismamodifikator als Anzahl, When gelesen wird, Then bleibt er Formel für den fertigen Bogen', () => {
    const inspiration = resource({ uses: { kind: 'abilityModifier', ability: 'charisma', bonus: 0, minimum: 1 } });

    const [result] = classResourcesAt([inspiration], { level: 1, table });

    expect(result?.maximum).toEqual({ ability: 'charisma', bonus: 0, minimum: 1 });
  });
});
