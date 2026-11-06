import { renderToStaticMarkup } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { describe, expect, it } from 'vitest';
import { remarkWiki } from '../wiki/remarkWiki';
import { remarkNoteTasks } from './remarkNoteTasks';

function render(markdown: string): string {
  return renderToStaticMarkup(
    <ReactMarkdown remarkPlugins={[remarkGfm, remarkWiki, remarkNoteTasks]}>{markdown}</ReactMarkdown>,
  );
}

describe('remarkNoteTasks', () => {
  it('nennt jeder Aufgabe ihre Zeile im Text und ob sie erledigt ist', () => {
    const html = render('Einkauf\n\n- [ ] Seil\n- [x] Öl');

    expect(html).toContain('<note-task line="3" done="false"></note-task>Seil');
    expect(html).toContain('<note-task line="4" done="true"></note-task>Öl');
  });

  it('zählt auch in Zitaten und Geheimblöcken die Zeile des Textes', () => {
    expect(render('> [!sl]\n> - [ ] Geheim')).toContain('<note-task line="2" done="false"></note-task>Geheim');
  });

  it('kennt verschachtelte Aufgaben', () => {
    expect(render('- [ ] Oben\n  - [x] Unten')).toContain('<note-task line="2" done="true"></note-task>Unten');
  });

  it('lässt Wikilinks im Aufgabentext funktionieren', () => {
    expect(render('- [ ] [[Lyra]] fragen')).toContain('<wiki-link title="Lyra">Lyra</wiki-link> fragen');
  });

  it('lässt gewöhnliche Listen und Code in Ruhe', () => {
    expect(render('- Seil')).not.toContain('note-task');
    expect(render('```\n- [ ] Seil\n```')).not.toContain('note-task');
  });

  it('zeigt kein zweites Kästchen', () => {
    expect(render('- [ ] Seil')).not.toContain('<input');
  });
});
