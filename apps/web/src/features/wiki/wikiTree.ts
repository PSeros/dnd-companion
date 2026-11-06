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
