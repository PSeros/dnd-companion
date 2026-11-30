import type { ResolvedFoe } from '@dnd/application';
import { aMonster } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { checkedEntries, encounterFileOf, importedFoesOf, readEncounterFile } from './encounterFile';

const wolf = aMonster({ name: 'Wolf', hitPoints: 11, armorClass: 13, challengeRating: 0.25 });

const FILE = JSON.stringify({
  foes: [
    { monster: 'Owlbear' },
    { custom: { unitName: 'Blob', maxHP: 10, armorClass: 8, unitSize: 'Smol' } },
    {
      count: 2,
      custom: {
        unitName: 'Evil Cleric',
        maxHP: 18,
        armorClass: 15,
        standardActions: [
          {
            name: 'Bite',
            desc: 'Melee Weapon Attack: +3 to hit, reach 5 ft., one target. Hit: 4 (1d6 + 1) piercing damage.',
          },
        ],
      },
    },
  ],
});

function entriesOf(text: string) {
  const read = readEncounterFile(text);
  if (!read.ok) {
    throw new Error('Datei nicht lesbar');
  }
  return read.entries;
}

describe('readEncounterFile', () => {
  it('Given einen Wertekasten mit unbekannter Größe, When gelesen, Then steht dort ein Problem mit seinem Namen', () => {
    expect(entriesOf(FILE)[1]).toEqual({ kind: 'problem', name: 'Blob', problem: { kind: 'size', value: 'Smol' } });
  });

  it('Given Bestiarium und eigene Wesen, When gelesen, Then gehen nur die übersetzbaren an den Server', () => {
    expect(importedFoesOf(entriesOf(FILE)).map((foe) => foe.source.kind)).toEqual(['bestiary', 'custom']);
  });
});

describe('checkedEntries', () => {
  it('Given die Antwort des Servers, When zusammengeführt, Then stehen alle Einträge an ihrer Stelle', () => {
    const entries = entriesOf(FILE);
    const [owlbear, cleric] = importedFoesOf(entries);
    const resolved: ResolvedFoe[] = [
      { foe: owlbear!, monster: null },
      { foe: cleric!, monster: { ...wolf, name: 'Evil Cleric', hitPoints: 18, armorClass: 15, challengeRating: 0 } },
    ];

    const checked = checkedEntries(entries, resolved);

    expect(checked.map((entry) => [entry.kind, entry.name])).toEqual([
      ['unknownMonster', 'Owlbear'],
      ['problem', 'Blob'],
      ['foe', 'Evil Cleric'],
    ]);
  });

  it('Given einen eigenen Wertekasten mit Angriff, When zusammengeführt, Then zeigt die Vorschau den Angriff', () => {
    const entries = entriesOf(FILE);
    const [owlbear, cleric] = importedFoesOf(entries);
    const monster = cleric?.source.kind === 'custom' ? cleric.source.monster : null;
    const resolved: ResolvedFoe[] = [
      { foe: owlbear!, monster: wolf },
      { foe: cleric!, monster: { ...wolf, ...monster } },
    ];

    const [, , foe] = checkedEntries(entries, resolved);

    expect(foe?.kind === 'foe' && foe.attacks).toEqual([
      {
        name: 'Bite',
        attack: {
          kind: 'melee',
          attackBonus: 3,
          reach: '1,5 m',
          damage: [{ average: 4, dice: '1W6+1', type: 'piercing' }],
        },
      },
    ]);
  });
});

describe('encounterFileOf', () => {
  it('Given Bestiarium und eigene Wesen, When exportiert, Then Name, Wertekasten und nur gesetzte Verbergung und Einzel-Initiative', () => {
    const file = encounterFileOf({
      name: 'Rudel',
      groups: [
        { foe: { kind: 'bestiary', name: 'Wolf' }, count: 3, hidden: false, individualInitiative: true },
        {
          foe: { kind: 'custom', monster: { ...wolf, name: 'Alpha' } },
          count: 1,
          hidden: true,
          individualInitiative: false,
        },
      ],
    });

    expect(JSON.parse(JSON.stringify(file))).toMatchObject({
      name: 'Rudel',
      foes: [
        { monster: 'Wolf', count: 3, initiative: 'individual' },
        { custom: { unitName: 'Alpha', maxHP: 11, armorClass: 13 }, count: 1, hidden: true },
      ],
    });
  });

  it('Given eine exportierte Datei, When wieder eingelesen, Then dieselben Gruppen', () => {
    const text = JSON.stringify(
      encounterFileOf({
        name: 'Rudel',
        groups: [
          { foe: { kind: 'bestiary', name: 'Wolf' }, count: 3, hidden: false, individualInitiative: true },
          {
            foe: { kind: 'custom', monster: { ...wolf, name: 'Alpha' } },
            count: 1,
            hidden: true,
            individualInitiative: false,
          },
        ],
      }),
    );

    expect(entriesOf(text).map((entry) => (entry.kind === 'foe' ? [entry.foe.count, entry.foe.hidden] : null))).toEqual(
      [
        [3, false],
        [1, true],
      ],
    );
  });
});
