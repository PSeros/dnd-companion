import { aMonster, CompendiumTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CompendiumEntryNotFoundError } from '../errors';

const wolf = aMonster({ name: 'Wolf', challengeRating: 0.25 });
const wolf2024 = aMonster({ name: 'Wolf', source: 'srd521', edition: '2024', armorClass: 12 });
const aboleth = aMonster({ name: 'Aboleth', type: 'aberration', sizes: ['large'], challengeRating: 10 });

describe('SearchMonsters', () => {
  it('Given Tiere und eine Aberration, When nur Tiere gesucht werden, Then kommt der Wolf ohne Wertekasten', async () => {
    const compendium = new CompendiumTestbed({ monsters: [wolf, aboleth] });

    const result = await compendium.monsters.search.execute({ filter: { types: ['beast'] } });

    expect(result.map((monster) => [monster.name, 'actions' in monster])).toEqual([['Wolf', false]]);
  });
});

describe('GetMonster', () => {
  it('Given den Wolf in beiden Regelversionen, When 2024 gewünscht ist, Then kommt dessen Wertekasten', async () => {
    const compendium = new CompendiumTestbed({ monsters: [wolf, wolf2024] });

    const view = await compendium.monsters.get.execute({ slug: 'wolf', edition: '2024' });

    expect([view.entry.armorClass, view.editions]).toEqual([12, ['2014', '2024']]);
  });

  it('Given eine unbekannte Kennung, When sie geöffnet wird, Then gibt es das Monster nicht', async () => {
    const compendium = new CompendiumTestbed({ monsters: [wolf] });

    await expect(compendium.monsters.get.execute({ slug: 'tarrasque' })).rejects.toThrow(CompendiumEntryNotFoundError);
  });
});

describe('SearchCompendium', () => {
  it('Given ein Monster, When nach ihm gesucht wird, Then findet die Schnellsuche es', async () => {
    const compendium = new CompendiumTestbed({ monsters: [aboleth] });

    const hits = await compendium.searchCompendium.execute({
      scope: { viewerId: compendium.user('Lyra') },
      query: 'abol',
    });

    expect(hits.map((hit) => [hit.kind, hit.slug])).toEqual([['monster', 'aboleth']]);
  });
});
