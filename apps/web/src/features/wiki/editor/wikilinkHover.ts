import { hoverTooltip } from '@codemirror/view';
import { wikilinkRanges } from '@dnd/domain';

export interface WikilinkPreview {
  readonly title: string;
  readonly subtitle: string;
  readonly excerpt: string;
  readonly href: string;
}

/** Vorschau beim Überfahren. Der Inhalt kommt vom Server, also schon ohne Geheimblöcke und verborgene Seiten. */
export function wikilinkHover(preview: (title: string) => Promise<WikilinkPreview | null>) {
  return hoverTooltip(async (view, position) => {
    const line = view.state.doc.lineAt(position);
    const offset = position - line.from;
    const range = wikilinkRanges(line.text).find(({ from, to }) => from <= offset && offset <= to);
    if (range === undefined) {
      return null;
    }
    const content = await preview(range.link.target);
    if (content === null) {
      return null;
    }
    return {
      pos: line.from + range.from,
      end: line.from + range.to,
      above: true,
      create: () => ({ dom: previewElement(content) }),
    };
  });
}

function previewElement(content: WikilinkPreview): HTMLElement {
  const element = document.createElement('div');
  element.className = 'cm-wikilink-preview';
  const title = document.createElement('strong');
  title.textContent = content.title;
  const subtitle = document.createElement('small');
  subtitle.textContent = content.subtitle;
  const excerpt = document.createElement('p');
  excerpt.textContent = content.excerpt;
  element.append(title, subtitle, excerpt);
  return element;
}
