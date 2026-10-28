import { describe, expect, it } from 'vitest';
import { parsePdfXml } from './pdfXml';
import { structuredText } from './structuredText';

/** Eine zweispaltige Seite wie im SRD: Überschrift, Fließtext mit Einzug, fette Einleitung und Fußzeile */
const XML = `
<page number="1" position="absolute" top="0" left="0" height="1000" width="900">
<fontspec id="0" size="15" family="Cambria" color="#000000"/>
<fontspec id="1" size="21" family="Calibri" color="#933634"/>
<fontspec id="2" size="12" family="Calibri" color="#000000"/>
<text top="100" left="86" width="150" height="28" font="1">Kampfrausch</text>
<text top="140" left="86" width="320" height="20" font="0">Du kämpfst mit urtümlicher Wildheit. Als </text>
<text top="158" left="86" width="300" height="20" font="0">Bonusaktion kannst du in Kampfrausch fallen.</text>
<text top="176" left="98" width="310" height="20" font="0">Im Kampfrausch erhältst du folgende Vorteile </text>
<text top="194" left="86" width="200" height="20" font="0">solange du keine Rüstung trägst.</text>
<text top="100" left="493" width="110" height="20" font="0"><i><b>Dunkelsicht: </b></i></text>
<text top="100" left="603" width="200" height="20" font="0">Du siehst im Dunkeln. </text>
<text top="960" left="86" width="300" height="16" font="2">Systemreferenzdokument 5.1</text>
</page>`;

describe('structuredText', () => {
  it('liest links vor rechts, markiert Überschriften und Einleitungen und trennt Absätze', () => {
    expect(structuredText(parsePdfXml(XML))).toBe(
      [
        '# Kampfrausch',
        '',
        'Du kämpfst mit urtümlicher Wildheit. Als',
        'Bonusaktion kannst du in Kampfrausch fallen.',
        '',
        'Im Kampfrausch erhältst du folgende Vorteile',
        'solange du keine Rüstung trägst.',
        '',
        '**Dunkelsicht:** Du siehst im Dunkeln.',
        '',
      ].join('\n'),
    );
  });
});

const BODY = 0;
const TABLE = 3;

/** Textstück; die Breite wird aus der Textlänge geschätzt */
const textRun = (font: number) => (top: number, left: number, html: string) =>
  `<text top="${top}" left="${left}" width="${html.replace(/<[^>]+>/g, '').length * 7}" height="18" font="${font}">${html}</text>`;
const run = textRun(TABLE);
const prose = textRun(BODY);

/** Eine Seite mit 900 Breite (Spaltenmitte 450), linker Textrand 86, rechter 493 */
const page = (...runs: string[]) => `
<page number="1" position="absolute" top="0" left="0" height="1000" width="900">
<fontspec id="0" size="15" family="Cambria" color="#000000"/>
<fontspec id="3" size="14" family="GillSans" color="#000000"/>
${prose(100, 493, 'Rechts beginnt eine Spalte mit etwas Fließtext,')}
${prose(118, 493, 'der den Textrand der rechten Spalte festlegt,')}
${prose(136, 493, 'bevor die Tabellen auf der Seite beginnen.')}
${runs.join('\n')}
</page>`;

const tableText = (...runs: string[]) =>
  structuredText(parsePdfXml(page(...runs)))
    .split('\n')
    .filter((line) => line.startsWith('|'));

describe('structuredText – Tabellen', () => {
  it('liest zwei Tabellen nebeneinander als zwei Tabellen ihrer Spalte', () => {
    const text = tableText(
      run(300, 95, '<b>Zauber</b>'),
      run(300, 250, '<b>Schule</b>'),
      run(322, 95, 'Geas'),
      run(322, 250, 'Verzauberung'),
      run(300, 497, '<b>Stufe</b>'),
      run(300, 560, '<b>Zauber</b>'),
      run(322, 505, '3'),
      run(322, 560, 'Schild'),
    );

    expect(text).toEqual([
      '| Zauber | Schule |',
      '| --- | --- |',
      '| Geas | Verzauberung |',
      '| Stufe | Zauber |',
      '| --- | --- |',
      '| 3 | Schild |',
    ]);
  });

  it('hält eine Tabelle zusammen, die über die Spaltenmitte hinweg weiterläuft', () => {
    const text = tableText(
      run(300, 95, '<b>Stufe</b>'),
      run(300, 150, '<b>Merkmale</b>'),
      run(300, 540, '<b>Anzahl</b>'),
      run(300, 640, '<b>Schaden</b>'),
      run(322, 95, '1'),
      run(322, 150, 'Kampfrausch'),
      run(322, 545, '2'),
      run(322, 645, '+2'),
      run(344, 95, '2'),
      run(344, 150, 'Gefahrengespür'),
      run(344, 545, '2'),
      run(344, 645, '+2'),
    );

    expect(text).toEqual([
      '| Stufe | Merkmale | Anzahl | Schaden |',
      '| --- | --- | --- | --- |',
      '| 1 | Kampfrausch | 2 | +2 |',
      '| 2 | Gefahrengespür | 2 | +2 |',
    ]);
  });

  it('liest eine ganz fette Zeile mit Doppelpunkt als Tabellenkopf, nicht als Einleitung', () => {
    const text = tableText(
      run(300, 95, '<b>Erbe:</b>'),
      run(300, 200, '<b>1. Stufe</b>'),
      run(322, 95, 'Abyssisch'),
      run(322, 200, 'Giftresistenz'),
    );

    expect(text).toEqual(['| Erbe: | 1. Stufe |', '| --- | --- |', '| Abyssisch | Giftresistenz |']);
  });

  it('setzt mit einer langen einzelligen Zeile unter einer Spalte deren Zelle fort', () => {
    const text = tableText(
      run(300, 95, '<b>Stufe</b>'),
      run(300, 150, '<b>Zauber</b>'),
      run(322, 100, '3'),
      run(322, 150, 'Befehl, Brennende Hände,'),
      run(340, 150, 'Einflüsterung, Sengender Strahl'),
      run(362, 100, '5'),
      run(362, 150, 'Feuerball'),
    );

    expect(text).toEqual([
      '| Stufe | Zauber |',
      '| --- | --- |',
      '| 3 | Befehl, Brennende Hände, Einflüsterung, Sengender Strahl |',
      '| 5 | Feuerball |',
    ]);
  });
});
