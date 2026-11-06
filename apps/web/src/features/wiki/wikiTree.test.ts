import type { WikiPageSummary } from '@dnd/application';
import { asWikiPageId } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { filterWikiTree, wikiTree } from './wikiTree';

function aPage(title: string, type: string, parent: string | null = null): WikiPageSummary {
  return {
    id: asWikiPageId(title),
    title,
    type,
    parentId: parent === null ? null : asWikiPageId(parent),
    visibility: 'party',
  };
}

describe('wikiTree', () => {
  it('ordnet bekannte Typen fest, eigene dahinter und Sonstiges zuletzt', () => {
    const pages = [aPage('a', 'Sonstiges'), aPage('b', 'Schiff'), aPage('c', 'Ort'), aPage('d', 'NPC')];

    expect(wikiTree(pages).map((group) => group.type)).toEqual(['NPC', 'Ort', 'Schiff', 'Sonstiges']);
  });

  it('verschachtelt Seiten gleichen Typs', () => {
    const pages = [aPage('Aravor', 'Ort'), aPage('Sturmwacht', 'Ort', 'Aravor')];

    expect(wikiTree(pages)[0]?.nodes).toEqual([
      {
        id: 'Aravor',
        title: 'Aravor',
        visibility: 'party',
        children: [{ id: 'Sturmwacht', title: 'Sturmwacht', visibility: 'party', children: [] }],
      },
    ]);
  });

  it('lässt Seiten unter einem anderen Typ in ihrer eigenen Gruppe', () => {
    const pages = [aPage('Sturmwacht', 'Ort'), aPage('Odalric', 'NPC', 'Sturmwacht')];

    expect(wikiTree(pages)[0]).toMatchObject({ type: 'NPC', nodes: [{ title: 'Odalric' }] });
  });

  it('zeigt Seiten, deren Elternseite verborgen ist, oben', () => {
    const pages = [aPage('Sturmwacht', 'Ort', 'verborgen')];

    expect(wikiTree(pages)[0]?.nodes.map((node) => node.title)).toEqual(['Sturmwacht']);
  });
});

describe('filterWikiTree', () => {
  const groups = wikiTree([aPage('Aravor', 'Ort'), aPage('Sturmwacht', 'Ort', 'Aravor'), aPage('Odalric', 'NPC')]);

  it('behält die Vorfahren eines Treffers', () => {
    const [group] = filterWikiTree(groups, 'sturm');

    expect(group?.nodes[0]).toMatchObject({ title: 'Aravor', children: [{ title: 'Sturmwacht' }] });
  });

  it('entfernt Gruppen ohne Treffer', () => {
    expect(filterWikiTree(groups, 'odal').map((group) => group.type)).toEqual(['NPC']);
  });

  it('lässt ohne Suchtext alles stehen', () => {
    expect(filterWikiTree(groups, '  ')).toBe(groups);
  });
});
