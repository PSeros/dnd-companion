import { splitWikilinks, wikilinkLabel } from '@dnd/domain';

/** Nur was das Plugin vom Markdown-Baum braucht */
interface MarkdownNode {
  type: string;
  value?: string;
  children?: MarkdownNode[];
  data?: { readonly hName: string; readonly hProperties?: Readonly<Record<string, string>> };
}

const SECRET_MARKER = /^\s*\[!\s*sl\s*\]\s*/i;

export const WIKI_LINK_ELEMENT = 'wiki-link';
export const WIKI_SECRET_ELEMENT = 'wiki-secret';

/**
 * Macht aus `[[Links]]` und `> [!sl]`-Blöcken eigene Elemente. Reine Darstellung: Für Mitspieler hat der Server die
 * Geheimblöcke längst aus dem Text entfernt.
 */
export function remarkWiki() {
  return (tree: MarkdownNode): void => transformChildren(tree);
}

function transformChildren(node: MarkdownNode): void {
  if (node.children === undefined) {
    return;
  }
  node.children = node.children.flatMap((child) => (child.type === 'text' ? fromText(child) : [fromOther(child)]));
}

function fromOther(node: MarkdownNode): MarkdownNode {
  if (node.type === 'blockquote' && stripSecretMarker(node)) {
    node.data = { hName: WIKI_SECRET_ELEMENT };
  }
  transformChildren(node);
  return node;
}

function fromText(node: MarkdownNode): readonly MarkdownNode[] {
  return splitWikilinks(textOf(node)).map((part) =>
    typeof part === 'string'
      ? { type: 'text', value: part }
      : {
          type: 'wikiLink',
          data: { hName: WIKI_LINK_ELEMENT, hProperties: { title: part.target } },
          children: [{ type: 'text', value: wikilinkLabel(part) }],
        },
  );
}

function stripSecretMarker(quote: MarkdownNode): boolean {
  const paragraph = firstChild(quote);
  const marker = firstChild(paragraph);
  if (paragraph?.type !== 'paragraph' || !isSecretMarker(marker)) {
    return false;
  }
  marker.value = textOf(marker).replace(SECRET_MARKER, '');
  if (marker.value === '' && paragraph.children?.length === 1) {
    quote.children = quote.children?.slice(1) ?? [];
  }
  return true;
}

function firstChild(node: MarkdownNode | undefined): MarkdownNode | undefined {
  return node?.children?.[0];
}

function isSecretMarker(node: MarkdownNode | undefined): node is MarkdownNode {
  return node?.type === 'text' && SECRET_MARKER.test(textOf(node));
}

function textOf(node: MarkdownNode): string {
  return node.value ?? '';
}
