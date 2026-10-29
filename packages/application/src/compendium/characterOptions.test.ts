import type { ContentPack } from '@dnd/domain';
import { aBackground, aClass, aFeature, aSpecies, CompendiumTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CompendiumEntryNotFoundError } from '../errors';

const pack: ContentPack = { id: 'vault', source: 'pack:vault', name: 'Vault', edition: '2014' };

function aCompendium() {
  return new CompendiumTestbed({
    classes: [
      aClass({ name: 'Magier', key: 'wizard' }),
      aClass({ name: 'Barbar', key: 'barbarian' }),
      aClass({ name: 'Barbar', key: 'barbarian', id: 'srd521:barbar', source: 'srd521', edition: '2024' }),
    ],
    species: [
      aSpecies({ name: 'Elf' }),
      aSpecies({ name: 'Hochelf', parent: 'Elf', sizes: [], speed: null }),
      aSpecies({ name: 'Waldelf', parent: 'Elf', source: 'pack:vault', id: 'pack:vault:waldelf' }),
      aSpecies({ name: 'Elf', id: 'srd521:elf', source: 'srd521', edition: '2024' }),
    ],
    backgrounds: [
      aBackground({ name: 'Tempeldiener' }),
      aBackground({
        name: 'Akolyth',
        id: 'srd521:akolyth',
        source: 'srd521',
        edition: '2024',
        feat: 'Eingeweihter der Magie (Kleriker)',
      }),
    ],
    features: [
      aFeature({ name: 'Rücksichtsloser Angriff', level: 2 }),
      aFeature({ name: 'Kampfrausch', level: 1 }),
      aFeature({ name: 'Raserei', kind: 'subclassFeature', origin: 'Pfad des Berserkers', level: 3 }),
      aFeature({ name: 'Kampfrausch', id: 'srd521:barbar-kampfrausch', source: 'srd521', edition: '2024' }),
      aFeature({ name: 'Trance', kind: 'speciesTrait', origin: 'Elf', characterClass: null, species: 'Elf' }),
      aFeature({ name: 'Zaubertrick', kind: 'speciesTrait', origin: 'Hochelf', characterClass: null, species: 'Elf' }),
      aFeature({
        name: 'Zufluchtsort der Gläubigen',
        kind: 'backgroundFeature',
        origin: 'Tempeldiener',
        characterClass: null,
      }),
      aFeature({
        name: 'Eingeweihter der Magie',
        kind: 'feat',
        origin: '',
        characterClass: null,
        edition: '2024',
        source: 'srd521',
      }),
    ],
    packs: [pack],
  });
}

describe('ListClasses', () => {
  it('Given Klassen beider Regelversionen, When nach 2014 gelistet wird, Then kommen nur diese alphabetisch', async () => {
    const compendium = aCompendium();

    const result = await compendium.listClasses.execute({ edition: '2014' });

    expect(result.map((entry) => entry.id)).toEqual(['srd51:barbar', 'srd51:magier']);
  });
});

describe('GetClass', () => {
  it('Given Merkmale und eine Unterklasse, When die Klasse geladen wird, Then stehen sie nach Stufe dabei', async () => {
    const compendium = aCompendium();
    const lyra = compendium.user('Lyra');

    const view = await compendium.getClass.execute({ scope: { viewerId: lyra }, slug: 'barbar', edition: '2014' });

    expect(view.editions).toEqual(['2014', '2024']);
    expect(view.features.map((feature) => feature.name)).toEqual(['Kampfrausch', 'Rücksichtsloser Angriff']);
    expect(view.features[0]).not.toHaveProperty('description');
    expect(view.subclasses).toEqual(['Pfad des Berserkers']);
  });

  it('Given eine eigene Homebrew-Unterklasse, When die Klasse geladen wird, Then ist sie unter den Unterklassen', async () => {
    const compendium = aCompendium();
    const lyra = compendium.user('Lyra');
    await compendium.createHomebrew.execute({
      actorId: lyra,
      edition: '2014',
      content: {
        kind: 'feature',
        feature: {
          name: 'Sturmzorn',
          kind: 'subclassFeature',
          origin: 'Pfad des Sturms',
          characterClass: 'barbarian',
          level: 3,
          featCategory: null,
          prerequisite: null,
          description: 'Blitze.',
        },
      },
    });

    const view = await compendium.getClass.execute({ scope: { viewerId: lyra }, slug: 'barbar', edition: '2014' });

    expect(view.subclasses).toEqual(['Pfad des Berserkers', 'Pfad des Sturms']);
  });

  it('Given eine unbekannte Kennung, When geladen wird, Then gibt es den Eintrag nicht', async () => {
    const compendium = aCompendium();
    const lyra = compendium.user('Lyra');

    const loading = compendium.getClass.execute({ scope: { viewerId: lyra }, slug: 'magieschmied' });

    await expect(loading).rejects.toThrow(CompendiumEntryNotFoundError);
  });
});

describe('ListSpecies', () => {
  it('Given Völker und Unterarten, When gelistet wird, Then kommen alle der Regelversion alphabetisch', async () => {
    const compendium = aCompendium();

    const result = await compendium.listSpecies.execute({ edition: '2014' });

    expect(result.map((species) => species.name)).toEqual(['Elf', 'Hochelf', 'Waldelf']);
  });
});

describe('GetSpecies', () => {
  it('Given ein Volk mit Unterarten aus SRD und Paket, When es geladen wird, Then hat jede ihre Merkmale', async () => {
    const compendium = aCompendium();
    const lyra = compendium.user('Lyra');

    const view = await compendium.getSpecies.execute({ scope: { viewerId: lyra }, slug: 'elf', edition: '2014' });

    expect(view.traits.map((trait) => trait.name)).toEqual(['Trance']);
    expect(view.subspecies.map(({ entry, traits }) => [entry.name, traits.map((trait) => trait.name)])).toEqual([
      ['Hochelf', ['Zaubertrick']],
      ['Waldelf', []],
    ]);
  });

  it('Given eine Unterart aus einem Paket, When sie geladen wird, Then nennt sie Volk und Paket', async () => {
    const compendium = aCompendium();
    const lyra = compendium.user('Lyra');

    const view = await compendium.getSpecies.execute({ scope: { viewerId: lyra }, slug: 'waldelf' });

    expect([view.parent?.name, view.pack?.name]).toEqual(['Elf', 'Vault']);
  });
});

describe('GetBackground', () => {
  it('Given einen Hintergrund von 2014, When er geladen wird, Then steht sein Merkmal dabei', async () => {
    const compendium = aCompendium();
    const lyra = compendium.user('Lyra');

    const view = await compendium.getBackground.execute({ scope: { viewerId: lyra }, slug: 'tempeldiener' });

    expect([view.features.map((feature) => feature.name), view.feat]).toEqual([['Zufluchtsort der Gläubigen'], null]);
  });

  it('Given einen Hintergrund von 2024, When er geladen wird, Then verweist er auf sein Herkunftstalent', async () => {
    const compendium = aCompendium();
    const lyra = compendium.user('Lyra');

    const view = await compendium.getBackground.execute({ scope: { viewerId: lyra }, slug: 'akolyth' });

    expect(view.feat?.name).toBe('Eingeweihter der Magie');
  });
});

describe('SearchCompendium', () => {
  it('Given Klassen, Völker und Hintergründe, When gesucht wird, Then finden sich auch diese', async () => {
    const compendium = aCompendium();
    const lyra = compendium.user('Lyra');

    const hits = await compendium.searchCompendium.execute({ scope: { viewerId: lyra }, query: 'elf' });

    expect(hits.filter((hit) => hit.kind === 'species').map((hit) => [hit.name, hit.edition, hit.origin])).toEqual([
      ['Elf', '2014', null],
      ['Elf', '2024', null],
      ['Hochelf', '2014', 'Elf'],
      ['Waldelf', '2014', 'Elf'],
    ]);
  });
});
