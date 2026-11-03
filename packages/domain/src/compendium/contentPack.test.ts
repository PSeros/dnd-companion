import { describe, expect, it } from 'vitest';
import { overlayEntries, unmatchedReplacements } from './contentPack';
import { contentId, isPackSource, packSource } from './contentSource';

const entry = (slug: string, edition: '2014' | '2024', source: string) => ({
  id: `${edition}:${slug}`,
  slug,
  edition,
  source,
});

describe('packSource', () => {
  it('kennzeichnet ein Inhaltspaket als eigene Quelle', () => {
    expect(packSource('phb-2024')).toBe('pack:phb-2024');
  });

  it('unterscheidet Pakete von SRD und Homebrew', () => {
    expect([isPackSource('pack:phb-2024'), isPackSource('srd521'), isPackSource('homebrew')]).toEqual([
      true,
      false,
      false,
    ]);
  });
});

describe('contentId', () => {
  it('hängt nur an Regelversion und Kennung, nicht an der Quelle', () => {
    expect(contentId('2014', 'hexenpfeil')).toBe('2014:hexenpfeil');
  });
});

describe('overlayEntries', () => {
  it('ersetzt Einträge mit gleicher Kennung und Regelversion durch den Paketeintrag', () => {
    const merged = overlayEntries([entry('feuerball', '2024', 'srd521'), entry('feuerball', '2014', 'srd51')], {
      entries: [entry('feuerball', '2024', 'pack:phb-2024')],
      replaces: [],
    });

    expect(merged).toEqual([entry('feuerball', '2024', 'pack:phb-2024'), entry('feuerball', '2014', 'srd51')]);
  });

  it('hängt neue Einträge an', () => {
    const merged = overlayEntries([entry('feuerball', '2024', 'srd521')], {
      entries: [entry('schauerlicher-speer', '2024', 'pack:x')],
      replaces: [],
    });

    expect(merged.map((candidate) => candidate.slug)).toEqual(['feuerball', 'schauerlicher-speer']);
  });

  it('lässt Einträge weg, die ein Paketeintrag unter anderem Namen ersetzt – nur in dessen Regelversion', () => {
    const merged = overlayEntries(
      [entry('unheimlicher-strahl', '2014', 'srd51'), entry('unheimlicher-strahl', '2024', 'srd521')],
      {
        entries: [entry('schauriger-strahl', '2014', 'pack:vault')],
        replaces: [{ slug: 'unheimlicher-strahl', edition: '2014', by: 'schauriger-strahl' }],
      },
    );

    expect(merged.map((candidate) => [candidate.slug, candidate.edition])).toEqual([
      ['unheimlicher-strahl', '2024'],
      ['schauriger-strahl', '2014'],
    ]);
  });

  it('gibt dem Ersatz die Kennung des ersetzten Eintrags, damit Charaktere ihn weiter finden', () => {
    const merged = overlayEntries([entry('unheimlicher-strahl', '2014', 'srd51')], {
      entries: [entry('schauriger-strahl', '2014', 'pack:vault')],
      replaces: [{ slug: 'unheimlicher-strahl', edition: '2014', by: 'schauriger-strahl' }],
    });

    expect(merged).toEqual([
      { id: '2014:unheimlicher-strahl', slug: 'schauriger-strahl', edition: '2014', source: 'pack:vault' },
    ]);
  });
});

describe('unmatchedReplacements', () => {
  it('nennt Ersetzungen, deren Ziel es in der Regelversion nicht gibt', () => {
    const unmatched = unmatchedReplacements(
      [entry('unheimlicher-strahl', '2014', 'srd51'), entry('magierhand', '2024', 'srd521')],
      [
        { slug: 'unheimlicher-strahl', edition: '2014' },
        { slug: 'magierhand', edition: '2014' },
      ],
    );

    expect(unmatched).toEqual([{ slug: 'magierhand', edition: '2014' }]);
  });
});
