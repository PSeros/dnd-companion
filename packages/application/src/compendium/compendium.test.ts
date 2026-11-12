import { aCondition, aFeature, aSpell, CompendiumTestbed } from '@dnd/testing';
import type { ContentPack } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { CampaignNotFoundError, CompendiumEntryNotFoundError } from '../errors';

const fireball2014 = aSpell({ name: 'Feuerball', level: 3, description: 'Langer Text', higherLevels: 'Mehr Schaden' });
const fireball2024 = aSpell({ name: 'Feuerball', id: '2024:feuerball', source: 'srd521', edition: '2024', level: 3 });

function aCompendium() {
  return new CompendiumTestbed({
    spells: [
      fireball2014,
      fireball2024,
      aSpell({ name: 'Feuerpfeil', level: 0 }),
      aSpell({ name: 'Segnen', level: 1, school: 'enchantment', classes: ['cleric'] }),
    ],
    features: [
      aFeature({ name: 'Kampfrausch' }),
      aFeature({
        name: 'Dunkelsicht',
        kind: 'speciesTrait',
        origin: 'Zwerg',
        characterClass: null,
        species: 'Zwerg',
        level: null,
      }),
      aFeature({
        name: 'Wachsam',
        kind: 'feat',
        origin: '',
        characterClass: null,
        level: null,
        edition: '2024',
        source: 'srd521',
        id: '2024:wachsam',
      }),
    ],
    conditions: [
      aCondition({ name: 'Vergiftet', key: 'poisoned' }),
      aCondition({ name: 'Betäubt', key: 'stunned' }),
      aCondition({ name: 'Vergiftet', key: 'poisoned', edition: '2024', source: 'srd521', id: '2024:vergiftet' }),
    ],
  });
}

describe('SearchSpells', () => {
  it('Given eine Suche, When gefiltert wird, Then kommen Treffer ohne Langtext zurück', async () => {
    const compendium = aCompendium();
    const lyra = compendium.user('Lyra');

    const result = await compendium.searchSpells.execute({ scope: { viewerId: lyra }, filter: { query: 'feuer' } });

    expect(result.map((spell) => [spell.name, spell.edition])).toEqual([
      ['Feuerpfeil', '2014'],
      ['Feuerball', '2014'],
      ['Feuerball', '2024'],
    ]);
    expect(result[0]).not.toHaveProperty('description');
  });

  it('Given ein Abenteuer nach 2024, When dort gesucht wird, Then gibt es nur Zauber dieser Regelversion', async () => {
    const compendium = aCompendium();
    const lyra = compendium.user('Lyra');
    const { campaignId } = await compendium.createCampaign.execute({
      actorId: lyra,
      name: 'Neu',
      description: '',
      edition: '2024',
    });

    const result = await compendium.searchSpells.execute({ scope: { viewerId: lyra, campaignId }, filter: {} });

    expect(result.map((spell) => spell.id)).toEqual(['2024:feuerball']);
  });

  it('Given ein fremdes Abenteuer, When dort gesucht wird, Then wird es nicht verraten', async () => {
    const compendium = aCompendium();
    const campaignId = await compendium.campaignLedBy(compendium.user('Morn'));
    const stranger = compendium.user('Fremd');

    await expect(
      compendium.searchSpells.execute({ scope: { viewerId: stranger, campaignId }, filter: {} }),
    ).rejects.toThrow(CampaignNotFoundError);
  });
});

describe('GetSpell', () => {
  it('liefert den vollständigen Zauber und die Regelversionen, in denen es ihn gibt', async () => {
    const compendium = aCompendium();

    const view = await compendium.getSpell.execute({ scope: { viewerId: compendium.user('Lyra') }, slug: 'feuerball' });

    expect([view.entry.description, view.editions]).toEqual(['Langer Text', ['2014', '2024']]);
  });

  it('bevorzugt die gewünschte Regelversion', async () => {
    const compendium = aCompendium();

    const view = await compendium.getSpell.execute({
      scope: { viewerId: compendium.user('Lyra') },
      slug: 'feuerball',
      edition: '2024',
    });

    expect(view.entry.id).toBe('2024:feuerball');
  });

  it('meldet unbekannte Zauber', async () => {
    const compendium = aCompendium();

    await expect(
      compendium.getSpell.execute({ scope: { viewerId: compendium.user('Lyra') }, slug: 'gibt-es-nicht' }),
    ).rejects.toThrow(CompendiumEntryNotFoundError);
  });
});

describe('SearchFeatures und GetFeature', () => {
  it('filtert Fähigkeiten nach Art', async () => {
    const compendium = aCompendium();

    const result = await compendium.searchFeatures.execute({
      scope: { viewerId: compendium.user('Lyra') },
      filter: { kinds: ['feat'] },
    });

    expect(result.features.map((feature) => feature.name)).toEqual(['Wachsam']);
  });

  it('bietet die Völker im Umfang als Filter an', async () => {
    const compendium = aCompendium();

    const result = await compendium.searchFeatures.execute({
      scope: { viewerId: compendium.user('Lyra') },
      filter: { kinds: ['feat'] },
    });

    expect(result.facets).toEqual({ species: ['Zwerg'], origins: [] });
  });

  it('liefert eine Fähigkeit mit Beschreibung', async () => {
    const compendium = aCompendium();

    const view = await compendium.getFeature.execute({
      scope: { viewerId: compendium.user('Lyra') },
      slug: 'kampfrausch',
    });

    expect(view.entry.description).toBe('Beschreibung.');
  });
});

describe('ListConditions', () => {
  it('sortiert Zustände einer Regelversion alphabetisch', async () => {
    const conditions = await aCompendium().listConditions.execute({ edition: '2014' });

    expect(conditions.map((condition) => condition.name)).toEqual(['Betäubt', 'Vergiftet']);
  });
});

describe('SearchCompendium', () => {
  it('durchsucht Zauber, Fähigkeiten und Zustände, Namensanfänge vor Treffern mitten im Namen', async () => {
    const compendium = new CompendiumTestbed({
      spells: [aSpell({ name: 'Kugel der Unverwundbarkeit' }), aSpell({ name: 'Verbannung' })],
      features: [aFeature({ name: 'Verbesserter kritischer Treffer', level: 3, origin: 'Champion' })],
      conditions: [aCondition({ name: 'Vergiftet', key: 'poisoned' })],
    });

    const hits = await compendium.searchCompendium.execute({
      scope: { viewerId: compendium.user('Lyra') },
      query: 'ver',
    });

    expect(hits.map((hit) => [hit.kind, hit.name])).toEqual([
      ['spell', 'Verbannung'],
      ['feature', 'Verbesserter kritischer Treffer'],
      ['condition', 'Vergiftet'],
      ['spell', 'Kugel der Unverwundbarkeit'],
    ]);
  });

  it('beschränkt sich im Abenteuer auf dessen Regelversion', async () => {
    const compendium = aCompendium();
    const lyra = compendium.user('Lyra');
    const campaignId = await compendium.campaignLedBy(lyra);

    const hits = await compendium.searchCompendium.execute({
      scope: { viewerId: lyra, campaignId },
      query: 'vergiftet',
    });

    expect(hits.map((hit) => hit.edition)).toEqual(['2014']);
  });

  it('liefert für eine leere Suche nichts', async () => {
    const compendium = aCompendium();

    expect(
      await compendium.searchCompendium.execute({ scope: { viewerId: compendium.user('Lyra') }, query: '  ' }),
    ).toEqual([]);
  });

  it('Given „bar“, When gesucht wird, Then kommen wörtliche Treffer vor solchen ohne Umlautpunkte', async () => {
    const compendium = new CompendiumTestbed({
      spells: [aSpell({ name: 'Ausdauer des Bären' }), aSpell({ name: 'Unsichtbarkeit' })],
    });

    const hits = await compendium.searchCompendium.execute({
      scope: { viewerId: compendium.user('Lyra') },
      query: 'bar',
    });

    expect(hits.map((hit) => hit.name)).toEqual(['Unsichtbarkeit', 'Ausdauer des Bären']);
  });

  describe('nach Art', () => {
    const compendium = new CompendiumTestbed({
      spells: [aSpell({ name: 'Feuerball' }), aSpell({ name: 'Feuerpfeil' }), aSpell({ name: 'Feuerwand' })],
      features: [aFeature({ name: 'Feuerseele' })],
    });

    it('Given drei passende Zauber, When je Art zwei verlangt sind, Then kommen zwei und die Zahl aller', async () => {
      const result = await compendium.searchCompendium.byKind({
        scope: { viewerId: compendium.user('Lyra') },
        query: 'feuer',
        limitOf: () => 2,
      });

      expect(result).toMatchObject({
        hits: [{ name: 'Feuerball' }, { name: 'Feuerpfeil' }, { name: 'Feuerseele' }],
        totals: { spell: 3, feature: 1 },
      });
    });

    it('Given mehr verlangte Zauber, When gesucht wird, Then kommen alle Zauber', async () => {
      const result = await compendium.searchCompendium.byKind({
        scope: { viewerId: compendium.user('Lyra') },
        query: 'feuer',
        limitOf: (kind) => (kind === 'spell' ? 10 : 0),
      });

      expect(result.hits.map((hit) => hit.name)).toEqual(['Feuerball', 'Feuerpfeil', 'Feuerwand']);
    });
  });
});

describe('Inhaltspakete', () => {
  const phb: ContentPack = { id: 'phb-2024', source: 'pack:phb-2024', name: 'PHB 2024', edition: '2024' };

  function aCompendiumWithPack() {
    return new CompendiumTestbed({
      spells: [
        aSpell({
          name: 'Schauerlicher Speer',
          edition: '2024',
          source: 'pack:phb-2024',
          id: '2024:schauerlicher-speer',
        }),
      ],
      packs: [phb],
    });
  }

  it('Given ein Paket, When irgendein Benutzer sucht, Then sieht er dessen Inhalte wie das SRD', async () => {
    const compendium = aCompendiumWithPack();

    const result = await compendium.searchSpells.execute({ scope: { viewerId: compendium.user('Neu') }, filter: {} });

    expect(result.map((spell) => spell.name)).toEqual(['Schauerlicher Speer']);
  });

  it('nennt zu einem Eintrag sein Paket', async () => {
    const compendium = aCompendiumWithPack();

    const view = await compendium.getSpell.execute({
      scope: { viewerId: compendium.user('Lyra') },
      slug: 'schauerlicher-speer',
    });

    expect(view.pack).toEqual(phb);
  });

  it('listet global alle Pakete', async () => {
    const compendium = aCompendiumWithPack();

    const packs = await compendium.listContentPacks.execute({ scope: { viewerId: compendium.user('Lyra') } });

    expect(packs).toEqual([phb]);
  });

  it('listet im Abenteuer nur Pakete seiner Regelversion', async () => {
    const compendium = aCompendiumWithPack();
    const lyra = compendium.user('Lyra');
    const { campaignId } = await compendium.createCampaign.execute({
      actorId: lyra,
      name: 'Alt',
      description: '',
      edition: '2014',
    });

    const packs = await compendium.listContentPacks.execute({ scope: { viewerId: lyra, campaignId } });

    expect(packs).toEqual([]);
  });
});
