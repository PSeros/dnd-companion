import { describe, expect, it } from 'vitest';
import { NO_ENTRY_MECHANICS } from '../compendium/entryMechanics';
import type { Background } from '../compendium/background';
import type { ClassDescription } from '../compendium/classDescription';
import type { Feature } from '../compendium/feature';
import type { Species } from '../compendium/species';
import { EMPTY_BUILD } from './characterBuild';
import { characterFeatures } from './characterFeatures';
import type { BuildCatalog } from './characterBuild';

function aFeature(changes: Partial<Feature> & Pick<Feature, 'name'>): Feature {
  return {
    id: `2014:${changes.name}`,
    slug: changes.name,
    source: 'srd51',
    edition: '2014',
    kind: 'classFeature',
    origin: 'Kleriker',
    characterClass: 'cleric',
    species: null,
    level: 1,
    featCategory: null,
    prerequisite: null,
    abilityIncrease: [],
    choice: null,
    effects: [],
    uses: null,
    mechanics: NO_ENTRY_MECHANICS,
    description: '',
    ...changes,
  };
}

const cleric = { id: '2014:kleriker', key: 'cleric', name: 'Kleriker', edition: '2014' } as ClassDescription;
const dwarf = { id: '2014:zwerg', name: 'Zwerg', edition: '2014' } as Species;
const hillDwarf = { id: '2014:huegelzwerg', name: 'Hügelzwerg', edition: '2014' } as Species;
const acolyte = { id: '2014:tempeldiener', name: 'Tempeldiener', edition: '2014', feat: null } as Background;
const catalog: BuildCatalog = { classes: [cleric], species: [dwarf, hillDwarf], backgrounds: [acolyte], features: [] };

const features = [
  aFeature({ name: 'Zauberwirken' }),
  aFeature({ name: 'Göttliche Macht fokussieren', level: 2 }),
  aFeature({ name: 'Jünger des Lebens', kind: 'subclassFeature', origin: 'Domäne des Lebens' }),
  aFeature({ name: 'Gesegneter Heiler', kind: 'subclassFeature', origin: 'Domäne des Lebens', level: 6 }),
  aFeature({ name: 'Sturmzorn', kind: 'subclassFeature', origin: 'Domäne des Sturms' }),
  aFeature({ name: 'Dunkelsicht', kind: 'speciesTrait', origin: 'Zwerg', characterClass: null, level: null }),
  aFeature({
    name: 'Zwergische Zähigkeit',
    kind: 'speciesTrait',
    origin: 'Hügelzwerg',
    characterClass: null,
    level: null,
  }),
  aFeature({
    name: 'Zufluchtsort',
    kind: 'backgroundFeature',
    origin: 'Tempeldiener',
    characterClass: null,
    level: null,
  }),
];

describe('characterFeatures', () => {
  it('Given einen Hügelzwerg-Kleriker der Domäne des Lebens auf Stufe 1, When seine Merkmale gesammelt werden, Then kommen nur die erreichten', () => {
    const build = {
      ...EMPTY_BUILD,
      species: { source: 'compendium', id: dwarf.id, name: dwarf.name },
      subspecies: { id: hillDwarf.id, name: hillDwarf.name },
      classes: [
        {
          characterClass: { source: 'compendium', id: cleric.id, name: cleric.name },
          level: 1,
          subclass: 'Domäne des Lebens',
          levelUps: [],
        },
      ],
      background: { source: 'compendium', id: acolyte.id, name: acolyte.name },
    } as const;

    const result = characterFeatures(build, catalog, features);

    expect(result.map(({ group, feature }) => [group, feature.name])).toEqual([
      ['class', 'Zauberwirken'],
      ['subclass', 'Jünger des Lebens'],
      ['species', 'Dunkelsicht'],
      ['species', 'Zwergische Zähigkeit'],
      ['background', 'Zufluchtsort'],
    ]);
  });

  it('Given ein Talent aus einem Stufenaufstieg, When Merkmale gesammelt werden, Then steht es bei den Talenten', () => {
    const ringer = aFeature({ name: 'Ringer', kind: 'feat', origin: '', characterClass: null, level: null });
    const build = {
      ...EMPTY_BUILD,
      classes: [
        {
          characterClass: { source: 'compendium', id: cleric.id, name: cleric.name },
          level: 4,
          subclass: null,
          levelUps: [
            {
              level: 4,
              hitPointRoll: null,
              skills: [],
              feat: { kind: 'feat', id: ringer.id, name: 'Ringer', ability: null },
            },
          ],
        },
      ],
    } as const;

    const result = characterFeatures(build, catalog, [ringer]);

    expect(result.map(({ group, feature }) => [group, feature.name])).toEqual([['feat', 'Ringer']]);
  });

  it('Given eigene Einträge aus dem freien Modus, When Merkmale gesammelt werden, Then gibt es keine', () => {
    const build = {
      ...EMPTY_BUILD,
      species: { source: 'custom', entry: { name: 'Fee', sizes: ['small'], speed: 9, abilityScoreIncrease: null } },
    } as const;

    expect(characterFeatures(build, catalog, features)).toEqual([]);
  });

  it('Given eine gewählte Option, die selbst ein Talent wählen lässt, When Merkmale gesammelt werden, Then gehört das Talent dazu', () => {
    const lessons = aFeature({
      name: 'Lektionen',
      origin: 'Anrufung',
      level: null,
      choice: { source: { kind: 'feats', category: 'origin' }, count: { kind: 'fixed', count: 1 }, swappable: false },
    });
    const invocations = aFeature({
      name: 'Anrufungen',
      choice: {
        source: { kind: 'options', origin: 'Anrufung', names: null },
        count: { kind: 'fixed', count: 1 },
        swappable: false,
      },
    });
    const alert = aFeature({ name: 'Wachsam', kind: 'feat', origin: '', characterClass: null, level: null });
    const build = {
      ...EMPTY_BUILD,
      classes: [
        {
          characterClass: { source: 'compendium', id: cleric.id, name: cleric.name },
          level: 1,
          subclass: null,
          levelUps: [],
        },
      ],
      featureChoices: [
        { featureId: invocations.id, picks: [{ id: lessons.id, name: lessons.name }] },
        { featureId: lessons.id, picks: [{ id: alert.id, name: alert.name }] },
      ],
    } as const;

    const result = characterFeatures(build, catalog, [invocations, lessons, alert]);

    expect(result.map(({ feature }) => feature.name)).toEqual(['Anrufungen', 'Lektionen', 'Wachsam']);
  });
});
