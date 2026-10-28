import { type CuratedRange, markdownTable } from '../structured/curatedTables';

const MISS = 'Misslungener Rettungswurf:';
const SAVE = 'Erfolgreicher Rettungswurf: Halb so viel Schaden.';
const damageRay = (color: string, damage: string) => `**${color}:** ${MISS} 12W6 ${damage}. ${SAVE}`;
const INDIGO =
  `**Indigoblau:** ${MISS} Das Ziel ist festgesetzt und führt am Ende jedes seiner Züge einen ` +
  'Konstitutionsrettungswurf aus. Bei drei erfolgreichen Rettungswürfen endet der Zustand. Bei drei misslungenen ' +
  'Rettungswürfen wird das Ziel versteinert, bis es durch einen Effekt wie den des Zaubers Vollständige Genesung ' +
  'befreit wird. Die Erfolge und Misserfolge müssen nicht aufeinanderfolgen. Notiere einfach beide, bis das Ziel ' +
  'drei von einem hat.';
const VIOLET =
  `**Violett:** ${MISS} Das Ziel ist blind und führt zu Beginn deines nächsten Zugs einen Weisheitsrettungswurf ` +
  'aus. Bei einem erfolgreichen Rettungswurf endet der Zustand. Misslingt der Wurf, so endet der Zustand, und die ' +
  'Kreatur wird auf eine andere Existenzebene (nach Wahl des SL) teleportiert.';

/**
 * Tabellen des SRD 5.2.1, deren Zellen über Spalten oder Seiten verstreut sind; der Text ist wortgetreu aus dem
 * PDF übernommen (siehe `withCuratedRanges`).
 */
export const SRD521_CURATED_RANGES: Readonly<Record<string, readonly CuratedRange[]>> = {
  Ausspähung: [
    {
      from: '| Dein Wissen über das Ziel ist ... | Rettungswurf-Modifikator |',
      to: '| ... ein Körperteil, eine Haarlocke oder ein Nagelstück | −10 |',
      markdown: [
        markdownTable(
          ['Dein Wissen über das Ziel ist ...', 'Rettungswurf-Modifikator'],
          [
            ['... aus zweiter Hand (du hast von dem Ziel gehört)', '+5'],
            ['... aus erster Hand (du bist dem Ziel begegnet)', '+0'],
            ['... umfassend (du kennst das Ziel gut)', '−5'],
          ],
        ),
        markdownTable(
          ['Du hast etwas vom Ziel, und zwar ...', 'Modifikator'],
          [
            ['... ein Abbild oder Porträt', '−2'],
            ['... ein Kleidungsstück oder anderen Besitz', '−4'],
            ['... ein Körperteil, eine Haarlocke oder ein Nagelstück', '−10'],
          ],
        ),
      ].join('\n\n'),
    },
  ],
  'Göttliches Wort': [
    {
      from: '| Trefferpunkte | Effekt |',
      to: '| 41–50 | Das Ziel ist eine Minute lang taub. |',
      markdown: markdownTable(
        ['Trefferpunkte', 'Effekt'],
        [
          ['0–20', 'Das Ziel stirbt.'],
          ['21–30', 'Das Ziel ist eine Stunde lang betäubt, blind und taub.'],
          ['31–40', 'Das Ziel ist zehn Minuten lang blind und taub.'],
          ['41–50', 'Das Ziel ist eine Minute lang taub.'],
        ],
      ),
    },
  ],
  Regenbogenspiel: [
    {
      from: '| 1W8 | Strahl |',
      to:
        '| 8 | Besonders: Das Ziel wird von zwei Strahlen getroffen. Würfle zweimal. Bei einem Ergebnis von 8 ' +
        'würfelst du erneut. |',
      markdown: markdownTable(
        ['1W8', 'Strahl'],
        [
          ['1', damageRay('Rot', 'Feuerschaden')],
          ['2', damageRay('Orange', 'Säureschaden')],
          ['3', damageRay('Gelb', 'Blitzschaden')],
          ['4', damageRay('Grün', 'Giftschaden')],
          ['5', damageRay('Blau', 'Kälteschaden')],
          ['6', INDIGO],
          ['7', VIOLET],
          [
            '8',
            '**Besonders:** Das Ziel wird von zwei Strahlen getroffen. Würfle zweimal. Bei einem Ergebnis von 8 würfelst du erneut.',
          ],
        ],
      ),
    },
  ],
  Regenbogenwand: [
    {
      from: '| Reihenfolge | Effekte |',
      to:
        '| 7 | Violett: Misslungener Rettungswurf: Das Ziel ist blind und führt zu Beginn deines nächsten Zugs einen ' +
        'Weisheitsrettungswurf aus. Bei einem erfolgreichen Rettungswurf endet der Zustand. Misslingt der Wurf, so ' +
        'endet der Zustand, und die Kreatur wird auf eine andere Existenzebene (nach Wahl des SL) teleportiert. ' +
        'Zusätzliche Effekte: Diese Schicht wird durch den Zauber Magie bannen zerstört. |',
      markdown: markdownTable(
        ['Reihenfolge', 'Effekte'],
        [
          [
            '1',
            `${damageRay('Rot', 'Feuerschaden')} Zusätzliche Effekte: Nichtmagische Fernkampfangriffe können diese Schicht nicht durchdringen. Die Schicht wird zerstört, wenn sie mindestens 25 Kälteschaden erleidet.`,
          ],
          [
            '2',
            `${damageRay('Orange', 'Säureschaden')} Zusätzliche Effekte: Magische Fernkampfangriffe können diese Schicht nicht durchdringen. Die Schicht wird durch einen starken Wind (wie solchen durch Windstoß) zerstört.`,
          ],
          [
            '3',
            `${damageRay('Gelb', 'Blitzschaden')} Zusätzliche Effekte: Die Schicht wird zerstört, wenn sie mindestens 60 Energieschaden erleidet.`,
          ],
          [
            '4',
            `${damageRay('Grün', 'Giftschaden')} Zusätzliche Effekte: Die Schicht wird durch den Zauber Wände passieren oder einen Zauber des mindestens gleichen Grades zerstört, der auf einer festen Oberfläche ein Portal öffnet.`,
          ],
          [
            '5',
            `${damageRay('Blau', 'Kälteschaden')} Zusätzliche Effekte: Die Schicht wird zerstört, wenn sie mindestens 25 Feuerschaden erleidet.`,
          ],
          [
            '6',
            `${INDIGO} Zusätzliche Effekte: Zauber können diese Schicht nicht durchdringen. Die Schicht wird von hellem Licht des Zaubers Tageslicht zerstört.`,
          ],
          ['7', `${VIOLET} Zusätzliche Effekte: Diese Schicht wird durch den Zauber Magie bannen zerstört.`],
        ],
      ),
    },
  ],
  Teleportieren: [
    {
      from: '| Vertrautheit | Missgeschick | Ähnliches Gebiet | Abseits des Zielorts | Am Zielort |',
      to: '| Falscher Zielort | 1–50 | 51–100 | − | − |',
      markdown: markdownTable(
        ['Vertrautheit', 'Missgeschick', 'Ähnliches Gebiet', 'Abseits des Zielorts', 'Am Zielort'],
        [
          ['Dauerhafter Kreis', '−', '−', '−', '1–100'],
          ['Bezugsgegenstand', '−', '−', '−', '1–100'],
          ['Sehr vertraut', '1–5', '6–13', '14–24', '25–100'],
          ['Mehrfach gesehen', '1–33', '34–43', '44–53', '54–100'],
          ['Einmal gesehen oder Beschreibung erhalten', '1–43', '44–53', '54–73', '74–100'],
          ['Falscher Zielort', '1–50', '51–100', '−', '−'],
        ],
      ),
    },
  ],
  Verwirrung: [
    {
      from: '|  | 1W10 Verhalten im Zug |',
      to: '9–10 Das Ziel wählt sein Verhalten selbst aus.',
      markdown: markdownTable(
        ['1W10', 'Verhalten im Zug'],
        [
          [
            '1',
            'Das Ziel führt keine Aktion aus und verwendet seine gesamte Bewegungsrate, um sich zu bewegen. Würfle die Richtung mit 1W4 aus: 1: Norden, 2: Osten, 3: Süden, 4: Westen.',
          ],
          ['2–6', 'Das Ziel bewegt sich nicht und führt keine Aktionen aus.'],
          [
            '7–8',
            'Das Ziel bewegt sich nicht. Es führt die Angriffsaktion aus, um einen Nahkampfangriff gegen eine zufällige Kreatur in Reichweite auszuführen. Wenn sich keine Kreaturen in Reichweite befinden, führt das Ziel keine Aktionen aus.',
          ],
          ['9–10', 'Das Ziel wählt sein Verhalten selbst aus.'],
        ],
      ),
    },
  ],
  Wetterkontrolle: [
    {
      from: '**Temperatur Wind**',
      to: '| 6 | Eisig |  |  |',
      markdown: [
        '**Temperatur**',
        markdownTable(
          ['Stufe', 'Bedingung'],
          [
            ['1', 'Extrem heiß'],
            ['2', 'Heiß'],
            ['3', 'Warm'],
            ['4', 'Kühl'],
            ['5', 'Kalt'],
            ['6', 'Eisig'],
          ],
        ),
        '**Wind**',
        markdownTable(
          ['Stufe', 'Bedingung'],
          [
            ['1', 'Flaute'],
            ['2', 'Mäßiger Wind'],
            ['3', 'Starker Wind'],
            ['4', 'Starke Böen'],
            ['5', 'Sturm'],
          ],
        ),
      ].join('\n\n'),
    },
  ],
};
