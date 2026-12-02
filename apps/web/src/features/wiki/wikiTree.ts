import type { WikiPageSummary } from '@dnd/application';
import { DEFAULT_WIKI_TEMPLATES, type Visibility } from '@dnd/domain';

export interface WikiTreeNode {
  readonly id: string;
  readonly title: string;
  readonly visibility: Visibility;
  readonly children: readonly WikiTreeNode[];
}

export interface WikiTreeGroup {
  readonly type: string;
  readonly nodes: readonly WikiTreeNode[];
}

const KNOWN_TYPE_ORDER = DEFAULT_WIKI_TEMPLATES.map((template) => template.pageType);

/**
 * Gruppiert nach Typ und verschachtelt innerhalb des Typs. Hängt eine Seite unter einer Seite anderen Typs, steht sie
 * oben in ihrer eigenen Gruppe: Eine NPC-Seite unter einem Ort soll man bei den NPCs finden.
 */
export function wikiTree(pages: readonly WikiPageSummary[]): readonly WikiTreeGroup[] {
  const types = new Map(pages.map((page) => [page.id, page.type]));
  const isRoot = (page: WikiPageSummary) => page.parentId === null || types.get(page.parentId) !== page.type;
  return [...new Set(pages.map((page) => page.type))].sort(byTypeOrder).map((type) => ({
    type,
    nodes: pages.filter((page) => page.type === type && isRoot(page)).map((page) => toNode(page, pages)),
  }));
}

/** Beim Suchen zählen Treffer und ihre Vorfahren; alles andere verschwindet. */
export function filterWikiTree(groups: readonly WikiTreeGroup[], query: string): readonly WikiTreeGroup[] {
  const needle = query.trim().toLocaleLowerCase('de');
  if (needle === '') {
    return groups;
  }
  return groups
    .map((group) => ({ ...group, nodes: group.nodes.flatMap((node) => matchingNode(node, needle)) }))
    .filter((group) => group.nodes.length > 0);
}

/** Was jemand von Hand auf- oder zugeklappt hat, gilt vor dem Standard. */
export interface TreeExpansion {
  readonly toggled: ReadonlyMap<string, boolean>;
  /** Gruppe, Vorfahren und die geöffnete Seite selbst */
  readonly path: ReadonlySet<string>;
  readonly searching: boolean;
}

/** Gruppen haben ihren Typ als Schlüssel, Seiten ihre Kennung. */
export function groupKey(type: string): string {
  return `type:${type}`;
}

/** Standardmäßig eingeklappt; offen bleibt nur der Weg zur geöffneten Seite und beim Suchen alles. */
export function isExpanded(key: string, expansion: TreeExpansion): boolean {
  return expansion.toggled.get(key) ?? (expansion.searching || expansion.path.has(key));
}

/** Was aufgeklappt sein muss, damit die Seite im Baum steht und ihre Unterseiten zeigt */
export function pathToPage(groups: readonly WikiTreeGroup[], pageId: string | undefined): ReadonlySet<string> {
  if (pageId === undefined) {
    return new Set();
  }
  return new Set(
    groups.flatMap((group) => {
      const path = pathIn(group.nodes, pageId);
      return path.length === 0 ? [] : [groupKey(group.type), ...path];
    }),
  );
}

function pathIn(nodes: readonly WikiTreeNode[], pageId: string): readonly string[] {
  return nodes.flatMap((node) => {
    if (node.id === pageId) {
      return [node.id];
    }
    const below = pathIn(node.children, pageId);
    return below.length === 0 ? [] : [node.id, ...below];
  });
}

function toNode(page: WikiPageSummary, pages: readonly WikiPageSummary[]): WikiTreeNode {
  const children = pages.filter((child) => child.parentId === page.id && child.type === page.type);
  return {
    id: page.id,
    title: page.title,
    visibility: page.visibility,
    children: children.map((child) => toNode(child, pages)),
  };
}

function matchingNode(node: WikiTreeNode, needle: string): readonly WikiTreeNode[] {
  const children = node.children.flatMap((child) => matchingNode(child, needle));
  const matches = node.title.toLocaleLowerCase('de').includes(needle);
  return matches || children.length > 0 ? [{ ...node, children }] : [];
}

function byTypeOrder(a: string, b: string): number {
  return rank(a) - rank(b) || a.localeCompare(b, 'de');
}

/** Bekannte Typen in fester Reihenfolge, „Sonstiges“ immer zuletzt, eigene dazwischen alphabetisch. */
function rank(type: string): number {
  const index = KNOWN_TYPE_ORDER.indexOf(type);
  if (type === 'Sonstiges') {
    return KNOWN_TYPE_ORDER.length + 1;
  }
  return index >= 0 ? index : KNOWN_TYPE_ORDER.length;
}
