// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.
import type { ConditionRule } from '@dnd/domain';

export const SRD521_CONDITIONS: readonly ConditionRule[] = [
  {
    "key": "stunned",
    "name": "Betäubt",
    "description": "Wenn du den Zustand Betäubt hast, wirken folgende Effekte auf dich:\n\n**Kampfunfähig:** Du hast den Zustand Kampfunfähig.\n\n**Beeinträchtigte Rettungswürfe:** Du scheiterst bei Stärke- und Geschicklichkeitsrettungswürfen automatisch.\n\n**Beeinträchtigte Angriffe:** Angriffswürfe gegen dich sind im Vorteil.",
    "id": "srd521:betaeubt",
    "slug": "betaeubt",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "unconscious",
    "name": "Bewusstlos",
    "description": "Wenn du den Zustand Bewusstlos hast, wirken folgende Effekte auf dich:\n\n**Inert:** Du hast die Zustände Kampfunfähig und Liegend, und du lässt fallen, was immer du gehalten hast. Wenn dieser Zustand endet, bist du weiterhin liegend.\n\n**Keine Bewegungsrate:** Deine Bewegungsrate beträgt 0 und kann nicht erhöht werden.\n\n**Beeinträchtigte Angriffe:** Angriffswürfe gegen dich sind im Vorteil.\n\n**Beeinträchtigte Rettungswürfe:** Du scheiterst bei Stärke- und Geschicklichkeitsrettungswürfen automatisch.\n\n**Automatische kritische Treffer:** Jeder Angriffswurf, der dich trifft, ist ein kritischer Treffer, sofern der Angreifer sich im Abstand von bis zu 1,5 Metern von dir befindet.\n\n**Ohne Bewusstsein:** Du nimmst deine Umgebung nicht wahr.",
    "id": "srd521:bewusstlos",
    "slug": "bewusstlos",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "charmed",
    "name": "Bezaubert",
    "description": "Wenn du den Zustand Bezaubert hast, wirken folgende Effekte auf dich:\n\n**Kein Schaden am Zauberwirker:** Du kannst den Zauberwirker weder angreifen noch als Ziel schädigender Fähigkeiten und magischer Effekte auswählen.\n\n**Sozialer Vorteil:** Der Zauberwirker ist bei Attributswürfen, die soziale Interaktionen mit dir betreffen, im Vorteil.",
    "id": "srd521:bezaubert",
    "slug": "bezaubert",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "blinded",
    "name": "Blind",
    "description": "Wenn du den Zustand Blind hast, wirken folgende Effekte auf dich:\n\n**Nicht sehfähig:** Eine blinde Kreatur kann nicht sehen, und jeder Attributswurf, der Sicht erfordert, misslingt automatisch.\n\n**Beeinträchtigte Angriffe:** Angriffswürfe gegen dich sind im Vorteil, und deine Angriffswürfe sind im Nachteil.",
    "id": "srd521:blind",
    "slug": "blind",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "exhaustion",
    "name": "Erschöpfung",
    "description": "Wenn du den Zustand Erschöpft hast, wirken folgende Effekte auf dich:\n\n**Erschöpfungsstufen:** Dieser Zustand ist kumulativ. Wann immer er auf dich wirkt, erhältst du 1 Erschöpfungsstufe hinzu. Wenn du sechs Erschöpfungsstufen hast, stirbst du.\n\n**Beeinträchtigte W20-Prüfungen:** Wenn du eine W20-Prüfung ausführst, ist das Ergebnis um einen Betrag in doppelter Höhe deiner Erschöpfungsstufen verringert.\n\n**Verringerte Bewegungsrate:** Deine Bewegungsrate ist um eine Anzahl von Metern in Höhe des 1,5-Fachen deiner Erschöpfungsstufe verringert.\n\n**Erschöpfungsstufen entfernen:** Wenn du eine lange Rast abschließt, wird eine deiner Erschöpfungsstufen entfernt. Sobald du keine Erschöpfungsstufen mehr hast, endet der Zustand.",
    "id": "srd521:erschoepfung",
    "slug": "erschoepfung",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "restrained",
    "name": "Festgesetzt",
    "description": "Wenn du den Zustand Festgesetzt hast, wirken folgende Effekte auf dich:\n\n**Keine Bewegungsrate:** Deine Bewegungsrate beträgt 0 und kann nicht erhöht werden.\n\n**Beeinträchtigte Angriffe:** Angriffswürfe gegen dich sind im Vorteil, und deine Angriffswürfe sind im Nachteil.\n\n**Beeinträchtigte Rettungswürfe:** Du bist bei Geschicklichkeitsrettungswürfen im Nachteil.",
    "id": "srd521:festgesetzt",
    "slug": "festgesetzt",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "paralyzed",
    "name": "Gelähmt",
    "description": "Wenn du den Zustand Gelähmt hast, wirken folgende Effekte auf dich:\n\n**Kampfunfähig:** Du hast den Zustand Kampfunfähig.\n\n**Keine Bewegungsrate:** Deine Bewegungsrate beträgt 0 und kann nicht erhöht werden.\n\n**Beeinträchtigte Rettungswürfe:** Du scheiterst bei Stärke- und Geschicklichkeitsrettungswürfen automatisch.\n\n**Beeinträchtigte Angriffe:** Angriffswürfe gegen dich sind im Vorteil.\n\n**Automatische kritische Treffer:** Jeder Angriffswurf, der dich trifft, ist ein kritischer Treffer, sofern der Angreifer sich im Abstand von bis zu 1,5 Metern von dir befindet.",
    "id": "srd521:gelaehmt",
    "slug": "gelaehmt",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "grappled",
    "name": "Gepackt",
    "description": "Wenn du den Zustand Gepackt hast, wirken folgende Effekte auf dich:\n\n**Keine Bewegungsrate:** Deine Bewegungsrate beträgt 0 und kann nicht erhöht werden.\n\n**Beeinträchtigte Angriffe:** Du bist bei Angriffswürfen gegen alle Ziele außer der Kreatur, die dich gepackt hält, im Nachteil.\n\n**Beweglich:** Die Kreatur, die dich gepackt hält, kann dich ziehen oder tragen, wenn sie sich bewegt. Allerdings kostet sie dies doppelt so viel Bewegung, sofern du nicht winzig oder um mindestens zwei Kategorien kleiner als sie bist.",
    "id": "srd521:gepackt",
    "slug": "gepackt",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "incapacitated",
    "name": "Kampfunfähig",
    "description": "Wenn du den Zustand Kampfunfähig hast, wirken folgende Effekte auf dich:\n\n**Inaktiv:** Du kannst keine Aktionen, Bonusaktionen oder Reaktionen ausführen.\n\n**Keine Konzentration:** Deine Konzentration ist unterbrochen.\n\n**Stumm:** Du kannst nicht sprechen.\n\n**Überrascht:** Wenn du beim Auswürfeln der Initiative kampfunfähig bist, so bist du bei diesem Wurf im Nachteil.",
    "id": "srd521:kampfunfaehig",
    "slug": "kampfunfaehig",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "prone",
    "name": "Liegend",
    "description": "Wenn du den Zustand Liegend hast, wirken folgende Effekte auf dich:\n\n**Eingeschränkte Bewegung:** Deine einzigen Bewegungsmöglichkeiten bestehen darin, entweder zu kriechen oder Bewegung in Höhe der Hälfte deiner Bewegungsrate (abgerundet) zu verbrauchen, um aufzustehen und den Zustand damit zu beenden. Wenn deine Bewegungsrate 0 beträgt, kannst du nicht aufstehen.\n\n**Beeinträchtigte Angriffe:** Du bist bei Angriffswürfen im Nachteil. Angriffswürfe gegen dich sind im Vorteil, wenn der Angreifer sich im Abstand von bis zu 1,5 Metern von dir befindet. Anderenfalls sind Angriffswürfe gegen dich im Nachteil.",
    "id": "srd521:liegend",
    "slug": "liegend",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "deafened",
    "name": "Taub",
    "description": "Wenn du den Zustand Taub hast, wirkt folgender Effekt auf dich:\n\n**Nicht hörfähig:** Du kannst nicht hören, und jeder Attributswurf, der Hörvermögen erfordert, misslingt automatisch.",
    "id": "srd521:taub",
    "slug": "taub",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "invisible",
    "name": "Unsichtbar",
    "description": "Wenn du den Zustand Unsichtbar hast, wirken folgende Effekte auf dich:\n\n**Überraschung:** Wenn du beim Auswürfeln der Initiative unsichtbar bist, so bist du bei diesem Wurf im Vorteil.\n\n**Verborgen:** Du bist nicht von Effekten betroffen, die erfordern, dass du gesehen wirst, sofern der Effektwirker keine Möglichkeiten hat, dich trotz deiner Unsichtbarkeit zu sehen. Ausrüstung, die du trägst oder hältst, ist ebenfalls verborgen.\n\n**Beeinträchtigte Angriffe:** Angriffswürfe gegen dich sind im Nachteil, und du bist bei deinen Angriffswürfen im Vorteil. Wenn eine Kreatur Möglichkeiten hat, dich trotz deiner Unsichtbarkeit zu sehen, erhältst du diesen Vorzug gegen diese Kreatur nicht.",
    "id": "srd521:unsichtbar",
    "slug": "unsichtbar",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "frightened",
    "name": "Verängstigt",
    "description": "Wenn du den Zustand Verängstigt hast, wirken folgende Effekte auf dich:\n\n**Beeinträchtigte Attributs- und Angriffswürfe:** Du bist bei Attributs- und Angriffswürfen im Nachteil, solange du dich in der Sichtlinie der Quelle deiner Furcht befindest.\n\n**Keine Annäherung möglich:** Du kannst dich nicht willentlich auf die Quelle deiner Furcht zubewegen.",
    "id": "srd521:veraengstigt",
    "slug": "veraengstigt",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "poisoned",
    "name": "Vergiftet",
    "description": "Wenn du den Zustand Vergiftet hast, wirkt folgender Effekt auf dich:\n\n**Beeinträchtigte Attributs- und Angriffswürfe:** Du bist bei Angriffs- und Attributswürfen im Nachteil.",
    "id": "srd521:vergiftet",
    "slug": "vergiftet",
    "source": "srd521",
    "edition": "2024"
  },
  {
    "key": "petrified",
    "name": "Versteinert",
    "description": "Wenn du den Zustand Versteinert hast, wirken folgende Effekte auf dich:\n\n**In unbelebte Substanz verwandelt:** Du wirst mit allen nichtmagischen Gegenständen, die du trägst oder hältst, in eine massive unbelebte Substanz (normalerweise Stein) verwandelt. Dein Gewicht erhöht sich auf das Zehnfache, und du hörst auf zu altern.\n\n**Kampfunfähig:** Du hast den Zustand Kampfunfähig.\n\n**Keine Bewegungsrate:** Deine Bewegungsrate beträgt 0 und kann nicht erhöht werden.\n\n**Beeinträchtigte Angriffe:** Angriffswürfe gegen dich sind im Vorteil.\n\n**Beeinträchtigte Rettungswürfe:** Du scheiterst bei Stärke- und Geschicklichkeitsrettungswürfen automatisch.\n\n**Resistenz gegen Schaden:** Du bist gegen alle Schadensarten resistent.\n\n**Immunität gegen Gift:** Du bist gegen den Zustand Vergiftet immun.",
    "id": "srd521:versteinert",
    "slug": "versteinert",
    "source": "srd521",
    "edition": "2024"
  }
];
