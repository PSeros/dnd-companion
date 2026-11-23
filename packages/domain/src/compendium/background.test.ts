import { describe, expect, it } from 'vitest';
import { NO_ENTRY_MECHANICS } from './entryMechanics';
import { backgroundFeaturesOf, originFeatOf } from './background';
import type { Feature } from './feature';

function aFeature(changes: Partial<Feature>): Feature {
  return {
    id: '2024:x',
    slug: 'x',
    source: 'srd521',
    edition: '2024',
    name: 'Merkmal',
    kind: 'feat',
    origin: '',
    characterClass: null,
    species: null,
    level: null,
    featCategory: 'origin',
    prerequisite: null,
    abilityIncrease: [],
    description: '',
    choice: null,
    effects: [],
    uses: null,
    mechanics: NO_ENTRY_MECHANICS,
    ...changes,
  };
}

describe('backgroundFeaturesOf', () => {
  it('Given Hintergrundmerkmale, When ein Hintergrund gefragt wird, Then kommt nur seins', () => {
    const features = [
      aFeature({ name: 'Zufluchtsort der Gläubigen', kind: 'backgroundFeature', origin: 'Tempeldiener' }),
      aFeature({ name: 'Kriminelle Kontakte', kind: 'backgroundFeature', origin: 'Krimineller' }),
    ].map((feature) => ({ ...feature, edition: '2014' as const }));

    const result = backgroundFeaturesOf(features, { name: 'Tempeldiener', edition: '2014' });

    expect(result.map((feature) => feature.name)).toEqual(['Zufluchtsort der Gläubigen']);
  });
});

describe('originFeatOf', () => {
  it('Given ein Talent mit Zusatz, When es gesucht wird, Then zählt nur der Name ohne Klammer', () => {
    const features = [aFeature({ name: 'Wachsam' }), aFeature({ name: 'Eingeweihter der Magie' })];

    const result = originFeatOf(features, { feat: 'Eingeweihter der Magie (Kleriker)', edition: '2024' });

    expect(result?.name).toBe('Eingeweihter der Magie');
  });

  it('Given einen Hintergrund ohne Talent, When gesucht wird, Then gibt es keins', () => {
    const result = originFeatOf([aFeature({ name: 'Wachsam' })], { feat: null, edition: '2014' });

    expect(result).toBeNull();
  });
});
