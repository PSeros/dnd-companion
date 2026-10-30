import { anItem, CompendiumTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CompendiumEntryNotFoundError } from '../errors';

const rope = anItem({ name: 'Seil' });
const torch = anItem({ name: 'Fackel' });
const pack = anItem({
  name: 'Entdeckerausrüstung',
  slug: 'entdeckerausruestung',
  contents: [
    { slug: 'fackel', quantity: 10 },
    { slug: 'seil', quantity: 1 },
  ],
});
const ring = anItem({ name: 'Ring des Schutzes', slug: 'ring-des-schutzes', category: 'ring', rarity: 'rare' });

describe('SearchItems', () => {
  it('Given Ausrüstung und Magie, When nur magische Gegenstände gesucht werden, Then kommt der Ring ohne Langtext', async () => {
    const compendium = new CompendiumTestbed({ items: [rope, ring, torch] });

    const result = await compendium.items.search.execute({ filter: { magic: true } });

    expect(result.map((item) => [item.name, 'description' in item])).toEqual([['Ring des Schutzes', false]]);
  });
});

describe('GetItem', () => {
  it('Given ein Ausrüstungspaket, When es geöffnet wird, Then nennt es seinen Inhalt mit Namen', async () => {
    const compendium = new CompendiumTestbed({ items: [rope, torch, pack] });

    const view = await compendium.items.get.execute({ slug: 'entdeckerausruestung' });

    expect(view.contents).toEqual([
      { slug: 'fackel', name: 'Fackel', quantity: 10 },
      { slug: 'seil', name: 'Seil', quantity: 1 },
    ]);
  });

  it('Given eine unbekannte Kennung, When sie geöffnet wird, Then gibt es den Gegenstand nicht', async () => {
    const compendium = new CompendiumTestbed({ items: [rope] });

    await expect(compendium.items.get.execute({ slug: 'gibt-es-nicht' })).rejects.toThrow(CompendiumEntryNotFoundError);
  });
});

describe('SearchCompendium', () => {
  it('Given ein Gegenstand, When nach ihm gesucht wird, Then findet die Schnellsuche ihn', async () => {
    const compendium = new CompendiumTestbed({ items: [ring] });

    const hits = await compendium.searchCompendium.execute({
      scope: { viewerId: compendium.user('Lyra') },
      query: 'schutz',
    });

    expect(hits.map((hit) => [hit.kind, hit.slug])).toEqual([['item', 'ring-des-schutzes']]);
  });
});
