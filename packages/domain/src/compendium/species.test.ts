import { describe, expect, it } from 'vitest';
import { NO_ENTRY_MECHANICS } from './entryMechanics';
import type { Feature } from './feature';
import { type Species, speciesTraitsOf, subspeciesOf } from './species';

function aSpecies(changes: Partial<Species> & Pick<Species, 'name'>): Species {
  return {
    id: `2014:${changes.name}`,
    slug: changes.name,
    source: 'srd51',
    edition: '2014',
    parent: null,
    sizes: ['medium'],
    speed: 9,
    abilityScoreIncrease: null,
    description: '',
    ...changes,
  };
}

function aTrait(changes: Partial<Feature>): Feature {
  return {
    id: '2014:x',
    slug: 'x',
    source: 'srd51',
    edition: '2014',
    name: 'Merkmal',
    kind: 'speciesTrait',
    origin: 'Elf',
    characterClass: null,
    species: 'Elf',
    level: null,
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

const elf = aSpecies({ name: 'Elf' });

describe('speciesTraitsOf', () => {
  it('Given Merkmale von Volk und Unterart, When das Volk gefragt wird, Then kommen nur seine eigenen', () => {
    const features = [
      aTrait({ name: 'Dunkelsicht' }),
      aTrait({ name: 'Zaubertrick', origin: 'Hochelf' }),
      aTrait({ name: 'Dunkelsicht', edition: '2024' }),
      aTrait({ name: 'Elf', kind: 'feat', origin: 'Elf' }),
    ];

    const result = speciesTraitsOf(features, elf);

    expect(result.map((feature) => [feature.name, feature.edition])).toEqual([['Dunkelsicht', '2014']]);
  });
});

describe('subspeciesOf', () => {
  it('Given Unterarten verschiedener Völker, When ein Volk gefragt wird, Then kommen nur seine in seiner Fassung', () => {
    const all = [
      elf,
      aSpecies({ name: 'Hochelf', parent: 'Elf' }),
      aSpecies({ name: 'Waldelf', parent: 'Elf', edition: '2024' }),
      aSpecies({ name: 'Hügelzwerg', parent: 'Zwerg' }),
    ];

    const result = subspeciesOf(all, elf);

    expect(result.map((species) => species.name)).toEqual(['Hochelf']);
  });
});
