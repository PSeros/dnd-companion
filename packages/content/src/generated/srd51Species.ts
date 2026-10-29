// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.
import type { Species } from '@dnd/domain';

export const SRD51_SPECIES: readonly Species[] = [
  {
    "id": "srd51:elf",
    "slug": "elf",
    "source": "srd51",
    "edition": "2014",
    "name": "Elf",
    "abilityScoreIncrease": {
      "fixed": {
        "dexterity": 2
      },
      "choice": null
    },
    "description": "Dein Elfencharakter verfügt über eine Vielzahl natürlicher Fähigkeiten, die auf Tausenden von Jahren elfischer Kultur beruhen.\n\n**Alter:** Obwohl Elfen die körperliche Reife etwa im gleichen Alter wie Menschen erlangen, übersteigt das elfische Verständnis von Erwachsensein rein physische Aspekte und schließt Lebenserfahrung mit ein. Ein Elf erklärt sich typischerweise mit etwa 100 Jahren als erwachsen, wählt einen Erwachsenennamen und kann bis zu 750 Jahre alt werden.\n\n**Bewegungsrate:** Deine Grundbewegungsrate beträgt neun Meter.\n\n**Gesinnung:** Da Elfen freiheitsliebend sind und großen Wert auf Vielfalt und Selbstverwirklichung legen, tendieren sie zu den sanfteren Aspekten des Chaos. Sie wertschätzen und verteidigen die Freiheit anderer wie ihre eigene und sind in den meisten Fällen von guter Gesinnung.\n\n**Größe:** Elfen sind zwischen 1,5 und 1,8 Meter groß und eher schlank gebaut. Deine Größenkategorie ist mittelgroß.\n\n**Sprachen:** Du kannst sowohl Elfisch als auch die Gemeinsprache sprechen, lesen und schreiben. Elfisch ist eine fließende Sprache mit feinen Betonungen und einer komplizierten Grammatik.\n\nDie Literatur der Elfen ist reichhaltig und vielschichtig, ihre Lieder und Gedichte sind auch bei anderen Völkern bekannt. Viele Barden lernen diese Sprache, damit sie ihrem Repertoire um elfische Balladen ergänzen können.",
    "parent": null,
    "sizes": [
      "medium"
    ],
    "speed": 9
  },
  {
    "id": "srd51:hochelf",
    "slug": "hochelf",
    "source": "srd51",
    "edition": "2014",
    "name": "Hochelf",
    "abilityScoreIncrease": {
      "fixed": {
        "intelligence": 1
      },
      "choice": null
    },
    "description": "Als Hochelf verfügst du über einen scharfen Verstand und hast zumindest die Grundlagen der Magie bereits gemeistert. In vielen Fantasy-Spielwelten gibt es zwei Arten von Hochelfen.\n\nDie eine Art ist hochnäsig und einsiedlerisch und sieht sich Nichtelfen und sogar anderen Elfen gegenüber als überlegen. Die zweite Art ist verbreiteter und freundlicher, man trifft sie oft unter Menschen und anderen Völkern an.\n\n**Zusätzliche Sprache:** Du kannst eine zusätzliche Sprache deiner Wahl sprechen, lesen und schreiben.",
    "parent": "Elf",
    "sizes": [],
    "speed": null
  },
  {
    "id": "srd51:halbling",
    "slug": "halbling",
    "source": "srd51",
    "edition": "2014",
    "name": "Halbling",
    "abilityScoreIncrease": {
      "fixed": {
        "dexterity": 2
      },
      "choice": null
    },
    "description": "Dein Halblingcharakter hat eine Reihe von Merkmalen mit allen anderen Halblingen gemein.\n\n**Alter:** Ein Halbling erreicht mit 20 Jahren das Erwachsenenalter und lebt bis etwa zur Hälfte seines oder ihres zweiten Lebensjahrhunderts.\n\n**Bewegungsrate:** Deine Grundbewegungsrate beträgt 7,5 Meter.\n\n**Gesinnung:** Die meisten Halblinge sind rechtschaffen gut. Generell sind sie mitfühlend, warmherzig und freundlich und tolerieren keine Form der Unterdrückung. Sie mögen geordnete Verhältnisse und sind traditionell veranlagt. Dabei vertrauen sie auf den Halt ihrer Gemeinschaft und den Komfort des Althergebrachten.\n\n**Größe:** Halblinge sind im Schnitt etwa 90 Zentimeter groß und wiegen dabei um die 20 Kilogramm. Deine Größenkategorie ist klein.\n\n**Sprachen:** Du kannst sowohl die Gemeinsprache als auch Halblingisch sprechen, lesen und schreiben. Die Sprache der Halblinge ist zwar nicht geheim, doch wird sie ungern mit anderen geteilt. Sie schreiben sehr wenig, daher gibt keine umfangreiche Literatur. Die mündliche Überlieferung ist bei ihnen hingegen weit verbreitet. Fast alle Halblinge bedienen sich der Gemeinsprache, um sich mit den Völkern zu unterhalten, in deren Ländern sie wohnen oder durch deren Länder sie reisen.",
    "parent": null,
    "sizes": [
      "small"
    ],
    "speed": 7.5
  },
  {
    "id": "srd51:leichtfuss-halbling",
    "slug": "leichtfuss-halbling",
    "source": "srd51",
    "edition": "2014",
    "name": "Leichtfuß-Halbling",
    "abilityScoreIncrease": {
      "fixed": {
        "charisma": 1
      },
      "choice": null
    },
    "description": "Als Leichtfuß-Halbling kannst du dich mühelos verstecken und sogar andere Personen als Deckung verwenden. Du neigst dazu, umgänglich zu sein und gut mit anderen auszukommen.\n\nLeichtfüße sind anfälliger für Fernweh als andere Halblinge und leben oft zusammen mit anderen Völkern oder pflegen einen nomadischen Lebensstil.",
    "parent": "Halbling",
    "sizes": [],
    "speed": null
  },
  {
    "id": "srd51:mensch",
    "slug": "mensch",
    "source": "srd51",
    "edition": "2014",
    "name": "Mensch",
    "abilityScoreIncrease": {
      "fixed": {
        "strength": 1,
        "dexterity": 1,
        "constitution": 1,
        "intelligence": 1,
        "wisdom": 1,
        "charisma": 1
      },
      "choice": null
    },
    "description": "Es ist schwer, allgemeine Aussagen über Menschen zu treffen, aber dein Menschencharakter besitzt folgende Merkmale.\n\n**Alter:** Menschen erreichen das Erwachsenenalter mit 16 bis 20 Jahren und leben weniger als ein Jahrhundert.\n\n**Bewegungsrate:** Deine Grundbewegungsrate beträgt neun Meter.\n\n**Gesinnung:** Menschen neigen nicht zu einer bestimmten Gesinnung. Unter ihnen finden sich die Besten und die Schlimmsten.\n\n**Größe:** Körperbau und Wuchs der Menschen schwanken stark, sie werden von kaum 1,5 bis weit über 1,8 Meter groß. Unabhängig davon, wo du in dieser Spanne angesiedelt bist, ist deine Größenkategorie mittelgroß.\n\n**Sprachen:** Du kannst sowohl die Gemeinsprache als auch eine zusätzliche Sprache deiner Wahl sprechen, lesen und schreiben. Typischerweise lernen Menschen die Sprachen der Völker, mit denen sie am meisten zu tun haben − sogar obskure Dialekte. Sie streuen beim Reden gern Wörter aus anderen Sprachen ein: orkische Flüche, elfische musikalische Ausdrücke, zwergische Militärbegriffe und dergleichen.",
    "parent": null,
    "sizes": [
      "medium"
    ],
    "speed": 9
  },
  {
    "id": "srd51:zwerg",
    "slug": "zwerg",
    "source": "srd51",
    "edition": "2014",
    "name": "Zwerg",
    "abilityScoreIncrease": {
      "fixed": {
        "constitution": 2
      },
      "choice": null
    },
    "description": "Dein Zwergencharakter besitzt eine Vielzahl angeborener Fähigkeiten, die Teil seiner zwergischen Abstammung sind.\n\n**Alter:** Zwerge werden im gleichen Tempo wie Menschen erwachsen, gelten jedoch als jung, bis sie 50 Jahre alt sind. Sie erreichen im Durchschnitt ein Alter von 350 Jahren.\n\n**Bewegungsrate:** Deine Grundbewegungsrate beträgt 7,5 Meter. Schwere Rüstung beeinträchtigt deine Bewegungsrate nicht.\n\n**Gesinnung:** Die meisten Zwerge sind rechtschaffen, da sie fest an die Vorteile einer gut durchstrukturierten Gesellschaft glauben. Sie neigen ferner zu einer guten Gesinnung mit starkem Sinn für Gerechtigkeit und der Überzeugung, dass eine gerechte Ordnung jedem zugutekommen sollte.\n\n**Größe:** Zwerge sind 1,2 bis 1,5 Meter groß und wiegen durchschnittlich 75 Kilogramm. Deine Größenkategorie ist mittelgroß.\n\n**Sprachen:** Du kannst sowohl die Gemeinsprache als auch Zwergisch sprechen, lesen und schreiben. Zwergisch ist voller harter Konsonanten und Kehllaute. Diese Merkmale finden sich auch im Akzent der Zwerge in anderen Sprachen wieder.",
    "parent": null,
    "sizes": [
      "medium"
    ],
    "speed": 7.5
  },
  {
    "id": "srd51:huegelzwerg",
    "slug": "huegelzwerg",
    "source": "srd51",
    "edition": "2014",
    "name": "Hügelzwerg",
    "abilityScoreIncrease": {
      "fixed": {
        "wisdom": 1
      },
      "choice": null
    },
    "description": "Als Hügelzwerg besitzt du scharfe Sinne, eine gute Intuition und bist sehr widerstandsfähig.",
    "parent": "Zwerg",
    "sizes": [],
    "speed": null
  },
  {
    "id": "srd51:drachenbluetiger",
    "slug": "drachenbluetiger",
    "source": "srd51",
    "edition": "2014",
    "name": "Drachenblütiger",
    "abilityScoreIncrease": {
      "fixed": {
        "strength": 2,
        "charisma": 1
      },
      "choice": null
    },
    "description": "Deine drakonische Herkunft manifestiert sich in einer Vielzahl von Merkmalen, die du mit anderen Drachenblütigen teilst.\n\n**Alter:** Junge Drachenblütige wachsen schnell.\n\nWenige Stunden nach dem Schlüpfen können sie bereits laufen, mit drei Jahren sehen sie aus wie ein zehnjähriges menschliches Kind, und sie gelten mit etwa 15 als erwachsen. Sie werden um die 80 Jahre alt.\n\n**Bewegungsrate:** Deine Grundbewegungsrate beträgt neun Meter.\n\n**Gesinnung:** Drachenblütige neigen zu Extremen und treffen im kosmischen Krieg zwischen Gut und Böse eine bewusste Wahl für die eine oder andere Seite. Die meisten Drachenblütigen sind gut, aber jene, die sich auf die Seite des Bösen stellen, können schreckliche Übeltäter sein.\n\n**Größe:** Drachenblütige sind mit ihren über 1,8 Metern und etwa 125 Kilogramm weit größer und schwerer als Menschen. Deine Größenkategorie ist mittelgroß.\n\n**Drakonische Abstammung**\n\n| Drache | Schadensart | Odemwaffe |\n| --- | --- | --- |\n| Blau | Blitz | 1,5 m x 9 m, Linie (Ges.-RW) |\n| Bronze | Blitz | 1,5 m x 9 m, Linie (Ges.-RW) |\n| Gold | Feuer | 4,5 m, Kegel (Ges.-RW) |\n| Grün | Gift | 4,5 m, Kegel (Kon.-RW) |\n| Kupfer | Säure | 1,5 m x 9 m, Linie (Ges.-RW) |\n| Messing | Feuer | 1,5 m x 9 m, Linie (Ges.-RW) |\n| Rot | Feuer | 4,5 m, Kegel (Ges.-RW) |\n| Schwarz | Säure | 1,5 m x 9 m, Linie (Ges.-RW) |\n| Silber | Kälte | 4,5 m, Kegel (Kon.-RW) |\n| Weiß | Kälte | 4,5 m, Kegel (Kon.-RW) |\n\n**Sprachen:** Du kannst sowohl Drakonisch als auch die Gemeinsprache sprechen, lesen und schreiben. Drakonisch gilt als eine der ältesten Sprachen und wird oft beim Studium der Magie verwendet.\n\nDie Sprache klingt für die meisten anderen Kreaturen harsch, da sie zahlreiche harte Konsonanten und Zischlaute enthält.",
    "parent": null,
    "sizes": [
      "medium"
    ],
    "speed": 9
  },
  {
    "id": "srd51:gnom",
    "slug": "gnom",
    "source": "srd51",
    "edition": "2014",
    "name": "Gnom",
    "abilityScoreIncrease": {
      "fixed": {
        "intelligence": 2
      },
      "choice": null
    },
    "description": "Dein Gnomencharakter hat bestimmte Merkmale mit allen anderen Gnomen gemein.\n\n**Alter:** Gnome entwickeln sich ebenso schnell wie Menschen und erreichen mit etwa 40 Jahren das Erwachsenenalter. Sie können 350 bis fast 500 Jahre alt werden.\n\n**Bewegungsrate:** Deine Grundbewegungsrate beträgt 7,5 Meter.\n\n**Gesinnung:** Gnome sind meist guter Gesinnung. Jene, die eher zu rechtschaffen tendieren, werden Weise, Ingenieure, Forscher, Gelehrte, Ermittler oder Erfinder. Diejenigen, die zum Chaos neigen, leben oft als Minnesänger, Gauner, Wanderer oder fantasievolle Juweliere. Gnome sind gutherzig, und selbst die Gauner unter ihnen verhalten sich eher verspielt als bösartig.\n\n**Größe:** Gnome sind zwischen 90 Zentimeter und 1,2 Meter groß und wiegen um die 20 Kilogramm. Deine Größenkategorie ist klein.\n\n**Sprachen:** Du kannst sowohl die Gemeinsprache als auch Gnomisch sprechen, lesen und schreiben. Die gnomische Sprache bedient sich der zwergischen Schrift und ist bekannt für ihre technischen Abhandlungen und Wissenskataloge über die Natur.",
    "parent": null,
    "sizes": [
      "small"
    ],
    "speed": 7.5
  },
  {
    "id": "srd51:felsengnom",
    "slug": "felsengnom",
    "source": "srd51",
    "edition": "2014",
    "name": "Felsengnom",
    "abilityScoreIncrease": {
      "fixed": {
        "constitution": 1
      },
      "choice": null
    },
    "description": "Als Felsengnom besitzt du einen natürlichen Einfallsreichtum und eine Zähigkeit, die die anderer Gnome übertrifft.",
    "parent": "Gnom",
    "sizes": [],
    "speed": null
  },
  {
    "id": "srd51:halbelf",
    "slug": "halbelf",
    "source": "srd51",
    "edition": "2014",
    "name": "Halbelf",
    "abilityScoreIncrease": {
      "fixed": {
        "charisma": 2
      },
      "choice": {
        "count": 2,
        "amount": 1
      }
    },
    "description": "Dein Halbelfencharakter hat einige Merkmale mit Elfen gemein, während andere für dieses Volk einzigartig sind.\n\n**Alter:** Halbelfen entwickeln sich etwa ebenso schnell wie Menschen und erreichen das Erwachsenenalter mit rund 20 Jahren. Allerdings leben sie viel länger als Menschen und werden oft älter als 180 Jahre.\n\n**Bewegungsrate:** Deine Grundbewegungsrate beträgt neun Meter.\n\n**Gesinnung:** Halbelfen besitzen die chaotische Neigung ihrer elfischen Vorfahren. Sie schätzen sowohl die persönliche Freiheit als auch den kreativen Ausdruck, hegen keine Sympathie für Anführer und legen keinen Wert auf Gefolgsleute.\n\nOft scheren sie sich nicht um Regeln, missachten die Ansprüche anderer und erweisen sich zuweilen als unzuverlässig oder zumindest unberechenbar.\n\n**Größe:** Halbelfen sind mit ihren 1,5 bis 1,8 Metern ungefähr so groß wie Menschen. Deine Größenkategorie ist mittelgroß.\n\n**Sprachen:** Du kannst sowohl Elfisch und die Gemeinsprache als auch eine zusätzliche Sprache deiner Wahl sprechen, lesen und schreiben.",
    "parent": null,
    "sizes": [
      "medium"
    ],
    "speed": 9
  },
  {
    "id": "srd51:halbork",
    "slug": "halbork",
    "source": "srd51",
    "edition": "2014",
    "name": "Halbork",
    "abilityScoreIncrease": {
      "fixed": {
        "strength": 2,
        "constitution": 1
      },
      "choice": null
    },
    "description": "Dein Halborkcharakter besitzt bestimmte Merkmale, die er seiner orkischen Herkunft verdankt.\n\n**Alter:** Halborks entwickeln sich etwas schneller als Menschen und erreichen das Erwachsenenalter mit etwa 14 Jahren. Sie altern merklich schneller und werden selten älter als 75 Jahre.\n\n**Bewegungsrate:** Deine Grundbewegungsrate beträgt neun Meter.\n\n**Gesinnung:** Halborks neigen wie ihre orkischen Vorfahren zum Chaos und fühlen sich nicht besonders zum Guten hingezogen. Jene, die unter Orks aufgewachsen und gewillt sind, unter ihnen zu leben, sind meist böse.\n\n**Größe:** Halborks sind etwas größer und stämmiger als Menschen und werden 1,5 bis weit über 1,8 Meter groß. Deine Größenkategorie ist mittelgroß.\n\n**Sprachen:** Du kannst sowohl die Gemeinsprache als auch Orkisch sprechen, lesen und schreiben.\n\nOrkisch ist eine harsche, kratzig klingende Sprache mit harten Konsonanten. Sie besitzt keine eigene Schrift, sondern verwendet zwergische Zeichen.",
    "parent": null,
    "sizes": [
      "medium"
    ],
    "speed": 9
  },
  {
    "id": "srd51:tiefling",
    "slug": "tiefling",
    "source": "srd51",
    "edition": "2014",
    "name": "Tiefling",
    "abilityScoreIncrease": {
      "fixed": {
        "intelligence": 1,
        "charisma": 2
      },
      "choice": null
    },
    "description": "Tieflinge teilen sich aufgrund ihrer infernalischen Abstammung bestimmte Volksmerkmale.\n\n**Alter:** Tieflinge werden etwa ebenso schnell wie Menschen erwachsen, leben jedoch einige Jahre länger.\n\n**Bewegungsrate:** Deine Grundbewegungsrate beträgt neun Meter.\n\n**Gesinnung:** Tieflinge mögen keine angeborene Neigung zum Bösen besitzen, werden allerdings oftmals böse. Ob böse oder nicht, haben sie dank ihrer unabhängigen Natur häufig eine chaotische Gesinnung.\n\n**Größe:** Tieflinge haben in etwa dieselbe Größe und einen ähnlichen Körperbau wie Menschen.\n\nDeine Größenkategorie ist mittelgroß.\n\n**Sprachen:** Du kannst sowohl die Gemeinsprache als auch Infernalisch sprechen, lesen und schreiben.",
    "parent": null,
    "sizes": [
      "medium"
    ],
    "speed": 9
  }
];
