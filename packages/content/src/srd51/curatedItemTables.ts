import { type CuratedText, markdownTable } from '../structured/curatedTables';

const RETALIATION_TABLE = markdownTable(
  ['Entfernung vom Ursprung', 'Schaden'],
  [
    ['3 m entfernt oder näher', '8-fache der Ladungen im Stab'],
    ['3,3 m bis 6 m entfernt', '6-fache der Ladungen im Stab'],
    ['6,3 m bis 9 m entfernt', '4-fache der Ladungen im Stab'],
  ],
);

/** Tabelle und Fließtext der Vergeltungsschlag-Tabelle stehen im Text getrennt */
const RETALIATION_RANGE = [
  {
    from: 'Entfernung vom Ursprung Schaden',
    to: '3 m entfernt oder näher 8-fache der Ladungen im Stab',
    markdown: '',
  },
];

/** Zeilen als „Zelle | Zelle“, eine je Zeile: lange Zellen bleiben lesbar */
const tableRows = (text: string) =>
  text
    .trim()
    .split('\n')
    .map((line) => line.split(' | ').map((cell) => cell.trim()));

const creatureTable = (creatures: readonly string[]) =>
  markdownTable(
    ['W8', 'Kreatur'],
    creatures.map((name, index) => [String(index + 1), name]),
  );

/**
 * Tabellen magischer Gegenstände des SRD 5.1, die der Extraktor nicht sauber zerlegt, nach Kennung: `tables` ersetzt
 * die erkannten Tabellen der Reihe nach, `ranges` ganze Bereiche, deren Zeilen als Fließtext zerfallen sind.
 */
export const SRD51_ITEM_TEXT: CuratedText = {
  tables: {
    bohnenbeutel: [
      markdownTable(
        ['W100', 'Effekt'],
        tableRows(`
          1 | 5W4 Pilze sprießen. Wenn eine Kreatur einen Pilz isst, würfle mit einem beliebigen Würfel. Bei einem ungeraden Ergebnis muss die Kreatur, die den Pilz gegessen hat, einen SG-15-Konstitutionsrettungswurf bestehen, oder sie erleidet 5W6 Giftschaden und ist eine Stunde lang vergiftet. Bei einem geraden Ergebnis erhält die Kreatur, die den Pilz gegessen hat, eine Stunde lang 5W6 temporäre Trefferpunkte.
          2–10 | Ein Geysir bricht aus und speit 1W12 Runden lang Wasser, Bier, Beerensaft, Tee, Essig, Wein oder Öl (der SL entscheidet) neun Meter weit in die Höhe.
          11–20 | Ein Baumhirte sprießt. Es besteht eine 50-prozentige Wahrscheinlichkeit, dass der Baumhirte chaotisch böse ist und angreift.
          21–30 | Eine belebte, unbewegliche Steinstatue deiner selbst wächst aus dem Boden. Sie bedroht dich verbal. Wenn du die Statue verlässt und andere sich ihr nähern, beschreibt sie dich als den schlimmsten Schurken und weist die Neuankömmlinge an, dich zu finden und anzugreifen. Wenn du dich auf derselben Existenzebene wie die Statue befindest, weiß sie, wo du bist. Die Statue wird nach 24 Stunden unbelebt.
          31–40 | Ein Lagerfeuer mit blauen Flammen erscheint und brennt 24 Stunden lang (oder bis es gelöscht wird).
          41–50 | 1W6+6 Kreischer sprießen.
          51–60 | 1W4+8 grellrosa Kröten kriechen hervor. Wenn eine Kröte berührt wird, verwandelt sie sich in ein großes oder kleineres Monster, das der SL bestimmt. Das Monster existiert eine Minute lang und verschwindet dann in einer hellrosa Rauchwolke.
          61–70 | Ein hungriger Landhai gräbt sich an die Oberfläche und greift an.
          71–80 | Ein Obstbaum wächst. Er trägt 1W10+20 Früchte, wovon 1W8 Früchte wie zufällig bestimmte magische Tränke wirken. Eine Frucht wirkt wie ein trinkbares Gift, das der SL bestimmt. Der Baum verschwindet nach einer Stunde. Gepflückte Früchte bleiben zurück und behalten 30 Tage lang etwaige Magie.
          81–90 | Ein Nest mit 1W4+3 Eiern erscheint. Jede Kreatur, die ein Ei isst, muss einen SG-20-Konstitutionsrettungswurf ausführen. Bei einem erfolgreichen Rettungswurf erhöht die jeweilige Kreatur ihren niedrigsten Attributswert dauerhaft um 1, wobei sie zufällig zwischen gleich niedrigen Werten auswählt. Scheitert der Wurf, erleidet die Kreatur durch eine interne magische Explosion 10W6 Energieschaden.
          91–99 | Eine Pyramide mit einer quadratischen Basis von 18 Metern Kantenlänge bricht hervor. Im Inneren befindet sich ein Sarkophag mit einem Mumienfürsten. Die Pyramide ist der Hort des Mumienfürsten und der Sarkophag enthält Schätze, die der SL bestimmt.
          100 | Eine riesige Bohnenranke sprießt aus dem Boden und wächst auf eine Höhe heran, die der SL bestimmt. Das obere Ende führt an einen Ort, den der SL bestimmt. Der Ort kann beispielsweise eine herrliche Aussicht, das Schloss eines Wolkenriesen oder eine andere Existenzebene sein.
        `),
      ),
      '',
    ],
    drachenschuppenpanzer: [
      markdownTable(
        ['Drache', 'Resistenz', 'Drache', 'Resistenz'],
        [
          ['Blau', 'Blitz', 'Messing', 'Feuer'],
          ['Bronze', 'Blitz', 'Rot', 'Feuer'],
          ['Gold', 'Feuer', 'Schwarz', 'Säure'],
          ['Grün', 'Gift', 'Silber', 'Kälte'],
          ['Kupfer', 'Säure', 'Weiß', 'Kälte'],
        ],
      ),
    ],
    'eiserne-flasche': [
      markdownTable(
        ['W100', 'Inhalt'],
        tableRows(`
          1–50 | Leer
          51–54 | Dämon (Typ 1)
          55–58 | Dämon (Typ 2)
          59–62 | Dämon (Typ 3)
          63–64 | Dämon (Typ 4)
          65 | Dämon (Typ 5)
          66 | Dämon (Typ 6)
          67 | Deva
          68–69 | Dschinni
          70–75 | Elementar (beliebig)
          76–77 | Höherer Teufel
          78–79 | Ifriti
          80–83 | Nachtvettel
          84–87 | Niederer Teufel
          88 | Planetar
          89–92 | Salamander
          93 | Solar
          94–96 | Sukkubus/Inkubus
          97–99 | Unsichtbarer Pirscher
          100 | Xorn
        `),
      ),
    ],
    'elementarer-edelstein': [
      markdownTable(
        ['Edelstein', 'Beschworener Elementar'],
        [
          ['Gelber Diamant', 'Erdelementar'],
          ['Roter Korund', 'Feuerelementar'],
          ['Blauer Saphir', 'Luftelementar'],
          ['Smaragd', 'Wasserelementar'],
        ],
      ),
    ],
    federfigur: [
      markdownTable(
        ['W100', 'Federfigur'],
        [
          ['1–20', 'Anker'],
          ['21–45', 'Baum'],
          ['46–60', 'Fächer'],
          ['61–70', 'Peitsche'],
          ['71–85', 'Schwanenboot'],
          ['86–100', 'Vogel'],
        ],
      ),
    ],
    'fliegender-teppich': [
      markdownTable(
        ['W100', 'Größe', 'Traglast', 'Flugbewegungsrate'],
        [
          ['1–20', '0,9 m × 1,5 m', '100 kg', '24 m'],
          ['21–55', '1,2 m × 1,8 m', '200 kg', '18 m'],
          ['56–80', '1,5 m × 2,1 m', '300 kg', '12 m'],
          ['81–100', '1,8 m × 2,7 m', '400 kg', '9 m'],
        ],
      ),
    ],
    'halskette-der-gebetsperlen': [
      markdownTable(
        ['W20', 'Perlenart', 'Zauber'],
        [
          ['1', 'Anrufung', 'Verbündeter aus den Ebenen'],
          ['2–5', 'Gefallen', 'Vollständige Genesung'],
          ['6–11', 'Heilung', 'Schwache Genesung oder Wunden heilen (2. Grad)'],
          ['12–13', 'Niederstrecken', 'Brandmarkendes Niederstrecken'],
          ['14–19', 'Segen', 'Segnen'],
          ['20', 'Windwandeln', 'Windwandeln'],
        ],
      ),
    ],
    'handbuch-der-golems': [
      markdownTable(
        ['W20', 'Golem', 'Zeit', 'Kosten'],
        [
          ['1', 'Eisen', '120 Tage', '100.000 GM'],
          ['2–13', 'Fleisch', '60 Tage', '50.000 GM'],
          ['14–18', 'Lehm', '30 Tage', '65.000 GM'],
          ['19–20', 'Stein', '90 Tage', '80.000 GM'],
        ],
      ),
    ],
    heiltrank: [
      markdownTable(
        ['Trank der ...', 'Seltenheit', 'Wiederhergestellte TP'],
        [
          ['Heilung', 'Gewöhnlich', '2W4+2'],
          ['Mächtigen Heilung', 'Ungewöhnlich', '4W4+4'],
          ['Überlegenen Heilung', 'Selten', '8W4+8'],
          ['Höchsten Heilung', 'Sehr selten', '10W4+20'],
        ],
      ),
      '',
    ],
    'horn-von-walhalla': [
      markdownTable(
        ['W100', 'Hornart', 'Beschworene Berserker', 'Voraussetzung'],
        [
          ['1–40', 'Silber', '2W4+2', 'Keine'],
          ['41–75', 'Messing', '3W4+3', 'Übung mit allen einfachen Waffen'],
          ['76–90', 'Bronze', '4W4+4', 'Übung mit allen mittelschweren Rüstungen'],
          ['91–100', 'Eisen', '5W4+5', 'Übung mit allen Kriegswaffen'],
        ],
      ),
    ],
    'ifriti-flasche': [
      markdownTable(
        ['W100', 'Effekt'],
        tableRows(`
          1–10 | Der Ifriti greift dich an. Nachdem er fünf Runden gekämpft hat, verschwindet der Ifriti und die Flasche verliert ihre Magie.
          11–90 | Der Ifriti dient dir eine Stunde lang. In dieser Zeit gehorcht er deinen Befehlen. Dann kehrt der Ifriti in die Flasche zurück und ein neuer Stopfen verschließt diese. Der Stopfen kann 24 Stunden lang nicht entfernt werden. Wenn die Flasche die nächsten zwei Male geöffnet wird, tritt derselbe Effekt ein. Wenn die Flasche ein viertes Mal geöffnet wird, entflieht der Ifriti und die Flasche verliert ihre Magie.
          91–100 | Der Ifriti kann dreimal den Zauber Wunsch für dich wirken. Er verschwindet, nachdem er den letzten Wunsch gewährt hat oder nach einer Stunde. Die Flasche verliert ihre Magie.
        `),
      ),
    ],
    'karten-der-illusionen': [
      markdownTable(
        ['Spielkarte', 'Illusion'],
        tableRows(`
          Herz-Ass | Roter Drache
          Herz-König | Ritter und vier Wachen
          Herz-Königin | Sukkubus oder Inkubus
          Herz-Bube | Druide
          Herz-Zehn | Wolkenriese
          Herz-Neun | Ettin
          Herz-Acht | Grottenschrat
          Herz-Zwei | Goblin
          Karo-Ass | Betrachter
          Karo-König | Erzmagier und Magierlehrling
          Karo-Königin | Nachtvettel
          Karo-Bube | Assassine
          Karo-Zehn | Feuerriese
          Karo-Neun | Ogermagier
          Karo-Acht | Gnoll
          Karo-Zwei | Kobold
          Pik-Ass | Lich
          Pik-König | Priester und zwei Akolythen
          Pik-Königin | Medusa
          Pik-Bube | Veteran
          Pik-Zehn | Frostriese
          Pik-Neun | Troll
          Pik-Acht | Hobgoblin
          Pik-Zwei | Goblin
          Kreuz-Ass | Eisengolem
          Kreuz-König | Banditenhauptmann und drei Banditen
          Kreuz-Königin | Erinnye
          Kreuz-Bube | Berserker
          Kreuz-Zehn | Hügelriese
          Kreuz-Neun | Oger
          Kreuz-Acht | Ork
          Kreuz-Zwei | Kobold
          Joker (2) | Du (der Besitzer des Kartenspiels)
        `),
      ),
    ],
    'kerze-der-anrufung': [
      markdownTable(
        ['W20', 'Gesinnung'],
        [
          ['1–2', 'Chaotisch böse'],
          ['3–4', 'Chaotisch neutral'],
          ['5–7', 'Chaotisch gut'],
          ['8–9', 'Neutral böse'],
          ['10–11', 'Neutral'],
          ['12–13', 'Neutral gut'],
          ['14–15', 'Rechtschaffen böse'],
          ['16–17', 'Rechtschaffen neutral'],
          ['18–20', 'Rechtschaffen gut'],
        ],
      ),
    ],
    'ring-des-widerstands': [
      markdownTable(
        ['W10', 'Schadensart', 'Edelstein'],
        [
          ['1', 'Blitz', 'Citrin'],
          ['2', 'Energie', 'Saphir'],
          ['3', 'Feuer', 'Granat'],
          ['4', 'Gift', 'Amethyst'],
          ['5', 'Gleißend', 'Topas'],
          ['6', 'Kälte', 'Turmalin'],
          ['7', 'Nekrotisch', 'Gagat'],
          ['8', 'Psychisch', 'Jade'],
          ['9', 'Säure', 'Perle'],
          ['10', 'Schall', 'Spinell'],
        ],
      ),
    ],
    'robe-der-nuetzlichen-dinge': [
      markdownTable(
        ['W100', 'Flicken'],
        tableRows(`
          1–8 | Beutel mit 100 GM
          9–15 | Silberne Truhe (30 Zentimeter lang, 15 Zentimeter breit und hoch) im Wert von 500 GM
          16–22 | Eisentür (bis zu drei Meter hoch und breit, auf einer Seite deiner Wahl verriegelt), die du in eine Öffnung in Reichweite stellen kannst − sie passt sich von selbst an die Öffnung an und befestigt sich dort
          23–30 | 10 Edelsteine im Wert von jeweils 100 GM
          31–44 | Holzleiter (sieben Meter lang)
          45–51 | Reitpferd mit Satteltaschen
          52–59 | Grube (Würfel mit einer Kantenlänge von drei Metern), die du im Abstand von bis zu drei Metern von dir auf dem Boden platzieren kannst
          60–68 | Vier Heiltränke
          69–75 | Ruderboot (3,6 Meter lang)
          76–83 | Zauberschriftrolle mit einem Zauber des 1. bis 3. Grades
          84–90 | Zwei Doggen
          91–96 | Fenster (0,6 Meter mal 1,2 Meter, bis zu 0,6 Meter dick), das du an einer senkrechen Oberfläche in Reichweite platzieren kannst
          97–100 | Tragbarer Rammbock
        `),
      ),
    ],
    schicksalskarten: [
      markdownTable(
        ['Spielkarte', 'Karte'],
        [
          ['Karo-Ass', 'Wesir*'],
          ['Karo-König', 'Sonne'],
          ['Karo-Königin', 'Mond'],
          ['Karo-Bube', 'Stern'],
          ['Karo-Zwei', 'Komet*'],
          ['Herz-Ass', 'Die Schicksale*'],
          ['Herz-König', 'Thron'],
          ['Herz-Königin', 'Schlüssel'],
          ['Herz-Bube', 'Ritter'],
          ['Herz-Zwei', 'Edelstein*'],
          ['Kreuz-Ass', 'Klauen*'],
          ['Kreuz-König', 'Die Leere'],
          ['Kreuz-Königin', 'Flammen'],
          ['Kreuz-Bube', 'Totenschädel'],
          ['Kreuz-Zwei', 'Idiot*'],
          ['Pik-Ass', 'Turm*'],
          ['Pik-König', 'Ruin'],
          ['Pik-Königin', 'Euryale'],
          ['Pik-Bube', 'Schurke'],
          ['Pik-Zwei', 'Balance*'],
          ['Joker (mit TM)', 'Narr*'],
          ['Joker (ohne TM)', 'Hofnarr'],
        ],
      ),
    ],
    'sphaere-des-nichts': [
      markdownTable(
        ['W100', 'Ergebnis'],
        [
          ['1–50', 'Die Sphäre wird zerstört.'],
          ['51–85', 'Die Sphäre bewegt sich durch das Portal oder in den extradimensionalen Raum.'],
          [
            '86–100',
            'Ein Riss im Raum transportiert jede Kreatur und jeden Gegenstand im Abstand von bis zu 54 Metern von der Sphäre auf eine zufällige Existenzebene.',
          ],
        ],
      ),
    ],
    'stab-der-macht': [RETALIATION_TABLE],
    'stab-des-magus': [RETALIATION_TABLE],
    trickbeutel: [
      creatureTable([
        'Wiesel',
        'Riesenratte',
        'Dachs',
        'Eber',
        'Panther',
        'Riesendachs',
        'Schreckenswolf',
        'Riesenelch',
      ]),
      creatureTable(['Ratte', 'Eule', 'Dogge', 'Ziege', 'Riesenziege', 'Rieseneber', 'Löwe', 'Braunbär']),
      creatureTable([
        'Schakal',
        'Menschenaffe',
        'Pavian',
        'Axtschnabel',
        'Schwarzbär',
        'Riesenwiesel',
        'Riesenhyäne',
        'Tiger',
      ]),
    ],
    zauberschriftrolle: [
      markdownTable(
        ['Zauber', 'Seltenheit', 'Rettungswurf-SG', 'Angriffsbonus'],
        [
          ['Zaubertrick', 'Gewöhnlich', '13', '+5'],
          ['1. Grades', 'Gewöhnlich', '13', '+5'],
          ['2. Grades', 'Ungewöhnlich', '13', '+5'],
          ['3. Grades', 'Ungewöhnlich', '15', '+7'],
          ['4. Grades', 'Selten', '15', '+7'],
          ['5. Grades', 'Selten', '17', '+9'],
          ['6. Grades', 'Sehr selten', '17', '+9'],
          ['7. Grades', 'Sehr selten', '18', '+10'],
          ['8. Grades', 'Sehr selten', '18', '+10'],
          ['9. Grades', 'Legendär', '19', '+11'],
        ],
      ),
    ],
    'zauberstab-des-wunders': [
      markdownTable(
        ['W100', 'Effekt'],
        tableRows(`
          1–5 | Du wirkst Verlangsamen.
          6–10 | Du wirkst Feenfeuer.
          11–15 | Du bist bis zum Beginn deines nächsten Zugs betäubt, weil du glaubst, dass gerade etwas Fantastisches passiert ist.
          16–20 | Du wirkst Windstoß.
          21–25 | Du wirkst Gedanken wahrnehmen auf das gewählte Ziel. Wenn du keine Kreatur als Ziel gewählt hast, erleidest du stattdessen 1W6 psychischen Schaden.
          26–30 | Du wirkst Stinkende Wolke.
          31–33 | Starker Regen fällt im Radius von 18 Metern um das Ziel. Der Bereich wird dadurch leicht verschleiert. Der Regen fällt bis zum Beginn deines nächsten Zugs.
          34–36 | Ein Tier erscheint an einer freien Stelle, die dem Ziel am nächsten ist. Das Tier wird nicht von dir kontrolliert und verhält sich so, wie es seiner Natur entspricht. Würfle mit einem W100, um zu bestimmen, welches Tier erscheint. Bei einer 1 bis 25 erscheint ein Nashorn, bei einer 26 bis 50 erscheint ein Elefant und bei einer 51 bis 100 erscheint eine Ratte.
          37–46 | Du wirkst Blitz.
          47–49 | Eine Wolke aus 600 übergroßen Schmetterlingen füllt einen Radius von neun Metern um das Ziel. Der Bereich wird dadurch komplett verschleiert. Die Schmetterlinge verweilen zehn Minuten lang.
          50–53 | Du vergrößerst das Ziel, als hättest du Vergrößern/Verkleinern gewirkt. Wenn das Ziel nicht von diesem Zauber beeinflusst werden kann oder du keine Kreatur als Ziel gewählt hast, wirst du das Ziel.
          54–58 | Du wirkst Dunkelheit.
          59–62 | Gras wächst auf dem Boden im Radius von 18 Metern um das Ziel. Wenn dort bereits Gras wächst, wächst es zur zehnfachen Größe heran und bleibt eine Minute lang so groß.
          63–65 | Ein Gegenstand, den der SL auswählt, verschwindet in die Ätherebene. Der Gegenstand darf weder getragen noch gehalten werden, muss sich im Abstand von bis zu 36 Metern vom Ziel befinden und darf in keiner Dimension größer als drei Meter sein.
          66–69 | Du verkleinerst dich selbst, als hättest du Vergrößern/Verkleinern auf dich gewirkt.
          70–79 | Du wirkst Feuerball.
          80–84 | Du wirkst Unsichtbarkeit auf dich selbst.
          85–87 | Aus dem Ziel sprießen Blätter. Wenn du einen Punkt im Raum als Ziel gewählt hattest, sprießen Blätter aus der Kreatur, die dem Punkt am nächsten ist. Wenn sie nicht abgepflückt werden, werden die Blätter nach 24 Stunden braun und fallen ab.
          88–90 | Ein Strom aus 1W4×10 Edelsteinen im Wert von jeweils 1 GM schießt in einer 1,5 Meter breiten und neun Meter langen Linie aus der Spitze des Zauberstabs hervor. Jeder Edelstein verursacht 1 Wuchtschaden, und der Gesamtschaden der Edelsteine wird gleichmäßig auf alle Kreaturen in der Linie verteilt.
          91–95 | Ein Puls aus bunt schimmerndem Licht breitet sich in einem Radius von neun Metern um dich herum aus. Jede Kreatur in dem Bereich (dich eingeschlossen) muss einen SG-15-Konstitutionsrettungswurf bestehen, oder sie ist eine Minute lang blind. Eine Kreatur kann den Rettungswurf am Ende jedes ihrer Züge wiederholen und den Effekt bei einem Erfolg beenden.
          96–97 | Die Haut des Ziels wird für 1W10 Tage hellblau. Wenn du einen Punkt im Raum als Ziel gewählt hattest, wird die Haut der Kreatur blau, die dem Punkt am nächsten ist.
          98–100 | Wenn du eine Kreatur als Ziel gewählt hattest, muss sie einen SG-15-Konstitutionsrettungswurf bestehen. Wenn du keine Kreatur als Ziel gewählt hattest, wirst du das Ziel und musst den Rettungswurf bestehen. Wenn der Rettungswurf um mindestens 5 Punkte scheitert, wird das Ziel sofort versteinert. Scheitert der Rettungswurf anderweitig, beginnt die Kreatur zu versteinern und ist festgesetzt. Währen es auf diese Weise festgesetzt ist, muss das Ziel den Rettungswurf am Ende seines nächsten Zugs wiederholen. Anderenfalls wird sie versteinert. Bei einem Erfolg endet der Effekt. Die Versteinerung bleibt bestehen, bis das Ziel durch den Zauber Vollständige Genesung oder ähnliche Magie befreit wird.
        `),
      ),
    ],
  },
  ranges: {
    bohnenbeutel: [
      {
        from: '11–20 Ein Baumhirte sprießt. Es besteht eine',
        to: '91–99 Eine Pyramide mit einer quadratischen Basis',
        markdown: '',
      },
    ],
    'elementarer-edelstein': [
      {
        from: 'Gelber Diamant Erdelementar',
        to: 'Smaragd Wasserelementar',
        markdown: '',
      },
    ],
    heiltrank: [
      {
        from: 'Mächtigen Heilung Ungewöhnlich 4W4+4',
        to: 'Mächtigen Heilung Ungewöhnlich 4W4+4',
        markdown: '',
      },
    ],
    'ifriti-flasche': [
      {
        from: '11–90 Der Ifriti dient dir eine Stunde lang. In dieser Zeit',
        to: 'einer Stunde. Die Flasche verliert ihre Magie.',
        markdown: '',
      },
    ],
    'robe-der-nuetzlichen-dinge': [
      {
        from: '16–22 Eisentür (bis zu drei Meter hoch und breit,',
        to: '97–100 Tragbarer Rammbock',
        markdown: '',
      },
    ],
    'sphaere-des-nichts': [
      {
        from: '51–85 Die Sphäre bewegt sich durch das Portal',
        to: 'Existenzebene.',
        markdown: '',
      },
    ],
    'stab-der-macht': RETALIATION_RANGE,
    'stab-des-magus': RETALIATION_RANGE,
    'zauberstab-des-wunders': [
      {
        from: '11–15 Du bist bis zum Beginn deines nächsten Zugs',
        to: 'befreit wird.',
        markdown: '',
      },
    ],
  },
};
