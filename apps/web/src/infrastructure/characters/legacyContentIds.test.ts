import { asInventoryEntryId, EMPTY_BUILD, EMPTY_INVENTORY, freshCharacterState } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import {
  buildWithCurrentIds,
  currentContentId,
  inventoryWithCurrentIds,
  spellsWithCurrentIds,
  stateWithCurrentIds,
} from './legacyContentIds';

describe('currentContentId', () => {
  it('Given eine SRD-Kennung alter Form, When sie gelesen wird, Then hängt sie an der Regelversion', () => {
    expect(currentContentId('srd51:feuerball', '2014')).toBe('2014:feuerball');
  });

  it('Given eine Paketkennung alter Form, When sie gelesen wird, Then fällt der Paketname weg', () => {
    expect(currentContentId('pack:vault-2014:hexenpfeil', '2014')).toBe('2014:hexenpfeil');
  });

  it('Given eine Homebrew-Kennung, When sie gelesen wird, Then bleibt sie', () => {
    expect(currentContentId('homebrew:feenkuss', '2014')).toBe('homebrew:feenkuss');
  });

  it('Given eine Kennung neuer Form, When sie gelesen wird, Then bleibt sie', () => {
    expect(currentContentId('2024:feuerball', '2024')).toBe('2024:feuerball');
  });

  it('Given die Kennung mit zerlegtem Umlaut von früher, When sie gelesen wird, Then zeigt sie auf die neue', () => {
    expect(currentContentId('2024:zauberflugel', '2024')).toBe('2024:zauberfluegel');
  });
});

describe('buildWithCurrentIds', () => {
  it('Given einen Aufbau mit alten Kennungen, When er gelesen wird, Then zeigen alle Verweise auf neue Kennungen', () => {
    const build = buildWithCurrentIds(
      {
        ...EMPTY_BUILD,
        species: { source: 'compendium', id: 'pack:mordenkainen-2014:shadar-kai', name: 'Shadar-Kai' },
        subspecies: { id: 'srd51:hochelf', name: 'Hochelf' },
        background: { source: 'compendium', id: 'pack:vault-2014:soldat', name: 'Soldat' },
        classes: [
          {
            characterClass: { source: 'compendium', id: 'srd51:hexenmeister', name: 'Hexenmeister' },
            level: 4,
            subclass: null,
            levelUps: [
              {
                level: 4,
                hitPointRoll: null,
                feat: { kind: 'feat', id: 'pack:vault-2014:zaeh', name: 'Zäh', ability: null },
                skills: [],
              },
            ],
          },
        ],
        featureChoices: [
          {
            featureId: 'srd51:hexenmeister-schauerliche-anrufungen',
            picks: [{ id: 'pack:vault-2014:teufelssicht', name: 'Teufelssicht' }],
          },
        ],
      },
      '2014',
    );

    expect([
      build.species,
      build.subspecies,
      build.background,
      build.classes[0]?.characterClass,
      build.classes[0]?.levelUps[0]?.feat,
      build.featureChoices,
    ]).toEqual([
      { source: 'compendium', id: '2014:shadar-kai', name: 'Shadar-Kai' },
      { id: '2014:hochelf', name: 'Hochelf' },
      { source: 'compendium', id: '2014:soldat', name: 'Soldat' },
      { source: 'compendium', id: '2014:hexenmeister', name: 'Hexenmeister' },
      { kind: 'feat', id: '2014:zaeh', name: 'Zäh', ability: null },
      [
        {
          featureId: '2014:hexenmeister-schauerliche-anrufungen',
          picks: [{ id: '2014:teufelssicht', name: 'Teufelssicht' }],
        },
      ],
    ]);
  });
});

describe('spellsWithCurrentIds', () => {
  it('Given einen Zauber aus einem umbenannten Paket, When er gelesen wird, Then zeigt er auf die neue Kennung', () => {
    const spells = spellsWithCurrentIds(
      [
        {
          spell: { id: 'pack:vault-2014:hexenpfeil', name: 'Hexenpfeil', level: 1 },
          className: 'Hexenmeister',
          prepared: false,
          alwaysPrepared: false,
        },
      ],
      '2014',
    );

    expect(spells[0]?.spell).toEqual({ id: '2014:hexenpfeil', name: 'Hexenpfeil', level: 1 });
  });
});

describe('inventoryWithCurrentIds', () => {
  it('Given einen magischen Gegenstand mit Grundwaffe, When er gelesen wird, Then zeigen beide auf neue Kennungen', () => {
    const inventory = inventoryWithCurrentIds(
      {
        ...EMPTY_INVENTORY,
        entries: [
          {
            id: asInventoryEntryId('e1'),
            item: { source: 'compendium', reference: { id: 'srd521:waffe-1', name: 'Waffe, +1' } },
            baseItem: { id: 'srd521:langschwert', name: 'Langschwert' },
            quantity: 1,
            containerId: null,
            equipped: true,
            attuned: false,
            favorite: false,
            chargesUsed: 0,
            powersUsed: {},
            variant: null,
            scroll: null,
            received: false,
          },
        ],
      },
      '2024',
    );

    expect([inventory.entries[0]?.item, inventory.entries[0]?.baseItem]).toEqual([
      { source: 'compendium', reference: { id: '2024:waffe-1', name: 'Waffe, +1' } },
      { id: '2024:langschwert', name: 'Langschwert' },
    ]);
  });
});

describe('stateWithCurrentIds', () => {
  it('Given verbrauchte Anwendungen eines Merkmals, When sie gelesen werden, Then zählen sie unter der neuen Kennung', () => {
    const state = stateWithCurrentIds(
      {
        ...freshCharacterState(20),
        resourcesUsed: { 'feature:pack:vault-2014:segen-der-rabenkoenigin': 1, 'spellSlot:1': 2 },
      },
      '2014',
    );

    expect(state.resourcesUsed).toEqual({ 'feature:2014:segen-der-rabenkoenigin': 1, 'spellSlot:1': 2 });
  });
});
