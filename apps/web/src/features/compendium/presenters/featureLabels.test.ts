import { describe, expect, it } from 'vitest';
import { featureSubtitle } from './featureLabels';

const t = (key: string) =>
  ({
    'abilities.kinds.classFeature': 'Klassenmerkmal',
    'abilities.kinds.feat': 'Talent',
    'abilities.featCategories.origin': 'Herkunft',
  })[key] ?? key;

describe('featureSubtitle', () => {
  it('nennt Art und Herkunft', () => {
    expect(featureSubtitle({ kind: 'classFeature', origin: 'Barbar', featCategory: null, prerequisite: null }, t)).toBe(
      'Klassenmerkmal · Barbar',
    );
  });

  it('nennt bei Talenten die Kategorie', () => {
    expect(featureSubtitle({ kind: 'feat', origin: '', featCategory: 'origin', prerequisite: null }, t)).toBe(
      'Talent · Herkunft',
    );
  });

  it('lässt eine leere Herkunft weg', () => {
    expect(featureSubtitle({ kind: 'feat', origin: '', featCategory: null, prerequisite: null }, t)).toBe('Talent');
  });
});
