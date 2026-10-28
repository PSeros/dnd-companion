import { describe, expect, it } from 'vitest';
import { slugify } from './slug';

describe('slugify', () => {
  it.each([
    ['Feuerball', 'feuerball'],
    ['Äußerlichkeiten', 'aeusserlichkeiten'],
    ['Wort der Macht: Töten', 'wort-der-macht-toeten'],
    ['Blindheit/Taubheit', 'blindheit-taubheit'],
  ])('%s → %s', (name, slug) => {
    expect(slugify(name)).toBe(slug);
  });
});
