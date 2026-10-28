import { describe, expect, it } from 'vitest';
import { SectionNotFoundError, StructuredDocument } from './structuredDocument';

const TEXT = [
  '## Barbar',
  'Einleitung',
  '#### Kampfrausch',
  'Text A',
  '###### Detail',
  'Text B',
  '#### Gefahrengespür',
  'Text C',
  '## Barde',
  'Text D',
].join('\n');

describe('StructuredDocument', () => {
  const document = new StructuredDocument(TEXT);

  it('findet Überschriften nach Titel', () => {
    expect(document.heading('Kampfrausch')).toEqual({ level: 4, title: 'Kampfrausch', line: 2 });
  });

  it('meldet fehlende Abschnitte', () => {
    expect(() => document.heading('Mönch')).toThrow(SectionNotFoundError);
  });

  it('lässt einen Abschnitt vor der nächsten gleich hohen Überschrift enden', () => {
    expect(document.body(document.heading('Kampfrausch'))).toEqual(['Text A', '###### Detail', 'Text B']);
  });

  it('listet Unterabschnitte einer Ebene', () => {
    const titles = document.headingsWithin(document.heading('Barbar'), 4).map((heading) => heading.title);

    expect(titles).toEqual(['Kampfrausch', 'Gefahrengespür']);
  });

  it('sucht auf einer bestimmten Ebene', () => {
    expect(() => document.heading('Barbar', { level: 4 })).toThrow(SectionNotFoundError);
  });

  it('sucht innerhalb eines Abschnitts', () => {
    expect(() => document.heading('Barde', { within: document.heading('Barbar') })).toThrow(SectionNotFoundError);
  });
});
