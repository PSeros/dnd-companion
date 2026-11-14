import { type CuratedText, markdownTable } from '../structured/curatedTables';
import { SRD521_RANDOM_ITEM_TEXT } from './curatedRandomTables';

/**
 * Tabellen magischer Gegenstände des SRD 5.2.1, die der Extraktor nicht sauber zerlegt, nach Kennung: `tables` ersetzt
 * die erkannten Tabellen der Reihe nach, `ranges` ganze Bereiche, deren Zeilen als Fließtext zerfallen sind.
 */
export const SRD521_ITEM_TEXT: CuratedText = {
  tables: {
    ...SRD521_RANDOM_ITEM_TEXT.tables,
    'amulett-der-gesundheit': [''],
    bohnenbeutel: [
      markdownTable(
        ['1W100', 'Effekt'],
        [
          [
            '1',
            '5W4 Pilze sprießen. Wenn eine Kreatur einen Pilz isst, würfle mit einem beliebigen Würfel. Bei einem ' +
              'ungeraden Ergebnis muss die Kreatur einen SG-15-Konstitutionsrettungswurf bestehen, oder sie ' +
              'erleidet 5W6 Giftschaden und ist eine Stunde lang vergiftet. Bei einem geraden Ergebnis erhält sie ' +
              'eine Stunde lang 5W6 temporäre Trefferpunkte.',
          ],
          [
            '2–10',
            'Ein Geysir bricht aus und speit 1W4 Minuten lang Wasser, Bier, Mayonnaise, Tee, Essig, Wein oder Öl ' +
              '(nach Wahl des SL) neun Meter hoch in die Luft.',
          ],
          [
            '11–20',
            'Ein Baumhirte sprießt. Würfle mit einem beliebigen Würfel. Bei einem ungeraden Ergebnis ist der ' +
              'Baumhirte chaotisch böse. Bei einem geraden Ergebnis ist der Baumhirte chaotisch gut.',
          ],
          [
            '21–30',
            'Eine belebte, aber unbewegliche Steinstatue in deiner Gestalt erhebt sich und spricht verbale ' +
              'Drohungen gegen dich aus. Wenn du dich von der Statue entfernst und andere sich ihr nähern, ' +
              'beschreibt sie dich als den schlimmsten Schurken und weist die Neuankömmlinge an, dich zu finden und ' +
              'anzugreifen. Wenn du dich auf derselben Existenzebene wie die Statue befindest, weiß sie, wo du ' +
              'bist. Die Statue wird nach 24 Stunden unbelebt.',
          ],
          [
            '31–40',
            'Ein Lagerfeuer mit grünen Flammen erscheint und brennt, bis 24 Stunden vergangen sind oder es ' +
              'gelöscht wird.',
          ],
          ['41–50', 'Drei Kreischerpilze sprießen.'],
          [
            '51–60',
            '1W4+4 hellrosa Kröten entstehen. Wenn eine Kröte berührt wird, verwandelt sie sich in ein Monster ' +
              'nach Wahl des SL von höchstens großer Größe, das entsprechend seiner Gesinnung und Natur handelt. ' +
              'Das Monster existiert eine Minute lang und verschwindet dann in einer hellrosa Rauchwolke.',
          ],
          ['61–70', 'Ein hungriger Landhai gräbt sich an die Oberfläche und greift an.'],
          [
            '71–80',
            'Ein Obstbaum wächst. Er trägt 1W10+20 Früchte, von denen 1W8 wie zufällig ermittelte Tränke wirken. ' +
              'Der Baum verschwindet nach einer Stunde. Gepflückte Früchte bleiben zurück und behalten etwaige ' +
              'Magie 30 Tage lang.',
          ],
          [
            '81–90',
            'Ein Nest mit 1W4+3 regenbogenfarbigen Eiern erscheint. Jede Kreatur, die ein Ei isst, führt einen ' +
              'SG-20-Konstitutionsrettungswurf aus. Bei einem erfolgreichen Rettungswurf wird ihr niedrigster ' +
              'Attributswert dauerhaft um 1 erhöht (zwischen mehreren gleich niedrigen Werten wird zufällig ' +
              'ausgewählt). Misslingt der Wurf, so erleidet die Kreatur 10W6 Energieschaden durch eine innere ' +
              'Explosion.',
          ],
          [
            '91–95',
            'Eine Pyramide mit einem Quadrat von 18 Metern Kantenlänge als Basis bricht aus dem Boden hervor. In ' +
              'ihr befindet sich eine Grabkammer mit einer Mumie, einem Mumienfürsten oder einem anderen Untoten ' +
              'nach Wahl des SL. Der Sarkophag in der Grabkammer enthält Schätze nach Wahl des SL.',
          ],
          [
            '96–100',
            'Eine riesige Bohnenranke sprießt aus dem Boden und wächst auf eine Höhe heran, die der SL bestimmt. ' +
              'Das obere Ende führt an einen Ort nach Wahl des SL, beispielsweise zu einer herrlichen Aussicht, zum ' +
              'Schloss eines Wolkenriesen oder auf eine andere Existenzebene.',
          ],
        ],
      ),
      '',
      '',
    ],
    federfigur: [
      markdownTable(
        ['1W100', 'Marke', 'Seltenheit'],
        [
          ['1–20', 'Anker', 'Ungewöhnlich'],
          ['21–45', 'Baum', 'Ungewöhnlich'],
          ['46–60', 'Fächer', 'Ungewöhnlich'],
          ['61–70', 'Peitsche', 'Selten'],
          ['71–85', 'Schwanenboot', 'Selten'],
          ['86–100', 'Vogel', 'Selten'],
        ],
      ),
    ],
    'figur-der-wundersamen-kraft': [
      markdownTable(
        ['Attribut', 'Wert', 'MOD', 'RW'],
        [
          ['Stä', '14', '+2', '+2'],
          ['GeS', '13', '+1', '+1'],
          ['Kon', '13', '+1', '+1'],
          ['Int', '2', '−4', '−4'],
          ['WeI', '10', '+0', '+0'],
          ['Cha', '3', '−4', '−4'],
        ],
      ),
    ],
    'fliegender-teppich': [''],
    'geschoss-des-toetens': [
      markdownTable(
        ['1W100', 'Kreaturentyp', '1W100', 'Kreaturentyp'],
        [
          ['1–10', 'Aberrationen', '56–60', 'Monstrositäten'],
          ['11–15', 'Celestische Wesen', '61–65', 'Pflanzen'],
          ['16–25', 'Drachen', '66–70', 'Riesen'],
          ['26–35', 'Elementare', '71–75', 'Schlicke'],
          ['36–45', 'Feenwesen', '76–80', 'Tiere'],
          ['46–50', 'Humanoide', '81–90', 'Unholde'],
          ['51–55', 'Konstrukte', '91–100', 'Untote'],
        ],
      ),
    ],
    'halskette-der-gebetsperlen': [
      markdownTable(
        ['1W20', 'Perle', 'Zauber'],
        [
          ['1', 'Perle der Beschwörung', 'Hüter des Glaubens'],
          ['2–5', 'Perle der Gunst', 'Vollständige Genesung'],
          ['6–11', 'Perle des Heilens', 'Wunden heilen (Version des 2. Grades)'],
          ['12–13', 'Perle des Niederstreckens', 'Strahlendes Niederstrecken'],
          ['14–19', 'Perle des Segens', 'Segnen'],
          ['20', 'Perle des Windwandelns', 'Windwandeln'],
        ],
      ),
    ],
    'handbuch-der-golems': [
      markdownTable(
        ['1W20', 'Golem', 'Zeit', 'Kosten'],
        [
          ['1', 'Eisengolem', '120 Tage', '100.000 GM'],
          ['2–13', 'Fleischgolem', '60 Tage', '50.000 GM'],
          ['14–18', 'Lehmgolem', '30 Tage', '65.000 GM'],
          ['19–20', 'Steingolem', '90 Tage', '80.000 GM'],
        ],
      ),
    ],
    heiltraenke: [
      markdownTable(
        ['Trank', 'Zurückerhaltene TP', 'Seltenheit'],
        [
          ['Heiltrank', '2W4+2', 'Gewöhnlich'],
          ['Trank der Mächtigen Heilung', '4W4+4', 'Ungewöhnlich'],
          ['Trank der Überlegenen Heilung', '8W4+8', 'Selten'],
          ['Trank der Höchsten Heilung', '10W4+20', 'Sehr selten'],
        ],
      ),
    ],
    'karten-der-illusionen': [
      markdownTable(
        ['1W100', 'Illusion*'],
        [
          ['1–3', 'Assassine'],
          ['4–6', 'Ausgewachsener roter Drache'],
          ['7–9', 'Banditenhauptmann'],
          ['10–12', 'Basilisk'],
          ['13–15', 'Berserker'],
          ['16–18', 'Druide'],
          ['19–21', 'Eisengolem'],
          ['22–24', 'Erinnye'],
          ['25–27', 'Erzmagier'],
          ['28–30', 'Ettin'],
          ['31–33', 'Feuerriese'],
          ['34–36', 'Frostriese'],
          ['37–39', 'Gnollkrieger'],
          ['40–42', 'Goblinkrieger'],
          ['43–45', 'Grottenschratkrieger'],
          ['46–48', 'Hobgoblin-Krieger'],
          ['49–51', 'Hügelriese'],
          ['52–54', 'Inkubus'],
          ['55–57', 'Koboldkrieger'],
          ['58–60', 'Lich'],
          ['61–63', 'Medusa'],
          ['64–66', 'Nachtvettel'],
          ['67–69', 'Oger'],
          ['70–72', 'Oni'],
          ['73–75', 'Priester'],
          ['76–78', 'Ritter'],
          ['79–81', 'Sukkubus'],
          ['82–84', 'Troll'],
          ['85–87', 'Veteranenkrieger'],
          ['88–90', 'Wächternaga'],
          ['91–93', 'Wolkenriese'],
          ['94–96', 'Wyvern'],
          ['97–100', 'Der Kartenzieher'],
        ],
      ),
    ],
    'kerze-der-anrufung': [
      markdownTable(
        ['1W100', 'Äußere Ebene', '1W100', 'Äußere Ebene'],
        [
          ['1–5', 'Abyss', '55–62', 'Elysium'],
          ['6–10', 'Acheron', '63–67', 'Gehenna'],
          ['11–17', 'Arborea', '68–72', 'Hades'],
          ['18–25', 'Arcadia', '73–77', 'Limbus'],
          ['26–33', 'Berg Celestia', '78–85', 'Mechanus'],
          ['34–41', 'Bestienlande', '86–90', 'Neun Höllen'],
          ['42–49', 'Bytopia', '91–95', 'Pandämonium'],
          ['50–54', 'Carceri', '96–100', 'Ysgard'],
        ],
      ),
    ],
    'kugel-der-ausloeschung': [
      markdownTable(
        ['1W100', 'Ergebnis'],
        [
          ['1–50', 'Die Kugel wird zerstört.'],
          ['51–85', 'Die Kugel bewegt sich durch das Portal oder in den extradimensionalen Raum.'],
          [
            '86–100',
            'Ein Riss im Raum transportiert die Kugel sowie alle Kreaturen und Gegenstände im Abstand von bis zu ' +
              '54 Metern von ihr auf eine zufällige Existenzebene.',
          ],
        ],
      ),
    ],
    'mysterioese-karten': [
      markdownTable(
        ['1W100 (Stapel mit 13 Karten)', '1W100 (Stapel mit 22 Karten)', 'Karte'],
        [
          ['−', '1–5', 'Balance'],
          ['−', '6–10', 'Edelstein'],
          ['1–8', '11–14', 'Euryale'],
          ['9–16', '15–18', 'Flammen'],
          ['17–24', '19–23', 'Hofnarr'],
          ['−', '24–28', 'Komet'],
          ['−', '29–32', 'Krallen'],
          ['25–28', '33–36', 'Leere'],
          ['29–36', '37–41', 'Mond'],
          ['−', '42–45', 'Narr'],
          ['−', '46–49', 'Rätsel'],
          ['37–44', '50–54', 'Ritter'],
          ['45–52', '55–58', 'Ruin'],
          ['−', '59–63', 'Schicksale'],
          ['53–60', '64–68', 'Schlüssel'],
          ['61–68', '69–72', 'Schurke'],
          ['69–76', '73–77', 'Sonne'],
          ['77–84', '78–82', 'Stern'],
          ['85–92', '83–87', 'Thron'],
          ['93–100', '88–91', 'Totenschädel'],
          ['−', '92–95', 'Turm'],
          ['−', '96–100', 'Weiser'],
        ],
      ),
      markdownTable(
        ['Attribut', 'Wert', 'MOD', 'RW'],
        [
          ['Stä', '16', '+3', '+3'],
          ['GeS', '16', '+3', '+3'],
          ['Kon', '16', '+3', '+3'],
          ['Int', '16', '+3', '+3'],
          ['WeI', '16', '+3', '+3'],
          ['Cha', '16', '+3', '+3'],
        ],
      ),
    ],
    zauberschriftrolle: [
      markdownTable(
        ['Zaubergrad', 'Seltenheit', 'Rettungswurf-SG', 'Angriffsbonus'],
        [
          ['Zaubertrick', 'Gewöhnlich', '13', '+5'],
          ['1', 'Gewöhnlich', '13', '+5'],
          ['2', 'Ungewöhnlich', '13', '+5'],
          ['3', 'Ungewöhnlich', '15', '+7'],
          ['4', 'Selten', '15', '+7'],
          ['5', 'Selten', '17', '+9'],
          ['6', 'Sehr selten', '17', '+9'],
          ['7', 'Sehr selten', '18', '+10'],
          ['8', 'Sehr selten', '18', '+10'],
          ['9', 'Legendär', '19', '+11'],
        ],
      ),
    ],
  },
  ranges: {
    ...SRD521_RANDOM_ITEM_TEXT.ranges,
    'amulett-der-ebenen': [
      {
        from: 'Wenn du dieses Amulett trägst, kannst du eine',
        to: '91–100 Zufälliger Ort auf der Astralebene',
        markdown: [
          'Wenn du dieses Amulett trägst, kannst du eine magische Aktion ausführen, um einen Ort auf einer ' +
            'anderen Existenzebene zu benennen, mit dem du vertraut bist. Führe dann einen SG-15-Intelligenzwurf ' +
            '(Arkane Kunde) aus. Bei einem Erfolg wirkst du den Zauber Ebenenwechsel. Misslingt der Wurf, so ' +
            'gelangst du mit allen Kreaturen und Gegenständen im Abstand von bis zu 4,5 Metern von dir an einen ' +
            'zufälligen Zielort, der mit 1W100 anhand der folgenden Tabelle ermittelt wird:',
          markdownTable(
            ['1W100', 'Ziel'],
            [
              ['1–60', 'Zufälliger Ort auf der Ebene, die du nennst'],
              [
                '61–70',
                'Zufälliger Ort auf einer Inneren Ebene, ermittelt durch Würfeln mit 1W6. 1: Ebene der Luft, 2: ' +
                  'Ebene der Erde, 3: Ebene des Feuers, 4: Ebene des Wassers, 5: Feenwildnis, 6: Schattensaum',
              ],
              [
                '71–80',
                'Zufälliger Ort auf einer Äußeren Ebene, ermittelt durch Würfeln mit 1W8. 1: Arborea, 2: Arcadia, ' +
                  '3: Bestienlande, 4: Bytopia, 5: Elysium, 6: Mechanus, 7: Berg Celestia, 8: Ysgard',
              ],
              [
                '81–90',
                'Zufälliger Ort auf einer Äußeren Ebene, ermittelt durch Würfeln mit 1W8. 1: Abyss, 2: Acheron, ' +
                  '3: Carceri, 4: Gehenna, 5: Hades, 6: Limbus, 7: Neun Höllen, 8: Pandämonium',
              ],
              ['91–100', 'Zufälliger Ort auf der Astralebene'],
            ],
          ),
        ].join('\n\n'),
      },
    ],
    'apparat-der-krabbe': [
      {
        from: 'Eine Kreatur im Apparat kann als Verwenden-',
        to: 'angegeben.',
        markdown: [
          'Eine Kreatur im Apparat kann als Verwenden-Aktion bis zu zwei Hebel nach oben oder unten bewegen. Nach ' +
            'jedem Bedienen kehren die Hebel in ihre neutrale Position zurück. Jeder Hebel funktioniert, von links ' +
            'nach rechts gelesen, wie in der Tabelle „Hebel des Apparats der Krabbe“ angegeben.',
          '**Hebel des Apparats der Krabbe**',
          markdownTable(
            ['Hebel', 'Oben', 'Unten'],
            [
              [
                '1',
                'Beine werden ausgefahren – der Apparat kann gehen und schwimmen.',
                'Beine werden eingefahren – Bewegungsrate und Schwimmbewegungsrate des Apparats sind 0, und er ' +
                  'kann keine Boni auf die Bewegungsrate nutzen.',
              ],
              ['2', 'Vorderer Fensterladen öffnet sich.', 'Vorderer Fensterladen schließt sich.'],
              [
                '3',
                'Seitliche Fensterläden öffnen sich (zwei pro Seite).',
                'Seitliche Fensterläden schließen sich (zwei pro Seite).',
              ],
              ['4', 'Vorne werden zwei Greifscheren ausgefahren.', 'Die Greifscheren werden eingefahren.'],
              [
                '5',
                'Jede ausgefahrene Greifschere führt den folgenden Nahkampfangriff aus: +8 auf Treffer, ' +
                  'Reichweite 1,5 m. Treffer: 7 (2W6) Wuchtschaden.',
                'Jede ausgefahrene Greifschere führt den folgenden Nahkampfangriff aus: +8 auf Treffer, ' +
                  'Reichweite 1,5 m. Treffer: Das Ziel wird gepackt (Flucht-SG 15).',
              ],
              [
                '6',
                'Der Apparat bewegt sich gehend oder schwimmend vorwärts, sofern seine Beine ausgefahren sind.',
                'Der Apparat bewegt sich gehend oder schwimmend rückwärts, sofern seine Beine ausgefahren sind.',
              ],
              [
                '7',
                'Der Apparat dreht sich um 90 Grad gegen den Uhrzeigersinn, sofern seine Beine ausgefahren sind.',
                'Der Apparat dreht sich um 90 Grad im Uhrzeigersinn, sofern seine Beine ausgefahren sind.',
              ],
              [
                '8',
                'Augenartige Vorrichtungen spenden im Radius von neun Metern helles Licht und im Radius von ' +
                  'weiteren neun Metern dämmriges Licht.',
                'Das Licht erlischt.',
              ],
              [
                '9',
                'Der Apparat sinkt um bis zu sechs Meter, wenn er sich in Flüssigkeit befindet.',
                'Der Apparat steigt um bis zu sechs Meter, wenn er sich in Flüssigkeit befindet.',
              ],
              ['10', 'Die hintere Luke entriegelt und öffnet sich.', 'Die hintere Luke schließt und verriegelt sich.'],
            ],
          ),
        ].join('\n\n'),
      },
    ],
    bohnenbeutel: [
      {
        from: '11–20 Ein Baumhirte sprießt. Würfle mit einem',
        to: '21–30 Eine belebte, aber unbewegliche Steinstatue in',
        markdown: '',
      },
      {
        from: '51–60 1W4+4 hellrosa Kröten entstehen. Wenn eine',
        to: '71–80 Ein Obstbaum wächst. Er trägt 1W10+20',
        markdown: '',
      },
      {
        from: '96–100 Eine riesige Bohnenranke sprießt aus dem',
        to: 'Existenzebene.',
        markdown: '',
      },
    ],
    'figur-der-wundersamen-kraft': [
      {
        from: 'Stä 14 +2 +2 GeS 13 +1 +1 Kon 13 +1 +1',
        to: 'Int 2 −4 −4 WeI 10 +0 +0 Cha 3 −4 −4',
        markdown: '',
      },
    ],
    'fliegender-teppich': [
      {
        from: 'Der SL wählt die Größe aus oder bestimmt sie',
        to: 'angegebene Traglast überschritten wird.',
        markdown: [
          'Der SL wählt die Größe aus oder bestimmt sie zufällig, indem er anhand der folgenden Tabelle würfelt:',
          markdownTable(
            ['1W100', 'Größe', 'Traglast', 'Flugbewegungsrate'],
            [
              ['1–20', '0,9 m × 1,5 m', '100 kg', '24 m'],
              ['21–55', '1,2 m × 1,8 m', '200 kg', '18 m'],
              ['56–80', '1,5 m × 2,1 m', '300 kg', '12 m'],
              ['81–100', '1,8 m × 2,7 m', '400 kg', '9 m'],
            ],
          ),
          'Ein Teppich kann das Doppelte der in der Tabelle angegebenen Traglast befördern. Seine ' +
            'Flugbewegungsrate ist jedoch halbiert, wenn die angegebene Traglast überschritten wird.',
        ].join('\n\n'),
      },
    ],
    'karten-der-illusionen': [
      {
        from: '*Wertekästen für diese Kreaturen (außer dem Kartenzieher)',
        to: 'findest du im Monsterhandbuch.',
        markdown: '*Wertekästen für diese Kreaturen (außer dem Kartenzieher) findest du im Monsterhandbuch.',
      },
    ],
    'kugel-der-ausloeschung': [
      {
        from: '86–100 Ein Riss im Raum transportiert die Kugel sowie',
        to: 'Existenzebene.',
        markdown: '',
      },
    ],
    'mysterioese-karten': [
      {
        from: 'Stä 16 +3 +3 GeS 16 +3 +3 Kon 16 +3 +3',
        to: 'Int 16 +3 +3 WeI 16 +3 +3 Cha 16 +3 +3',
        markdown: '',
      },
    ],
  },
};

/** Beschreibungen der Ausrüstung, nach `descriptionKey` des Namens */
export const SRD521_GEAR_TEXT: CuratedText = {
  tables: {
    'druidischer fokus': [
      markdownTable(
        ['Fokus', 'Gewicht', 'Kosten'],
        [
          ['Holzstab (auch Kampfstab)', '2 kg', '5 GM'],
          ['Mistelzweig', '−', '1 GM'],
          ['Zauberstab aus Eibe', '0,5 kg', '10 GM'],
        ],
      ),
    ],
  },
  ranges: {
    // Die Preistabelle des Abschnitts steht im Text hinter dem ersten Gegenstand.
    alchemistenfeuer: [{ from: '**Abenteurerausrüstung**', to: '| Kostüm | 2 kg | 5 GM |  |  |  |', markdown: '' }],
  },
};
