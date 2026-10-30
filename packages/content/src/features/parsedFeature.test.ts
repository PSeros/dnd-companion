import { describe, expect, it } from 'vitest';
import { levelMentioned, runInTraits, splitPrerequisite, toFeatures } from './parsedFeature';

describe('toFeatures', () => {
  const darkvision = {
    name: 'Dunkelsicht',
    kind: 'speciesTrait',
    origin: 'Zwerg',
    characterClass: null,
    species: 'Zwerg',
    level: null,
    featCategory: null,
    prerequisite: null,
    choice: null,
    effects: [],
    uses: null,
    description: '',
  } as const;

  it('macht Merkmale über ihre Herkunft eindeutig', () => {
    expect(toFeatures([darkvision], 'srd51', '2014')[0]).toMatchObject({
      id: 'srd51:zwerg-dunkelsicht',
      slug: 'zwerg-dunkelsicht',
    });
  });

  it('benennt Talente nur nach ihrem Namen', () => {
    expect(toFeatures([{ ...darkvision, kind: 'feat', name: 'Ringer', origin: '' }], 'srd51', '2014')[0]?.slug).toBe(
      'ringer',
    );
  });

  it('hängt bei wiederholten Merkmalen die Stufe an', () => {
    const brutalStrike = {
      ...darkvision,
      kind: 'classFeature',
      origin: 'Barbar',
      name: 'Verbesserter Brutaler Hieb',
    } as const;

    const slugs = toFeatures(
      [
        { ...brutalStrike, level: 13 },
        { ...brutalStrike, level: 17 },
      ],
      'srd521',
      '2024',
    ).map((feature) => feature.slug);

    expect(slugs).toEqual(['barbar-verbesserter-brutaler-hieb', 'barbar-verbesserter-brutaler-hieb-stufe-17']);
  });
});

describe('splitPrerequisite', () => {
  it('trennt die Voraussetzung vom Text', () => {
    expect(splitPrerequisite(['Voraussetzung: 15. Stufe,', 'Merkmal: Pakt der Kette', '', 'Du kannst …'])).toEqual({
      prerequisite: '15. Stufe, Merkmal: Pakt der Kette',
      description: 'Du kannst …',
    });
  });
});

describe('levelMentioned', () => {
  it('liest die Stufe aus dem ersten Absatz', () => {
    expect(levelMentioned(['Ab der 6. Stufe kannst du', 'im Kampfrausch …'])).toBe(6);
  });

  it('nimmt bei Aufzählungen die erste Stufe', () => {
    expect(levelMentioned(['Auf der 4., 8., 12., 16. und 19. Stufe kannst du'])).toBe(4);
  });
});

describe('runInTraits', () => {
  it('sammelt Merkmale mit fetter Einleitung samt Folgeabsätzen', () => {
    const lines = [
      'Einleitung.',
      '',
      '**Trance:** Elfen schlafen',
      'nicht.',
      '',
      'Danach ausgeruht.',
      '',
      '**Sprachen:** Elfisch.',
    ];

    expect(runInTraits(lines)).toEqual([
      { name: 'Trance', lines: ['Elfen schlafen', 'nicht.', '', 'Danach ausgeruht.'] },
      { name: 'Sprachen', lines: ['Elfisch.'] },
    ]);
  });
});
