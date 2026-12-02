import type { WikiPageSummary } from '@dnd/application';
import { asWikiPageId } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { filterWikiTree, groupKey, isExpanded, pathToPage, type TreeExpansion, wikiTree } from './wikiTree';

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

describe('pathToPage', () => {
  const groups = wikiTree([
    aPage('Götter', 'Sonstiges'),
    aPage('Die alten Götter', 'Sonstiges', 'Götter'),
    aPage('Zeus', 'Sonstiges', 'Die alten Götter'),
    aPage('Aravor', 'Ort'),
  ]);

  it('Given eine verschachtelte Seite, When sie offen ist, Then liegen Gruppe, Vorfahren und sie selbst auf dem Weg', () => {
    expect(pathToPage(groups, 'Zeus')).toEqual(new Set(['type:Sonstiges', 'Götter', 'Die alten Götter', 'Zeus']));
  });

  it('Given keine geöffnete Seite, When der Weg gesucht wird, Then ist er leer', () => {
    expect(pathToPage(groups, undefined)).toEqual(new Set());
  });
});

describe('isExpanded', () => {
  const closed: TreeExpansion = { toggled: new Map(), path: new Set(), searching: false };

  it('Given nichts geöffnet, When der Baum erscheint, Then ist eine Gruppe eingeklappt', () => {
    expect(isExpanded(groupKey('NPC'), closed)).toBe(false);
  });

  it('Given eine geöffnete Seite, When der Baum erscheint, Then ist ihr Vorfahr aufgeklappt', () => {
    expect(isExpanded('Götter', { ...closed, path: new Set(['Götter']) })).toBe(true);
  });

  it('Given eine Suche, When der Baum Treffer zeigt, Then ist alles aufgeklappt', () => {
    expect(isExpanded('Götter', { ...closed, searching: true })).toBe(true);
  });

  it('Given ein Vorfahr wurde zugeklappt, When die Seite offen ist, Then bleibt er zu', () => {
    const expansion = { ...closed, toggled: new Map([['Götter', false]]), path: new Set(['Götter']) };

    expect(isExpanded('Götter', expansion)).toBe(false);
  });
});
