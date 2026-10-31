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

/** Ein Werteblock wie im SRD 5.2.1: Kopfangaben dunkelrot, Text in Optima – beides kleiner als der Fließtext */
const statBlockPage = (...runs: string[]) => `
<page number="1" position="absolute" top="0" left="0" height="1000" width="900">
<fontspec id="0" size="15" family="Cambria" color="#000000"/>
<fontspec id="28" size="14" family="Optima" color="#540000"/>
<fontspec id="31" size="15" family="GillSans-SemiBold-SC700" color="#540000"/>
<fontspec id="32" size="10" family="GillSans-SemiBold-SC700" color="#540000"/>
<fontspec id="37" size="14" family="Optima" color="#000000"/>
${runs.join('\n')}
</page>`;

const sized = (font: number, height: number) => (top: number, left: number, html: string) =>
  `<text top="${top}" left="${left}" width="${html.replace(/<[^>]+>/g, '').length * 7}" height="${height}" font="${font}">${html}</text>`;
const field = sized(28, 16);
const statText = sized(37, 17);

const statBlockText = (...runs: string[]) => structuredText(parsePdfXml(statBlockPage(...runs)));

describe('structuredText – Werteblöcke', () => {
  it('liest Kopfangaben als Zeilen eines Absatzes, nicht als Tabelle', () => {
    const text = statBlockText(
      field(640, 95, '<b>RK </b>17 '),
      field(640, 257, '<b>Initiative </b>+7 (17)'),
      field(658, 95, '<b>TP </b>150 (20W10+40)'),
      field(780, 95, '<b>Immunitäten </b>Gift, Gleißend; Bezaubert, Erschöpft, '),
      field(798, 105, 'Verängstigt, Vergiftet'),
    );

    expect(text).toBe(
      [
        'RK 17 Initiative +7 (17)',
        'TP 150 (20W10+40)',
        '',
        'Immunitäten Gift, Gleißend; Bezaubert, Erschöpft,',
        'Verängstigt, Vergiftet',
        '',
      ].join('\n'),
    );
  });

  it('setzt Kapitälchen auf derselben Grundlinie zu einem Wort zusammen', () => {
    const text = statBlockText(
      sized(31, 17)(731, 99, '<b>I</b>'),
      sized(32, 12)(736, 103, '<b>nt</b>'),
      sized(31, 17)(732, 118, ' 18 +4 +8'),
    );

    expect(text).toBe('Int 18 +4 +8\n');
  });

  it('beendet im Flattersatz keinen Absatz an einer kurzen Zeile, wohl aber am Einzug', () => {
    const text = statBlockText(
      statText(100, 95, '<i><b>Tentakel: </b>Nahkampfangriffswurf:</i> +9, Reichweite 4,5 m. '),
      statText(118, 95, 'Treffer: 12 (2W6+5) Wuchtschaden.'),
      statText(136, 106, 'Das Ziel wiederholt den Rettungswurf.'),
    );

    expect(text).toBe(
      [
        '**Tentakel:** Nahkampfangriffswurf: +9, Reichweite 4,5 m.',
        'Treffer: 12 (2W6+5) Wuchtschaden.',
        '',
        'Das Ziel wiederholt den Rettungswurf.',
        '',
      ].join('\n'),
    );
  });

  it('setzt nach einem Komma eingerückt den Absatz fort (Zauberliste)', () => {
    const text = statBlockText(
      statText(100, 95, 'Zaubertricks (beliebig oft): Feuerpfeil, Licht,'),
      statText(118, 106, 'Magierhand, Taschenspielerei'),
    );

    expect(text).toBe(
      ['Zaubertricks (beliebig oft): Feuerpfeil, Licht,', 'Magierhand, Taschenspielerei', ''].join('\n'),
    );
  });

  it('führt eine umbrochene fette Einleitung zusammen', () => {
    const text = statBlockText(
      statText(452, 95, '<i><b>Legendäre Resistenz (3-mal täglich, im Hort 4-mal </b></i>'),
      statText(470, 95, '<i><b>täglich): </b></i>Wenn der Aboleth bei einem Rettungswurf '),
      statText(488, 95, 'scheitert, kann er ihn stattdessen bestehen.'),
    );

    expect(text).toBe(
      [
        '**Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich):** Wenn der Aboleth bei einem Rettungswurf',
        'scheitert, kann er ihn stattdessen bestehen.',
        '',
      ].join('\n'),
    );
  });
});

/** Ein Werteblock wie im SRD 5.1: Calibri in Fließtextgröße, danach Hintergrundtext in Cambria */
const srd51Page = (...runs: string[]) => `
<page number="1" position="absolute" top="0" left="0" height="1000" width="900">
<fontspec id="0" size="15" family="Cambria" color="#000000"/>
<fontspec id="2" size="15" family="TEXWLM+Calibri" color="#000000"/>
<fontspec id="38" size="21" family="DRWUVS+Calibri" color="#933634"/>
${prose(80, 493, 'Fließtext der rechten Spalte legt die Schriftgröße fest.')}
${prose(98, 493, 'Er ist häufiger als jede andere Schrift auf dieser Seite,')}
${prose(116, 493, 'damit die Calibri des Werteblocks nicht als Fließtext gilt.')}
${runs.join('\n')}
</page>`;

const calibri = textRun(2);

describe('structuredText – Ende eines Werteblocks', () => {
  it('trennt Hintergrundtext nach einem Werteblock mit --- ab', () => {
    const text = structuredText(
      parsePdfXml(
        srd51Page(
          textRun(38)(300, 86, '<b>Blutfalke</b>'),
          calibri(330, 86, '<i>Kleines Tier, gesinnungslos</i>'),
          calibri(348, 86, '<b>Rüstungsklasse</b> 12'),
          prose(380, 86, 'Der Blutfalke wurde nach seinem Gefieder benannt.'),
        ),
      ),
    );

    expect(text).toContain(
      ['Kleines Tier, gesinnungslos', 'Rüstungsklasse 12', '', '---', '', 'Der Blutfalke wurde'].join('\n'),
    );
  });

  it('markiert einen Kasten in Werteblockschrift ohne Überschrift davor nicht', () => {
    const text = structuredText(
      parsePdfXml(
        srd51Page(
          prose(300, 86, 'Dein Zauberrettungswurf berechnet sich so:'),
          calibri(330, 86, '<b>Zauberrettungswurf-SG</b> = 8 + dein Übungsbonus +'),
          calibri(348, 86, 'dein Weisheitsmodifikator'),
          prose(380, 86, 'Danach geht der Fließtext weiter.'),
        ),
      ),
    );

    expect(text).not.toContain('---');
  });
});
