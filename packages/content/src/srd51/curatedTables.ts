import { type CuratedRange, type CuratedTables, markdownTable } from '../structured/curatedTables';

/** Tabellen des SRD 5.1, deren Layout der Extraktor nicht sauber zerlegt (siehe `withCuratedTables`). */
export const SRD51_CURATED_TABLES: CuratedTables = {
  Ausspähung: [
    [
      markdownTable(
        ['Wissen', 'Rettungswurf-Modifikator'],
        [
          ['Aus zweiter Hand (du hast von dem Ziel gehört)', '+5'],
          ['Aus erster Hand (du hast das Ziel getroffen)', '+0'],
          ['Vertraut (du kennst das Ziel gut)', '−5'],
        ],
      ),
      markdownTable(
        ['Verbindung', 'Rettungswurf-Modifikator'],
        [
          ['Abbild oder Porträt', '−2'],
          ['Eigentum oder Kleidungsstück', '−4'],
          ['Körperteil, Haarsträhne, Fingernagel oder dergleichen', '−10'],
        ],
      ),
    ].join('\n\n'),
  ],
  Erschaffung: [
    markdownTable(
      ['Material', 'Wirkungsdauer'],
      [
        ['Pflanzliches Material', '1 Tag'],
        ['Stein oder Kristall', '12 Stunden'],
        ['Edelmetalle', '1 Stunde'],
        ['Edelsteine', '10 Minuten'],
        ['Adamant oder Mithral', '1 Minute'],
      ],
    ),
  ],
  'Gegenstände beleben': [
    markdownTable(
      ['Größe', 'TP', 'RK', 'Angriff', 'Str', 'Ges'],
      [
        ['Winzig', '20', '18', '+8 auf Treffer, 1W4+4 Schaden', '4', '18'],
        ['Klein', '25', '16', '+6 auf Treffer, 1W8+2 Schaden', '6', '14'],
        ['Mittelgroß', '40', '13', '+5 auf Treffer, 2W6+1 Schaden', '10', '12'],
        ['Groß', '50', '10', '+6 auf Treffer, 2W10+2 Schaden', '14', '10'],
        ['Riesig', '80', '10', '+8 auf Treffer, 2W12+4 Schaden', '18', '6'],
      ],
    ),
  ],
  Wiedergeburt: [
    markdownTable(
      ['W100', 'Volk'],
      [
        ['1–4', 'Drachenblütiger'],
        ['5–8', 'Dunkelelf'],
        ['9–14', 'Felsengnom'],
        ['15–22', 'Gebirgszwerg'],
        ['23–26', 'Halbelf'],
        ['27–30', 'Halbork'],
        ['31–39', 'Hochelf'],
        ['40–48', 'Hügelzwerg'],
        ['49–56', 'Leichtfußhalbling'],
        ['57–76', 'Mensch'],
        ['77–84', 'Stämmiger Halbling'],
        ['85–88', 'Tiefling'],
        ['89–96', 'Waldelf'],
        ['97–100', 'Waldgnom'],
      ],
    ),
  ],
};

/** Tabellen des SRD 5.1, deren Zeilen der Extraktor teils als Fließtext liest (siehe `withCuratedRanges`). */
export const SRD51_CURATED_RANGES: Readonly<Record<string, readonly CuratedRange[]>> = {
  Verwirrung: [
    {
      from: '| W10 | Verhalten |',
      to: '9–10 Die Kreatur kann normal agieren und sich bewegen.',
      markdown: markdownTable(
        ['W10', 'Verhalten'],
        [
          [
            '1',
            'Die Kreatur verwendet ihre gesamte Bewegungsrate, um sich in eine zufällige Richtung zu bewegen. ' +
              'Würfle dazu mit einem W8 und weise jeder Augenzahl eine Richtung zu. Die Kreatur führt in diesem Zug ' +
              'keine Aktion aus.',
          ],
          ['2–6', 'Die Kreatur bewegt sich nicht und führt in diesem Zug keine Aktion aus.'],
          [
            '7–8',
            'Die Kreatur muss ihre Aktion verwenden, um einen Nahkampfangriff gegen eine zufällig ausgewählte ' +
              'Kreatur in Reichweite auszuführen. Ist keine Kreatur in Reichweite, so unternimmt die Kreatur in ' +
              'ihrem Zug nichts.',
          ],
          ['9–10', 'Die Kreatur kann normal agieren und sich bewegen.'],
        ],
      ),
    },
  ],
};

/** Spaltenköpfe von Klassentabellen, deren mehrzeilige Kopfzeile der Extraktor verklebt (siehe `parseClassTable`) */
export const SRD51_CLASS_TABLE_COLUMNS: Readonly<Record<string, readonly string[]>> = {
  Mönch: ['Übungsbonus', 'Kampfkünste', 'Ki-Punkte', 'Ungerüstete Bewegung', 'Merkmale'],
};
