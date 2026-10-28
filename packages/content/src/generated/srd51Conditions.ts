// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.
import type { ConditionRule } from '@dnd/domain';

export const SRD51_CONDITIONS: readonly ConditionRule[] = [
  {
    "key": "stunned",
    "name": "Betäubt",
    "description": "- Eine betäubte Kreatur ist kampfunfähig (siehe entsprechenden Zustand), kann sich nicht bewegen und nur stockend sprechen.\n- Die Kreatur scheitert bei Stärke- und Geschicklichkeitsrettungswürfen automatisch.\n- Angriffswürfe gegen die Kreatur sind im Vorteil.",
    "id": "srd51:betaeubt",
    "slug": "betaeubt",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "unconscious",
    "name": "Bewusstlos",
    "description": "- Eine bewusstlose Kreatur ist kampfunfähig (siehe entsprechenden Zustand), kann sich nicht bewegen oder sprechen und ist sich ihrer Umgebung nicht bewusst.\n- Die Kreatur lässt fallen, was auch immer sie hält, und erleidet den Zustand liegend.\n- Die Kreatur scheitert bei Stärke- und Geschicklichkeitsrettungswürfen automatisch.\n- Angriffswürfe gegen die Kreatur sind im Vorteil.\n- Jeder Angriff, der die Kreatur trifft, ist ein kritischer Treffer, wenn sich der Angreifer im Abstand von bis zu 1,5 Metern um die Kreatur befindet.",
    "id": "srd51:bewusstlos",
    "slug": "bewusstlos",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "charmed",
    "name": "Bezaubert",
    "description": "- Eine bezauberte Kreatur kann den Zauberwirker nicht angreifen oder als Ziel für schädigende Fähigkeiten oder magische Effekte wählen.\n- Der Zauberwirker ist bei Attributswürfen, die soziale Interaktionen mit der Kreatur betreffen, im Vorteil.",
    "id": "srd51:bezaubert",
    "slug": "bezaubert",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "blinded",
    "name": "Blind",
    "description": "- Eine blinde Kreatur kann nicht sehen und scheitert automatisch bei jedem Attributswurf, der Sicht erfordert.\n- Angriffswürfe gegen die Kreatur sind im Vorteil, die Angriffswürfe der Kreatur selbst im Nachteil.",
    "id": "srd51:blind",
    "slug": "blind",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "restrained",
    "name": "Festgesetzt",
    "description": "- Die Bewegungsrate einer festgesetzten Kreatur wird zu 0, und es kann kein Bonus auf die Bewegungsrate genutzt werden.\n- Angriffswürfe gegen die Kreatur sind im Vorteil, die Angriffswürfe der Kreatur selbst im Nachteil.\n- Die Kreatur ist bei Stärke- und Geschicklichkeitsrettungswürfen im Nachteil.",
    "id": "srd51:festgesetzt",
    "slug": "festgesetzt",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "paralyzed",
    "name": "Gelähmt",
    "description": "- Eine gelähmte Kreatur ist kampfunfähig (siehe entsprechenden Zustand) und kann weder sich bewegen noch sprechen.\n- Die Kreatur scheitert bei Stärke- und Geschicklichkeitsrettungswürfen automatisch.\n- Angriffswürfe gegen die Kreatur sind im Vorteil.\n- Jeder Angriff, der die Kreatur trifft, ist ein kritischer Treffer, wenn sich der Angreifer im Abstand von bis zu 1,5 Metern um die Kreatur befindet.",
    "id": "srd51:gelaehmt",
    "slug": "gelaehmt",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "grappled",
    "name": "Gepackt",
    "description": "- Die Bewegungsrate einer gepackten Kreatur wird zu 0, und es kann kein Bonus auf die Bewegungsrate genutzt werden.\n- Der Zustand endet, wenn die packende Kreatur kampfunfähig ist (siehe entsprechenden Zustand).\n- Der Zustand endet auch, wenn ein Effekt die gepackte Kreatur aus der Reichweite der packenden Kreatur oder ihres packenden Effekts entfernt, etwa der Zauber Donnerwoge.",
    "id": "srd51:gepackt",
    "slug": "gepackt",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "incapacitated",
    "name": "Kampfunfähig",
    "description": "- Eine kampfunfähige Kreatur kann weder Aktionen noch Reaktionen ausführen.",
    "id": "srd51:kampfunfaehig",
    "slug": "kampfunfaehig",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "prone",
    "name": "Liegend",
    "description": "- Eine liegende Kreatur kann als einzige Bewegung kriechen, es sei denn, sie steht auf und beendet dadurch den Zustand.\n- Die Kreatur ist bei Angriffswürfen im Nachteil.\n- Jeder Angriffswurf gegen die Kreatur ist im Vorteil, wenn der Angreifer sich im Abstand von bis zu 1,5 Metern um die Kreatur befindet. Anderenfalls ist der Angriffswurf im Nachteil.",
    "id": "srd51:liegend",
    "slug": "liegend",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "deafened",
    "name": "Taub",
    "description": "- Eine taube Kreatur kann nichts hören und scheitert automatisch bei jedem Attributswurf, der Hören erfordert.",
    "id": "srd51:taub",
    "slug": "taub",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "exhaustion",
    "name": "Erschöpfung",
    "description": "Einige Spezialfähigkeiten und Umweltgefahren wie Hunger und die langfristigen Auswirkungen von sehr niedrigen oder hohen Temperaturen können einen besonderen Zustand auslösen, der als Erschöpfung bezeichnet wird. Erschöpfung wird in sechs Stufen gemessen. Ein Effekt kann einer Kreatur eine oder mehrere Erschöpfungsstufen verleihen, wie in der Beschreibung des Effekts angegeben.\n\n| Stufe | Effekt |\n| --- | --- |\n| 1 | Nachteil bei Attributswürfen |\n| 2 | Halbe Bewegungsrate |\n| 3 | Nachteil bei Angriffs- und Rettungswürfen |\n| 4 | Halbes Trefferpunktemaximum |\n| 5 | Bewegungsrate auf 0 reduziert |\n| 6 | Tod |\n\nErleidet eine bereits erschöpfte Kreatur einen weiteren Effekt, der Erschöpfung verursacht, steigt die aktuelle Erschöpfungsstufe um den in der Beschreibung des Effekts\n\nangegebenen Wert.\n\nEine Kreatur erhält den Effekt ihrer aktuellen Erschöpfungsstufe sowie aller niedrigeren Stufen. Zum Beispiel hat eine Kreatur, die unter Erschöpfungsstufe 2 leidet, nur noch die halbe Bewegungsrate und ist bei\n\nAttributswürfen im Nachteil.\n\nEin Effekt, der Erschöpfung verringert, senkt die Stufe entsprechend der Beschreibung, und alle Erschöpfungseffekte enden, sobald die Erschöpfungsstufe einer Kreatur unter 1 sinkt. Nach einer langen Rast sinkt die Erschöpfungsstufe einer Kreatur um 1, vorausgesetzt, sie hat auch etwas gegessen\n\nund getrunken.",
    "id": "srd51:erschoepfung",
    "slug": "erschoepfung",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "invisible",
    "name": "Unsichtbar",
    "description": "- Eine unsichtbare Kreatur kann nicht ohne die Hilfe von Magie oder besonderen Sinnen gesehen werden. Um sich zu verstecken, wird die Kreatur komplett verschleiert. Die Position der Kreatur kann aus Geräuschen, die sie macht, oder Spuren, die sie hinterlässt, abgeleitet werden.\n- Angriffswürfe gegen die Kreatur sind im Nachteil, die Angriffswürfe der Kreatur selbst im Vorteil.",
    "id": "srd51:unsichtbar",
    "slug": "unsichtbar",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "frightened",
    "name": "Verängstigt",
    "description": "- Eine verängstigte Kreatur ist bei Attributswürfen und Angriffswürfen im Nachteil, solange sich die Quelle ihrer Furcht in Sichtlinie befindet.\n- Die Kreatur kann sich nicht willentlich auf die Quelle ihrer Furcht zubewegen.",
    "id": "srd51:veraengstigt",
    "slug": "veraengstigt",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "poisoned",
    "name": "Vergiftet",
    "description": "- Eine vergiftete Kreatur ist bei Angriffs- und Attributswürfen im Nachteil.",
    "id": "srd51:vergiftet",
    "slug": "vergiftet",
    "source": "srd51",
    "edition": "2014"
  },
  {
    "key": "petrified",
    "name": "Versteinert",
    "description": "- Eine versteinerte Kreatur wird zusammen mit nichtmagischer Ausrüstung, die sie trägt, in eine feste, unbewegliche Substanz verwandelt (normalerweise Stein). Ihr Gewicht steigt um den Faktor zehn und sie hört auf zu altern.\n- Die Kreatur ist kampfunfähig (siehe entsprechenden Zustand), kann sich nicht bewegen oder sprechen und ist sich ihrer Umgebung nicht bewusst.\n- Angriffswürfe gegen die Kreatur sind im Vorteil.\n- Die Kreatur scheitert automatisch bei Rettungswürfen auf Stärke und Geschicklichkeit.\n- Die Kreatur ist gegen alle Schadensarten resistent.\n- Die Kreatur ist gegen Gift und Krankheiten immun. Gifte und Krankheiten, die sich bereits in ihrem Körper befinden, werden jedoch nur pausiert, nicht neutralisiert.",
    "id": "srd51:versteinert",
    "slug": "versteinert",
    "source": "srd51",
    "edition": "2014"
  }
];
