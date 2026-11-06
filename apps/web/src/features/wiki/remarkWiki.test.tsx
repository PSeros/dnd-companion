import { renderToStaticMarkup } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { describe, expect, it } from 'vitest';
import { remarkWiki } from './remarkWiki';

function render(markdown: string): string {
  return renderToStaticMarkup(<ReactMarkdown remarkPlugins={[remarkGfm, remarkWiki]}>{markdown}</ReactMarkdown>);
}

describe('remarkWiki', () => {
  it('macht aus Wikilinks eigene Elemente', () => {
    expect(render('Bei [[Die Aschehand|der Gilde]].')).toBe(
      '<p>Bei <wiki-link title="Die Aschehand">der Gilde</wiki-link>.</p>',
    );
  });

  it('lässt Links in Code stehen', () => {
    expect(render('`[[Link]]`')).toBe('<p><code>[[Link]]</code></p>');
  });

  it('erkennt Links in Tabellenzellen', () => {
    expect(render('| Ort |\n| --- |\n| [[Sturmwacht]] |')).toContain(
      '<td><wiki-link title="Sturmwacht">Sturmwacht</wiki-link></td>',
    );
  });

  it('macht aus Geheimblöcken ein eigenes Element ohne die Kennzeichnung', () => {
    expect(render('> [!sl]\n> Geheim')).toBe('<wiki-secret>\n<p>Geheim</p>\n</wiki-secret>');
  });

  it('entfernt den leeren Absatz, wenn nach der Kennzeichnung ein neuer Absatz kommt', () => {
    expect(render('> [!sl]\n>\n> Geheim')).toBe('<wiki-secret>\n<p>Geheim</p>\n</wiki-secret>');
  });

  it('lässt normale Zitate als Zitate stehen', () => {
    expect(render('> Ein Zitat')).toBe('<blockquote>\n<p>Ein Zitat</p>\n</blockquote>');
  });
});
