import { describe, expect, it } from 'vitest';
import { duplicateItemSlugs } from './itemTables';

describe('Tabellen der kuratierten Gegenstände', () => {
  it('kuratiert jeden Gegenstand je Fassung nur einmal', () => {
    expect([duplicateItemSlugs('srd51'), duplicateItemSlugs('srd521')]).toEqual([[], []]);
  });
});
