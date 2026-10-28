import { describe, expect, it } from 'vitest';
import { parseFrontmatter } from './frontmatter';

describe('parseFrontmatter (Lerntest für yaml)', () => {
  it('trennt YAML-Kopf und Markdown', () => {
    const document = parseFrontmatter('---\ntype: spell\nlevel: 3\n---\n\nText *kursiv*.\n');

    expect(document).toEqual({ data: { type: 'spell', level: 3 }, body: 'Text *kursiv*.' });
  });

  it('liest Listen, mehrzeilige Texte und lässt „no“ als Text stehen (YAML 1.2)', () => {
    const document = parseFrontmatter(
      '---\nclasses: [warlock, wizard]\nhigherLevels: |\n  Mehr.\n  Schaden.\nx: no\n---\n',
    );

    expect(document?.data).toEqual({ classes: ['warlock', 'wizard'], higherLevels: 'Mehr.\nSchaden.\n', x: 'no' });
  });

  it('erkennt Dateien ohne Kopf', () => {
    expect(parseFrontmatter('# Notizen\n\nNur Text.')).toBeNull();
  });

  it('meldet ungültiges YAML', () => {
    expect(() => parseFrontmatter('---\nname: [offen\n---\n')).toThrow();
  });
});
