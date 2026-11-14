import { type CuratedText, markdownTable } from '../structured/curatedTables';

/** Die langen Zufallstabellen (Hut der vielen Zauber, Robe der nützlichen Dinge, Zauberstab des Wunders), nach Kennung */
export const SRD521_RANDOM_ITEM_TEXT: CuratedText = {
  tables: {
    'hut-der-vielen-zauber': [
      markdownTable(
        ['1W100', 'Effekt'],
        [
          [
            '1–50',
            'Du wirkst einen zufälligen Zauber, der durch Würfeln mit 1W10 ermittelt wird. 1: ' +
              'Vergrößern/Verkleinern (Vergrößern-Effekt), 2: Vergrößern/Verkleinern (Verkleinern-Effekt), 3: ' +
              'Feenfeuer, 4: Feuerball, 5: Windstoß, 6: Unsichtbarkeit (auf dich gewirkt), 7: Blitz, 8: Macht der ' +
              'Vorstellungskraft, 9: Verwandlung, 10: Stinkende Wolke.',
          ],
          [
            '51–55',
            'Du bist bis zum Ende deines nächsten Zugs betäubt und glaubst, dass soeben etwas Überwältigendes ' +
              'geschehen ist.',
          ],
          [
            '56–60',
            'Ein harmloser Schmetterlingsschwarm füllt einen Würfel mit drei Metern Kantenlänge im Abstand von ' +
              'bis zu neun Metern von dir. Der Schwarm löst sich nach einer Minute auf.',
          ],
          [
            '61–65',
            'Du ziehst einen nichtmagischen Gegenstand aus dem Hut. Würfle mit 1W4, um den Gegenstand zu ' +
              'ermitteln. 1: Phiole mit Säure, 2: Flasche mit Alchemistenfeuer, 3: Brechstange, 4: Brennende ' +
              'Fackel.',
          ],
          ['66–70', 'Du erleidest einen Anfall von „magischer Krankheit“ und bist eine Stunde lang vergiftet.'],
          ['71–75', 'Du bist bis zum Ende deines nächsten Zugs versteinert.'],
          [
            '76–80',
            'Du ziehst einen nichtmagischen Gegenstand aus dem Hut. Würfle mit 1W4, um den Gegenstand zu ' +
              'ermitteln. 1: Dolch, 2: Seil mit Enterhaken an einem Ende, 3: Tasche mit Krähenfüßen, 4: Edelstein ' +
              'im Wert von 50 GM.',
          ],
          [
            '81–85',
            'Eine Kreatur erscheint in einem freien Bereich so nahe wie möglich bei dir. Sie steht nicht unter ' +
              'deiner Kontrolle und handelt, wie sie es normalerweise tun würde. Die Kreatur verschwindet, wenn ' +
              'eine Stunde vergangen ist oder wenn ihre Trefferpunkte auf 0 sinken. Würfle mit 1W4, um die Kreatur ' +
              'zu ermitteln. 1: Kamel, 2: Würgeschlange, 3: Elefant, 4: Maultier.',
          ],
          [
            '86–90',
            'Ein feindlich gesinnter Fledermausschwarm fliegt aus dem Hut, besetzt deinen Bereich und greift dich ' +
              'an.',
          ],
          [
            '91–95',
            'Ein vertikales Zweiwegeportal mit drei Metern Durchmesser zu einer anderen Existenzebene öffnet sich ' +
              'in einem freien Bereich im Abstand von bis zu neun Metern von dir und bleibt bis zum Ende deines ' +
              'nächsten Zugs offen. Der SL bestimmt, wohin es führt.',
          ],
          [
            '96–100',
            'Du ziehst einen magischen Gegenstand aus dem Hut. Würfle mit 1W6, um die Seltenheit des Gegenstands ' +
              'zu ermitteln. 1–3: Gewöhnlich, 4–5: Ungewöhnlich, 6: Selten. Der SL wählt den Gegenstand aus, der ' +
              'nach einer Stunde verschwindet, sofern er bis dahin nicht verbraucht oder zerstört wurde.',
          ],
        ],
      ),
      '',
      '',
      '',
    ],
    'robe-der-nuetzlichen-dinge': [
      markdownTable(
        ['1W100', 'Flicken'],
        [
          ['1–8', 'Beutel mit 100 GM'],
          ['9–15', 'Silberne Truhe (30 Zentimeter lang, 15 Zentimeter breit und hoch) im Wert von 500 GM'],
          [
            '16–22',
            'Eisentür (bis zu drei Meter hoch und breit, auf einer Seite deiner Wahl verriegelt), die du in eine ' +
              'Öffnung in Reichweite stellen kannst – sie passt sich von selbst an die Öffnung an und befestigt ' +
              'sich dort',
          ],
          ['23–30', '10 Edelsteine im Wert von jeweils 100 GM'],
          ['31–44', 'Holzleiter (sieben Meter lang)'],
          ['45–51', 'Reitpferd mit Sattel'],
          [
            '52–59',
            'Offene Grube (Würfel mit drei Metern Kantenlänge), die du im Abstand von bis zu drei Metern von dir ' +
              'auf dem Boden platzieren kannst',
          ],
          ['60–68', '4 Heiltränke'],
          ['69–75', 'Ruderboot (3,6 Meter lang)'],
          ['76–83', 'Zauberschriftrolle mit einem Zauber des 1., 2. oder 3. Grades (nach deiner Wahl)'],
          ['84–90', '2 Doggen'],
          [
            '91–96',
            'Fenster (0,6 Meter mal 1,2 Meter, bis zu 0,6 Meter dick), das du an einer senkrechen Oberfläche in ' +
              'Reichweite platzieren kannst',
          ],
          ['97–100', 'Tragbarer Rammbock'],
        ],
      ),
      '',
    ],
    'zauberstab-des-wunders': [
      markdownTable(
        ['1W100', 'Effekt'],
        [
          [
            '1–20',
            'Du wirkst einen Zauber, der vom ausgewählten Punkt ausgeht. Würfle mit 1W10, um den Zauber zu ' +
              'ermitteln. 1–2: Dunkelheit, 3–4: Feenfeuer, 5–6: Feuerball, 7–8: Verlangsamen, 9–10: Stinkende ' +
              'Wolke.',
          ],
          [
            '21–25',
            'Am ausgewählten Ursprungspunkt geschieht nichts. Stattdessen bist du bis zum Beginn deines nächsten ' +
              'Zugs betäubt und glaubst, dass soeben etwas Überwältigendes geschehen ist.',
          ],
          [
            '26–30',
            'Du wirkst den Zauber Windstoß. Die Linie des Zaubers erstreckt sich von dir zum ausgewählten ' +
              'Ursprungspunkt.',
          ],
          [
            '31–35',
            'Am ausgewählten Ursprungspunkt geschieht nichts. Stattdessen erleidest du 1W6 psychischen Schaden.',
          ],
          [
            '36–40',
            'Starker Regen fällt eine Minute lang in einem 36 Meter hohen Zylinder mit einem Radius von 18 Metern ' +
              'um den ausgewählten Ursprungspunkt. Während dieser Dauer ist der Wirkungsbereich leicht ' +
              'verschleiert.',
          ],
          [
            '41–45',
            'Eine Wolke aus 600 übergroßen Schmetterlingen füllt einen 18 Meter hohen Zylinder mit einem Radius ' +
              'von neun Metern um den ausgewählten Ursprungspunkt. Die Schmetterlinge bleiben zehn Minuten lang ' +
              'erhalten. Während dieser Dauer ist der Wirkungsbereich komplett verschleiert.',
          ],
          [
            '46–50',
            'Du wirkst den Zauber Blitz. Die Linie des Zaubers erstreckt sich von dir zum ausgewählten ' +
              'Ursprungspunkt.',
          ],
          [
            '51–55',
            'Die dem ausgewählten Ursprungspunkt nächste Kreatur wird vergrößert, als hättest du den Zauber ' +
              'Vergrößern/Verkleinern auf sie gewirkt. Wenn das Ziel ein anderes ist als du und es nicht vom Zauber ' +
              'betroffen werden kann, wirst stattdessen du zum Ziel.',
          ],
          [
            '56–60',
            'Eine auf magische Art entstandene Kreatur erscheint in einem freien Bereich so nahe wie möglich beim ' +
              'ausgewählten Ursprungspunkt. Sie steht nicht unter deiner Kontrolle und handelt, wie sie es ' +
              'normalerweise tun würde. Die Kreatur verschwindet, wenn eine Stunde vergangen ist oder wenn ihre ' +
              'Trefferpunkte auf 0 sinken. Würfle mit 1W4, um zu ermitteln, welche Kreatur erscheint. 1: ein ' +
              'Nashorn erscheint, 2: ein Elefant erscheint, 3–4: eine Ratte erscheint.',
          ],
          [
            '61–64',
            'Gras bedeckt einen Kreis mit einem Radius von 18 Metern auf dem Boden, dessen Mittelpunkt so nahe ' +
              'wie möglich beim ausgewählten Ursprungspunkt liegt. Wenn dort bereits Gras wächst, nimmt dieses eine ' +
              'Minute lang die zehnfache Größe an.',
          ],
          [
            '65–68',
            'Ein Gegenstand, den der SL auswählt, verschwindet in die Ätherebene. Der Gegenstand muss sich im ' +
              'Abstand von bis zu 36 Metern vom ausgewählten Ursprungspunkt befinden. Er darf weder getragen noch ' +
              'gehalten werden und in keiner Abmessung größer als drei Meter sein. Wenn sich keine solchen ' +
              'Gegenstände in Reichweite befinden, geschieht nichts.',
          ],
          [
            '69–72',
            'Am ausgewählten Ursprungspunkt geschieht nichts. Stattdessen schrumpfst du, als hättest du den ' +
              'Zauber Vergrößern/Verkleinern auf dich selbst gewirkt, und bleibst eine Minute lang verkleinert.',
          ],
          [
            '73–77',
            'Blätter wachsen aus der Kreatur, die dem ausgewählten Ursprungspunkt am nächsten ist. Werden die ' +
              'Blätter nicht abgepflückt, so werden sie nach 24 Stunden braun und fallen ab.',
          ],
          [
            '78–82',
            'Am ausgewählten Ursprungspunkt geschieht nichts. Stattdessen geht bunt schimmerndes Licht in einer ' +
              'Ausströmung von neun Metern von dir aus. Jede Kreatur in diesem Bereich muss einen ' +
              'SG-15-Konstitutionsrettungswurf bestehen, oder sie ist eine Minute lang blind. Sie wiederholt den ' +
              'Rettungswurf am Ende jedes ihrer Züge. Bei einem Erfolg endet der Effekt bei ihr.',
          ],
          [
            '83–87',
            'Am ausgewählten Ursprungspunkt geschieht nichts. Stattdessen wirkst du Unsichtbarkeit auf dich ' +
              'selbst.',
          ],
          [
            '88–92',
            'Am ausgewählten Ursprungspunkt geschieht nichts. Stattdessen schießen 1W4 × 10 Edelsteine im Wert ' +
              'von jeweils 1 GM in einer neun Meter langen, 1,5 Meter breiten Linie von der Spitze des Zauberstabs ' +
              'zum ausgewählten Ursprungspunkt. Jeder Edelstein bewirkt 1 Wuchtschaden. Der Gesamtschaden durch die ' +
              'Edelsteine wird gleichmäßig auf alle Kreaturen in der Linie verteilt.',
          ],
          [
            '93–97',
            'Du wirkst den Zauber Verwandlung und zielst auf die Kreatur, die dem ausgewählten Ursprungspunkt am ' +
              'nächsten ist. Würfle mit 1W4, um die neue Gestalt des Ziels zu ermitteln. 1: Schwarzbär, 2: ' +
              'Riesenwespe, 3–4: Frosch.',
          ],
          [
            '98–100',
            'Die Kreatur, die dem ausgewählten Ursprungspunkt am nächsten ist, führt einen ' +
              'SG-15-Konstitutionsrettungswurf aus. Misslingt der Wurf, so ist die Kreatur festgesetzt und beginnt ' +
              'zu versteinern. Solange sie auf diese Art festgesetzt ist, wiederholt die Kreatur den Rettungswurf ' +
              'am Ende ihres nächsten Zugs. Bei einem erfolgreichen Rettungswurf endet der Effekt. Misslingt der ' +
              'Wurf, so ist die Kreatur nicht mehr festgesetzt, sondern versteinert. Die Versteinerung bleibt ' +
              'bestehen, bis die Kreatur vom Zauber Vollständige Genesung oder ähnlicher Magie befreit wird.',
          ],
        ],
      ),
      '',
    ],
  },
  ranges: {
    'hut-der-vielen-zauber': [
      {
        from: '66–70 Du erleidest einen Anfall von „magischer',
        to: '66–70 Du erleidest einen Anfall von „magischer',
        markdown: '',
      },
      {
        from: '76–80 Du ziehst einen nichtmagischen Gegenstand',
        to: '76–80 Du ziehst einen nichtmagischen Gegenstand',
        markdown: '',
      },
      {
        from: '86–90 Ein feindlich gesinnter Fledermausschwarm',
        to: '86–90 Ein feindlich gesinnter Fledermausschwarm',
        markdown: '',
      },
      {
        from: '96–100 Du ziehst einen magischen Gegenstand',
        to: 'wurde.',
        markdown: '',
      },
    ],
    'robe-der-nuetzlichen-dinge': [
      {
        from: '16–22 Eisentür (bis zu drei Meter hoch und breit,',
        to: 'befestigt sich dort',
        markdown: '',
      },
      {
        from: '23–30 10 Edelsteine im Wert von jeweils 100 GM',
        to: '23–30 10 Edelsteine im Wert von jeweils 100 GM',
        markdown: '',
      },
      {
        from: '91–96 Fenster (0,6 Meter mal 1,2 Meter, bis zu',
        to: '97–100 Tragbarer Rammbock',
        markdown: '',
      },
    ],
    'zauberstab-des-wunders': [
      {
        from: '1W100 Effekt',
        to: '1–20 Du wirkst einen Zauber, der vom ausgewählten',
        markdown: '',
      },
      {
        from: '26–30 Du wirkst den Zauber Windstoß. Die Linie des',
        to: 'oder ähnlicher Magie befreit wird.',
        markdown: '',
      },
    ],
  },
};
