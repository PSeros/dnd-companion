import { describe, expect, it } from 'vitest';
import { featureSlug } from './feature';

describe('featureSlug', () => {
  it('macht Merkmale über ihre Herkunft eindeutig', () => {
    expect(featureSlug({ kind: 'speciesTrait', origin: 'Zwerg', name: 'Dunkelsicht' })).toBe('zwerg-dunkelsicht');
  });

  it('benennt Talente nur nach ihrem Namen', () => {
    expect(featureSlug({ kind: 'feat', origin: '', name: 'Ringer' })).toBe('ringer');
  });
});
