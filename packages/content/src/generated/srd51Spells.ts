// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.
import type { Spell } from '@dnd/domain';

export const SRD51_SPELLS: readonly Spell[] = [
  {
    "id": "2014:ablenkung",
    "slug": "ablenkung",
    "source": "srd51",
    "edition": "2014",
    "name": "Ablenkung",
    "school": "illusion",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": false,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du wirst unsichtbar und gleichzeitig erscheint ein illusionärer Doppelgänger von dir an deinem Standort. Der Doppelgänger bleibt für die Wirkungsdauer bestehen, die Unsichtbarkeit endet jedoch, wenn du angreifst oder einen Zauber wirkst.\n\nDu kannst deine Aktion verwenden, um deinen illusionären Doppelgänger bis zu deiner doppelten Bewegungsrate zu bewegen und ihn gestikulieren, sprechen und auf eine beliebige Art handeln zu lassen.\n\nDu kannst durch seine Augen sehen und durch seine Ohren hören, als befändest du dich am selben Ort. In jedem deiner Züge kannst du als Bonusaktion von den Sinnen des Doppelgängers zu deinen eigenen wechseln, oder wieder zurück. Während du seine Sinne benutzt, bist du in deiner eigenen Umgebung blind und taub.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "duration": {
            "concentration": true,
            "rounds": null
          },
          "changes": [],
          "condition": "invisible"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:alarm",
    "slug": "alarm",
    "source": "srd51",
    "edition": "2014",
    "name": "Alarm",
    "school": "abjuration",
    "level": 1,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine kleine Glocke und ein Stück feiner Silberdraht"
    },
    "duration": "8 Stunden",
    "description": "Du erschaffst einen Alarm gegen unerwünschtes Eindringen. Wähle eine Tür, ein Fenster oder einen Bereich in Reichweite, der nicht größer als ein Würfel von sechs Metern Kantenlänge sein darf.\n\nBis der Zauber endet, warnt dich ein Alarm, wenn eine mindestens winzige Kreatur den geschützten Bereich berührt oder in ihn eindringt. Wenn du den Zauber wirkst, kannst du Kreaturen bestimmen, die den Alarm nicht auslösen. Du legst zudem fest, ob der Alarm mental oder hörbar ist.\n\nEin mentaler Alarm macht sich als Klingeln in deinem Kopf bemerkbar, wenn du dich im Abstand von bis zu 1,6 Kilometern vom geschützten Bereich befindest. Er weckt dich auch aus dem Schlaf.\n\nEin hörbarer Alarm erzeugt im Abstand von bis zu 18 Metern zehn Sekunden lang das Geräusch einer Handglocke.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:ansteckung",
    "slug": "ansteckung",
    "source": "srd51",
    "edition": "2014",
    "name": "Ansteckung",
    "school": "necromancy",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "7 Tage",
    "description": "Deine Berührung verursacht Krankheiten. Führe einen Nahkampf-Zauberangriff gegen eine Kreatur innerhalb deiner Reichweite aus. Bei einem Treffer verursachst du bei der Kreatur eine der unten beschriebenen Krankheiten deiner Wahl.\n\nAm Ende jedes seiner Züge muss das Ziel einen Konstitutionsrettungswurf ausführen. Nach drei gescheiterten Rettungswürfen hält die Krankheit für die Wirkungsdauer an und die Kreatur führt keine Rettungswürfe mehr aus. Nach drei erfolgreichen Rettungswürfen erholt sich die Kreatur von der Krankheit und der Zauber endet.\n\nDa dieser Zauber beim Ziel eine natürliche Krankheit verursacht, sind alle Effekte wirksam, die Krankheiten heilen oder anderweitig lindern.\n\n**Blendende Krankheit:** Schmerz packt den Verstand der Kreatur und ihre Augen werden milchig weiß. Sie ist bei Attributs- und Rettungswürfen auf Weisheit im Nachteil und ist blind.\n\n**Fleischfäule:** Das Fleisch der Kreatur verwest.\n\nSie ist bei Charismawürfen im Nachteil und anfällig für sämtlichen Schaden.\n\n**Gedankenfeuer:** Der Verstand der Kreatur wird fieberhaft. Sie ist bei Attributs- und Rettungswürfen auf Intelligenz im Nachteil und verhält sich im Kampf, als ob sie unter dem Einfluss des Zaubers Verwirrung stünde.\n\n**Krampfanfall:** Die Kreatur wird von Krampfanfällen überwältigt. Sie ist bei Attributs-, Rettungs- und Angriffswürfen auf Geschicklichkeit im Nachteil.\n\n**Schleimiges Verderben:** Die Kreatur beginnt unkontrolliert zu bluten. Sie ist bei Attributs- und Rettungswürfen auf Konstitution im Nachteil.\n\nAußerdem wird die Kreatur, wenn sie Schaden erleidet, bis zum Ende ihres nächsten Zugs betäubt.\n\n**Schmutzfieber:** Ein rasendes Fieber erfasst den Körper der Kreatur. Sie ist bei Attributs-, Rettungs- und Angriffswürfen auf Stärke im Nachteil.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:antimagisches-feld",
    "slug": "antimagisches-feld",
    "source": "srd51",
    "edition": "2014",
    "name": "Antimagisches Feld",
    "school": "abjuration",
    "level": 8,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst (Sphäre mit 3 m Radius)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Eisenpulver oder Eisenspäne"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Eine unsichtbare Sphäre aus Antimagie mit einem Radius von 3 Metern umgibt dich. Dieser Bereich ist von der magischen Energie abgeschnitten, die das Multiversum erfüllt. Innerhalb der Sphäre können keine Zauber gewirkt werden, beschworene Kreaturen verschwinden und magische Gegenstände werden zu gewöhnlichen. Bis der Zauber endet, bewegt sich die Sphäre mit dir im Zentrum fort.\n\nZauber und andere magische Effekte (außer solche durch Artefakte oder Gottheiten) werden von der Sphäre unterdrückt, die für sie undurchdringlich ist. Ein Zauberplatz, der zum Wirken eines unterdrückten Zaubers verwendet wird, gilt als verbraucht. Solange ein Effekt unterdrückt wird, wirkt er nicht, doch die Zeit, in der er unterdrückt wird, wird von seiner Dauer abgezogen.\n\n**Gezielte Effekte:** Zauber und andere magische Effekte wie magisches Geschoss und Person bezaubern, die auf eine Kreatur oder einen Gegenstand in der Sphäre abzielen, haben keinen Effekt.\n\n**Magische Flächeneffekte:** Der Flächeneffekt eines anderen Zaubers oder magischen Effekts wie eines Feuerballs kann nicht in die Sphäre eindringen.\n\nWenn die Sphäre einen magischen Flächeneffekt überschneidet, wird der Bereich in der Sphäre unterdrückt. Beispiel: Die Flammen einer Feuerwand werden innerhalb der Sphäre unterdrückt, sodass bei ausreichender Überschneidung eine Lücke in der Wand entsteht.\n\n**Zauber:** Alle aktiven Zauber oder anderen magischen Effekte, die eine Kreatur oder einen Gegenstand in der Sphäre beeinflussen, werden unterdrückt, solange sich die Kreatur oder der Gegenstand darin befinden.\n\n**Magische Gegenstände:** Die Eigenschaften und Kräfte magischer Gegenstände werden in der Sphäre unterdrückt. Beispiel: Ein Langschwert +1 ist in der Sphäre ein nichtmagisches Langschwert.\n\nDie Eigenschaften und Kräfte magischer Waffen werden unterdrückt, wenn sie gegen ein Ziel in der Sphäre gerichtet oder von einem Angreifer in der Sphäre geführt werden. Verlässt eine magische Waffe oder ein magisches Geschoss die Sphäre vollständig (beispielsweise, wenn du mit einem magischen Pfeil oder einem magischen Speer ein Ziel außerhalb der Sphäre anvisierst), wird die Magie des Gegenstands nicht mehr unterdrückt, sobald er die Sphäre verlässt.\n\n**Magisches Reisen:** Teleportation und Ebenenreisen funktionieren in der Sphäre nicht. Dabei spielt es keine Rolle, ob die Sphäre der Zielort oder der Startpunkt der magischen Reise darstellt. Ein Portal zu einem anderen Ort, einer anderen Welt oder einer anderen Existenzebene, sowie Öffnungen in den extradimensionalen Raum, wie beispielsweise durch den Zauber Seiltrick, schließen sich vorübergehend in der Sphäre.\n\n**Kreaturen und Objekte:** Kreaturen oder Gegenstände, die mit Magie beschworen oder erschaffen wurden, existieren in der Sphäre vorübergehend nicht mehr. Kreaturen erscheinen sofort wieder, sobald der Bereich, in dem sie sich zuletzt befanden, nicht mehr innerhalb der Sphäre liegt.\n\n**Magie bannen:** Zauber und magische Effekte wie Magie bannen haben keine Auswirkungen auf die Sphäre. Ebenso heben sich Sphären nicht gegenseitig auf, die von verschiedenen Antimagischen Feldern erschaffen wurden.",
    "higherLevels": null,
    "classes": [
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:antipathie-sympathie",
    "slug": "antipathie-sympathie",
    "source": "srd51",
    "edition": "2014",
    "name": "Antipathie/Sympathie",
    "school": "enchantment",
    "level": 8,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Stunde",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "entweder ein mit Essig getränkter Brocken Alaun für den Effekt Antipathie oder ein Tropfen Honig für den Effekt Sympathie"
    },
    "duration": "10 Tage",
    "description": "Dieser Zauber zieht Kreaturen deiner Wahl an oder wehrt sie ab. Wähle als Ziel einen Gegenstand oder eine Kreatur in Reichweite, der oder die höchstens riesig sein darf, oder einen Bereich, der nicht größer als ein Würfel mit 60 Metern Kantenlänge ist.\n\nBestimme dann eine Art von intelligenter Kreatur, wie rote Drachen, Goblins oder Vampire. Du erfüllst das Ziel mit einer Aura, die die gewählten Kreaturen für die Wirkungsdauer entweder anzieht oder abwehrt. Wähle Antipathie oder Sympathie für den Effekt der Aura.\n\n**Antipathie:** Die Verzauberung bewirkt, dass Kreaturen der von dir bestimmten Art den starken Drang verspüren, den Bereich zu verlassen und das Ziel zu meiden. Wenn eine derartige Kreatur das Ziel sehen kann oder sich ihm auf 18 Meter nähert, muss die Kreatur einen Weisheitsrettungswurf bestehen, oder sie wird verängstigt. Die Kreatur bleibt verängstigt, während sie das Ziel sehen kann oder sich im Abstand von bis zu 18 Metern von ihm befindet. Solange sie verängstigt ist, muss die Kreatur ihre Bewegungsrate verwenden, um sich zum nächsten sicheren Ort zu begeben, an dem sie das Ziel nicht sehen kann. Wenn die Kreatur mehr als 18 Meter vom Ziel entfernt ist und es nicht sehen kann, ist sie nicht mehr verängstigt. Sie erhält den Zustand jedoch erneut, wenn sie das Ziel wieder sehen kann oder sich ihm auf 18 Meter nähert.\n\n**Sympathie:** Die Verzauberung bewirkt, dass Kreaturen der von dir bestimmten Art den starken Drang verspüren, sich dem Ziel zu nähern, während sie sich 18 Meter davon entfernt befinden oder es sehen können. Wenn eine derartige Kreatur das Ziel sehen kann oder sich ihm auf 18 Meter nähert, muss die Kreatur einen Weisheitsrettungswurf bestehen, oder ihre Bewegungsrate in jedem ihrer Züge verwenden, um den Bereich zu betreten oder sich in Reichweite des Ziels zu begeben. Wenn die Kreatur dies getan hat, kann sie sich nicht willentlich vom Ziel entfernen.\n\nWenn das Ziel eine beeinflusste Kreatur verletzt oder ihr anderweitig schadet, kann diese einen Weisheitsrettungswurf ausführen, um den Effekt wie unten beschrieben zu beenden.\n\n**Den Effekt beenden:** Beendet eine betroffene Kreatur ihren Zug mehr als 18 Meter vom Ziel entfernt oder kann es nicht sehen, führt die Kreatur einen Weisheitsrettungswurf aus. Bei einem erfolgreichen Rettungswurf ist die Kreatur nicht länger vom Effekt des Ziels betroffen und erkennt, dass das Gefühl der Anziehung oder Abneigung magischer Natur ist. Außerdem darf eine Kreatur, während sie von dem Zauber betroffen ist, alle 24 Stunden einen weiteren Weisheitsrettungswurf ausführen.\n\nBei einem erfolgreichen Rettungswurf ist die Kreatur eine Minute lang gegen diesen Effekt immun. Danach kann er wieder in Kraft treten.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:arkane-hand",
    "slug": "arkane-hand",
    "source": "srd51",
    "edition": "2014",
    "name": "Arkane Hand",
    "school": "evocation",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Eierschale und ein Handschuh aus Schlangenleder"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du erschaffst eine große Hand aus schimmernder, durchsichtiger Energie in einem freien Bereich in Reichweite, den du sehen kannst. Die Hand bleibt für die Wirkungsdauer des Zaubers bestehen.\n\nSie bewegt sich auf deinen Befehl und ahmt die Bewegungen deiner eigenen Hand nach.\n\nDie Hand ist ein Gegenstand mit einer RK von 20. Ihre Trefferpunkte entsprechen deinem Trefferpunktemaximum. Wenn ihre Trefferpunkte auf 0 sinken, endet der Zauber. Sie besitzt eine Stärke von 26 (+8) und eine Geschicklichkeit von 10 (+0). Der Bereich der Hand gilt nicht als besetzt.\n\nNach dem Wirken des Zaubers und als Bonusaktion in deinen darauffolgenden Zügen kannst du die Hand bis zu 18 Meter weit bewegen und einen der folgenden Effekte auslösen.\n\n**Blockierende Hand:** Die Hand platziert sich zwischen dir und einer Kreatur deiner Wahl, bis du der Hand einen anderen Befehl erteilst. Die Hand bewegt sich, um diese Position beizubehalten, und gewährt dir Teildeckung gegen das Ziel. Das Ziel kann sich nicht durch den Bereich der Hand bewegen, wenn sein Stärkewert kleiner oder gleich dem Stärkewert der Hand ist. Ist sein Stärkewert größer als der Stärkewert der Hand, kann sich das Ziel durch den Bereich der Hand auf dich zubewegen. Der Bereich gilt jedoch für das Ziel als schwieriges Gelände.\n\n**Geballte Faust:** Die Hand schlägt eine Kreatur oder einen Gegenstand im Abstand von bis zu 1,5 Metern von ihr. Führe einen Nahkampf-Zauberangriff für die Hand mit deinen Spielwerten aus. Bei einem Treffer erleidet das Ziel 4W8 Energieschaden.\n\n**Greifende Hand:** Die Hand versucht, eine höchstens riesige Kreatur im Abstand von bis zu 1,5 Metern von ihr zu packen. Verwende den Stärkewert der Hand für den Ringenwurf. Ist das Ziel höchstens mittelgroß, bist du beim Wurf im Vorteil. Während die Hand das Ziel gepackt hat, kannst du eine Bonusaktion verwenden, damit die Hand es zerquetscht. Dabei erleidet das Ziel Wuchtschaden in Höhe von 2W6 + deinem Zauberwirken-Attributsmodifikator.\n\n**Kraftvolle Hand:** Die Hand versucht, eine Kreatur in 1,5 Metern Entfernung in eine Richtung deiner Wahl zu schieben. Führe einen Stärkewurf für die Hand aus, der mit dem Stärkewurf (Athletik) des Ziels verglichen wird. Ist das Ziel höchstens mittelgroß, bist du beim Wurf im Vorteil. Bei einem Erfolg schiebt die Hand das Ziel bis zu 1,5 Meter + (1,5 Meter mal deinem Zauberwirken-Attributsmodifikator). Die Hand bewegt sich mit dem Ziel, um im Abstand von bis zu 1,5 Metern von ihm zu bleiben.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades oder höher nutzt, erhöht sich für jeden Grad über dem 5. der Schaden der geballten Faust um 2W8 und der Schaden der greifenden Hand um 2W6.",
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:arkane-spiegelung",
    "slug": "arkane-spiegelung",
    "source": "srd51",
    "edition": "2014",
    "name": "Arkane Spiegelung",
    "school": "illusion",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "10 Minuten",
    "range": "Sicht",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "10 Tage",
    "description": "Du lässt Gelände in einem Bereich von 1,6 Quadratkilometern wie eine andere Art von Gelände aussehen, riechen und sich sogar anfühlen. Die allgemeine Form des Geländes bleibt jedoch gleich. Weite Felder oder eine Straße können somit wie ein Sumpf, ein Hügel, eine Erdspalte oder anderes schwieriges oder unpassierbares Gelände erscheinen. Ein Tümpel kann wie eine grüne Wiese wirken, ein Abhang wie ein sanftes Gefälle oder ein mit Felsen übersäter Graben wie eine breite, flache Straße.\n\nGleichermaßen kannst du das Aussehen von Gebäuden ändern oder sie dort platzieren, wo es keine gibt. Der Zauber kann keine Kreaturen verändern, verbergen oder hinzufügen.\n\nDie Illusion umfasst hörbare, visuelle, berührbare und olfaktorische Elemente, so dass sie sicheres Gelände in schwieriges verwandeln kann (und andersherum) oder anderweitig die Bewegung durch das Gebiet beeinflusst. Jedes Stück illusionäres Gelände (wie ein Fels oder ein Zweig), das aus dem Bereich des Zaubers entfernt wird, verschwindet sofort.\n\nKreaturen mit wahrem Blick können die Illusion durchschauen und sehen das wahre Gelände.\n\nAlle anderen Elemente der Illusion bleiben jedoch bestehen. Selbst wenn sich die Kreatur also der Illusion bewusst ist, kann sie dennoch physisch mit ihr interagieren.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:arkanes-auge",
    "slug": "arkanes-auge",
    "source": "srd51",
    "edition": "2014",
    "name": "Arkanes Auge",
    "school": "divination",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "etwas Fledermausfell"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du erschaffst ein unsichtbares, magisches Auge in Reichweite, das für die Wirkungsdauer in der Luft schwebt.\n\nDu erhältst mental visuelle Informationen von dem Auge, das über normale Sicht und Dunkelsicht bis zu neun Metern verfügt. Das Auge kann in alle Richtungen blicken.\n\nDu kannst als Aktion das Auge bis zu neun Meter in jede Richtung bewegen. Es kann sich beliebig weit von dir entfernen, aber keine andere Existenzebene betreten. Eine solide Barriere blockiert die Bewegung des Auges. Es kann jedoch Öffnungen mit 2,5 Zentimetern Durchmesser passieren.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:arkanes-schloss",
    "slug": "arkanes-schloss",
    "source": "srd51",
    "edition": "2014",
    "name": "Arkanes Schloss",
    "school": "abjuration",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Goldstaub im Wert von mindestens 25 GM, den der Zauber verbraucht"
    },
    "duration": "Bis der Zauber gebannt wird",
    "description": "Wenn du eine Tür, ein Fenster oder Tor, eine Truhe oder einen anderen Eingang berührst, der geschlossen ist, wird er für die Wirkungsdauer verschlossen. Du und alle Kreaturen, die du beim Wirken des Zaubers bestimmst, könnt das Objekt normal öffnen. Du kannst auch ein Kennwort festlegen, das diesen Zauber eine Minute lang innerhalb eines Radius von 1,5 Metern unterdrückt. Der Durchgang ist nicht passierbar, bis der Zauber gebannt oder unterdrückt wird. Wird Klopfen auf das Objekt gewirkt, so wird Arkanes Schloss zehn Minuten lang unterdrückt.\n\nUnter diesem Zauber ist das Objekt schwieriger aufzubrechen oder aufzuzwingen. Der SG ist entsprechend um 10 erhöht.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:arkanes-schwert",
    "slug": "arkanes-schwert",
    "source": "srd51",
    "edition": "2014",
    "name": "Arkanes Schwert",
    "school": "evocation",
    "level": 7,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Miniatur eines Platinschwerts mit einem Griff und Knauf aus Kupfer und Zink im Wert von 250 GM"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du erschaffst eine schwertförmige Ebene aus Energie, die in Reichweite schwebt. Sie bleibt für die Wirkungsdauer bestehen.\n\nWenn das Schwert erscheint, kannst du einen Nahkampf-Zauberangriff gegen ein Ziel deiner Wahl im Abstand von bis zu 1,5 Metern vom Schwert ausführen. Bei einem Treffer erleidet das Ziel 3W10 Energieschaden. Bis der Zauber endet, kannst du in jedem deiner Züge eine Bonusaktion verwenden, um das Schwert bis zu sechs Meter zu einem Bereich zu bewegen, den du sehen kannst. Du kannst dann diesen Angriff gegen dasselbe oder ein anderes Ziel wiederholen.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:astrale-projektion",
    "slug": "astrale-projektion",
    "source": "srd51",
    "edition": "2014",
    "name": "Astrale Projektion",
    "school": "necromancy",
    "level": 9,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Stunde",
    "range": "3 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "für jede mit diesem Zauber beeinflusste Kreatur benötigst du einen Hyazinth im Wert von mindestens 1.000 GM und einen kunstvoll gravierten Silberbarren im Wert von mindestens 100 GM, die der Zauber verbraucht"
    },
    "duration": "Besonders",
    "description": "Durch diesen Zauber projiziert du und bis zu acht bereitwillige Kreaturen in Reichweite den jeweiligen Astralkörper auf die Astralebene. Der Zauber schlägt fehl und das Wirken ist vergeudet, wenn du dich bereits auf dieser Ebene befindest. Dabei lässt du deinen physischen Körper bewusstlos und in einem scheintoten Zustand zurück. Er benötigt weder Nahrung noch Luft und altert nicht.\n\nDein Astralkörper ähnelt deiner sterblichen Form in fast jeder Hinsicht und hat auch deren Spielwerte und deine Habseligkeiten. Der Hauptunterschied ist eine Silberschnur, die zwischen deinen Schulterblättern entspringt und nach 30 Zentimetern unsichtbar wird. Diese Schnur ist deine Verbindung zu deinem materiellen Körper. Solange die Schnur intakt bleibt, findest du den Weg nach Hause. Wird die Schnur durchtrennt − was nur geschieht, wenn ein Effekt dies explizit erwähnt − werden deine Seele und dein Körper getrennt, was dich sofort tötet.\n\nDeine Astralform kann sich frei durch die Astralebene bewegen und dort durch Portale gehen, die zu einer beliebigen anderen Ebene führen.\n\nWenn du eine neue Ebene betrittst oder zu der Ebene zurückkehrst, auf der du dich beim Wirken des Zaubers befunden hast, werden dein Körper und deine Habseligkeiten an der Silberschnur entlang transportiert, so dass du dich beim Betreten der neuen Ebene wieder in deinem Körper befindest.\n\nEine Astralform stellt eine eigenständige Inkarnation dar. Jeglicher Schaden und andere Effekte auf deine Astralform haben keinen Effekt auf deinen physischen Körper und bleiben auch nicht bestehen, wenn du in ihn zurückkehrst.\n\nDer Zauber endet für dich und deine Gefährten, wenn du ihn als Aktion aufhebst. Wenn der Zauber endet, kehrt die betroffene Kreatur in ihren Körper zurück und wacht auf.\n\nDer Zauber kann auch für dich oder einen deiner Gefährten frühzeitig enden. Ein erfolgreiches Magie bannen gegen einen Astralkörper oder physischen Körper beendet den Zauber für diese Kreatur. Wenn die Trefferpunkte des Körpers oder der Astralform einer Kreatur auf 0 fallen, endet der Zauber für diese Kreatur. Wenn der Zauber endet und die Silberschnur intakt ist, zieht sie die Astralform der Kreatur zurück in ihren Körper und beendet den scheintoten Zustand.\n\nWenn du vorzeitig zu deinem Körper zurückkehrst, bleiben deine Gefährten in ihrer Astralform und müssen ihren eigenen Weg zurück zu ihren Körpern finden. Normalerweise geschieht das, indem ihre Trefferpunkte auf 0 sinken.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:aetherische-gestalten",
    "slug": "aetherische-gestalten",
    "source": "srd51",
    "edition": "2014",
    "name": "Ätherische Gestalten",
    "school": "transmutation",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Bis zu 8 Stunden",
    "description": "Du betrittst die Grenzregionen der Ätherebene − dort, wo sie sich mit deiner derzeitigen Ebene überschneidet. Du verbleibst während der Wirkungsdauer in der Äthergrenze, oder bis du den Zauber mit einer Aktion beendest. Währenddessen kannst du dich in jede Richtung bewegen. Wenn du dich nach oben oder unten bewegst, kostet jeder Meter einen zusätzlichen Meter an Bewegungsrate. Du kannst deine ursprüngliche Ebene sehen und hören. Sie ist jedoch monochrom und deine Sichtweite dort beträgt maximal 18 Meter.\n\nWährend du dich auf der Ätherebene befindest, kannst du nur Kreaturen beeinflussen oder von ihnen beeinflusst werden, die sich ebenfalls dort aufhalten. Kreaturen, die sich nicht auf der Ätherebene befinden, können dich nicht wahrnehmen oder mit dir interagieren, es sei denn, eine besondere Fähigkeit oder Magie erlaubt es ihnen.\n\nDu ignorierst alle Gegenstände und Effekte, die sich nicht auf der Ätherebene befinden, und kannst dich somit durch Gegenstände bewegen, die du auf deiner ursprünglichen Ebene wahrnimmst.\n\nWenn der Zauber endet, kehrst du sofort an der Stelle auf deine Ausgangsebene zurück, an der du dich gerade befindest. Befindest du dich am selben Ort wie ein solider Gegenstand oder eine Kreatur, wirst du augenblicklich zur nächsten freien Stelle bewegt und erleidest Energieschaden in Höhe der doppelten Anzahl an Metern, die du bewegt wurdest.\n\nDieser Zauber hat keinen Effekt, wenn du dich beim Wirken bereits auf der Ätherebene oder einer Ebene befindest, die nicht an sie angrenzt (beispielsweise auf den Äußeren Ebenen).",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 8. Grades oder höher nutzt, kannst du für jeden Grad über dem 7. bis zu drei bereitwillige Kreaturen (inklusive dir selbst) auswählen. Die Kreaturen müssen sich im Abstand von bis zu drei Metern von dir befinden, wenn du diesen Zauber wirkst.",
    "classes": [
      "bard",
      "warlock",
      "cleric",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 3
          },
          "duration": {
            "concentration": false,
            "rounds": null,
            "endsOnRest": "longRest"
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:attribut-verbessern",
    "slug": "attribut-verbessern",
    "source": "srd51",
    "edition": "2014",
    "name": "Attribut verbessern",
    "school": "transmutation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Fell oder Feder eines Tiers"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du berührst eine Kreatur und verleihst ihr eine magische Verbesserung. Wähle einen der folgenden Effekte aus. Das Ziel erhält diesen Effekt, bis der Zauber endet.\n\n**Anmut der Katze:** Das Ziel ist bei Geschicklichkeitswürfen im Vorteil. Es erleidet zudem keinen Schaden bei Stürzen aus maximal sechs Metern, solange es nicht kampfunfähig ist.\n\n**Ausdauer des Bären:** Das Ziel ist bei Konstitutionswürfen im Vorteil. Es erhält zudem 2W6 temporäre Trefferpunkte, die verschwinden, wenn der Zauber endet.\n\n**Gerissenheit des Fuchses:** Das Ziel ist bei Intelligenzwürfen im Vorteil.\n\n**Pracht des Adlers:** Das Ziel ist bei Charismawürfen im Vorteil.\n\n**Stärke des Stiers:** Das Ziel ist bei Stärkewürfen im Vorteil und seine Traglast verdoppelt sich.\n\n**Weisheit der Eule:** Das Ziel ist bei Weisheitswürfen im Vorteil.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, kannst du für jeden Grad über dem 2. eine zusätzliche Kreatur als Ziel wählen.",
    "classes": [
      "bard",
      "druid",
      "cleric",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 1
          },
          "duration": {
            "concentration": true,
            "rounds": null
          },
          "changes": [],
          "variants": [
            {
              "name": "Anmut der Katze",
              "changes": [
                {
                  "kind": "rollMode",
                  "scope": {
                    "test": "abilityCheck",
                    "ability": "dexterity"
                  },
                  "mode": "advantage"
                }
              ]
            },
            {
              "name": "Ausdauer des Bären",
              "changes": [
                {
                  "kind": "rollMode",
                  "scope": {
                    "test": "abilityCheck",
                    "ability": "constitution"
                  },
                  "mode": "advantage"
                }
              ]
            },
            {
              "name": "Gerissenheit des Fuchses",
              "changes": [
                {
                  "kind": "rollMode",
                  "scope": {
                    "test": "abilityCheck",
                    "ability": "intelligence"
                  },
                  "mode": "advantage"
                }
              ]
            },
            {
              "name": "Pracht des Adlers",
              "changes": [
                {
                  "kind": "rollMode",
                  "scope": {
                    "test": "abilityCheck",
                    "ability": "charisma"
                  },
                  "mode": "advantage"
                }
              ]
            },
            {
              "name": "Stärke des Stiers",
              "changes": [
                {
                  "kind": "rollMode",
                  "scope": {
                    "test": "abilityCheck",
                    "ability": "strength"
                  },
                  "mode": "advantage"
                }
              ]
            },
            {
              "name": "Weisheit der Eule",
              "changes": [
                {
                  "kind": "rollMode",
                  "scope": {
                    "test": "abilityCheck",
                    "ability": "wisdom"
                  },
                  "mode": "advantage"
                }
              ]
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:auf-wasser-gehen",
    "slug": "auf-wasser-gehen",
    "source": "srd51",
    "edition": "2014",
    "name": "Auf Wasser gehen",
    "school": "transmutation",
    "level": 3,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Stück Kork"
    },
    "duration": "1 Stunde",
    "description": "Dieser Zauber verleiht die Fähigkeit, sich über flüssige Oberflächen zu bewegen, darunter Wasser, Säure, Schlamm, Schnee, Treibsand oder Lava, als handele es sich um ungefährlichen, festen Boden (Kreaturen, die sich über geschmolzene Lava bewegen, können jedoch trotzdem Hitzeschaden erleiden). Bis zu zehn bereitwillige Kreaturen in Reichweite, die du sehen kannst, erhalten für die Wirkungsdauer diese Fähigkeit.\n\nWählst du eine Kreatur als Ziel, die in einer Flüssigkeit untergetaucht ist, bringt der Zauber sie mit einer Geschwindigkeit von 18 Metern pro Runde an die Oberfläche.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric",
      "ranger",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 10,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:auferstehung",
    "slug": "auferstehung",
    "source": "srd51",
    "edition": "2014",
    "name": "Auferstehung",
    "school": "necromancy",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Stunde",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Diamant im Wert von mindestens 1.000 GM, den der Zauber verbraucht"
    },
    "duration": "Unmittelbar",
    "description": "Du berührst eine tote Kreatur. Ihr Tod darf maximal ein Jahrhundert zurückliegen und sie darf weder an Altersschwäche gestorben noch untot sein. Ist die Seele des Ziels frei und bereitwillig, wird es mit all seinen Trefferpunkten wieder zum Leben erweckt.\n\nDieser Zauber neutralisiert sämtliche Gifte und heilt gewöhnliche Krankheiten, unter denen das Ziel zum Zeitpunkt seines Todes litt. Er hebt jedoch keine magischen Krankheiten, Flüche oder ähnlichen Effekte auf. Werden diese nicht vor dem Wirken des Zaubers gebannt, wirken sie wieder, wenn das Ziel zum Leben erweckt wird.\n\nDieser Zauber schließt alle tödlichen Wunden und stellt sämtliche abgetrennten Gliedmaßen wieder her.\n\nVon den Toten aufzuerstehen ist eine Tortur.\n\nDas Ziel erhält einen Malus von −4 auf alle Angriffs-, Attributs- und Rettungswürfe. Nach jeder langen Rast wird der Malus um 1 reduziert, bis er verschwindet.\n\nWirkst du diesen Zauber, um eine Kreatur zum Leben zu erwecken, die seit mindestens einem Jahr tot ist, belastet dich das stark. Du kannst erst nach einer langen Rast wieder Zauber wirken und bist bis dahin bei sämtlichen Angriffs-, Attributs- und Rettungswürfen im Nachteil.",
    "higherLevels": null,
    "classes": [
      "bard",
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": [
            {
              "kind": "d20Bonus",
              "scope": {
                "test": "attackRoll"
              },
              "amount": -4
            },
            {
              "kind": "d20Bonus",
              "scope": {
                "test": "abilityCheck"
              },
              "amount": -4
            },
            {
              "kind": "d20Bonus",
              "scope": {
                "test": "savingThrow"
              },
              "amount": -4
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:aufloesung",
    "slug": "aufloesung",
    "source": "srd51",
    "edition": "2014",
    "name": "Auflösung",
    "school": "transmutation",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Magnetstein und eine Prise Staub"
    },
    "duration": "Unmittelbar",
    "description": "Ein dünner grüner Strahl schießt von deinem ausgestreckten Finger auf ein Ziel in Reichweite, das du sehen kannst. Dabei kann es sich um eine Kreatur, einen Gegenstand oder ein Gebilde aus magischer Energie handeln, wie die Wand durch den Zauber Energiewand.\n\nEine Kreatur, die zum Ziel dieses Zaubers wird, muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet das Ziel 10W6+40 Energieschaden. Werden durch diesen Schaden die Trefferpunkte des Ziels auf 0 verringert, wird es aufgelöst.\n\nEine aufgelöste Kreatur und ihre gesamte Ausrüstung (mit Ausnahme von magischen Gegenständen) zerfällt zu feinem, grauen Staub. Sie kann nur durch die Zauber Wahre Auferstehung oder Wunsch wiedererweckt werden.\n\nEin maximal großer nichtmagischer Gegenstand oder ein Gebilde aus magischer Energie wird von diesem Zauber automatisch aufgelöst. Handelt es sich bei dem Ziel um einen mindestens riesigen Gegenstand oder ein Gebilde aus magischer Energie, löst dieser Zauber einen Würfel mit drei Metern Kantenlänge davon auf. Ein magischer Gegenstand ist von diesem Zauber nicht betroffen.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 7. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 6. um 3W6.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:ausbessern",
    "slug": "ausbessern",
    "source": "srd51",
    "edition": "2014",
    "name": "Ausbessern",
    "school": "transmutation",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "zwei Magnetsteine"
    },
    "duration": "Unmittelbar",
    "description": "Dieser Zauber repariert eine Bruchstelle oder einen Riss in einem Gegenstand, den du berührst, beispielsweise ein zerbrochenes Kettenglied, einen in zwei Hälften zerbrochenen Schlüssel, einen zerrissenen Umhang oder einen leckenden Weinschlauch. Solange der Riss oder die Bruchstelle in keiner Abmessung größer als 30 Zentimeter ist, ist nicht mehr zu erkennen, dass der Gegenstand beschädigt war.\n\nDieser Zauber kann die physische Form eines magischen Gegenstands oder Konstrukts reparieren, jedoch nicht dessen Magie wiederherstellen.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "cleric",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:aeusserlichkeiten",
    "slug": "aeusserlichkeiten",
    "source": "srd51",
    "edition": "2014",
    "name": "Äußerlichkeiten",
    "school": "illusion",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "8 Stunden",
    "description": "Mit diesem Zauber kannst du das Aussehen einer beliebigen Anzahl an Kreaturen in Reichweite verändern, die du sehen kannst. Jedes gewählte Ziel erhält ein neues, illusionäres Erscheinungsbild. Ein unwilliges Ziel kann einen Charismarettungswurf ablegen. Bei einem Erfolg wird es nicht von diesem Effekt betroffen.\n\nDer Zauber verschleiert die physische Erscheinung sowie Kleidung, Rüstung, Waffen und Ausrüstung. Du kannst jede Kreatur 30 Zentimeter größer oder kleiner sowie dicker oder dünner erscheinen lassen. Den Körpertyp des Ziels kannst du nicht verändern. Du musst also eine Form mit der gleichen Grundanordnung von Gliedmaßen auswählen. Abgesehen davon sind Form und Ausmaß der Illusion dir überlassen. Der Zauber bleibt für die Wirkungsdauer bestehen oder bis du ihn als Aktion beendest.\n\nEiner genauen körperlichen Untersuchung halten die Veränderungen dieser Illusion nicht stand. Nutzt du diesen Zauber beispielsweise, um einer Kreatur einen Hut aufzusetzen, durchdringen Gegenstände diesen einfach. Will jemand den Hut berühren, fühlt er dort nichts außer den Haaren und den Kopf der Kreatur. Lässt der Zauber die Kreatur dünner erscheinen, würde eine nach ihr greifende Hand schon mit ihr kollidieren, wenn sie noch in der Luft zu sein scheint.\n\nEine Kreatur kann als Aktion ein Ziel untersuchen und einen Intelligenzwurf (Nachforschungen) gegen deinen Zauberrettungswurf-SG ausführen. Bei einem Erfolg weiß es, dass das Ziel verkleidet wurde.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:ausspaehung",
    "slug": "ausspaehung",
    "source": "srd51",
    "edition": "2014",
    "name": "Ausspähung",
    "school": "divination",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "10 Minuten",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Fokus im Wert von mindestens 1.000 GM, etwa eine Kristallkugel, ein Silberspiegel oder ein Brunnen mit Weihwasser"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du kannst eine bestimmte Kreatur deiner Wahl sehen und hören, die sich auf derselben Existenzebene wie du befindet. Das Ziel muss einen Weisheitsrettungswurf ausführen, der dadurch modifiziert wird, wie gut du das Ziel kennst und ob du einen Gegenstand hast, der dich mit ihm verbindet. Weiß das Ziel, dass du diesen Zauber wirkst, und will es beobachtet werden, kann es den Rettungswurf freiwillig scheitern lassen.\n\n| Wissen | Rettungswurf-Modifikator |\n| --- | --- |\n| Aus zweiter Hand (du hast von dem Ziel gehört) | +5 |\n| Aus erster Hand (du hast das Ziel getroffen) | +0 |\n| Vertraut (du kennst das Ziel gut) | −5 |\n\n| Verbindung | Rettungswurf-Modifikator |\n| --- | --- |\n| Abbild oder Porträt | −2 |\n| Eigentum oder Kleidungsstück | −4 |\n| Körperteil, Haarsträhne, Fingernagel oder dergleichen | −10 |\n\nBei einem erfolgreichen Rettungswurf ist das Ziel nicht betroffen und du kannst diesen Zauber erst nach 24 Stunden erneut auf das Ziel wirken.\n\nScheitert der Wurf, erschafft der Zauber einen unsichtbaren Sensor im Abstand von bis zu drei Metern vom Ziel. Du kannst durch den Sensor sehen und hören, als ob du dich dort befindest.\n\nDer Sensor bewegt sich mit dem Ziel und bleibt für die Wirkungsdauer im Abstand von bis zu drei Metern von ihm. Eine Kreatur, die unsichtbare Gegenstände sehen kann, sieht den Sensor als leuchtende, etwa faustgroße Kugel.\n\nAnstelle einer Kreatur kannst du einen Ort, den du schon einmal gesehen hast, als Ziel des Zaubers wählen. In diesem Fall erscheint der Sensor an diesem Ort und bewegt sich nicht.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "warlock",
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:befehl",
    "slug": "befehl",
    "source": "srd51",
    "edition": "2014",
    "name": "Befehl",
    "school": "enchantment",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "1 Runde",
    "description": "Du gibst einer Kreatur in Reichweite, die du sehen kannst, einen ein Wort langen Befehl. Das Ziel muss einen Weisheitsrettungswurf bestehen oder den Befehl im nächsten Zug ausführen. Der Zauber hat keine Wirkung, wenn das Ziel untot ist, deine Sprache nicht versteht oder dein Befehl ihm direkt Schaden zufügen würde.\n\nIm Folgenden sind einige typische Befehle und deren Effekte aufgelistet. Du kannst auch andere als die hier aufgelisteten Befehle aussprechen. In dem Fall bestimmt der SL, wie sich das Ziel verhält.\n\nKann das Ziel deinen Befehl nicht ausführen, endet der Zauber.\n\n**Flieh:** Das Ziel nutzt seinen Zug, um sich so schnell wie möglich von dir wegzubewegen.\n\n**Hinlegen:** Das Ziel legt sich hin und beendet seinen Zug.\n\n**Komm:** Das Ziel bewegt sich auf dem kürzesten Weg in deine Richtung und beendet seinen Zug, sobald es sich auf 1,5 Meter genähert hat.\n\n**Loslassen:** Das Ziel lässt fallen, was es gerade hält, und beendet seinen Zug.\n\n**Stopp:** Das Ziel bewegt sich nicht und führt keinerlei Aktionen aus. Eine fliegende Kreatur bleibt in der Luft, sofern sie dies kann. Falls sie sich bewegen muss, um in der Luft zu bleiben, fliegt sie die dazu minimal notwendige Strecke.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, kann für jeden Grad über dem 1. eine zusätzliche Kreatur betroffen sein. Die Kreaturen müssen sich im Abstand von bis zu neun Metern voneinander befinden, wenn du sie als Ziel wählst.",
    "classes": [
      "cleric",
      "paladin"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:beistand",
    "slug": "beistand",
    "source": "srd51",
    "edition": "2014",
    "name": "Beistand",
    "school": "abjuration",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein winziger weißer Stoffstreifen"
    },
    "duration": "8 Stunden",
    "description": "Dein Zauber verleiht deinen Mitstreitern mehr Widerstandsfähigkeit und Entschlossenheit.\n\nWähle bis zu drei Kreaturen in Reichweite.\n\nDas Trefferpunktemaximum und die aktuellen Trefferpunkte jedes Ziels werden für die Wirkungsdauer um 5 erhöht.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, erhöhen sich die Trefferpunkte des Ziels für jeden Grad über dem 2. um 5 Punkte.",
    "classes": [
      "cleric",
      "paladin"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 3,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null,
            "endsOnRest": "longRest"
          },
          "changes": [
            {
              "kind": "stat",
              "stat": "hitPointMaximum",
              "operation": "add",
              "value": 5
            }
          ],
          "higherSlots": [
            {
              "minSlot": 3,
              "changes": [
                {
                  "kind": "stat",
                  "stat": "hitPointMaximum",
                  "operation": "add",
                  "value": 10
                }
              ]
            },
            {
              "minSlot": 4,
              "changes": [
                {
                  "kind": "stat",
                  "stat": "hitPointMaximum",
                  "operation": "add",
                  "value": 15
                }
              ]
            },
            {
              "minSlot": 5,
              "changes": [
                {
                  "kind": "stat",
                  "stat": "hitPointMaximum",
                  "operation": "add",
                  "value": 20
                }
              ]
            },
            {
              "minSlot": 6,
              "changes": [
                {
                  "kind": "stat",
                  "stat": "hitPointMaximum",
                  "operation": "add",
                  "value": 25
                }
              ]
            },
            {
              "minSlot": 7,
              "changes": [
                {
                  "kind": "stat",
                  "stat": "hitPointMaximum",
                  "operation": "add",
                  "value": 30
                }
              ]
            },
            {
              "minSlot": 8,
              "changes": [
                {
                  "kind": "stat",
                  "stat": "hitPointMaximum",
                  "operation": "add",
                  "value": 35
                }
              ]
            },
            {
              "minSlot": 9,
              "changes": [
                {
                  "kind": "stat",
                  "stat": "hitPointMaximum",
                  "operation": "add",
                  "value": 40
                }
              ]
            }
          ]
        },
        {
          "kind": "heal",
          "targets": {
            "allies": 3,
            "perSlotAbove": 0
          },
          "amount": 5,
          "perSlotAbove": 5,
          "withoutBonus": true
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:bewegungsfreiheit",
    "slug": "bewegungsfreiheit",
    "source": "srd51",
    "edition": "2014",
    "name": "Bewegungsfreiheit",
    "school": "abjuration",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Lederriemen, der um den Arm oder eine ähnliche Gliedmaße gebunden wird"
    },
    "duration": "1 Stunde",
    "description": "Du berührst eine bereitwillige Kreatur. Für die Wirkungsdauer wird die Bewegungsrate des Ziels nicht von schwierigem Gelände eingeschränkt.\n\nZudem können Zauber oder andere magische Effekte weder seine Bewegungsrate verringern noch das Ziel lähmen oder festsetzen.\n\nDas Ziel kann außerdem 1,5 Meter seiner Bewegungsrate verwenden, um nichtmagischen Fesseln automatisch zu entkommen (beispielsweise Handschellen oder einer Kreatur, die es gepackt hat). Die Bewegungsrate oder Angriffe des Ziels unterliegen keinem Nachteilen, wenn es sich unter Wasser befindet.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "cleric",
      "ranger"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:bindung-der-ebenen",
    "slug": "bindung-der-ebenen",
    "source": "srd51",
    "edition": "2014",
    "name": "Bindung der Ebenen",
    "school": "abjuration",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Stunde",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Juwel im Wert von mindestens 1.000 GM, das der Zauber verbraucht"
    },
    "duration": "24 Stunden",
    "description": "Mit diesem Zauber versuchst du, ein celestisches Wesen, einen Elementar, ein Feenwesen oder einen Unhold in deinen Dienst zu verpflichten. Die Kreatur muss sich für die gesamte Wirkungsdauer in Reichweite befinden. (Normalerweise wird die Kreatur zuerst in einen umgekehrten Schutzkreis beschworen, wo sie gefangen bleibt, während du den Zauber wirkst.)\n\nNach Wirken des Zaubers muss das Ziel einen Charismarettungswurf ausführen. Scheitert der Wurf, muss es dir für die Wirkungsdauer dienen.\n\nWurde die Kreatur durch einen anderen Zauber beschworen oder erschaffen, verlängert sich dessen Wirkungsdauer auf die Wirkungsdauer von Bindung der Ebenen.\n\nEine verpflichtete Kreatur muss deine Befehle nach Kräften befolgen. Du kannst der Kreatur befehlen, dich auf ein Abenteuer zu begleiten, einen Ort zu bewachen oder eine Botschaft zu übermitteln.\n\nDie Kreatur befolgt deine Anweisungen wortwörtlich. Ist sie dir jedoch feindlich gesinnt, versucht sie, deine Worte zu verdrehen, um ihre eigenen Ziele zu verfolgen. Führt die Kreatur deine Anweisungen vollständig aus, bevor der Zauber endet, kehrt sie zu dir zurück und erstattet dir Bericht, sofern du dich auf derselben Existenzebene befindest. Anderenfalls kehrt sie an den Ort zurück, an dem du sie verpflichtet hast, und verbleibt dort, bis der Zauber endet.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz eines höheren Grades verwendest, verlängert sich die Wirkungsdauer: zehn Tage bei einem Zauberplatz des 6. Grades, 30 Tage bei einem des 7. Grades, 180 Tage bei einem des 8. Grades und ein Jahr und einen Tag bei einem des 9. Grades.",
    "classes": [
      "bard",
      "druid",
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:blindheit-taubheit",
    "slug": "blindheit-taubheit",
    "source": "srd51",
    "edition": "2014",
    "name": "Blindheit/Taubheit",
    "school": "necromancy",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "1 Minute",
    "description": "Du kannst einen Feind blind oder taub werden lassen. Wähle eine Kreatur in Reichweite, die du sehen kannst. Sie muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, ist das Ziel für die Wirkungsdauer entweder blind oder taub (du entscheidest). Am Ende jedes seiner Züge kann das Ziel einen Konstitutionsrettungswurf ausführen. Bei einem Erfolg endet der Zauber.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, kannst du für jeden Grad über dem 2. eine zusätzliche Kreatur als Ziel wählen.",
    "classes": [
      "bard",
      "cleric",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:blitz",
    "slug": "blitz",
    "source": "srd51",
    "edition": "2014",
    "name": "Blitz",
    "school": "evocation",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst (Linie von 30 m)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Stück Fell und ein Stab aus Bernstein, Kristall oder Glas"
    },
    "duration": "Unmittelbar",
    "description": "Du schleuderst einen Blitz von dir ausgehend in einer 30 Meter langen und 1,5 Meter breiten Linie in eine Richtung deiner Wahl. Alle Kreaturen innerhalb der Linie müssen einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet eine Kreatur 8W6 Blitzschaden, anderenfalls die Hälfte.\n\nDer Blitz entzündet brennbare Gegenstände im Wirkungsbereich, die nicht getragen werden.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 4. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 3. um 1W6.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:blitze-herbeirufen",
    "slug": "blitze-herbeirufen",
    "source": "srd51",
    "edition": "2014",
    "name": "Blitze herbeirufen",
    "school": "conjuration",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Eine Sturmwolke in Form eines drei Meter hohen Zylinders mit einem Radius von 18 Metern erscheint zentriert auf einem Punkt 30 Meter direkt über dir, den du sehen kannst. Der Zauber schlägt fehlt, wenn du keinen Punkt in der Luft sehen kannst, an dem die Sturmwolke erscheinen kann (beispielsweise, wenn du dich in einem Raum befindest, der zu klein für die Wolke ist).\n\nWenn du diesen Zauber wirkst, wähle einen Punkt in Reichweite, den du sehen kannst. Ein Blitz schlägt von der Wolke in diesen Punkt ein. Jede Kreatur im Umkreis von 1,5 Metern um diesen Punkt muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 3W10 Blitzschaden, anderenfalls die Hälfte. Bis der Zauber endet, kannst du deine Aktion in jedem deiner Züge verwenden, um erneut einen Blitz einschlagen zu lassen. Dabei kannst du denselben Punkt oder einen anderen als Ziel auswählen.\n\nWenn du dich draußen aufhältst und ein Sturm herrscht, wenn du diesen Zauber wirkst, verleiht er dir Kontrolle über den bestehenden Sturm und erschafft keinen neuen. Unter diesen Umständen erhöht sich der Schaden des Zaubers um 1W10.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 4. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 3. um 1W10.",
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:boeser-blick",
    "slug": "boeser-blick",
    "source": "srd51",
    "edition": "2014",
    "name": "Böser Blick",
    "school": "necromancy",
    "level": 6,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Für die Wirkungsdauer werden deine Augen zu einer tiefschwarzen Leere, die von schauerlicher Macht erfüllt ist. Eine Kreatur deiner Wahl, die du sehen kannst und die sich im Abstand von bis zu 18 Metern von dir befindet, muss einen Weisheitsrettungswurf bestehen, anderenfalls leidet sie für die Wirkungsdauer unter einem der folgenden Effekte deiner Wahl.\n\nBis der Zauber endet, kannst du deine Aktion in jedem deiner Züge verwenden, um eine andere Kreatur als Ziel auszuwählen. Du kannst jedoch keine Kreatur erneut als Ziel auswählen, die bei ihrem Rettungswurf gegen Böser Blick Erfolg hatte.\n\n**Krank:** Das Ziel ist bei Angriffs- und Attributswürfen im Nachteil. Am Ende jedes seiner Züge kann es einen weiteren Weisheitsrettungswurf ausführen. Ist der Rettungswurf erfolgreich, endet der Effekt.\n\n**Panik:** Das Ziel ist von dir verängstigt.\n\nVerängstigte Kreaturen müssen in jedem Zug die Spurt-Aktion ausführen und sich auf dem sichersten und kürzesten Weg von dir entfernen, sofern das technisch möglich ist. Wenn sich das Ziel mindestens 18 Meter von dir wegbewegt und dich nicht länger sehen kann, endet dieser Effekt.\n\n**Schlaf:** Das Zielt wird bewusstlos. Es wacht auf, wenn es Schaden erleidet oder wenn eine andere Kreatur eine Aktion verwendet, um es wachzurütteln.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:botschaft",
    "slug": "botschaft",
    "source": "srd51",
    "edition": "2014",
    "name": "Botschaft",
    "school": "transmutation",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein kurzes Stück Kupferdraht"
    },
    "duration": "1 Runde",
    "description": "Du deutest mit deinem Finger auf eine Kreatur in Reichweite und flüsterst eine Botschaft. Das Ziel (und nur dieses) hört die Botschaft und kann mit einem Flüstern antworten, das nur du hörst.\n\nDu kannst diesen Zauber durch solide Gegenstände wirken, wenn du mit dem Ziel vertraut bist und weißt, dass es sich hinter der Barriere befindet. Magische Stille, 30 Zentimeter dicker Stein, 2,5 Zentimeter dickes gewöhnliches Metall, ein dünnes Bleiblech oder 90 Zentimeter dickes Holz blockieren den Zauber. Der Zauber muss keiner geraden Linie folgen und kann sich frei um Ecken oder durch Öffnungen bewegen.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:brandmarkendes-niederstrecken",
    "slug": "brandmarkendes-niederstrecken",
    "source": "srd51",
    "edition": "2014",
    "name": "Brandmarkendes Niederstrecken",
    "school": "evocation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Bonusaktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Das nächste Mal, wenn du eine Kreatur mit einem Waffenangriff triffst, bevor der Zauber endet, umgibt die Waffe ein astrales Leuchten. Der Angriff fügt dem Ziel zusätzlich 2W6 gleißenden Schaden zu. Es wird sichtbar, falls es unsichtbar war, wirft dämmriges Licht in einem Umkreis von 1,5 Metern und kann nicht unsichtbar werden, bis der Zauber endet.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, steigt der zusätzliche Schaden für jeden Grad über dem 2. um 1W6.",
    "classes": [
      "paladin"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:brennende-haende",
    "slug": "brennende-haende",
    "source": "srd51",
    "edition": "2014",
    "name": "Brennende Hände",
    "school": "evocation",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst (Kegel von 4,5 m)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du streckst deine Hände mit sich berührenden Daumen und gespreizten Fingern aus und eine dünne Flammenwand schießt aus deinen Fingerspitzen hervor. Kreaturen innerhalb eines Kegels von 4,5 Metern müssen einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleiden sie 3W6 Feuerschaden, anderenfalls die Hälfte.\n\nDas Feuer entzündet brennbare Gegenstände in der Umgebung, die nicht getragen werden.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 1. um 1W6.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:celestisches-wesen-beschwoeren",
    "slug": "celestisches-wesen-beschwoeren",
    "source": "srd51",
    "edition": "2014",
    "name": "Celestisches Wesen beschwören",
    "school": "conjuration",
    "level": 7,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Minute",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du beschwörst ein celestisches Wesen mit Herausforderungsgrad 4 oder niedriger, das in einem freien Bereich in Reichweite erscheint, den du sehen kannst. Das celestische Wesen verschwindet, wenn der Zauber endet oder seine Trefferpunkte auf 0 sinken.\n\nDas celestische Wesen ist dir und deinen Gefährten für die Wirkungsdauer freundlich gesinnt. Würfle die Initiative für das celestische Wesen aus, das über seinen eigenen Zug verfügt. Es gehorcht deinen mündlichen Befehlen (erfordert keine Aktion), solange sie nicht gegen seine Gesinnung verstoßen. Wenn du dem celestischen Wesen keine Befehle erteilst, verteidigt es sich gegen feindlich gesinnte Kreaturen, führt aber anderenfalls keine Aktionen aus.\n\nDer SL hat die Werte des celestischen Wesens.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 9. Grades nutzt, beschwörst du ein celestisches Wesen mit Herausforderungsgrad 5 oder niedriger.",
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "summon",
          "creatures": [],
          "count": 1,
          "exclusive": false,
          "byChallenge": {
            "types": [
              "celestial"
            ],
            "options": [
              {
                "count": 1,
                "maxChallenge": 4
              }
            ],
            "higherSlots": [
              {
                "minSlot": 9,
                "factor": 1,
                "challengeBonus": 1
              }
            ]
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:dauerhafte-flamme",
    "slug": "dauerhafte-flamme",
    "source": "srd51",
    "edition": "2014",
    "name": "Dauerhafte Flamme",
    "school": "evocation",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Rubinstaub im Wert von mindestens 50 GM, den der Zauber verbraucht"
    },
    "duration": "Bis der Zauber gebannt wird",
    "description": "Eine Flamme, etwa so hell wie eine Fackel, entspringt einem Gegenstand, den du berührst. Der Effekt sieht aus wie eine gewöhnliche Flamme, erzeugt jedoch keine Hitze und verbraucht keinen Sauerstoff. Eine dauerhafte Flamme kann verdeckt oder verborgen, aber nicht erstickt oder gelöscht werden.",
    "higherLevels": null,
    "classes": [
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:dimensionstuer",
    "slug": "dimensionstuer",
    "source": "srd51",
    "edition": "2014",
    "name": "Dimensionstür",
    "school": "conjuration",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "150 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du teleportierst dich von deiner aktuellen Position zu einem beliebigen anderen Ort in Reichweite.\n\nDabei triffst du genau an dem gewünschten Punkt ein. Es kann sich um einen Ort handeln, den du sehen oder dir vorstellen kannst, oder den du beschreibst, indem du die Entfernung und Richtung angibst (beispielsweise „60 Meter direkt nach unten“ oder „90 Meter nordöstlich in einem 45-Grad-Winkel nach oben“).\n\nDu kannst Gegenstände mitnehmen, sofern ihr Gewicht deine Traglast nicht übersteigt. Du kannst auch eine bereitwillige Kreatur deiner Größe oder kleiner mit Ausrüstung bis zu ihrer Traglast mitnehmen. Die Kreatur muss sich im Abstand von bis zu 1,5 Metern von dir befinden, wenn du diesen Zauber wirkst.\n\nWürdest du an einem Ort ankommen, an dem sich bereits ein Gegenstand oder eine Kreatur befindet, erleidet du und dein Mitreisender jeweils 4W6 Energieschaden und werdet nicht teleportiert.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:donnerwoge",
    "slug": "donnerwoge",
    "source": "srd51",
    "edition": "2014",
    "name": "Donnerwoge",
    "school": "evocation",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst (Würfel von 4,5 m)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Eine Woge donnernder Energie bricht aus dir heraus. Alle Kreaturen in einem Würfel mit einer Kantenlänge von 4,5 Metern, der von dir ausgeht, müssen einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet eine Kreatur 2W8 Schallschaden und wird drei Meter von dir weggestoßen. Bei einem erfolgreichen Rettungswurf erleidet die Kreatur halb so viel Schaden und wird nicht weggestoßen.\n\nAußerdem werden ungesicherte Objekte, die sich vollständig im Wirkungsbereich befinden, durch den Effekt des Zaubers automatisch drei Meter von dir weggestoßen. Der Zauber bewirkt einen donnernden Knall, der 90 Meter weit zu hören ist.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, erhöht sich der Schaden für jeden Grad über dem 1. um 1W8.",
    "classes": [
      "bard",
      "druid",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:dornenwand",
    "slug": "dornenwand",
    "source": "srd51",
    "edition": "2014",
    "name": "Dornenwand",
    "school": "conjuration",
    "level": 6,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Handvoll Dornen"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du erschaffst eine Wand aus zähem, biegsamem und verworrenem Gestrüpp mit nadelscharfen Dornen. Die Wand erscheint auf einer festen Oberfläche in Reichweite und bleibt für die Wirkungsdauer bestehen. Die Wand kann bis zu 18 Meter lang, drei Meter hoch und 1,5 Meter dick sein. Alternativ kannst du eine ringförmige Wand mit einem Durchmesser von sechs Metern erschaffen, die bis zu sechs Meter hoch und 1,5 Meter dick ist. Die Wand blockiert die Sichtlinie.\n\nWenn die Wand erscheint, muss jede Kreatur in ihrem Bereich einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 7W8 Stichschaden, anderenfalls die Hälfte.\n\nEine Kreatur kann die Dornenwand durchdringen, jedoch nur langsam und unter Schmerzen. Für jeden Meter, den sie sich durch die Wand bewegt, muss sie vier Meter ihrer Bewegungsrate verwenden.\n\nZudem muss eine Kreatur, die die Wand in einem Zug erstmals betritt oder ihren Zug darin beendet, einen Geschicklichkeitsrettungswurf ausführen.\n\nScheitert der Wurf, erleidet sie 7W8 Hiebschaden, anderenfalls die Hälfte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 7. Grades oder höher nutzt, steigen beide Schadensarten für jeden Grad über dem 6. um 1W8.",
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:dornenwuchs",
    "slug": "dornenwuchs",
    "source": "srd51",
    "edition": "2014",
    "name": "Dornenwuchs",
    "school": "transmutation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "45 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "sieben scharfe Dornen oder sieben angespitzte kleine Zweige"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Der Boden in einem Radius von sechs Metern, der auf einen Punkt in Reichweite zentriert ist, wird von harten Stacheln und Dornen überwuchert. Der Bereich wird für die Wirkungsdauer zu schwierigem Gelände. Bewegt sich eine Kreatur in den Bereich oder innerhalb davon, erleidet sie pro zurückgelegten 1,5 Metern 2W4 Stichschaden.\n\nDie Verwandlung des Bodens ist getarnt und sieht natürlich aus. Jede Kreatur, die den Bereich nicht sehen kann, wenn der Zauber gewirkt wird, muss einen Weisheitswurf (Wahrnehmung) gegen deinen Zauberrettungswurf-SG ausführen. Bei einem Erfolg erkennt sie das Gelände vor dem Betreten als gefährlich.",
    "higherLevels": null,
    "classes": [
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:druidenkunst",
    "slug": "druidenkunst",
    "source": "srd51",
    "edition": "2014",
    "name": "Druidenkunst",
    "school": "transmutation",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du flüsterst den Geistern der Natur zu und erzeugst einen der folgenden magischen Effekte in Reichweite:\n\n- Du erschaffst einen winzigen, harmlosen sensorischen Effekt, der für die nächsten 24 Stunden das Wetter für deinen Aufenthaltsort vorhersagt. Der Effekt kann sich als goldene Kugel für einen wolkenlosen Himmel, als Wolke für Regen, als Schneeflocken für Schnee oder dergleichen manifestieren. Dieser Effekt hält eine Runde lang an.\n- Du bewirkst, dass sofort eine Blume erblüht, sich eine Samenkapsel öffnet oder eine Blattknospe aufblüht.\n- Du erzeugst einen unmittelbaren, harmlosen sensorischen Effekt, etwa fallende Blätter, einen Windhauch, die Geräusche eines kleinen Tiers oder den leichten Geruch eines Stinktiers. Der Effekt muss in einen Würfel mit 1,5 Metern Kantenlänge passen.\n- Du entzündest oder löschst unmittelbar eine Kerze, eine Fackel oder ein kleines Lagerfeuer.",
    "higherLevels": null,
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:dunkelheit",
    "slug": "dunkelheit",
    "source": "srd51",
    "edition": "2014",
    "name": "Dunkelheit",
    "school": "evocation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": "Fledermausfell und Pechtropfen oder Kohlenstück"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Beginnend an einem Punkt deiner Wahl in Reichweite breitet sich Dunkelheit zu einer Kugel mit einem Radius von 4,5 Metern aus. Die Dunkelheit breitet sich auch um Ecken aus. Kreaturen mit Dunkelsicht können in dieser Dunkelheit nicht sehen, und nichtmagische Lichtquellen können sie nicht erhellen.\n\nWenn der gewählte Punkt ein Objekt ist, das du hältst oder das nicht getragen wird, geht die Dunkelheit von diesem Objekt aus und bewegt sich mit ihm mit. Die Dunkelheit wird blockiert, wenn ihre Quelle mit einem undurchsichtigen Objekt wie einer Schüssel oder einem Helm bedeckt wird.\n\nWenn sich der Wirkbereich dieses Zaubers mit dem eines Lichts überschneidet, das durch einen Zauber des 2. Grades oder geringer erzeugt wurde, so wird der lichterzeugende Zauber gebannt.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:dunkelsicht",
    "slug": "dunkelsicht",
    "source": "srd51",
    "edition": "2014",
    "name": "Dunkelsicht",
    "school": "transmutation",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise getrocknete Karotte oder ein Achat"
    },
    "duration": "8 Stunden",
    "description": "Du berührst eine bereitwillige Kreatur und verleihst ihr die Fähigkeit, im Dunkeln zu sehen. Für die Wirkungsdauer hat diese Kreatur Dunkelsicht mit einer Reichweite von 18 Metern.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard",
      "ranger",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null,
            "endsOnRest": "longRest"
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:ebenenwechsel",
    "slug": "ebenenwechsel",
    "source": "srd51",
    "edition": "2014",
    "name": "Ebenenwechsel",
    "school": "conjuration",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine gegabelte Metallrute im Wert von mindestens 250 GM, die auf eine bestimmte Existenzebene eingestimmt ist"
    },
    "duration": "Unmittelbar",
    "description": "Dieser Zauber transportiert dich und bis zu acht bereitwillige Kreaturen, die sich in einem Kreis an den Händen halten, auf eine andere Existenzebene. Du kannst einen allgemeinen Zielort bestimmten, etwa die Messingstadt auf der Elementarebene des Feuers oder den Palast von Dispater auf der zweiten Ebene der Neun Höllen, und ihr erscheint dort oder in der Nähe des Ziels. Versuchst du beispielsweise, die Messingstadt zu erreichen, könntest du in ihrer Stahlstraße, vor dem Tor der Achse oder an einem Ort erscheinen, von dem aus du über das Feuermeer auf die Stadt blickst. Die Entscheidung liegt beim SL.\n\nKennst du die Siegelsequenz eines Kreises der Teleportation auf einer anderen Existenzebene, kann dich der Zauber zu diesem Kreis bringen.\n\nIst der Kreis der Teleportation zu klein für alle transportieren Kreaturen, erscheinen sie an der nächsten freien Stelle neben dem Kreis.\n\nDu kannst mit diesem Zauber eine unwillige Kreatur auf eine andere Existenzebene verbannen. Wähle eine Kreatur in Reichweite und führe einen Nahkampf-Zauberangriff aus. Bei einem Treffer muss das Ziel einen Charismarettungswurf ausführen. Scheitert der Wurf, wird es an einen zufälligen Ort auf der vor dir angegebenen Existenzebene transportiert. Eine auf diese Weise transportiere Kreatur muss ihren eigenen Weg zurück auf deine derzeitige Existenzebene finden.",
    "higherLevels": null,
    "classes": [
      "druid",
      "warlock",
      "cleric",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:einfache-illusion",
    "slug": "einfache-illusion",
    "source": "srd51",
    "edition": "2014",
    "name": "Einfache Illusion",
    "school": "abjuration",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": false,
      "somatic": true,
      "material": "ein Stück Vlies"
    },
    "duration": "1 Minute",
    "description": "Du erschaffst ein Geräusch oder das Abbild eines Gegenstands in Reichweite, das während der Wirkungsdauer bestehen bleibt. Der Zauber endet vorzeitig, wenn du ihn erneut wirkst oder ihn als Aktion aufhebst.\n\nDie Lautstärke des Geräuschs kann so leise wie ein Flüstern oder so laut wie ein Schrei sein. Dies kann deine Stimme oder die einer anderen Person sein, aber auch Löwengebrüll, Trommeln oder ein anderes beliebiges Geräusch. Du kannst einen durchgehenden Laut erzeugen oder während der Wirkungsdauer unterschiedliche kurze Laute.\n\nDas erschaffene Bild eines Gegenstands − etwa ein Stuhl, schlammige Fußabdrücke oder eine Truhe − darf nicht größer als ein Würfel mit 1,5 Metern Kantenlänge sein. Dieses Abbild kann weder Geräusche, Gerüche, Licht noch andere sensorische Effekte erzeugen.\n\nPhysische Interaktionen mit dem Abbild enttarnen es als Illusion, da Dinge es einfach durchdringen können.\n\nEine Kreatur, die ihre Aktion verwendet, um das Geräusch oder Abbild zu untersuchen, kann einen Wurf auf Intelligenz (Nachforschungen) gegen deinen Zauberrettungswurf-SG ausführen. Erkennt eine Kreatur die Illusion als solche, wird das Abbild oder das Geräusch weniger deutlich wahrnehmbar.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:einfluesterung",
    "slug": "einfluesterung",
    "source": "srd51",
    "edition": "2014",
    "name": "Einflüsterung",
    "school": "enchantment",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": "eine Schlangenzunge und entweder eine kleine Honigwabe oder ein Tropfen süßes Öl"
    },
    "duration": "Konzentration, bis zu 8 Stunden",
    "description": "Du schlägst eine Vorgehensweise vor (auf einen oder zwei Sätze beschränkt) und beeinflusst auf magische Weise eine Kreatur in Reichweite, die du sehen kannst und die dich hören und verstehen kann.\n\nKreaturen, die nicht bezaubert werden können, sind gegen diesen Effekt immun. Die Einflüsterung muss so formuliert sein, dass die vorgeschlagene Vorgehensweise angemessen erscheint.\n\nAufforderungen, sich selbst zu erstechen, sich in einen Speer zu stürzen, sich anzuzünden oder auf andere Weise zu verletzen, beenden den Zauber.\n\nDas Ziel muss einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, führt es die von dir beschriebene Vorgehensweise nach Kräften aus.\n\nDie vorgeschlagene Vorgehensweise kann während der gesamten Wirkungsdauer fortgesetzt werden. Wenn die vorgeschlagene Aktivität in kürzerer Zeit abgeschlossen werden kann, endet der Zauber, sobald das Ziel die Aktivität beendet hat.\n\nDu kannst auch Bedingungen festlegen, die während der Wirkungsdauer eine besondere Handlung auslösen. Du könntest zum Beispiel vorschlagen, dass ein Ritter dem ersten Bettler, den er trifft, sein Pferd schenkt. Wenn eine Bedingung vor Ablauf der Wirkungsdauer nicht erfüllt wird, so wird die Handlung nicht ausgeführt.\n\nWenn du oder einer deiner Begleiter das Ziel verletzt, endet der Zauber.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:einkerkerung",
    "slug": "einkerkerung",
    "source": "srd51",
    "edition": "2014",
    "name": "Einkerkerung",
    "school": "abjuration",
    "level": 9,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Bild auf Pergament oder eine geschnitzte Statue in der Gestalt des Ziels, sowie eine besondere Komponente je nach der von dir gewählten Version des Zaubers im Wert von mindestens 500 GM pro Trefferwürfel des Ziels"
    },
    "duration": "Bis der Zauber gebannt wird",
    "description": "Du erschaffst magische Fesseln, um eine Kreatur in Reichweite festzuhalten, die du sehen kannst.\n\nDas Ziel muss einen Weisheitsrettungswurf bestehen oder es wird von dem Zauber gebunden. Ist der Rettungswurf erfolgreich, ist es gegen den Zauber immun, wenn du ihn erneut wirkst. Während sie von diesem Zauber betroffen ist, muss die Kreatur nicht atmen, essen oder trinken und altert nicht.\n\nErkenntniszauber können das Ziel weder orten noch wahrnehmen.\n\nWenn du diesen Zauber wirkst, wähle eine der folgenden Arten der Einkerkerung:\n\n**Abgesichertes Gefängnis:** Der Zauber transportiert das Ziel zu einer winzigen Halbebene, die gegen Teleportation und Ebenenreisen geschützt ist.\n\nBei der Halbebene kann es sich um ein Labyrinth, einen Käfig, einen Turm oder eine ähnliche geschlossene Struktur oder einen Bereich deiner Wahl handeln.\n\nDie besondere Komponente für diese Version des Zaubers ist eine kleine Abbildung des Gefängnisses aus Jade.\n\n**Anketten:** Schwere Ketten, die fest im Boden verankert sind, halten das Ziel fest. Das Ziel ist bis zum Ende des Zaubers festgesetzt und kann sich bis dahin weder bewegen noch auf irgendeine Art bewegt werden.\n\nDie besondere Komponente für diese Version des Zaubers ist eine dünne Kette aus Edelmetall.\n\n**Begräbnis:** Das Ziel wird tief unter der Erde in einer Sphäre aus magischer Energie begraben, die gerade groß genug für das Ziel ist. Nichts kann die Sphäre durchdringen und keine Kreatur kann durch Teleportation oder Ebenenreisen in die Sphäre hinein- oder herausreisen.\n\nDie besondere Komponente für diese Version des Zaubers ist eine kleine Mithralkugel.\n\n**Schlummer:** Das Ziel schläft ein und kann nicht aufgeweckt werden. Die besondere Komponente für diese Version des Zaubers besteht aus seltenen, einschläfernden Kräutern.\n\n**Winziges Gefängnis:** Das Ziel schrumpft auf eine Größe von 2,5 Zentimetern und wird in einem Edelstein oder einem ähnlichen Gegenstand eingesperrt. Licht kann den Edelstein normal durchdringen und ermöglicht es dem Ziel somit, nach draußen und anderen Kreaturen ins Innere zu sehen. Ansonsten kann ihn jedoch nichts durchdringen, nicht einmal Teleportation oder Ebenenreisen. Der Edelstein kann nicht geschliffen oder zerbrochen werden, solange der Zauber anhält.\n\nDie besondere Komponente für diese Version des Zaubers ist ein großer, transparenter Edelstein wie ein Diamant, Korund oder Rubin.\n\n**Den Zauber beenden:** Während du eine beliebige Version des Zaubers wirkst, kannst du eine Bedingung festlegen, die den Zauber beendet und das Ziel befreit. Die Bedingung kann so spezifisch oder komplex sein, wie du möchtest. Der SL muss jedoch zustimmen, dass sie vernünftig und ihr Eintreten möglich ist. Die Bedingung kann vom Namen, der Identität oder der Gottheit einer Kreatur abhängen, muss aber auf beobachtbaren Handlungen oder Eigenschaften basieren und nicht auf immateriellen Konzepten wie Stufen, Klassen oder Trefferpunkten.\n\nDer Zauber Magie bannen kann den Zauber nur beenden, wenn er als Zauber des 9. Grades gewirkt wird und entweder das Gefängnis oder die besondere Komponente als Ziel hat.\n\nDu kannst eine besondere Komponente nur verwenden, um ein Gefängnis pro Komponente zu erschaffen. Wirkst du den Zauber erneut mit derselben Komponente, wird das Ziel des ersten Zaubers sofort aus der Einkerkerung befreit.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:einswerden-mit-der-natur",
    "slug": "einswerden-mit-der-natur",
    "source": "srd51",
    "edition": "2014",
    "name": "Einswerden mit der Natur",
    "school": "divination",
    "level": 5,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du wirst kurzzeitig eins mit der Natur und erlangst Wissen über deine Umgebung. Im Freien gewährt dir der Zauber Wissen über das Land im Abstand von bis zu 4,8 Kilometern um dich herum. In Höhlen und anderen natürlichen unterirdischen Umgebungen beträgt der Radius 90 Meter. Der Zauber funktioniert nicht in Gebieten, in denen die Natur durch Bauten ersetzt wurde, beispielsweise in Gewölben und Städten.\n\nDu erhältst sofort Wissen über bis zu drei Fakten deiner Wahl zu einem der folgenden Themen der Umgebung:\n\n- Gelände und Gewässer\n- einheimische Pflanzen, Mineralien, Tiere oder Völker\n- mächtige celestische Wesen, Feenwesen, Unholde, Elementare oder Untote\n- Einflüsse von anderen Ebenen der Existenz\n- Gebäude Beispielsweise könntest du herausfinden, wo sich in dieser Gegend ein mächtiger Untoter aufhält, sich Trinkwasserquellen befinden und nahe Städte liegen.",
    "higherLevels": null,
    "classes": [
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:eissturm",
    "slug": "eissturm",
    "source": "srd51",
    "edition": "2014",
    "name": "Eissturm",
    "school": "evocation",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "90 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Staub und ein paar Tropfen Wasser"
    },
    "duration": "Unmittelbar",
    "description": "Ein Hagel aus steinhartem Eis hämmert in einem zwölf Meter hohen Zylinder mit einem Radius von sechs Metern auf den Boden. Der Zylinder ist auf einen Punkt in Reichweite zentriert. Jede Kreatur im Zylinder muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 2W8 Wuchtschaden und 4W6 Kälteschaden, anderenfalls die Hälfte.\n\nHagelkörner verwandeln den Wirkungsbereich des Sturms bis zum Ende deines nächsten Zugs in schwieriges Gelände.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 5. Grades oder höher nutzt, steigt der Wuchtschaden für jeden Grad über dem 4. um 1W8.",
    "classes": [
      "druid",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:eiswand",
    "slug": "eiswand",
    "source": "srd51",
    "edition": "2014",
    "name": "Eiswand",
    "school": "evocation",
    "level": 6,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine kleines Stück Quarz"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du erschaffst eine Eiswand auf einer festen Oberfläche in Reichweite. Du kannst sie zu einer halbrunden Kuppel oder einer Sphäre mit einem Radius von bis zu drei Metern formen, oder du kannst eine flache Oberfläche aus zehn Platten erschaffen, die jeweils drei Quadratmeter groß sind. Jede Platte muss an eine andere angrenzen. In jeder Form ist die Wand 30 Zentimeter dick und bleibt für die Wirkungsdauer bestehen.\n\nErschaffst du die Wand so, dass sie den Bereich einer Kreatur durchdringt, wird die Kreatur auf eine Seite der Wand gestoßen und muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 10W6 Kälteschaden, anderenfalls die Hälfte.\n\nDie Wand ist ein Objekt, das beschädigt und somit durchbrochen werden kann. Sie besitzt eine RK von 12, 30 Trefferpunkte pro Abschnitt von drei Metern und ist anfällig für Feuerschaden. Sinken die Trefferpunkte eines Abschnitts von drei Metern der Wand auf 0, wird dieser Abschnitt zerstört und hinterlässt in seinem Bereich eine eisige Luftschicht. Wenn eine Kreatur die eisige Luftschicht in einem Zug erstmals durchquert, muss sie einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 5W6 Kälteschaden, anderenfalls die Hälfte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 7. Grades oder höher nutzt, steigt der Schaden, den die Wand beim Erscheinen verursacht, für jeden Grad über dem 6. um 2W6, und der Schaden für das Durchqueren der eisigen Luftschicht um 1W6.",
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:elementar-beschwoeren",
    "slug": "elementar-beschwoeren",
    "source": "srd51",
    "edition": "2014",
    "name": "Elementar beschwören",
    "school": "conjuration",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Minute",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "weicher Lehm für Erde, Schwefel und Phosphor für Feuer, brennender Weihrauch für Luft, oder Wasser und Sand für Wasser"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du rufst einen Elementardiener herbei. Wähle einen Bereich mit Erde, Feuer, Luft oder Wasser in Reichweite, der einen Würfel mit drei Metern Kantenlänge füllt. Ein Elementar mit Herausforderungsgrad 5 oder niedriger, der dem gewählten Bereich entspricht, erscheint an einer freien Stelle im Umkreis von drei Metern um diesen Bereich. Ein Feuerelementar tritt beispielsweise aus einem Lagerfeuer hervor und ein Erdelementar erhebt sich aus dem Boden.\n\nDer Elementar verschwindet, wenn der Zauber endet oder seine Trefferpunkte auf 0 sinken.\n\nDer Elementar ist dir und deinen Gefährten für die Wirkungsdauer freundlich gesinnt. Würfle die Initiative für den Elementar aus, der über seinen eigenen Zug verfügt. Er gehorcht deinen mündlichen Befehlen (erfordert keine Aktion). Wenn du dem Elementar keine Befehle erteilst, verteidigt er sich gegen feindlich gesinnte Kreaturen, führt aber anderenfalls keine Aktionen aus.\n\nWenn deine Konzentration unterbrochen wird, verschwindet der Elementar nicht. Stattdessen verlierst du die Kontrolle über den Elementar und er wird dir und deinen Gefährten gegenüber feindlich gesinnt und greift möglicherweise an.\n\nEin unkontrollierter Elementar kann nicht von dir fortgeschickt werden und verschwindet eine Stunde nach seiner Beschwörung.\n\nDer SL hat die Werte des Elementars.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades oder höher nutzt, erhöht sich der Herausforderungsgrad für jeden Grad über dem 5. um 1.",
    "classes": [
      "druid",
      "wizard"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "summon",
          "creatures": [],
          "count": 1,
          "exclusive": false,
          "byChallenge": {
            "types": [
              "elemental"
            ],
            "options": [
              {
                "count": 1,
                "maxChallenge": 5
              }
            ],
            "higherSlots": [
              {
                "minSlot": 6,
                "factor": 1,
                "challengeBonus": 1
              },
              {
                "minSlot": 7,
                "factor": 1,
                "challengeBonus": 2
              },
              {
                "minSlot": 8,
                "factor": 1,
                "challengeBonus": 3
              },
              {
                "minSlot": 9,
                "factor": 1,
                "challengeBonus": 4
              }
            ]
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:energiekaefig",
    "slug": "energiekaefig",
    "source": "srd51",
    "edition": "2014",
    "name": "Energiekäfig",
    "school": "evocation",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "30 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Rubinstaub im Wert mindestens 1.500 GM"
    },
    "duration": "1 Stunde",
    "description": "Ein unbewegliches, unsichtbares würfelförmiges Gefängnis aus magischer Energie bildet sich um einen Bereich deiner Wahl in Reichweite. Bei dem Gefängnis kann es sich um einen Käfig oder um eine solide Kiste handeln (deine Wahl).\n\nEin Gefängnis in Form eines Käfigs kann eine Seitenlänge von bis zu sechs Metern haben und besteht aus Stangen mit einem Durchmesser von einem Zentimeter mit jeweils einem Zentimeter Abstand.\n\nEin Gefängnis in Form einer Kiste kann eine Seitenlänge von bis zu drei Metern haben. Es handelt sich um eine solide Barriere, durch die keinerlei Materie dringen kann und die Zauber blockiert, die in den Bereich hinein oder hinaus gewirkt werden.\n\nWenn du den Zauber wirkst, wird jede Kreatur gefangen, die sich vollständig im Bereich des Käfigs befindet. Kreaturen, die sich nur zum Teil im Bereich befinden oder die zu groß sind, werden von der Mitte des Bereichs weggestoßen, bis sie sich vollständig außerhalb befinden.\n\nEine Kreatur im Energiekäfig kann diesen nur auf magische Art verlassen. Versucht eine Kreatur, den Käfig mit Teleportation oder Ebenenreisen zu verlassen, muss sie einen Charismarettungswurf ausführen. Bei einem Erfolg kann die Kreatur diese Magie nutzen, um den Käfig zu verlassen. Scheitert der Wurf, kann die Kreatur den Käfig nicht verlassen und verschwendet den Zauber oder den Effekt.\n\nDer Käfig erstreckt sich auch in die Ätherebene und blockiert damit Reisen über diese Ebene.\n\nDieser Zauber kann nicht durch Magie bannen aufgehoben werden.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:energiewand",
    "slug": "energiewand",
    "source": "srd51",
    "edition": "2014",
    "name": "Energiewand",
    "school": "evocation",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Pulver eines zermahlenen klaren Edelsteins"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Eine unsichtbare Energiewand erscheint an einem Punkt deiner Wahl in Reichweite. Sie erscheint in einer Ausrichtung deiner Wahl, als senkrechte, waagerechte oder abgewinkelte Barriere. Sie kann frei schweben oder auf einer festen Oberfläche stehen. Du kannst sie auch zu einer halbrunden Kuppel oder einer Sphäre mit einem Radius von bis zu drei Metern formen, oder du kannst eine flache Oberfläche aus zehn Platten erschaffen, die jeweils neun Quadratmeter groß sind. Jede Platte muss an eine andere angrenzen. In jeder Form ist die Wand 6,25 Millimeter dick. Sie bleibt für die Wirkungsdauer bestehen. Erschaffst du die Wand so, dass sie den Bereich einer Kreatur durchdringt, wird die Kreatur auf eine Seite der Wand gestoßen (deine Wahl).\n\nNichts kann die Wand physisch durchdringen. Sie ist gegen alle Schadensarten immun und kann nicht durch Magie bannen aufgehoben werden. Der Zauber Auflösung zerstört die Wand jedoch sofort. Die Wand erstreckt sich auch in die Ätherebene und blockiert damit Reisen über diese Ebene.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:erdbeben",
    "slug": "erdbeben",
    "source": "srd51",
    "edition": "2014",
    "name": "Erdbeben",
    "school": "evocation",
    "level": 8,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "150 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Erde, ein Felsbrocken und ein Lehmklumpen"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du erschaffst eine seismische Störung an einem Punkt auf dem Boden in Reichweite, den du sehen kannst. Für die Wirkungsdauer reißt ein gewaltiges Beben die Erde in einem Radius von 30 Metern um diesen Punkt auf und erschüttert Kreaturen und Strukturen auf dem Boden in diesem Bereich.\n\nDer Bereich wird zu schwierigem Gelände.\n\nJede Kreatur auf dem Boden, die Konzentration aufrechterhält, muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, wird die Konzentration der Kreatur unterbrochen.\n\nWenn du diesen Zauber wirkst, sowie am Ende jedes Zugs, in dem du dich darauf konzentrierst, muss jede Kreatur auf dem Boden in dem Bereich einen Geschicklichkeitsrettungswurf ausführen.\n\nScheitert der Wurf, wird die Kreatur umgestoßen.\n\nDieser Zauber kann nach Wahl des SL zusätzliche Auswirkungen abhängig vom Gelände haben.\n\n**Erdspalten:** Erdspalten öffnen sich zu Beginn deines nächsten Zugs im Bereich des Zaubers.\n\nInsgesamt öffnen sich 1W6 Erdspalten an Orten, die der SL bestimmt. Jede ist 1W10 mal drei Meter tief, drei Meter breit und verläuft von einer Seite des Wirkungsbereichs zum anderen. Eine Kreatur, die dort steht, wo sich eine Erdspalte öffnet, muss einen Geschicklichkeitsrettungswurf bestehen, oder sie fällt hinein. Ist der Rettungswurf erfolgreich, bewegt sich die Kreatur mit dem Rand der Erdspalte, während sich diese öffnet.\n\nÖffnet sich eine Erdspalte unter einem Gebäude, stürzt dieses automatisch ein (siehe unten).\n\n**Gebäude:** Wenn du den Zauber wirkst, sowie zu Beginn jedes deiner Züge, bis der Zauber endet, fügt das Beben allen Gebäuden, die den Boden im Wirkungsbereich berühren, 50 Wuchtschaden zu. Wird ein Gebäude auf 0 Trefferpunkte reduziert, stürzt es ein und fügt möglicherweise Kreaturen in der Nähe Schaden zu. Eine Kreatur innerhalb der halben Entfernung der Höhe des Gebäudes muss einen Geschicklichkeitsrettungswurf ausführen.\n\nScheitert der Wurf, erleidet die Kreatur 5W6 Wuchtschaden, wird umgestoßen und ist in den Trümmern gefangen. Als Aktion muss sie einen SG-20-Stärkewurf (Athletik) bestehen, um sich zu befreien. Der SL kann den SG je nach Art der Trümmer erhöhen oder verringern. Bei einem erfolgreichen Rettungswurf erleidet die Kreatur halb so viel Schaden und wird nicht umgestoßen oder begraben.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:erde-bewegen",
    "slug": "erde-bewegen",
    "source": "srd51",
    "edition": "2014",
    "name": "Erde bewegen",
    "school": "transmutation",
    "level": 6,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Eisenklinge und ein kleiner Beutel mit einem Erdgemisch − Lehm, Sand und Ton"
    },
    "duration": "Konzentration, bis zu 2 Stunden",
    "description": "Wähle einen viereckigen Bereich des Geländes in Reichweite mit einer Seitenlänge von maximal zwölf Metern. Für die Wirkungsdauer kannst du Erde, Lehn oder Sand in dem Bereich beliebig umformen. Du kannst den Bereich erheben, einen Graben erschaffen oder aufschütten, eine Mauer errichten oder niederreißen, oder eine Säule errichten. Das Ausmaß dieser Änderungen darf die Hälfte der größten Abmessung des Bereichs nicht übersteigen. Beeinflusst du also einen Bereich mit einer Seitenlänge von zwölf Metern, kannst du eine bis zu sechs Meter hohe Säule erschaffen, den Bereich um bis zu sechs Meter anheben oder senken, einen Graben mit bis zu sechs Metern Tiefe ausheben und so weiter. Diese Änderungen dauern zehn Minuten.\n\nAm Ende der jeweils zehn Minuten, die du dich auf den Zauber konzentrierst, kannst du einen neuen Bereich auswählen, den du beeinflusst.\n\nDa die Veränderung des Geländes langsam erfolgt, können Kreaturen in dem Bereich normalerweise nicht durch die Bodenbewegung gefangen oder verletzt werden.\n\nDieser Zauber kann weder Naturgestein noch Steinstrukturen beeinflussen. Felsen und Gebäude verschieben sich, um sich dem neuen Gelände anzupassen. Würde deine Veränderung des Geländes ein Bauwerk instabil machen, könnte es einstürzen.\n\nGleichermaßen hat dieser Zauber keinen direkten Einfluss auf Pflanzenwachstum. Die bewegte Erde nimmt Pflanzen mit sich.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:erinnerung-veraendern",
    "slug": "erinnerung-veraendern",
    "source": "srd51",
    "edition": "2014",
    "name": "Erinnerung verändern",
    "school": "enchantment",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du versuchst, die Erinnerungen einer anderen Kreatur umzuformen. Eine Kreatur, die du sehen kannst, muss einen Weisheitsrettungswurf ausführen. Kämpfst du gegen die Kreatur, ist sie bei ihrem Rettungswurf im Vorteil. Scheitert der Wurf, ist das Ziel für die Wirkungsdauer von dir bezaubert. Das bezaubert Ziel ist kampfunfähig und sich seiner Umgebung nicht bewusst, es kann dich jedoch hören. Erleidet es Schaden oder wird es von einem anderen Zauber betroffen, endet dieser Zauber und die Erinnerungen des Ziels werden nicht verändert.\n\nWährend diese Bezauberung anhält, kannst du die Erinnerungen des Ziels an ein Ereignis der letzten 24 Stunden verändern, das maximal zehn Minuten andauerte. Du kannst dauerhaft sämtliche Erinnerungen an das Ereignis löschen, dem Ziel ermöglichen, sich mit absoluter Klarheit und Detailtreue an das Ereignis zu erinnern, seine Erinnerungen an die Details des Ereignisses verändern oder eine andere Erinnerung erschaffen.\n\nDu musst mit dem Ziel sprechen und beschreiben, wie seine Erinnerungen beeinflusst werden. Es muss deine Sprache sprechen, damit die veränderten Erinnerungen Fuß fassen können. Sein Verstand füllt etwaige Lücken in den von dir beschriebenen Details. Endet der Zauber, bevor du die veränderten Erinnerungen beschrieben hast, werden die Erinnerungen der Kreatur nicht modifiziert.\n\nAnderenfalls setzen sich die neuen Erinnerungen mit dem Ende des Zaubers fest.\n\nVeränderte Erinnerungen beeinflussen nicht unbedingt, wie sich eine Kreatur verhält − insbesondere, wenn die Erinnerungen den natürlichen Neigungen, der Gesinnung oder dem Glauben der Kreatur widersprechen. Eine unlogische veränderte Erinnerung, etwa daran, wie gerne die Kreatur in Säure gebadet hat, wird als Alptraum abgetan. Der SL kann eine veränderte Erinnerung als zu unsinnig erklären, um die Kreatur signifikant zu beeinflussen.\n\nDie Zauber Fluch brechen oder Vollständige Genesung stellen die wahren Erinnerungen der Kreatur wieder her.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades oder höher nutzt, kannst du die Erinnerungen des Ziels an ein Ereignis verändern, das bis zu sieben Tage (6. Grad), 30 Tage (7. Grad) oder ein Jahr (8. Grad) zurückliegt oder an einem beliebigen Zeitpunkt in der Vergangenheit stattgefunden hat (9. Grad).",
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:erschaffung",
    "slug": "erschaffung",
    "source": "srd51",
    "edition": "2014",
    "name": "Erschaffung",
    "school": "illusion",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein winziges Stück Materie der gleichen Art des Gegenstands, den du erschaffen möchtest"
    },
    "duration": "Besonders",
    "description": "Du ziehst Fäden aus Schattenmaterial aus dem Schattenfell und erschaffst ein unbelebtes Objekt aus pflanzlichem Material in Reichweite: Textilien, Seil, Holz oder dergleichen. Du kannst mit dem Zauber auch Mineralien erschaffen, etwa Stein, Kristall oder Metall. Der erschaffene Gegenstand darf nicht größer als ein Würfel mit 1,5 Metern Kantenlänge sein und muss aus einem Material bestehen sowie eine Form besitzen, die du bereits gesehen hast.\n\nDie Wirkungsdauer hängt vom Material des Gegenstands ab. Besteht der Gegenstand aus mehreren Materialien, verwende die kürzeste Wirkungsdauer.\n\n| Material | Wirkungsdauer |\n| --- | --- |\n| Pflanzliches Material | 1 Tag |\n| Stein oder Kristall | 12 Stunden |\n| Edelmetalle | 1 Stunde |\n| Edelsteine | 10 Minuten |\n| Adamant oder Mithral | 1 Minute |\n\nWird mit diesem Zauber erschaffenes Material als Materialkomponente für einen anderen Zauber verwendet, schlägt dieser Zauber fehl.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades oder höher nutzt, erhöht sich die Kantenlänge des Würfels für jeden Grad über dem 5. um 1,5 Meter.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:erwecken",
    "slug": "erwecken",
    "source": "srd51",
    "edition": "2014",
    "name": "Erwecken",
    "school": "transmutation",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "8 Stunden",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Achat im Wert von mindestens 1.000 GM, den der Zauber verbraucht"
    },
    "duration": "Unmittelbar",
    "description": "Du verbringst die Wirkungszeit damit, magische Pfade in einen kostbaren Edelstein zu zeichnen, und berührst anschließend ein höchstens riesiges Tier oder eine Pflanze. Das Ziel muss entweder über keinen Intelligenzwert oder über eine Intelligenz von maximal 3 verfügen. Das Ziel erhält eine Intelligenz von 10. Das Ziel erhält zudem die Fähigkeit, eine dir bekannte Sprache zu sprechen. Wenn es sich beim Ziel um eine Pflanze handelt, kann sie ihre Wurzeln, Ranken, Schlingpflanzen und ähnliches bewegen und erhält Sinne, die denen eines Menschen ähneln. Dein SL wählt Spielwerte aus, die für die erweckte Pflanze geeignet sind, etwa die Spielwerte für den erwachten Busch oder den erwachten Baum.\n\nDas erweckte Tier oder die Pflanze ist 30 Tage lang von dir bezaubert. Der Zauber endet, wenn du oder deine Gefährten ihm oder ihr Schaden zufügen. Wenn die Bezauberung endet, entscheidet die erweckte Kreatur anhand dessen, wie du sie während der Bezauberung behandelt hast, ob sie dir gegenüber freundlich gesinnt bleibt.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:fallen-finden",
    "slug": "fallen-finden",
    "source": "srd51",
    "edition": "2014",
    "name": "Fallen finden",
    "school": "divination",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du spürst die Gegenwart von Fallen, die sich in Reichweite und in deiner Sichtlinie befinden.\n\nFür diesen Zauber zählt alles als Falle, was einen plötzlichen oder unerwarteten Effekt auslösen könnte, den du als schädlich oder unerwünscht erachtest und der von seinem Erschaffer derart beabsichtigt war. Somit spürt der Zauber einen Bereich mit dem Zauber Alarm oder Glyphe des Schutzes oder eine mechanische Fallgrube auf.\n\nEr offenbart jedoch keine natürliche Schwachstelle im Boden, eine instabile Decke oder ein verstecktes Senkloch.\n\nDieser Zauber zeigt nur an, dass eine Falle vorhanden ist. Du erfährst nicht, wo sich jede Falle befindet, kennst jedoch die allgemeine Art der Gefahr der gespürten Falle.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:falsches-leben",
    "slug": "falsches-leben",
    "source": "srd51",
    "edition": "2014",
    "name": "Falsches Leben",
    "school": "necromancy",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine kleine Menge Alkohol oder Spirituosen"
    },
    "duration": "1 Stunde",
    "description": "Du stärkst dich selbst mit einer nekromantischen Nachahmung des Lebens und erhältst für die Wirkungsdauer 1W4+4 temporäre Trefferpunkte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, erhältst du für jeden Grad über dem 1. zusätzliche 5 temporäre Trefferpunkte.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "temporaryHitPoints",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "amount": "entered",
          "roll": {
            "dice": "1W4",
            "bonus": 4,
            "bonusPerSlotAbove": 5
          }
        },
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "duration": {
            "concentration": false,
            "rounds": null,
            "whileTemporaryHitPoints": true
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:federfall",
    "slug": "federfall",
    "source": "srd51",
    "edition": "2014",
    "name": "Federfall",
    "school": "transmutation",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Reaktion, die du ausführst, wenn eine Kreatur im Umkreis von 18 Meter um dich fällt",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": "eine kleine Feder oder Daune"
    },
    "duration": "1 Minute",
    "description": "Wähle bis zu fünf fallende Kreaturen in Reichweite. Ihre Fallgeschwindigkeit verlangsamt sich für die Wirkungsdauer auf 18 Meter pro Runde. Landet eine Kreatur, bevor der Zauber endet, kann sie auf ihren Füßen landen und erleidet keinen Sturzschaden.\n\nDann endet der Zauber für diese Kreatur.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 5,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": 10
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:feenfeuer",
    "slug": "feenfeuer",
    "source": "srd51",
    "edition": "2014",
    "name": "Feenfeuer",
    "school": "evocation",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Jeder Gegenstand innerhalb eines würfelförmigen Bereichs mit sechs Metern Kantenlänge in Reichweite wird von blauem, grünen oder violetten Licht umrahmt − deine Wahl. Auch Kreaturen im Wirkungsbereich des Zaubers werden von diesem Licht umspielt, es sei denn, sie bestehen einen Geschicklichkeitsrettungswurf. Während der Wirkungsdauer verströmen betroffene Gegenstände und Kreaturen ein dämmriges Licht in einem Radius von drei Metern.\n\nAngreifer sind bei Angriffswürfen gegen betroffene Kreaturen oder Gegenstände im Vorteil, wenn sie ihr Ziel sehen können. Die Ziele profitieren nicht von Unsichtbarkeit.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:feenwesen-beschwoeren",
    "slug": "feenwesen-beschwoeren",
    "source": "srd51",
    "edition": "2014",
    "name": "Feenwesen beschwören",
    "school": "conjuration",
    "level": 6,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Minute",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du beschwörst ein Feenwesen mit Herausforderungsgrad 6 oder niedriger, oder einen Feengeist, der die Form eines Tiers mit Herausforderungsgrad 6 oder niedriger annimmt. Es erscheint in einem freien Bereich in Reichweite, den du sehen kannst. Das Feenwesen verschwindet, wenn der Zauber endet oder seine Trefferpunkte auf 0 sinken.\n\nDas Feenwesen ist dir und deinen Gefährten für die Wirkungsdauer freundlich gesinnt. Würfle die Initiative für das Wesen aus, das über seinen eigenen Zug verfügt. Es gehorcht deinen mündlichen Befehlen (erfordert keine Aktion), solange sie nicht gegen seine Gesinnung verstoßen. Wenn du dem Feenwesen keine Befehle erteilst, verteidigt es sich gegen feindlich gesinnte Kreaturen, führt aber anderenfalls keine Aktionen aus.\n\nWenn deine Konzentration unterbrochen wird, verschwindet das Feenwesen nicht. Stattdessen verlierst du die Kontrolle über das Feenwesen und es wird dir und deinen Gefährten gegenüber feindlich gesinnt und greift möglicherweise an.\n\nEin unkontrolliertes Feenwesen kann nicht von dir fortgeschickt werden und verschwindet eine Stunde nach seiner Beschwörung.\n\nDer SL hat die Werte des Feenwesens.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 7. Grades oder höher nutzt, erhöht sich der Herausforderungsgrad für jeden Grad über dem 6. um 1.",
    "classes": [
      "druid",
      "warlock"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "summon",
          "creatures": [],
          "count": 1,
          "exclusive": false,
          "byChallenge": {
            "types": [
              "fey",
              "beast"
            ],
            "options": [
              {
                "count": 1,
                "maxChallenge": 6
              }
            ],
            "higherSlots": [
              {
                "minSlot": 7,
                "factor": 1,
                "challengeBonus": 1
              },
              {
                "minSlot": 8,
                "factor": 1,
                "challengeBonus": 2
              },
              {
                "minSlot": 9,
                "factor": 1,
                "challengeBonus": 3
              }
            ]
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:fesseln",
    "slug": "fesseln",
    "source": "srd51",
    "edition": "2014",
    "name": "Fesseln",
    "school": "enchantment",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Minute",
    "description": "Du intonierst eine ablenkende Folge von Worten.\n\nKreaturen deiner Wahl in Reichweite, die du sehen kannst und die dich hören können, müssen Weisheitsrettungswürfe ausführen. Kreaturen, die nicht bezaubert werden können, bestehen diesen Rettungswurf automatisch. Kämpfen du oder deine Gefährten gegen eine Kreatur, ist sie beim Rettungswurf im Vorteil. Scheitert der Wurf, ist das Ziel bei Weisheitswürfen (Wahrnehmung) im Nachteil, um andere Kreaturen als dich wahrzunehmen. Dieser Effekt hält an, bis der Zauber endet oder bis das Ziel dich nicht mehr hören kann.\n\nDer Zauber endet, wenn du kampfunfähig wirst oder nicht mehr sprechen kannst.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:feuerball",
    "slug": "feuerball",
    "source": "srd51",
    "edition": "2014",
    "name": "Feuerball",
    "school": "evocation",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "45 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine winzige Kugel aus Fledermausguano und Schwefel"
    },
    "duration": "Unmittelbar",
    "description": "Ein heller Lichtstrahl schießt aus deinem deutenden Finger auf einen Punkt deiner Wahl in Reichweite und explodiert dort mit einem dumpfen Grollen in lodernden Flammen. Jede Kreatur in einer Sphäre mit einem Radius von sechs Metern um diesen Punkt muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet das Ziel 8W6 Feuerschaden, anderenfalls die Hälfte.\n\nDas Feuer breitet sich um Ecken aus. Es entzündet brennbare Gegenstände in der Umgebung, die nicht getragen oder gehalten werden.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 4. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 3. um 1W6.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:feuerpfeil",
    "slug": "feuerpfeil",
    "source": "srd51",
    "edition": "2014",
    "name": "Feuerpfeil",
    "school": "evocation",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du schleuderst einen Funkenwirbel auf eine Kreatur oder einen Gegenstand in Reichweite. Führe einen Fernkampf-Zauberangriff gegen das Ziel aus. Bei einem Treffer erleidet das Ziel 1W10 Feuerschaden.\n\nDer Zauber entzündet bei einem Treffer brennbare Gegenstände, die nicht getragen werden.\n\nDer Schaden dieses Zaubers wird jeweils um 1W10 erhöht, wenn du die 5. Stufe (2W10), die 11. Stufe (3W10) und die 17. Stufe (4W10) erreichst.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:feuerschild",
    "slug": "feuerschild",
    "source": "srd51",
    "edition": "2014",
    "name": "Feuerschild",
    "school": "evocation",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "etwas Phosphor oder ein Glühwürmchen"
    },
    "duration": "10 Minuten",
    "description": "Feine Flammen umgeben deinen Körper für die Wirkungsdauer und spenden in einem Radius von drei Metern helles Licht und in einem Radius von zusätzlichen drei Metern dämmriges Licht. Du kannst den Zauber als Aktion vorzeitig beenden.\n\nDie Flammen verleihen dir einen Wärmeschild oder einen Kälteschild (deine Wahl). Der Wärmeschild gewährt dir Resistenz gegen Kälteschaden, der Kälteschild Resistenz gegen Feuerschaden.\n\nImmer, wenn dich eine Kreatur im Abstand von bis zu 1,5 Metern von dir mit einem Nahkampfangriff trifft, geht der Schild in Flammen auf. Der Angreifer erleidet 2W8 Feuerschaden von einem Wärmeschild und 2W8 Kälteschaden von einem Kälteschild.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "duration": {
            "concentration": false,
            "rounds": 100
          },
          "changes": [],
          "variants": [
            {
              "name": "Wärmeschild",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "cold"
                }
              ]
            },
            {
              "name": "Kälteschild",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "fire"
                }
              ]
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:feuersturm",
    "slug": "feuersturm",
    "source": "srd51",
    "edition": "2014",
    "name": "Feuersturm",
    "school": "evocation",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "45 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Ein Sturm aus lodernden Flammen erscheint an einem Ort deiner Wahl in Reichweite. Der Bereich des Sturms besteht aus bis zu zehn Würfeln mit drei Metern Kantenlänge, die du beliebig anordnen kannst. Jeder Würfel muss mit mindestens einer Seite an die Seite eines anderen Würfelns angrenzen. Jede Kreatur in diesem Bereich muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet sie 7W10 Feuerschaden, anderenfalls die Hälfte.\n\nDas Feuer verursacht Schaden bei Objekten in der Umgebung und entzündet brennbare Gegenstände, die nicht getragen oder gehalten werden. Du kannst festlegen, dass Pflanzen in der Umgebung nicht von diesem Zauber betroffen sind.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:feuerwand",
    "slug": "feuerwand",
    "source": "srd51",
    "edition": "2014",
    "name": "Feuerwand",
    "school": "evocation",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein kleines Stück Phosphor"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du erschaffst eine Feuerwand auf einer festen Oberfläche in Reichweite. Du kannst eine gerade Wand erschaffen, die bis zu 18 Meter lang ist, oder eine ringförmige Wand mit bis zu sechs Metern Durchmesser. In beiden Fällen ist die Wand sechs Meter hoch und 0,3 Meter dick. Die Wand ist undurchsichtig und bleibt für die Wirkungsdauer bestehen.\n\nWenn die Wand erscheint, muss jede Kreatur in ihrem Bereich einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 5W8 Feuerschaden, anderenfalls die Hälfte.\n\nEine Seite der Wand, die du beim Wirken des Zaubers bestimmst, fügt jeder Kreatur 5W8 Feuerschaden zu, die ihren Zug im Abstand von bis zu drei Metern von dieser Seite oder in der Wand beendet. Eine Kreatur erleidet den Schaden ebenfalls, wenn sie die Wand in einem Zug erstmals betritt.\n\nDie andere Seite der Wand verursacht keinen Schaden.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 5. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 4. um 1W8.",
    "classes": [
      "druid",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:finger-des-todes",
    "slug": "finger-des-todes",
    "source": "srd51",
    "edition": "2014",
    "name": "Finger des Todes",
    "school": "necromancy",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du lässt negative Energie durch eine Kreatur in Reichweite pulsieren, die du sehen kannst, und fügst ihr extreme Schmerzen zu. Das Ziel muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet das Ziel 7W8+30 nekrotischen Schaden, anderenfalls die Hälfte.\n\nWird eine humanoide Kreatur durch diesen Zauber getötet, steht sie zu Beginn deines nächsten Zugs als Zombie wieder auf, der sich dauerhaft unter deiner Kontrolle befindet und deinen verbalen Befehlen nach Kräften folgt.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:flammen-erzeugen",
    "slug": "flammen-erzeugen",
    "source": "srd51",
    "edition": "2014",
    "name": "Flammen erzeugen",
    "school": "conjuration",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "10 Minuten",
    "description": "Eine flackernde Flamme erscheint in deiner Hand. Sie bleibt für die Wirkungsdauer bestehen und schadet weder dir noch deiner Ausrüstung. Die Flamme spendet in einem Radius von drei Metern helles Licht und in einem Radius von weiteren drei Metern dämmriges Licht. Der Zauber endet, wenn du ihn als Aktion beendest oder ihn erneut wirkst.\n\nDu kannst auch mit der Flamme angreifen.\n\nDies beendet jedoch den Zauber. Wenn du diesen Zauber wirkst oder ihn als Aktion in einem späteren Zug wirkst, kannst du die Flamme auf eine Kreatur im Abstand von bis zu neun Metern von dir schleudern. Führe einen Fernkampf-Zauberangriff aus. Bei einem Treffer erleidet das Ziel 1W8 Feuerschaden.\n\nDer Schaden dieses Zaubers erhöht sich um je 1W8, wenn du die 5. Stufe (2W8), die 11. Stufe (3W8) und die 17. Stufe (4W8) erreichst.",
    "higherLevels": null,
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:flammende-wolke",
    "slug": "flammende-wolke",
    "source": "srd51",
    "edition": "2014",
    "name": "Flammende Wolke",
    "school": "conjuration",
    "level": 8,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "45 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Eine wirbelnde Rauchwolke, die von weißer Glut durchzogen ist, erscheint in einer Sphäre mit einem Radius von sechs Metern, die auf einem Punkt in Reichweite zentriert ist. Die Wolke breitet sich um Ecken aus und ist komplett verschleiert. Sie bleibt für die Wirkungsdauer bestehen oder bis ein mäßiger oder stärkerer Wind (mindestens 16 Kilometer pro Stunde) den Nebel auflöst.\n\nWenn die Wolke erscheint, muss jede Kreatur in diesem Bereich einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 10W8 Feuerschaden, anderenfalls die Hälfte. Wenn eine Kreatur den Bereich des Zaubers in einem Zug erstmals betritt oder ihren Zug darin beendet, muss sie diesen Rettungswurf ebenfalls ausführen.\n\nZu Beginn jedes deiner Züge bewegt sich die Wolke drei Meter in eine Richtung deiner Wahl direkt von dir weg.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:flammenklinge",
    "slug": "flammenklinge",
    "source": "srd51",
    "edition": "2014",
    "name": "Flammenklinge",
    "school": "evocation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Bonusaktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Blatt Sumach"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du erschaffst eine feurige Klinge in deiner freien Hand. Die Klinge ähnelt einem Krummsäbel und bleibt für die Wirkungsdauer bestehen. Lässt du die Klinge los, verschwindet sie. Du kannst sie jedoch als Bonusaktion wieder beschwören.\n\nDu kannst eine Aktion verwenden, um einen Nahkampf-Zauberangriff mit der Flammenklinge auszuführen. Bei einem Treffer erleidet das Ziel 3W6 Feuerschaden.\n\nDie Flammenklinge erhellt einen Radius von drei Metern mit hellem Licht und weitere drei Meter mit dämmrigem Licht.",
    "higherLevels": "Wenn du diesen Zauber wirkst, indem du einen Zauberplatz des 4. Grades oder höher nutzt, steigt der Schaden alle zwei Grade über dem 2. um 1W6.",
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:flammenkugel",
    "slug": "flammenkugel",
    "source": "srd51",
    "edition": "2014",
    "name": "Flammenkugel",
    "school": "conjuration",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein bisschen Talg, eine Prise Schwefel und ein Hauch Eisenpulver"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Eine flammende Sphäre mit 1,5 Metern Durchmesser erscheint an einer freien Stelle deiner Wahl in Reichweite und bleibt dort für die Wirkungsdauer bestehen. Jede Kreatur, die ihren Zug in einem Umkreis von 1,5 Metern um die Sphäre beendet, muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet sie 2W6 Feuerschaden, anderenfalls die Hälfte.\n\nAls Bonusaktion kannst du die Sphäre um bis zu neun Meter bewegen. Wenn du die Sphäre in eine Kreatur rammst, muss die Kreatur einen Rettungswurf gegen den Schaden der Sphäre ausführen und die Sphäre beendet ihre Bewegung für diesen Zug.\n\nBewegst du die Sphäre, kannst du sie über bis zu 1,5 Meter hohe Hürden dirigieren und über bis zu drei Meter breite Gruben springen lassen.\n\nDie Sphäre entzündet brennbare Gegenstände, die nicht getragen oder gehalten werden. Sie strahlt im Radius von sechs Metern helles Licht sowie im Radius von weiteren sechs Metern dämmriges Licht aus.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 2. um 1W6.",
    "classes": [
      "druid",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:flammenschlag",
    "slug": "flammenschlag",
    "source": "srd51",
    "edition": "2014",
    "name": "Flammenschlag",
    "school": "evocation",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Schwefel"
    },
    "duration": "Unmittelbar",
    "description": "Eine vertikale Säule aus göttlichem Feuer fährt an einem Ort deiner Wahl vom Himmel herab. Jede Kreatur in einem zwölf Meter hohen Zylinder mit einem Radius von drei Metern, der um einen Punkt in Reichweite zentriert ist, muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet eine Kreatur 4W6 Feuerschaden und 4W6 gleißenden Schaden, anderenfalls die Hälfte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades oder höher nutzt, steigt der Feuerschaden oder der gleißende Schaden (deine Wahl) für jeden Grad über dem 5. um 1W6.",
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:fleisch-zu-stein",
    "slug": "fleisch-zu-stein",
    "source": "srd51",
    "edition": "2014",
    "name": "Fleisch zu Stein",
    "school": "transmutation",
    "level": 6,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Kalk, Wasser und Erde"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du versuchst, eine Kreatur in Reichweite, die du sehen kannst, in Stein zu verwandeln. Besteht der Körper des Ziels aus Fleisch, muss die Kreatur einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, ist sie festgesetzt und ihr Fleisch verhärtet sich. Bei einem erfolgreichen Rettungswurf ist die Kreatur nicht betroffen.\n\nEine von diesem Zauber festgesetzte Kreatur muss am Ende jedes ihrer Züge einen weiteren Konstitutionsrettungswurf ausführen. Bei drei erfolgreichen Rettungswürfen endet dieser Zauber. Scheitert der Wurf dreimal, wird sie zu Stein und leidet für die Wirkungsdauer unter dem Versteinert-Zustand. Die erfolgreichen und gescheiterten Würfe müssen nicht unmittelbar aufeinanderfolgen.\n\nNotiere dir einfach beide, bis das Ziel drei der gleichen hat.\n\nWird die Kreatur physisch zerbrochen, während sie versteinert ist, leidet sie unter ähnlichen Deformationen, wenn sie sich zurückverwandelt.\n\nKonzentrierst du dich für die gesamte Wirkungsdauer auf diesen Zauber, wird die Kreatur in Stein verwandelt, bis der Effekt aufgehoben wird.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:fliegen",
    "slug": "fliegen",
    "source": "srd51",
    "edition": "2014",
    "name": "Fliegen",
    "school": "transmutation",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Flügelfeder eines beliebigen Vogels"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du berührst eine bereitwillige Kreatur. Für die Wirkungsdauer erhält das Ziel eine Flugbewegungsrate von 18 Metern. Wenn der Zauber endet und das Ziel noch fliegt, fällt es herunter, sofern es den Sturz nicht verhindern kann.",
    "higherLevels": "Wenn du diesen Zauber wirkst, indem du einen Zauberplatz des 4. Grades oder höher nutzt, kannst du für jeden Grad über dem 3. eine zusätzliche Kreatur als Ziel wählen.",
    "classes": [
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 1
          },
          "duration": {
            "concentration": true,
            "rounds": 100
          },
          "changes": [
            {
              "kind": "movement",
              "mode": "fly",
              "value": 18
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:flimmern",
    "slug": "flimmern",
    "source": "srd51",
    "edition": "2014",
    "name": "Flimmern",
    "school": "transmutation",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Minute",
    "description": "Würfle, solange der Zauber anhält, am Ende jedes deiner Züge mit einem W20. Bei einer 11 oder höher verschwindest du von deiner derzeitigen Existenzebene und erscheinst auf der Ätherebene (der Zauber schlägt fehl und das Wirken ist vergeudet, wenn du dich bereits auf dieser Ebene befindest). Wenn du dich zu Beginn deines nächsten Zugs oder wenn der Zauber endet auf der Ätherebene befindest, kehrst du an eine freien Stelle deiner Wahl zurück, die du im Umkreis von drei Metern um den Ort deines Verschwindens herum sehen kannst. Ist innerhalb dieser Reichweite keine freie Stelle vorhanden, erscheinst du an der nächstgelegenen freien Stelle (gibt es mehr als eine Stelle in Reichweite, wird sie zufällig ausgewählt). Du kannst als Aktion den Zauber aufheben.\n\nWährend du dich auf der Ätherebene befindest, kannst du deine ursprüngliche Ebene sehen und hören. Sie ist jedoch monochrom und deine Sichtweite beträgt maximal 18 Meter. Du kannst nur Kreaturen beeinflussen oder von ihnen beeinflusst werden, die sich ebenfalls auf der Ätherebene aufhalten.\n\nKreaturen, die nicht hier sind, können dich nicht wahrnehmen oder mit dir interagieren, es sei denn, eine Fähigkeit erlaubt es ihnen.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:fluch",
    "slug": "fluch",
    "source": "srd51",
    "edition": "2014",
    "name": "Fluch",
    "school": "necromancy",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du berührst eine Kreatur, die einen Weisheitsrettungswurf ausführen muss oder für die Wirkungsdauer verflucht wird. Wähle beim Wirken des Zaubers die Art des Fluchs aus den folgenden Optionen aus:\n\n- Wähle einen Attributswert aus. Solange das Ziel verflucht ist, ist es bei allen Attributs- und Rettungswürfen mit diesem Attributswert im Nachteil.\n- Solange das Ziel verflucht ist, ist es bei Angriffswürfen gegen dich im Nachteil.\n- Solange das Ziel verflucht ist, muss es zu Beginn jedes seiner Züge einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, kann es in diesem Zug keine Aktion ausführen.\n- Solange das Ziel verflucht ist, fügen deine Angriffe und Zauber dem Ziel zusätzlich 1W8 nekrotischen Schaden zu.\n\nDer Zauber Fluch brechen beendet diesen Effekt.\n\nDer SL kann einen alternativen Effekt für den Fluch zulassen, der jedoch nicht mächtiger sein sollte als die beschriebenen Effekte. Der SL hat das letzte Wort, was den Effekt angeht.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 4. Grades oder höher nutzt, ändert sich die Wirkungsdauer zu:\n\nKonzentration, bis zu 10 Minuten. Bei einem Zauberplatz des 5. Grades oder höher beträgt die Wirkungsdauer 8 Stunden. Bei einem Zauberplatz des 7. Grades oder höher beträgt die Wirkungsdauer 24 Stunden. Bei einem Zauberplatz des 9. Grades hält der Zauber an, bis er gebannt wird. Bei einem Zauberplatz des 5. Grades oder höher wird keine Konzentration mehr benötigt.",
    "classes": [
      "bard",
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:fluch-brechen",
    "slug": "fluch-brechen",
    "source": "srd51",
    "edition": "2014",
    "name": "Fluch brechen",
    "school": "abjuration",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Auf deine Berührung hin enden alle Flüche, die eine Kreatur oder einen Gegenstand betreffen. Ist der verfluchte Gegenstand magisch, bleibt der Fluch zwar bestehen, aber der Zauber bricht die Einstimmung des Besitzers, so dass der Gegenstand entfernt oder weggeworfen werden kann.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "cleric",
      "wizard",
      "paladin"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:frostsphaere",
    "slug": "frostsphaere",
    "source": "srd51",
    "edition": "2014",
    "name": "Frostsphäre",
    "school": "evocation",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "90 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine kleine Kristallkugel"
    },
    "duration": "Unmittelbar",
    "description": "Eine Kugel aus klirrender Kälte schießt aus deinen Fingerspitzen an einen Punkt deiner Wahl in Reichweite, wo sie als Sphäre mit einem Radius von 18 Metern explodiert. Jede Kreatur in dem Bereich muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, so erleidet die Kreatur 10W6 Kälteschaden. Bei einem erfolgreichen Rettungswurf erleidet sie halb so viel Schaden.\n\nTrifft die Kugel ein Gewässer oder eine Flüssigkeit, die größtenteils aus Wasser besteht (dazu gehören keine Wasserkreaturen), lässt sie die Flüssigkeit in einem würfelförmigen Bereich von neun Metern mal neun Metern mit 15 Zentimetern Tiefe gefrieren. Das Eis hält eine Minute lang an. Kreaturen, die auf der Oberfläche des gefrorenen Wassers schwimmen, werden im Eis gefangen. Eine gefangene Kreatur kann als Aktion einen Stärkewurf gegen deinen Zauberrettungswurf-SG ausführen, um sich zu befreien.\n\nDu musst die Kugel nach dem Wirken des Zaubers nicht sofort abfeuern. In diesem Fall erscheint eine kleine, kühle Kugel von der Größe eines Schleudersteins in deiner Hand. Du − oder eine Kreatur, der du die Kugel gibst − kannst sie jederzeit bis zu zwölf Meter weit werfen oder sie mit einer Schleuder in deren Reichweite verschießen. Die Kugel zerbricht beim Aufprall und bewirkt denselben Effekt wie das normale Wirken des Zaubers. Du kannst die Kugel auch ablegen, ohne sie zu zerbrechen. Ist sie nach einer Minute nicht zerbrochen, explodiert sie.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 7. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 6. um 1W6.",
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:furcht",
    "slug": "furcht",
    "source": "srd51",
    "edition": "2014",
    "name": "Furcht",
    "school": "illusion",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst (Kegel von 9 m)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine weiße Feder oder das Herz einer Henne"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du projizierst ein Trugbild der schlimmsten Ängste einer Kreatur. Jede Kreatur in einem Kegel von neun Metern muss einen Weisheitsrettungswurf bestehen, oder sie lässt fallen, was auch immer sie hält, und ist für die Wirkungsdauer verängstigt.\n\nWenn eine Kreatur aufgrund dieses Zaubers verängstigt ist, muss sie in jedem ihrer Züge die Spurt-Aktion ausführen und sich auf dem sichersten Weg von dir fortbewegen, sofern dies technisch möglich ist. Wenn eine Kreatur ihren Zug an einem Ort beendet, an dem sie dich nicht sehen kann, kann sie einen Weisheitsrettungswurf ausführen. Bei einem Erfolg endet der Zauber für diese Kreatur.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:fuerchterlicher-lachanfall",
    "slug": "fuerchterlicher-lachanfall",
    "source": "srd51",
    "edition": "2014",
    "name": "Fürchterlicher Lachanfall",
    "school": "enchantment",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "winzige Törtchen und eine Feder, die durch die Luft geschwenkt wird"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Eine Kreatur deiner Wahl in Reichweite, die du sehen kannst, findet alles unglaublich lustig und bricht in einen Lachanfall aus, wenn dieser Zauber einen Effekt auf sie hat. Das Ziel muss einen Weisheitsrettungswurf bestehen oder es fällt für die Wirkungsdauer hin, wird kampfunfähig und kann nicht mehr aufstehen. Kreaturen mit einem Intelligenzwert von 4 oder niedriger sind nicht betroffen.\n\nAm Ende jedes seiner Züge und jedes Mal, wenn es Schaden erleidet, kann das Ziel einen weiteren Weisheitsrettungswurf ausführen. Wird er durch Schaden ausgelöst, ist das Ziel beim Rettungswurf im Vorteil. Bei einem Erfolg endet der Zauber.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gasfoermige-gestalt",
    "slug": "gasfoermige-gestalt",
    "source": "srd51",
    "edition": "2014",
    "name": "Gasförmige Gestalt",
    "school": "transmutation",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Stück Verbandsmull und eine Rauchschwade"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Für die Wirkungsdauer verwandelst du eine bereitwillige Kreatur, die du berührst, mitsamt ihrer Ausrüstung in eine Nebelwolke. Wenn die Trefferpunkte der Kreatur auf 0 sinken, endet der Zauber. Eine körperlose Kreatur ist nicht betroffen.\n\nWährend sie sich in dieser Gestalt befindet, verfügt das Ziel als einzige Bewegungsrate über eine Flugbewegungsrate von drei Metern. Das Ziel kann den Bereich einer anderen Kreatur betreten und besetzen. Das Ziel ist bei Rettungswürfen auf Stärke, Geschicklichkeit und Konstitution im Vorteil und gegen nichtmagischen Schaden resistent. Das Ziel passt durch kleine Löcher, schmale Öffnungen und sogar Spalten. Flüssigkeiten stellen für es jedoch solide Oberflächen dar. Das Ziel kann nicht fallen und schwebt selbst dann in der Luft, wenn es betäubt oder kampfunfähig ist.\n\nIn der Gestalt einer Nebelwolke kann das Ziel weder sprechen noch mit Gegenständen interagieren. Es kann keine von ihm getragenen Objekte fallenlassen, verwenden oder anderweitig mit ihnen interagieren. Das Ziel kann nicht angreifen und keine Zauber wirken.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": null
          },
          "changes": [
            {
              "kind": "movement",
              "mode": "fly",
              "value": 3
            },
            {
              "kind": "rollMode",
              "scope": {
                "test": "savingThrow",
                "ability": "strength"
              },
              "mode": "advantage"
            },
            {
              "kind": "rollMode",
              "scope": {
                "test": "savingThrow",
                "ability": "dexterity"
              },
              "mode": "advantage"
            },
            {
              "kind": "rollMode",
              "scope": {
                "test": "savingThrow",
                "ability": "constitution"
              },
              "mode": "advantage"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:geas",
    "slug": "geas",
    "source": "srd51",
    "edition": "2014",
    "name": "Geas",
    "school": "enchantment",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "30 Tage",
    "description": "Du platzierst einen magischen Befehl auf einer Kreatur in Reichweite, die du sehen kannst. Damit zwingst du sie, eine Aufgabe zu erfüllen oder eine bestimmte Handlung deiner Wahl zu vermeiden. Wenn die Kreatur dich verstehen kann, muss sie einen Weisheitsrettungswurf bestehen, oder sie wird für die Wirkungsdauer von dir bezaubert.\n\nWährend die Kreatur von dir bezaubert ist, erleidet sie jedes Mal 5W10 psychischen Schaden, wenn sie direkt gegen deine Anweisungen handelt. Dies kann nur einmal pro Tag auftreten. Eine Kreatur, die dich nicht verstehen kann, ist von dem Zauber nicht betroffen.\n\nDu kannst einen beliebigen Befehl erteilen, außer Handlungen, die zum sicheren Tod führen würden. Erteilst du einen selbstmörderischen Befehl, endet der Zauber.\n\nDu kannst den Zauber als Aktion vorzeitig beenden. Die Zauber Fluch brechen, Vollständige Genesung oder Wunsch beenden den Zauber ebenfalls.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 7. oder 8. Grades nutzt, beträgt die Wirkungsdauer ein Jahr. Wirkst du diesen Zauber, indem du einen Zauberplatz des 9. Grades nutzt, hält er an, bis einer der zuvor genannten Zauber ihn bannt.",
    "classes": [
      "bard",
      "druid",
      "cleric",
      "wizard",
      "paladin"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gebet-der-heilung",
    "slug": "gebet-der-heilung",
    "source": "srd51",
    "edition": "2014",
    "name": "Gebet der Heilung",
    "school": "evocation",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "10 Minuten",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Bis zu sechs Kreaturen deiner Wahl in Reichweite, die du sehen kannst, erhalten jeweils Trefferpunkte in Höhe von 2W8 + deinem Zauberwirken-Attributsmodifikator zurück. Dieser Zauber wirkt nicht auf Untote oder Konstrukte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, steigt die Heilung für jeden Grad über dem 2. um 1W8.",
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "heal",
          "targets": {
            "allies": 6,
            "perSlotAbove": 0
          },
          "amount": "entered",
          "roll": {
            "dice": "2W8",
            "dicePerSlotAbove": 1,
            "ability": "spellcasting"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gedanken-wahrnehmen",
    "slug": "gedanken-wahrnehmen",
    "source": "srd51",
    "edition": "2014",
    "name": "Gedanken wahrnehmen",
    "school": "divination",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Kupfermünze"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Während der Wirkungsdauer kannst du die Gedanken bestimmter Kreaturen lesen. Wenn du den Zauber wirkst und als Aktion in jedem deiner Züge bis zum Ende der Wirkungsdauer, kannst du deinen Verstand auf eine Kreatur im Abstand von bis zu neun Metern von dir richten, die du sehen kannst. Besitzt die Kreatur eine Intelligenz von höchstens 3 oder spricht keine Sprache, ist sie von dem Zauber nicht betroffen.\n\nDu erfährst zunächst die oberflächlichen Gedanken der Kreatur − ein Thema, das sie in diesem Augenblick am meisten beschäftigt. Als Aktion kannst du deine Aufmerksamkeit entweder auf die Gedanken einer anderen Kreatur richten oder versuchen, tiefer in den Verstand derselben Kreatur einzudringen. Wenn du tiefer in die Gedanken des Ziels eindringst, muss es einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, erhältst du Einsicht in seine Beweggründe (sofern es welche gibt), seinen emotionalen Zustand, sowie über etwas, das seine Gedanken beherrscht (beispielsweise etwas, das es beschäftigt, das es liebt oder hasst). Ist der Rettungswurf erfolgreich, endet der Zauber. In jedem Fall ist sich das Ziel bewusst, dass du in seinen Verstand eindringst. Wenn du deine Aufmerksamkeit nicht den Gedanken einer anderen Kreatur zuwendest, kann dein aktuelles Ziel eine Aktion verwenden, um seinen Intelligenzwurf mit deinem Intelligenzwurf zu vergleichen. Bei einem Erfolg endet der Zauber.\n\nFragen, die verbal an die Zielkreatur gerichtet werden, formen auf natürliche Weise ihre Gedanken, sodass dieser Zauber als Verhör besonders effektiv ist.\n\nDu kannst diesen Zauber auch nutzen, um die Gegenwart denkender Kreaturen aufzuspüren, die du nicht sehen kannst. Wenn du den Zauber wirkst, oder als Aktion während der Wirkungsdauer, kannst du nach Gedanken im Umkreis von neun Metern von dir suchen. Der Zauber kann Barrieren durchdringen, wird aber von 60 Zentimetern Stein, fünf Zentimetern Metall oder von einer dünnen Bleischicht blockiert. Du kannst keine Kreatur wahrnehmen, deren Intelligenz höchstens 3 ist oder die keine Sprache spricht.\n\nSobald du die Gegenwart einer Kreatur auf diese Weise aufgespürt hast, kannst du bis zum Ende der Wirkungsdauer wie oben beschrieben ihre Gedanken lesen, selbst wenn du sie nicht sehen kannst. Die Kreatur muss sich allerdings in Reichweite befinden.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gedankenleere",
    "slug": "gedankenleere",
    "source": "srd51",
    "edition": "2014",
    "name": "Gedankenleere",
    "school": "abjuration",
    "level": 8,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "24 Stunden",
    "description": "Bis der Zauber endet, ist eine bereitwillige Kreatur, die du berührst, gegen psychischen Schaden, Effekte, die ihre Gefühle oder Gedanken lesen würden, Erkenntniszauber und den Bezaubert-Zustand immun. Dieser Zauber verhindert sogar den Zauber Wunsch sowie ähnliche Zauber oder Effekte, die den Verstand des Ziels beeinflussen oder die Informationen über das Ziel offenbaren.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null,
            "endsOnRest": "longRest"
          },
          "changes": [
            {
              "kind": "damageDefense",
              "defense": "immunity",
              "damageType": "psychic"
            },
            {
              "kind": "conditionImmunity",
              "condition": "charmed"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gefuehle-besaenftigen",
    "slug": "gefuehle-besaenftigen",
    "source": "srd51",
    "edition": "2014",
    "name": "Gefühle besänftigen",
    "school": "enchantment",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du versuchst, starke Gefühle in einer Gruppe zu unterdrücken. Alle Humanoide innerhalb einer Sphäre mit einem Radius von sechs Metern, die auf einen Punkt deiner Wahl in Reichweite des Zaubers zentriert ist, müssen einen Charismarettungswurf ausführen. Eine Kreatur kann bei diesem Rettungswurf freiwillig scheitern. Scheitert der Wurf, wähle einen der folgenden Effekte aus:\n\nDu kannst jeden Effekt unterdrücken, der ein Ziel bezaubert oder verängstigt. Wenn der Zauber endet, wird jeder unterdrückte Effekt fortgesetzt, sofern seine Wirkungsdauer in der Zwischenzeit nicht abgelaufen ist.\n\nAlternativ kannst du ein Ziel Kreaturen gegenüber gleichgültig machen, denen es feindlich gesinnt ist. Diese Gleichgültigkeit endet, wenn das Ziel angegriffen oder durch einen Zauber verletzt wird oder sieht, wie einem seiner Verbündeten Schaden zugefügt wird. Wenn der Zauber endet, wird die Kreatur wieder feindlich gesinnt, sofern der SL nichts anderes festlegt.",
    "higherLevels": null,
    "classes": [
      "bard",
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gegenstand-aufspueren",
    "slug": "gegenstand-aufspueren",
    "source": "srd51",
    "edition": "2014",
    "name": "Gegenstand aufspüren",
    "school": "divination",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein gegabelter Zweig"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Beschreibe oder nenne einen Gegenstand, mit dem du vertraut bist. Solange sich der Gegenstand im Abstand von bis zu 300 Metern von dir befindet, spürst du, in welcher Richtung sein Aufenthaltsort liegt. Bewegt sich der Gegenstand, weißt du, in welche Richtung er sich bewegt.\n\nDer Zauber kann einen bestimmtem dir bekannten Gegenstand aufspüren, sofern du ihn mindestens einmal aus der Nähe − aus maximal neun Metern Entfernung − gesehen hast. Alternativ kann der Zauber das nächstgelegene Objekt einer bestimmten Art aufspüren, wie eine bestimmte Art von Kleidung, Möbel, Schmuck, Waffe oder Werkzeug.\n\nDieser Zauber kann den Gegenstand nicht aufspüren, wenn Blei den direkten Weg zwischen dir und dem Gegenstand blockiert − egal, wie dünn es ist.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "cleric",
      "wizard",
      "paladin",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gegenstaende-beleben",
    "slug": "gegenstaende-beleben",
    "source": "srd51",
    "edition": "2014",
    "name": "Gegenstände beleben",
    "school": "transmutation",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Objekte erwachen auf deinen Befehl hin zum Leben. Wähle bis zu zehn nichtmagische Gegenstände in Reichweite, die nicht getragen oder gehalten werden. Mittelgroße Ziele zählen als zwei Gegenstände, große Ziele als vier und riesige Ziele als acht.\n\nDu kannst keine Gegenstände beleben, die größer als riesig sind. Jedes Ziel wird belebt und zu einer Kreatur unter deiner Kontrolle. Dies hält an, bis der Zauber endet oder die Treffpunkte des Ziels auf 0 sinken.\n\nAls Bonusaktion kannst du jede Kreatur, die du mit diesem Zauber belebt hast und die sich im Abstand von bis zu 150 Metern von dir befindet, mental befehligen. Wenn du mehrere Kreaturen kontrollierst, kannst du gleichzeitig eine oder alle befehligen, wobei jeder derselbe Befehl erteilt wird. Du entscheidest über die Aktion der Kreatur und ihre Bewegung in ihrem nächsten Zug. Alternativ kannst du einen allgemeinen Befehl erteilen, etwa das Bewachen einer bestimmten Kammer oder eines Korridors. Erteilst du keine Befehle, verteidigt sich die Kreatur lediglich gegen feindlich gesinnte Kreaturen. Sobald die Kreatur einen Befehl erhalten hat, führt sie ihn aus, bis die Aufgabe abgeschlossen ist.\n\n**Spielwerte für belebte Gegenstände**\n\n| Größe | TP | RK | Angriff | Str | Ges |\n| --- | --- | --- | --- | --- | --- |\n| Winzig | 20 | 18 | +8 auf Treffer, 1W4+4 Schaden | 4 | 18 |\n| Klein | 25 | 16 | +6 auf Treffer, 1W8+2 Schaden | 6 | 14 |\n| Mittelgroß | 40 | 13 | +5 auf Treffer, 2W6+1 Schaden | 10 | 12 |\n| Groß | 50 | 10 | +6 auf Treffer, 2W10+2 Schaden | 14 | 10 |\n| Riesig | 80 | 10 | +8 auf Treffer, 2W12+4 Schaden | 18 | 6 |\n\nEin animierter Gegenstand ist ein Konstrukt, dessen RK, Trefferpunkte, Angriffe, Stärke und Geschicklichkeit von seiner Größe festgelegt werden. Seine Konstitution beträgt 10, seine Intelligenz und Weisheit 3 und sein Charisma 1. Es verfügt über eine Bewegungsrate von neun Metern. Wenn der Gegenstand keine Beine oder ähnliches zur Fortbewegung besitzt, verfügt er stattdessen über eine Flugbewegungsrate von neun Metern und kann schweben. Ist der Gegenstand an einer Oberfläche oder einem größeren Gegenstand befestigt, etwa mit einer Kette an einer Wand, beträgt seine Bewegungsrate 0. Der belebte Gegenstand besitzt Blindsicht mit einem Radius von neun Metern. Über diese Entfernung hinaus ist er blind. Sinken die Trefferpunkte des animierten Gegenstands auf 0, nimmt er wieder seine unbelebte Form an.\n\nVerbleibender Schaden wird auf diese Form übertragen.\n\nWenn du einem Gegenstand befiehlst anzugreifen, führt er einen einzelnen Nahkampfangriff gegen eine Kreatur im Abstand von bis zu 1,5 Metern von ihm aus. Dabei handelt es sich um einen Hiebangriff, dessen Angriffsbonus und Wuchtschaden von der Größe des Gegenstands abhängen. Der SL kann bestimmen, dass ein bestimmter Gegenstand aufgrund seiner Form Hieb- oder Stichschaden verursacht.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades oder höher nutzt, kannst du für jeden Grad über dem 5. zwei zusätzliche Gegenstände beleben.",
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gegenzauber",
    "slug": "gegenzauber",
    "source": "srd51",
    "edition": "2014",
    "name": "Gegenzauber",
    "school": "abjuration",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Reaktion, die du ausführst, wenn du siehst, dass eine Kreatur im Umkreis von 18 Meter um dich einen Zauber wirkt",
    "range": "18 m",
    "components": {
      "verbal": false,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du versuchst, eine Kreatur beim Wirken eines Zaubers zu unterbrechen. Wirkt die Kreatur einen Zauber des 3. Grades oder niedriger, scheitert ihr Zauber und hat keinen Effekt. Wirkt sie einen Zauber des 4. Grades oder höher, führe einen Attributswurf mit deinem Attribut zum Zauberwirken aus. Der SG ist 10 + der Grad des Zaubers. Bei einem Erfolg schlägt der Zauber der Kreatur fehl und hat keinen Effekt.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 4. Grades oder höher nutzt, hat der unterbrochene Zauber keinen Effekt, wenn sein Grad niedriger als er Zauberplatz ist, den du zum Wirken verwendet hast, oder ihm entspricht.",
    "classes": [
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gehaessiger-spott",
    "slug": "gehaessiger-spott",
    "source": "srd51",
    "edition": "2014",
    "name": "Gehässiger Spott",
    "school": "enchantment",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du entfesselst eine Reihe von Beleidigungen, die mit subtilen Verzauberungen durchsetzt und an eine Kreatur in Reichweite gerichtet sind, die du sehen kannst. Falls dich das Ziel hören kann − obwohl es dich nicht verstehen muss −, muss es einen Weisheitsrettungswurf bestehen, oder es erleidet 1W4 psychischen Schaden und ist beim nächsten Angriffswurf vor dem Ende seines nächsten Zugs im Nachteil.\n\nDer Schaden dieses Zaubers steigt um je 1W4, wenn du die 5. Stufe (2W4), die 11. Stufe (3W4) und die 17. Stufe (4W4) erreichst.",
    "higherLevels": null,
    "classes": [
      "bard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:geheime-truhe",
    "slug": "geheime-truhe",
    "source": "srd51",
    "edition": "2014",
    "name": "Geheime Truhe",
    "school": "conjuration",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine exquisite Truhe in den Abmessungen 90 Zentimeter mal 60 Zentimeter mal 60 Zentimeter, die aus seltenen Materialien im Wert von mindestens 5.000 GM gefertigt wurde, und eine winzige Nachbildung der Truhe aus denselben Materialien im Wert von mindestens 50 GM"
    },
    "duration": "Unmittelbar",
    "description": "Du versteckst eine Truhe und ihren gesamten Inhalt auf der Ätherebene. Du musst die Truhe und die winzige Nachbildung berühren, die als Materialkomponenten für den Zauber dienen. Die Truhe kann bis zu 336 Liter anorganischen Materials aufnehmen (90 mal 60 mal 60 Zentimeter).\n\nSolange sich die Truhe auf der Ätherebene befindet, kannst du als Aktion die Nachbildung berühren, um die Truhe herbeizurufen. Sie erscheint in einem freien Bereich auf dem Boden im Abstand von bis zu 1,5 Metern von dir. Du kannst die Truhe wieder auf die Ätherebene zurückschicken, indem du sie und die Nachbildung als Aktion gleichzeitig berührst.\n\nNach 60 Tagen besteht eine kumulative Chance von fünf Prozent pro Tag, dass der Zauber endet.\n\nEr endet zudem, wenn du den Zauber erneut wirkst, wenn die kleine Nachbildung zerstört wird oder wenn du den Zauber als Aktion beendest. Endet der Zauber, während sich die große Truhe auf der Ätherebene befindet, ist sie unwiederbringlich verloren.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:geisterross",
    "slug": "geisterross",
    "source": "srd51",
    "edition": "2014",
    "name": "Geisterross",
    "school": "illusion",
    "level": 3,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Stunde",
    "description": "Eine große, quasi reale, pferdeartige Kreatur erscheint in einem freien Bereich deiner Wahl in Reichweite, den du sehen kannst. Du bestimmst das Aussehen der Kreatur. Sie ist jedoch mit einem Sattel und Zaumzeug ausgerüstet. Von diesem Zauber erschaffene Ausrüstung löst sich in Rauch auf, wenn sie mehr als drei Meter vom Ross entfernt wird.\n\nFür die Wirkungsdauer kannst du beziehungsweise kann eine Kreatur deiner Wahl auf dem Ross reiten. Die Kreatur verwendet die Spielwerte eines Reitpferds, verfügt jedoch über eine Bewegungsrate von 30 Metern und kann in einer Stunde 16 Kilometer zurücklegen − oder 21 Kilometer bei einem schnellen Reittempo. Wenn der Zauber endet, verblasst das Ross langsam und der Reiter hat eine Minute Zeit, um abzusteigen. Der Zauber endet, wenn du ihn als Aktion beendest oder wenn das Ross Schaden erleidet.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "summon",
          "creatures": [
            "Reitpferd"
          ],
          "count": 1,
          "exclusive": true
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gestalt-veraendern",
    "slug": "gestalt-veraendern",
    "source": "srd51",
    "edition": "2014",
    "name": "Gestalt verändern",
    "school": "transmutation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du nimmst eine andere Gestalt an. Wenn du den Zauber wirkst, wähle eine der folgenden Optionen aus. Deren Effekt hält für die Wirkungsdauer des Zaubers an. Solange der Zauber anhält, kannst du als Aktion eine Option beenden, um die Vorzüge einer anderen zu erhalten.\n\n**Aquatische Anpassung:** Du passt deinen Körper an eine aquatische Umgebung an. Dir wachsen Kiemen und Schwimmhäute zwischen den Fingern.\n\nDu kannst unter Wasser atmen und erhältst eine Schwimmbewegungsrate, die deiner Schrittbewegungsrate entspricht.\n\n**Aussehen ändern:** Du veränderst dein Aussehen. Du bestimmst, wie du aussiehst: Größe, Gewicht, Gesichtszüge, Klang deiner Stimme, Haarlänge, Haarfarbe, sowie etwaige besondere Merkmale.\n\nDu kannst dich als Mitglied eines anderen Volks ausgeben, wobei deine Werte unverändert bleiben. Du kannst nicht als Kreatur einer anderen Größenkategorie erscheinen. Deine Grundform bleibt ebenfalls gleich: Als Zweibeiner kannst du dich mit diesem Zauber beispielsweise nicht in einen Vierbeiner verwandeln. Während der Wirkungsdauer kannst du deine Aktion jederzeit verwenden, um dein Aussehen erneut zu verändern.\n\n**Natürliche Waffen:** Dir wachsen Klauen, Fangzähne, Stacheln, Hörner oder andere natürliche Waffen deiner Wahl. Deine waffenlosen Angriffe verursachen 1W6 Wucht-, Stich- oder Hiebschaden, je nachdem, welche natürliche Waffe du gewählt hast. Du bist zudem in waffenlosen Angriffen geübt. Die natürliche Waffe ist magisch und du erhältst einen Bonus von +1 auf alle Angriffs- und Schadenswürfe, die du mit ihr ausführst.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "duration": {
            "concentration": true,
            "rounds": null
          },
          "changes": [],
          "variants": [
            {
              "name": "Aquatische Anpassung",
              "changes": [
                {
                  "kind": "movement",
                  "mode": "swim",
                  "value": "walking"
                }
              ]
            },
            {
              "name": "Aussehen ändern",
              "changes": []
            },
            {
              "name": "Natürliche Waffen",
              "changes": []
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gestaltwandel",
    "slug": "gestaltwandel",
    "source": "srd51",
    "edition": "2014",
    "name": "Gestaltwandel",
    "school": "transmutation",
    "level": 9,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Jadediadem im Wert von mindestens 1.500 GM, das du aufsetzen musst, bevor du den Zauber wirkst"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Für die Wirkungsdauer nimmst du die Gestalt einer anderen Kreatur an. Dabei kann es sich um eine beliebige Kreatur handeln, deren Herausforderungsgrad maximal deiner Stufe entspricht. Es darf sich weder um ein Konstrukt noch um einen Untoten handeln. Zudem musst du diese Art von Kreatur mindestens einmal gesehen haben. Du verwandelst dich ein durchschnittliches Exemplar dieser Kreatur, ohne Klassenstufen oder das Merkmal „Zauberwirken“.\n\nDeine Spielwerte werden durch die Werte der gewählten Kreatur ersetzt, du behältst jedoch deine Gesinnung, sowie deine Intelligenz-, Weisheits- und Charismawerte. Du bist weiterhin in deinen Fertigkeiten und Rettungswürfen geübt und darüber hinaus in denen der Kreatur. Sollte es zu Überschneidungen kommen und die Kreatur einen höheren Übungsbonus aufweisen, benutzt du diesen statt deinem. Du kannst keine legendären Aktionen und Hortaktionen der neuen Gestalt ausführen.\n\nDu übernimmst die Trefferpunkte und Trefferwürfel der neuen Gestalt. Nimmst du wieder deine normale Gestalt an, hast du so viele Trefferpunkte wie vor der Verwandlung. Solltest du dich zurückverwandeln, weil du auf 0 Trefferpunkte sinkst, wird der überschüssige Schaden auf deine normale Gestalt übertragen.\n\nSolange der überschüssige Schaden dich in deiner normalen Gestalt nicht auf 0 Trefferpunkte sinken lässt, wirst du nicht bewusstlos.\n\nDu behältst alle Vorzüge deiner Klasse, deines Volkes oder anderer Quellen und kannst sie anwenden, falls deine neue Gestalt körperlich dazu in der Lage ist. Spezialsinne wie Dunkelsicht kannst du aber nur nutzen, wenn deine neue Gestalt ebenfalls darüber verfügt. Du kannst nur sprechen, wenn die Kreatur normalerweise ebenfalls sprechen kann.\n\nBei der Verwandlung entscheidest du, ob deine Ausrüstung zu Boden fällt, mit deiner neuen Gestalt verschmilzt oder von ihr getragen wird. Getragene Ausrüstung kann normal verwendet werden. Der SL entscheidet abhängig von der Größe und Gestalt der Kreatur, ob sie eine bestimmte Ausrüstung tragen kann. Deine Ausrüstung verändert weder Größe noch Form, um sich an die neue Gestalt anzupassen. Ausrüstung, die in der neuen Gestalt nicht getragen werden kann, muss entweder zu Boden fallen oder damit verschmelzen. Verschmolzene Ausrüstung hat in dieser Form keinen Effekt.\n\nWährend der Wirkungsdauer kannst du als Aktion eine neue Gestalt annehmen, wobei dieselben Einschränkungen und Regeln der ursprünglichen Gestalt gelten, mit einer Ausnahme: Wenn die neue Gestalt mehr Trefferpunkte als deine aktuelle Gestalt besitzt, bleiben deine Trefferpunkte bei ihrem aktuellen Wert.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gift-und-krankheit-entdecken",
    "slug": "gift-und-krankheit-entdecken",
    "source": "srd51",
    "edition": "2014",
    "name": "Gift und Krankheit entdecken",
    "school": "divination",
    "level": 1,
    "ritual": true,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Eibenblatt"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Während der Wirkungsdauer nimmst du die Gegenwart und die Position von Giften, giftigen Kreaturen und Krankheiten im Abstand von bis zu neun Metern von dir wahr. Du kannst auch die Art des Gifts, der giftigen Kreatur oder der Krankheit bestimmen.\n\nDieser Zauber durchdringt die meisten Barrieren, wird aber von 30 Zentimetern Stein, 2,5 Zentimetern gewöhnlichem Metall, dünnem Bleiblech sowie von einem Meter Holz oder Erde blockiert.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric",
      "paladin",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gift-verspruehen",
    "slug": "gift-verspruehen",
    "source": "srd51",
    "edition": "2014",
    "name": "Gift versprühen",
    "school": "conjuration",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "3 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du streckst deine Hand in Richtung einer Kreatur in Reichweite aus, die du sehen kannst, und erzeugst eine Wolke giftigen Gases aus deiner Handfläche. Die Kreatur muss einen Konstitutionsrettungswurf bestehen, oder sie erleidet 1W12 Giftschaden.\n\nDer Schaden dieses Zaubers steigt um je 1W12, wenn du die 5. Stufe (2W12), die 11. Stufe (3W12) und die 17. Stufe (4W12) erreichst.",
    "higherLevels": null,
    "classes": [
      "druid",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:glyphe-des-schutzes",
    "slug": "glyphe-des-schutzes",
    "source": "srd51",
    "edition": "2014",
    "name": "Glyphe des Schutzes",
    "school": "abjuration",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Stunde",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Weihrauch und Diamantenstaub im Wert von mindestens 200 GM, die der Zauber verbraucht"
    },
    "duration": "Bis der Zauber gebannt oder ausgelöst wird",
    "description": "Wenn du diesen Zauber wirkst, zeichnest du eine Glyphe, die anderen Kreaturen Schaden zufügt. Dies geschieht entweder auf einer Oberfläche (wie einem Tisch, dem Fußboden oder einer Wand) oder in einem Gegenstand, der verschlossen werden kann (wie einem Buch, einer Schriftrolle oder einer Schatztruhe), um die Glyphe zu verbergen. Wählst du eine Oberfläche, kann die Glyphe einen Bereich mit einem Radius von maximal drei Metern abdecken. Wählst du einen Gegenstand, muss dieser an seinem Standort bleiben. Wird er mehr als drei Meter von dem Ort entfernt, an dem du den Zauber gewirkt hast, wird die Glyphe zerstört und der Zauber endet, ohne ausgelöst zu werden.\n\nDie Glyphe ist nahezu unsichtbar. Es ist ein erfolgreicher Intelligenzwurf (Nachforschungen) gegen deinen Zauberrettungswurf-SG nötig, um sie zu entdecken.\n\nWenn du den Zauber wirkst, entscheidest du, was die Glyphe auslöst. Glyphen auf Oberflächen werden meist dadurch ausgelöst, dass jemand sie berührt oder darauf steht, einen Gegenstand bewegt, der die Glyphe verdeckt, sich der Glyphe auf eine bestimmte Entfernung nähert oder mit dem Gegenstand interagiert, auf den die Glyphe geschrieben wurde. Glyphen auf Gegenständen werden meist dadurch ausgelöst, dass jemand den Gegenstand öffnet, sich ihm auf eine bestimmte Entfernung nähert oder die Glyphe sieht oder liest. Sobald die Glyphe ausgelöst wurde, endet der Zauber.\n\nDu kannst die Auslösebedingung des Zaubers weiter verfeinern, so dass der Zauber nur bei bestimmten Umständen oder körperlichen Eigenschaften (wie Größe oder Gewicht) sowie Kreaturentypen (etwa Aberrationen oder Drow) oder bei einer bestimmten Gesinnung ausgelöst wird. Du kannst auch Bedingungen für Kreaturen festlegen, die die Glyphe nicht auslösen, wenn sie beispielsweise ein bestimmtes Passwort aussprechen.\n\nBeim Zeichnen der Glyphe wählst du aus, ob es sich um explosive Runen oder eine Zauberglyphe handelt.",
    "higherLevels": "Wenn du diesen Zauber wirkst, indem du einen Zauberplatz des 4. Grades oder höher nutzt, erhöht sich der Schaden der explosiven Runen für jeden Grad über dem 3. um 1W8. Wenn du eine Zauberglyphe erschaffst, kannst du Zauber bis zum selben Grad des Zauberplatzes speichern, den du für die Glyphe des Schutzes verwendet hast.\n\n**Explosive Runen:** Wird die Glyphe ausgelöst, explodiert ihre magische Energie in einer Sphäre mit einem Radius von sechs Metern mit der Glyphe im Zentrum. Die Sphäre breitet sich um Ecken aus. Jede Kreatur in diesem Bereich muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet sie 5W8 Blitz-, Feuer-, Kälte-, Säure- oder Schallschaden (deine Wahl beim Wirken der Glyphe), anderenfalls die Hälfte.\n\n**Zauberglyphe:** Du kannst einen vorbereiteten Zauber des maximal 3. Grades in der Glyphe speichern, den du beim Erschaffen der Glyphe wirkst. Der Zauber muss eine einzelne Kreatur oder einen Bereich zum Ziel haben. Wenn er auf diese Weise gewirkt wird, hat der gespeicherte Zauber keinen unmittelbaren Effekt. Erst wenn die Glyphe ausgelöst wird, wird der gespeicherte Zauber gewirkt. Ein gezielter Zauber hat die Kreatur zum Ziel, die die Glyphe auslöst.\n\nWirkt der Zauber auf einen Bereich, ist dieser auf die Kreatur zentriert. Wenn der Zauber feindlich gesinnte Kreaturen beschwört oder schädliche Gegenstände oder Fallen erschafft, erscheinen sie so nahe wie möglich beim Eindringling und greifen ihn an. Erfordert der Zauber Konzentration, hält er bis zum Ende seiner Wirkungsdauer an.",
    "classes": [
      "bard",
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:goettliche-fuehrung",
    "slug": "goettliche-fuehrung",
    "source": "srd51",
    "edition": "2014",
    "name": "Göttliche Führung",
    "school": "divination",
    "level": 0,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du berührst eine bereitwillige Kreatur. Einmal vor dem Ende des Zaubers kann das Ziel mit einem W4 würfeln und das Ergebnis zu einem Attributswurf seiner Wahl addieren. Es kann mit dem W4 vor oder nach dem Attributswurf würfeln. Dann endet der Zauber.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": [
            {
              "kind": "d20Dice",
              "scope": {
                "test": "abilityCheck"
              },
              "dice": "1W4"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:goettliche-gunst",
    "slug": "goettliche-gunst",
    "source": "srd51",
    "edition": "2014",
    "name": "Göttliche Gunst",
    "school": "evocation",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Bonusaktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Dein Gebet erfüllt dich mit göttlicher Macht.\n\nBis der Zauber endet, verursachst du mit deinen Waffenangriffen bei jedem Treffer zusätzlich 1W4 gleißenden Schaden.",
    "higherLevels": null,
    "classes": [
      "paladin"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": [
            {
              "kind": "weaponDamageDice",
              "dice": "1W4",
              "damageType": "radiant"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:goettliches-wort",
    "slug": "goettliches-wort",
    "source": "srd51",
    "edition": "2014",
    "name": "Göttliches Wort",
    "school": "evocation",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Bonusaktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du sprichst ein göttliches Wort, das von der Macht erfüllt ist, die die Welt zu Beginn der Schöpfung geformt hat. Wähle eine beliebige Anzahl Kreaturen in Reichweite, die du sehen kannst. Jede Kreatur, die dich hören kann, muss einen Charismarettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur einen Effekt anhand ihrer aktuellen Trefferpunkte.\n\n- Höchstens 50 Trefferpunkte: eine Minute lang taub\n- Höchstens 40 Trefferpunkte: zehn Minuten lang blind und taub\n- Höchstens 30 Trefferpunkte: eine Stunde lang betäubt, blind und taub\n- Höchstens 20 Trefferpunkte: sofortiger Tod Unabhängig von ihren aktuellen Trefferpunkten werden celestische Wesen, Elementare, Feenwesen oder Unholde, die bei ihrem Rettungswurf scheitern, auf ihre Heimatebene verbannt (sofern sie sich nicht bereits dort befinden). Sie können 24 Stunden lang nur mit dem Zauber Wunsch auf deine derzeitige Ebene zurückkehren.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gute-beeren",
    "slug": "gute-beeren",
    "source": "srd51",
    "edition": "2014",
    "name": "Gute Beeren",
    "school": "transmutation",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Mistelzweig"
    },
    "duration": "Unmittelbar",
    "description": "Bis zu zehn Beeren erscheinen in deiner Hand und werden für die Wirkungsdauer mit Magie erfüllt.\n\nKreaturen können als Aktion eine Beere essen.\n\nDadurch wird 1 Trefferpunkt wiederhergestellt und die Beere versorgt die Kreatur einen Tag lang mit Nahrung.\n\nDie Beeren verlieren ihre Wirksamkeit, wenn sie nicht innerhalb von 24 Stunden nach dem Wirken des Zaubers verzehrt werden.",
    "higherLevels": null,
    "classes": [
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gutes-und-boeses-bannen",
    "slug": "gutes-und-boeses-bannen",
    "source": "srd51",
    "edition": "2014",
    "name": "Gutes und Böses bannen",
    "school": "abjuration",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Weihwasser oder Silber- und Eisenpulver"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Schimmernde Energie umgibt dich und beschützt dich vor Feenwesen, Untoten und Kreaturen, die nicht von der materiellen Ebene stammen. Während der Wirkungsdauer sind celestische Wesen, Elementare, Feenwesen, Unholde und Untote bei Angriffswürfen gegen dich im Nachteil.\n\nDu kannst den Zauber vorzeitig beenden, indem du einen der folgenden besonderen Effekte verwendest:\n\n**Vertreiben:** Als Aktion führst du einen Nahkampf-Zauberangriff gegen ein celestisches Wesen, einen Elementar, ein Feenwesen, einen Unhold oder einen Untoten innerhalb deiner Reichweite aus. Bei einem Treffer versuchst du, die Kreatur wieder auf ihre Heimatebene zu vertreiben. Das Ziel muss einen Charismarettungswurf bestehen, oder es wird auf seine Heimatebene verbannt (falls es sich nicht bereits dort befindet). Wenn sie sich nicht auf ihrer Heimatebene befinden, werden Untote ins Schattenfell und Feenwesen ins Feywild verbannt.\n\n**Verzauberung brechen:** Als Aktion berührst du eine Kreatur in Reichweite, die von einem celestischen Wesen, einem Elementar, einem Feenwesen, einem Unhold oder einem Untoten bezaubert, verängstigt oder besessen wurde. Die von dir berührte Kreatur ist nicht länger von derartigen Kreaturen bezaubert, verängstigt oder besessen.",
    "higherLevels": null,
    "classes": [
      "cleric",
      "paladin"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:gutes-und-boeses-entdecken",
    "slug": "gutes-und-boeses-entdecken",
    "source": "srd51",
    "edition": "2014",
    "name": "Gutes und Böses entdecken",
    "school": "divination",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Für die Wirkungsdauer weißt du, ob sich eine Aberration, ein celestisches Wesen, ein Elementar, ein Feenwesen, ein Unhold oder ein Untoter im Abstand von bis zu neun Metern von dir befindet, sowie wo sich die Kreatur aufhält. Gleichermaßen weißt du, ob sich im Abstand von bis zu neun Metern von dir ein Ort oder Gegenstand befindet, der magisch geweiht oder entweiht wurde.\n\nDieser Zauber durchdringt die meisten Barrieren, wird aber von 30 Zentimetern Stein, 2,5 Zentimetern gewöhnlichem Metall, dünnem Bleiblech sowie von einem Meter Holz oder Erde blockiert.",
    "higherLevels": null,
    "classes": [
      "cleric",
      "paladin"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:halbebene",
    "slug": "halbebene",
    "source": "srd51",
    "edition": "2014",
    "name": "Halbebene",
    "school": "conjuration",
    "level": 8,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": false,
      "somatic": true,
      "material": null
    },
    "duration": "1 Stunde",
    "description": "Du erschaffst eine schattenhafte Tür auf einer soliden Oberfläche in Reichweite, die du sehen kannst. Die Tür ist groß genug, dass mittelgroße Kreaturen problemlos hindurchpassen. Wird sie geöffnet, führt die Tür zu einer Halbebene, die als leerer Raum mit neun Metern Kantenlänge erscheint und aus Holz oder Stein besteht. Wenn der Zauber endet, verschwindet die Tür und Kreaturen oder Gegenstände in der Halbebene bleiben dort gefangen, da die Tür auf der anderen Seite ebenfalls verschwindet.\n\nJedes Mal, wenn du diesen Zauber wirkst, kannst du eine neue Halbebene erschaffen oder die schattenhafte Tür mit einer Halbebene verbinden, die du beim vorherigen Wirken des Zaubers erschaffen hast. Ist dir außerdem die Natur und der Inhalt einer Halbebene bekannt, die durch diesen Zauber von einer anderen Kreatur erschaffen wurde, kannst du die schattenhafte Tür stattdessen auch mit dieser Halbebene verbinden.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:hast",
    "slug": "hast",
    "source": "srd51",
    "edition": "2014",
    "name": "Hast",
    "school": "transmutation",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Span Süßholzwurzel"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Wähle eine bereitwillige Kreatur in Reichweite, die du sehen kannst. Bis der Zauber endet, wird die Bewegungsrate des Ziels verdoppelt, es erhält einen Bonus von +2 auf seine RK, ist bei Rettungswürfen auf Geschicklichkeit im Vorteil und kann in jedem seiner Züge eine zusätzliche Aktion ausführen. Diese Aktion darf nur für Folgendes eingesetzt werden: Angriff (nur ein Waffenangriff), Gegenstand benutzen, Rückzug, Spurt, Verstecken.\n\nWenn der Zauber endet, kann das Ziel bis zum Ende seines nächsten Zugs keine Aktion ausführen und sich nicht bewegen, weil es von einer Welle der Erschöpfung ergriffen wird.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": [
            {
              "kind": "stat",
              "stat": "speed",
              "operation": "multiply",
              "value": 2
            },
            {
              "kind": "stat",
              "stat": "armorClass",
              "operation": "add",
              "value": 2
            },
            {
              "kind": "rollMode",
              "scope": {
                "test": "savingThrow",
                "ability": "dexterity"
              },
              "mode": "advantage"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:heilendes-wort",
    "slug": "heilendes-wort",
    "source": "srd51",
    "edition": "2014",
    "name": "Heilendes Wort",
    "school": "evocation",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Bonusaktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Eine Kreatur deiner Wahl in Reichweite, die du sehen kannst, gewinnt Trefferpunkte in Höhe von 1W4 + deinem Zauberwirken-Attributsmodifikator zurück. Dieser Zauber wirkt nicht auf Untote oder Konstrukte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, steigt die Heilung für jeden Grad über dem 1. um 1W4.",
    "classes": [
      "bard",
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "heal",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "amount": "entered",
          "roll": {
            "dice": "1W4",
            "dicePerSlotAbove": 1,
            "ability": "spellcasting"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:heilige-aura",
    "slug": "heilige-aura",
    "source": "srd51",
    "edition": "2014",
    "name": "Heilige Aura",
    "school": "abjuration",
    "level": 8,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine winzige Reliquie im Wert von mindestens 1.000 GM, die ein heiliges Relikt enthält, etwa einen Fetzen der Robe eines Heiligen oder das Fragment einer religiösen Schriftrolle"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Göttliches Licht breitet sich von dir aus und wird in einem Radius von neun Metern um dich herum zu einem sanften Strahlen. Kreaturen deiner Wahl, die sich im Radius befinden, wenn du den Zauber wirkst, strahlen in einem Radius von 1,5 Metern dämmriges Licht aus und sind bei allen Rettungswürfen im Vorteil. Bis der Zauber endet, sind andere Kreaturen zudem bei Angriffswürfen gegen sie im Nachteil. Trifft ein Unhold oder ein Untoter eine betroffene Kreatur mit einem Nahkampfangriff, blitzt die Aura hell auf. Der Angreifer muss einen Konstitutionsrettungswurf bestehen, oder er ist blind, bis der Zauber endet.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 99,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": [
            {
              "kind": "rollMode",
              "scope": {
                "test": "savingThrow"
              },
              "mode": "advantage"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:heilige-flamme",
    "slug": "heilige-flamme",
    "source": "srd51",
    "edition": "2014",
    "name": "Heilige Flamme",
    "school": "evocation",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Ein Strahl aus gleißenden Flammen schießt auf eine Kreatur in Reichweite herab, die du sehen kannst. Das Ziel muss einen Geschicklichkeitsrettungswurf bestehen, oder es erleidet 1W8 gleißenden Schaden. Deckung bietet dem Ziel bei diesem Rettungswurf keine Vorteile.\n\nDer Schaden des Zaubers steigt um je 1W8, wenn du die 5. Stufe (2W8), die 11. Stufe (3W8) und die 17. Stufe (4W8) erreichst.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:heiliges-gespraech",
    "slug": "heiliges-gespraech",
    "source": "srd51",
    "edition": "2014",
    "name": "Heiliges Gespräch",
    "school": "divination",
    "level": 5,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Weihrauch und eine Phiole heiliges oder unheiliges Wasser"
    },
    "duration": "1 Minute",
    "description": "Du nimmst mit deiner Gottheit oder einem göttlichen Gesandten Kontakt auf und stellst bis zu drei Fragen, die mit Ja oder Nein beantwortet werden können. Du musst deine Fragen stellen, bevor der Zauber endet. Du erhältst eine korrekte Antwort auf jede Frage.\n\nGöttliche Wesen sind nicht unbedingt allwissend. Bezieht sich die Frage auf Informationen, die das Wissen der Gottheit übersteigen, könntest du „unklar“ als Antwort erhalten. Falls eine Antwort mit nur einem Wort irreführend sein oder nicht dem Interesse der Gottheit entsprechen könnte, kann der SL stattdessen einen kurzen Satz als Antwort geben.\n\nWenn du den Zauber vor deiner nächsten langen Rast mindestens zweimal wirkst, besteht eine Chance von 25 Prozent für jedes Wirken nach dem ersten, dass du keine Antwort bekommst. Der SL würfelt das Ergebnis geheim aus.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:heiligtum",
    "slug": "heiligtum",
    "source": "srd51",
    "edition": "2014",
    "name": "Heiligtum",
    "school": "abjuration",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Bonusaktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein kleiner silberner Spiegel"
    },
    "duration": "1 Minute",
    "description": "Du schützt eine Kreatur in Reichweite vor Angriffen. Während der Wirkungsdauer muss jede Kreatur, die bei einem Angriff oder schädlichen Zauber die geschützte Kreatur als Ziel hat, zuerst einen Weisheitsrettungswurf bestehen. Scheitert der Wurf, muss die Kreatur ein neues Ziel wählen, oder sie verliert den Angriff oder Zauber. Dieser Zauber schützt die entsprechende Kreatur nicht vor Flächeneffekten wie der Explosion eines Feuerballs.\n\nGreift die geschützte Kreatur an oder wirkt sie einen Zauber auf eine feindliche Kreatur, endet Heiligtum.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": 10
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:heilung",
    "slug": "heilung",
    "source": "srd51",
    "edition": "2014",
    "name": "Heilung",
    "school": "evocation",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Wähle eine Kreatur in Reichweite, die du sehen kannst. Eine Welle positiver Energie durchströmt das Ziel und stellt 70 Trefferpunkte wieder her.\n\nDer Zauber beendet zudem die Zustände Blindheit und Taubheit, sowie alle Krankheiten, unter denen das Ziel leidet. Dieser Zauber wirkt nicht auf Untote oder Konstrukte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 7. Grades oder höher nutzt, steigt die Heilung für jeden Grad über dem 6. um 10.",
    "classes": [
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "heal",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "amount": 70,
          "perSlotAbove": 10
        },
        {
          "kind": "removeConditions",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "conditions": [
            "blinded",
            "deafened"
          ],
          "pick": "all"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:heldenmahl",
    "slug": "heldenmahl",
    "source": "srd51",
    "edition": "2014",
    "name": "Heldenmahl",
    "school": "conjuration",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "10 Minuten",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine mit Juwelen verzierte Schale im Wert von mindestens 1.000 GM, die der Zauber verbraucht"
    },
    "duration": "Unmittelbar",
    "description": "Du erschaffst ein riesiges Festmahl aus herrlichem Essen und Trinken. Der Verzehr des Festmahls dauert eine Stunde. Nach dieser Zeit verschwindet es und die positiven Effekte treten erst nach Ablauf dieser Stunde in Kraft. Bis zu zwölf weitere Kreaturen können an dem Festmahl teilnehmen.\n\nEine Kreatur, die an dem Festmahl teilnimmt, erhält verschiedene Vorteile: Sie wird von allen Krankheiten und Giften geheilt, ist gegen Gift immun, kann nicht verängstigt werden und ist bei allen Weisheitsrettungswürfen im Vorteil. Ihr Trefferpunktemaximum steigt zudem um 2W10 und sie erhält dieselbe Anzahl an Trefferpunkten dazu.\n\nDiese Vorteile halten 24 Stunden lang an.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 13,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null,
            "endsOnRest": "longRest"
          },
          "changes": [
            {
              "kind": "damageDefense",
              "defense": "immunity",
              "damageType": "poison"
            },
            {
              "kind": "conditionImmunity",
              "condition": "poisoned"
            },
            {
              "kind": "conditionImmunity",
              "condition": "frightened"
            },
            {
              "kind": "rollMode",
              "scope": {
                "test": "savingThrow",
                "ability": "wisdom"
              },
              "mode": "advantage"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:heldenmut",
    "slug": "heldenmut",
    "source": "srd51",
    "edition": "2014",
    "name": "Heldenmut",
    "school": "enchantment",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du berührst eine bereitwillige Kreatur und erfüllst sie mit Tapferkeit. Bis der Zauber endet, kann die Kreatur nicht verängstigt werden, und sie erhält zu Beginn jedes ihrer Züge temporäre Trefferpunkte in Höhe deines Zauberwirken-Attributsmodifikators. Wenn der Zauber endet, verliert das Ziel alle verbleibenden temporären Trefferpunkte dieses Zaubers.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, kannst du für jeden Grad über dem 1. eine zusätzliche Kreatur als Ziel wählen.",
    "classes": [
      "bard",
      "paladin"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 1
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": [
            {
              "kind": "conditionImmunity",
              "condition": "frightened"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:hellsehen",
    "slug": "hellsehen",
    "source": "srd51",
    "edition": "2014",
    "name": "Hellsehen",
    "school": "divination",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "10 Minuten",
    "range": "1,6 km",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Fokus im Wert von mindestens 100 GM, entweder ein juwelenbesetztes Horn zum Hören oder ein Glasauge zum Sehen"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du erschaffst einen unsichtbaren Sensor in Reichweite an einem dir bekannten Ort (den du bereits gesehen oder besucht hast) oder an einem offensichtlichen Ort, der dir unbekannt ist (wie hinter einer Tür, um eine Ecke oder in einem Hain). Der Sensor bleibt für die Wirkungsdauer bestehen und kann weder angegriffen noch anderweitig beeinflusst werden.\n\nWenn du diesen Zauber wirkst, wählst du Sehen oder Hören aus. Du nimmst den gewählten Sinn durch den Sensor wahr, als ob du dich in seinem Bereich befindest. Als Aktion kannst du zwischen Sehen und Hören wechseln.\n\nEine Kreatur, die den Sensor sehen kann (beispielsweise mit Unsichtbares sehen oder Wahrer Blick), sieht eine leuchtende, etwa faustgroße und immaterielle Kugel.",
    "higherLevels": null,
    "classes": [
      "bard",
      "cleric",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:herrliches-herrenhaus",
    "slug": "herrliches-herrenhaus",
    "source": "srd51",
    "edition": "2014",
    "name": "Herrliches Herrenhaus",
    "school": "conjuration",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "90 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Miniaturportal aus Elfenbein, ein kleines Stück polierter Marmor und ein winziger Silberlöffel, jeweils im Wert von mindestens 5 GM"
    },
    "duration": "24 Stunden",
    "description": "Du beschwörst ein extradimensionales Anwesen in Reichweite, die für die Wirkungsdauer bestehen bleibt. Du entscheidest, wo sein einziger Eingang liegt. Dieser schimmert leicht und ist 1,5 Meter breit und drei Meter hoch. Du und Kreaturen, die du beim Wirken des Zaubers bestimmst, könnt das extradimensionale Anwesen betreten, solange das Portal geöffnet ist. Du kannst das Portal öffnen oder schließen, wenn du dich im Abstand von bis zu neun Metern davon befindest. Wenn das Portal geschlossen ist, ist es unsichtbar.\n\nHinter dem Portal befindet sich eine herrliche Eingangshalle mit zahlreichen Zimmern.\n\nDie Atmosphäre ist sauber, frisch und warm.\n\nDu kannst einen beliebigen Grundriss erstellen. Der Bereich darf jedoch aus maximal 50 Würfeln mit einer drei Metern Kantenlänge bestehen.\n\nDas Anwesen ist nach deinen Wünschen eingerichtet und dekoriert. Es gibt ausreichend Nahrung, um ein Festmahl mit neun Gängen für bis zu 100 Personen zu servieren. 100 fast transparente Diener nehmen sich den Wünschen aller Gäste an. Du bestimmst das Aussehen dieser Diener und ihre Kleidung. Sie folgen ausnahmslos jedem deiner Befehle. Jeder Diener kann dieselben Aufgaben erfüllen wie normale menschliche Diener. Sie können jedoch nicht angreifen oder Aktionen ausführen, die einer anderen Kreatur direkt Schaden zufügen würde. Die Diener können Gegenstände holen und reinigen, Kleidung zusammenlegen, Feuer entzünden, Essen servieren, Wein einschenken und dergleichen. Sie können sich im Anwesen frei bewegen, es jedoch nicht verlassen. Möbel und andere Gegenstände, die durch diesen Zauber erschaffen wurden, lösen sich in Rauch auf, wenn sie aus dem Anwesen entfernt werden. Wenn der Zauber endet, werden alle Kreaturen im Innern des extradimensionalen Bereichs in einen freien Bereich ausgestoßen, der dem Eingang am nächsten liegt.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:hoellischer-tadel",
    "slug": "hoellischer-tadel",
    "source": "srd51",
    "edition": "2014",
    "name": "Höllischer Tadel",
    "school": "evocation",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Reaktion, die du ausführst, wenn dir eine Kreatur im Umkreis von 18 Metern um dich herum Schaden zufügt, die du sehen kannst",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du deutest mit deinem Finger und die Kreatur, die dich verletzt hat, wird für einen kurzen Moment von höllischen Flammen eingehüllt. Sie muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet sie 2W10 Feuerschaden, anderenfalls die Hälfte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 1. um 1W10.",
    "classes": [
      "warlock"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:hoelzerner-weg",
    "slug": "hoelzerner-weg",
    "source": "srd51",
    "edition": "2014",
    "name": "Hölzerner Weg",
    "school": "conjuration",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du erhältst die Fähigkeit, einen Baum zu betreten und aus einem anderen Baum derselben Art im Abstand von bis zu 150 Metern wieder herauszusteigen. Beide Bäume müssen lebendig und mindestens so groß wie du sein. Es kostet 1,5 Meter deiner Bewegungsrate, den Baum zu betreten. Du erfährst sofort die Position aller anderen Bäume derselben Art im Abstand von bis zu 150 Metern. Als Teil der Bewegung, den Baum zu betreten, kannst du entweder in einen dieser Bäume wechseln und oder aus dem Baum heraustreten, in dem du dich befindest. Du erscheinst an einem Ort deiner Wahl im Abstand von bis zu 1,5 Metern vom Zielbaum, was dich weitere 1,5 Meter deiner Bewegungsrate kostet. Hast du keine Bewegungsrate übrig, erscheinst du im Abstand von bis zu 1,5 Metern von dem Baum, den du betreten hast.\n\nWährend der Wirkungsdauer kannst du diese Transportmöglichkeit einmal pro Runde verwenden. Du musst jeden Zug außerhalb eines Baums beenden.",
    "higherLevels": null,
    "classes": [
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:hueter-des-glaubens",
    "slug": "hueter-des-glaubens",
    "source": "srd51",
    "edition": "2014",
    "name": "Hüter des Glaubens",
    "school": "conjuration",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "8 Stunden",
    "description": "Ein großer, geisterhafter Wächter erscheint in Reichweite an einer freien Stelle deiner Wahl, die du sehen kannst. Er schwebt dort für die Wirkungsdauer. Der Wächter besetzt diesen Bereich und ist bis auf ein leuchtendes Schwert und einen Schild mit dem Symbol deiner Gottheit nicht zu erkennen.\n\nAlle Kreaturen, die dir feindlich gesinnt sind und sich dem Wächter in einem Zug erstmals auf bis zu drei Meter nähern, müssen einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 20 gleißenden Schaden, anderenfalls die Hälfte. Der Wächter verschwindet, wenn er insgesamt 60 Schaden verursacht hat.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:hypnotisches-muster",
    "slug": "hypnotisches-muster",
    "source": "srd51",
    "edition": "2014",
    "name": "Hypnotisches Muster",
    "school": "illusion",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": false,
      "somatic": true,
      "material": "ein glühendes Räucherstäbchen oder eine mit phosphoreszierendem Material gefüllte Kristallphiole"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du erschaffst ein wirbelndes Muster aus Farben, das sich innerhalb eines Würfels mit neun Metern Kantenlänge in Reichweite durch die Luft schlängelt. Das Muster erscheint für einen Moment und verschwindet dann. Jede Kreatur in diesem Bereich, die das Muster sieht, muss einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, ist die Kreatur für die Wirkungsdauer bezaubert. Auf diese Art bezauberte Kreaturen sind kampfunfähig und haben eine Bewegungsrate von 0.\n\nDer Zauber endet für eine betroffene Kreatur, wenn sie Schaden erleidet, oder wenn jemand anderes eine Aktion verwendet, um die Kreatur aus ihrer Betäubung zu rütteln.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:identifizieren",
    "slug": "identifizieren",
    "source": "srd51",
    "edition": "2014",
    "name": "Identifizieren",
    "school": "divination",
    "level": 1,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Perle im Wert von mindestens 100 GM und eine Eulenfeder"
    },
    "duration": "Unmittelbar",
    "description": "Du wählst einen Gegenstand, den du während der gesamten Wirkungsdauer des Zaubers berühren musst. Falls es ein magischer Gegenstand oder ein anderweitig magisch durchdrungenes Objekt ist, erkennst du seine Eigenschaften und ihre Anwendung, ob die Nutzung eine Einstimmung erfordert und wie viele Ladungen es besitzt, falls zutreffend. Du erfährst, ob Zauber auf das Objekt wirken, und wenn ja, welche Zauber. Falls das Objekt durch einen Zauber erzeugt wurde, erfährst du, durch welchen Zauber.\n\nWenn du stattdessen eine Kreatur beim Wirken des Zaubers durchgehend berührst, erfährst du, von welchen Zaubern sie derzeit betroffen ist, falls vorhanden.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:illusionsschrift",
    "slug": "illusionsschrift",
    "source": "srd51",
    "edition": "2014",
    "name": "Illusionsschrift",
    "school": "illusion",
    "level": 1,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Berührung",
    "components": {
      "verbal": false,
      "somatic": true,
      "material": "Tinte auf Bleibasis im Wert von mindestens 10 GM, die der Zauber verbraucht"
    },
    "duration": "10 Tage",
    "description": "Du schreibst auf Pergament, Papier oder ein anderes passendes Material und erfüllst die Schrift mit einer mächtigen Illusion, die für die Wirkungsdauer anhält.\n\nFür dich und alle Kreaturen, die du beim Wirken des Zaubers bestimmst, erscheint die Schrift ganz normal in deiner Handschrift und gibt den Inhalt wieder, den du niedergeschrieben hast. Für alle anderen erscheint eine unbekannte oder magische Schrift, die unverständlich ist. Alternativ kannst du die Schrift als vollständig andere Nachricht erscheinen lassen, die in einer anderen Handschrift und Sprache verfasst ist. Die Sprache muss dir jedoch bekannt sein.\n\nSollte der Zauber gebannt werden, verschwinden sowohl die echte Schrift als auch die Illusion.\n\nEine Kreatur mit wahrem Blick kann die versteckte Nachricht lesen.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:insektenplage",
    "slug": "insektenplage",
    "source": "srd51",
    "edition": "2014",
    "name": "Insektenplage",
    "school": "conjuration",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "90 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein wenig Zucker, einige Getreidekörner und etwas Fett"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Schwärmende, beißende Heuschrecken erscheinen in einer Sphäre mit einem Radius von sechs Metern, die um einen Punkt deiner Wahl in Reichweite zentriert ist. Die Sphäre breitet sich um Ecken aus. Die Sphäre bleibt für die Wirkungsdauer bestehen und ihr Bereich ist leicht verschleiert. Der Bereich der Sphäre ist schwieriges Gelände.\n\nWenn der Bereich erscheint, muss jede Kreatur darin einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 4W10 Stichschaden, anderenfalls die Hälfte. Wenn eine Kreatur den Bereich des Zaubers in einem Zug erstmals betritt oder ihren Zug darin beendet, muss sie diesen Rettungswurf ebenfalls ausführen.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 5. um 1W10.",
    "classes": [
      "druid",
      "cleric",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:irrgarten",
    "slug": "irrgarten",
    "source": "srd51",
    "edition": "2014",
    "name": "Irrgarten",
    "school": "conjuration",
    "level": 8,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du verbannst eine Kreatur in Reichweite, die du sehen kannst, auf eine labyrinthartige Halbebene. Das Ziel bleibt bis zur Wirkungsdauer dort − oder bis es dem Irrgarten entkommt.\n\nDas Ziel kann seine Aktion verwenden, um eine Flucht zu versuchen. Dazu muss es einen SG-20-Intelligenzwurf ausführen. Bei einem Erfolg entkommt es und der Zauber endet. Ein Minotaurus oder Goristro-Dämon hat automatisch Erfolg.\n\nWenn der Zauber endet, erscheint das Ziel wieder an der Stelle, von der es wegteleportiert wurde, oder an der nächstgelegenen freien Stelle, falls dieser Ort besetzt ist.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:kalte-hand",
    "slug": "kalte-hand",
    "source": "srd51",
    "edition": "2014",
    "name": "Kalte Hand",
    "school": "necromancy",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Runde",
    "description": "Du erschaffst eine geisterhafte Skeletthand im Bereich einer Kreatur in Reichweite. Führe einen Fernkampf-Zauberangriff gegen die Kreatur aus, um sie die Kälte des Grabes spüren zu lassen. Bei einem Treffer erleidet das Ziel 1W8 nekrotischen Schaden und kann bis zum Beginn deines nächsten Zugs keine Trefferpunkte zurückerhalten. Bis dahin klammert sich die Hand an das Ziel.\n\nTriffst du ein untotes Ziel, so ist es außerdem bis zum Ende deines nächsten Zugs bei Angriffswürfen gegen dich im Nachteil.\n\nDer Schaden dieses Zaubers erhöht sich um je 1W8, wenn du die 5. Stufe (2W8), die 11. Stufe (3W8) und die 17. Stufe (4W8) erreichst.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:kaeltekegel",
    "slug": "kaeltekegel",
    "source": "srd51",
    "edition": "2014",
    "name": "Kältekegel",
    "school": "evocation",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst (Kegel von 18 m)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein kleiner Kegel aus Kristall oder Glas"
    },
    "duration": "Unmittelbar",
    "description": "Eiskalte Luft strömt aus deinen Händen. Jede Kreatur in einem Kegel von 18 Metern muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 8W8 Kälteschaden, anderenfalls die Hälfte.\n\nWird eine Kreatur durch diesen Zauber getötet, wird sie zu einer gefrorenen Statue, bis sie auftaut.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 5. um 1W8.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:kaeltestrahl",
    "slug": "kaeltestrahl",
    "source": "srd51",
    "edition": "2014",
    "name": "Kältestrahl",
    "school": "evocation",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Ein eisiger Strahl blau-weißen Lichts schießt auf eine Kreatur in Reichweite. Führe einen Fernkampf-Zauberangriff gegen das Ziel aus. Bei einem Treffer erleidet es 1W8 Kälteschaden und seine Bewegungsrate ist bis zum Beginn deines nächsten Zugs um drei Meter verringert.\n\nDer Schaden des Zaubers steigt um je 1W8, wenn du die 5. Stufe (2W8), die 11. Stufe (3W8) und die 17. Stufe (4W8) erreichst.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:kettenblitz",
    "slug": "kettenblitz",
    "source": "srd51",
    "edition": "2014",
    "name": "Kettenblitz",
    "school": "evocation",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "45 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "etwas Fell, ein Stück Bernstein, Glas oder ein Kristallstab, drei Silbernadeln"
    },
    "duration": "Unmittelbar",
    "description": "Du erschaffst einen Blitz, der auf ein Ziel deiner Wahl in Reichweite zuschießt, das du sehen kannst. Drei Blitze springen dann von diesem Ziel auf bis zu drei weitere über, die sich im Abstand von bis zu neun Metern vom ersten Ziel befinden. Beim Ziel kann es sich um eine Kreatur oder einen Gegenstand handeln. Es kann nur von einem der Blitze getroffen werden.\n\nDas Ziel muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet das Ziel 10W8 Blitzschaden, anderenfalls die Hälfte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 7. Grades oder höher nutzt, springt für jeden Grad über dem 6. ein zusätzlicher Blitz vom ersten Ziel auf ein weiteres Ziel über.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:klingenbarriere",
    "slug": "klingenbarriere",
    "source": "srd51",
    "edition": "2014",
    "name": "Klingenbarriere",
    "school": "evocation",
    "level": 6,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du erschaffst eine vertikale Wand wirbelnder, rasiermesserscharfer Klingen aus magischer Energie. Sie erscheint in Reichweite und bleibt für die Wirkungsdauer bestehen. Du kannst eine gerade Wand erschaffen, die bis zu 30 Meter lang ist, oder eine ringförmige Wand mit bis zu 18 Meter Durchmesser. In beiden Fällen ist die Wand sechs Meter hoch und 1,5 Meter dick. Die Wand bietet allen Kreaturen dahinter Dreivierteldeckung und stellt schwieriges Gelände dar.\n\nWenn eine Kreatur den Bereich der Wand in einem Zug erstmals betritt oder den Zug darin beginnt, muss sie einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 6W10 Hiebschaden. Bei einem erfolgreichen Rettungswurf erleidet die Kreatur halb so viel Schaden.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:klon",
    "slug": "klon",
    "source": "srd51",
    "edition": "2014",
    "name": "Klon",
    "school": "necromancy",
    "level": 8,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Stunde",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Diamant im Wert von mindestens 1.000 GM und mindestens 16 Kubikzentimeter Fleisch der Kreatur, die geklont werden soll (der Zauber verbraucht beides), außerdem ein Gefäß im Wert von mindestens 2.000 GM, das über einen verschließbaren Deckel verfügt und groß genug ist, um eine mittelgroße Kreatur aufzunehmen, etwa eine riesige Urne, ein Sarg, eine schlammgefüllte Blase im Boden oder ein Kristallgefäß voller Salzwasser"
    },
    "duration": "Unmittelbar",
    "description": "Dieser Zauber erschafft ein bewegungsloses Duplikat einer lebenden Kreatur als Schutz vor ihrem Tod. Der Klon wächst in 120 Tagen in einem versiegelten Gefäß zu voller Größe und Reife heran. Du kannst auch einen Klon als jüngere Version derselben Kreatur erschaffen. Er bleibt bewegungslos und überlebt unendlich lange, solange das Gefäß nicht geöffnet wird.\n\nStirbt die ursprüngliche Kreatur, nachdem der Klon herangereift ist, wird ihre Seele auf den Klon übertragen, sofern die Seele frei und willig ist, zurückzukehren. Der Klon ist körperlich mit dem Original identisch und besitzt dieselbe Persönlichkeit sowie dieselben Erinnerungen und Fähigkeiten, aber keine Ausrüstung des Originals. Wenn die körperlichen Überreste der ursprünglichen Kreatur noch existieren, werden sie reglos und können danach nicht mehr zum Leben erweckt werden, da sich die Seele der Kreatur an einem anderen Ort befindet.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:klopfen",
    "slug": "klopfen",
    "source": "srd51",
    "edition": "2014",
    "name": "Klopfen",
    "school": "transmutation",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Wähle einen Gegenstand in Reichweite, den du sehen kannst. Es kann sich um eine Tür, eine Kiste, Handschellen, ein Vorhängeschloss oder einen anderen Gegenstand handeln, der auf magische oder gewöhnliche Art verschlossen ist.\n\nEin Ziel, das von einem gewöhnlichen Schloss oder durch einen Riegel verschlossen ist oder klemmt, wird entriegelt, geöffnet oder gelöst. Wenn der Gegenstand mehrere Schlösser besitzt, wird nur eines von ihnen geöffnet.\n\nWählst du ein Ziel, das mit dem Zauber Arkanes Schloss verriegelt ist, wird dieser Zauber zehn Minuten lang unterdrückt. In dieser Zeit kann das Ziel normal geöffnet und geschlossen werden.\n\nWenn du diesen Zauber wirkst, gibt dein Ziel ein lautes Klopfgeräusch von sich, dass auf eine Entfernung von 90 Metern hörbar ist.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:kontakt-zu-anderen-ebenen",
    "slug": "kontakt-zu-anderen-ebenen",
    "source": "srd51",
    "edition": "2014",
    "name": "Kontakt zu anderen Ebenen",
    "school": "divination",
    "level": 5,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "1 Minute",
    "description": "Du trittst mental mit einem Halbgott, dem Geist eines lang verstorbenen Weisen oder einem anderen geheimnisvollen Wesen von einer anderen Ebene in Kontakt. Dieser Kontakt kann deinen Verstand überfordern oder sogar brechen. Führe beim Wirken dieses Zaubers einen SG-15-Intelligenzrettungswurf aus. Scheitert der Wurf, erleidest du 6W6 psychischen Schaden und bist wahnsinnig, bis du eine lange Rast abschließt. Während du wahnsinnig bist, kannst du keine Aktionen ausführen, verstehst nicht, was andere Kreaturen sagen, kannst nicht lesen und dich nicht verständlich ausdrücken. Der Zauber Vollständige Genesung beendet diesen Effekt.\n\nIst der Rettungswurf erfolgreich, kannst du dem Wesen bis zu fünf Fragen stellen. Du musst deine Fragen stellen, bevor der Zauber endet. Der SL beantwortet jede Frage mit einem einzelnen Wort wie „ja“, „nein“, „vielleicht“, „niemals“, „irrelevant“ oder „unklar“ (wenn das Wesen die Antwort nicht kennt). Falls eine Antwort mit nur einem Wort irreführend wäre, kann der SL stattdessen einen kurzen Satz als Antwort geben.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:kreatur-aufspueren",
    "slug": "kreatur-aufspueren",
    "source": "srd51",
    "edition": "2014",
    "name": "Kreatur aufspüren",
    "school": "divination",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "etwas Fell von einem Bluthund"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Beschreibe oder nenne eine Kreatur, mit der du vertraut bist. Solange sich die Kreatur im Abstand von bis zu 300 Metern von dir befindet, spürst du, in welcher Richtung ihr Aufenthaltsort liegt. Bewegt sich die Kreatur, weißt du, in welche Richtung sie sich bewegt.\n\nDer Zauber kann eine bestimmte dir bekannte Kreatur aufspüren oder die nächstgelegene Kreatur einer bestimmten Art (wie ein Mensch oder ein Einhorn), sofern du eine derartige Kreatur mindestens einmal aus der Nähe (aus maximal neun Metern Entfernung) gesehen hast. Hat die von dir beschriebene oder genannte Kreatur eine andere Gestalt angenommen, wie beispielsweise unter dem Effekt des Zaubers Verwandlung, spürt dieser Zauber die Kreatur nicht auf.\n\nDieser Zauber kann die Kreatur nicht aufspüren, wenn fließendes Wasser mit einer Breite von mindestens drei Metern den direkten Weg zwischen dir und der Kreatur blockiert.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "cleric",
      "wizard",
      "paladin",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:kreis-der-teleportation",
    "slug": "kreis-der-teleportation",
    "source": "srd51",
    "edition": "2014",
    "name": "Kreis der Teleportation",
    "school": "conjuration",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "3 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": "seltene mit Edelsteinen angereicherte Kreiden und Tinten im Wert von 50 GM, die der Zauber verbraucht"
    },
    "duration": "1 Runde",
    "description": "Während du den Zauber wirkst, zeichnest du einen Kreis mit einem Durchmesser von drei Metern auf den Boden. In den Kreis arbeitest du Siegel ein, die deine aktuelle Position mit einem dauerhaften Kreis der Teleportation deiner Wahl verbinden, dessen Siegelsequenz du kennst und der sich auf derselben Existenzebene befindet. Im Kreis öffnet sich ein schimmerndes Portal und bleibt bis zum Ende deines nächsten Zugs geöffnet. Jede Kreatur, die durch das Portal tritt, erscheint sofort im Abstand von bis zu 1,5 Metern um den Zielkreis oder im nächsten freien Bereich, falls kein freier Platz vorhanden ist.\n\nViele wichtige Tempel, Gilden oder andere wichtige Orte verfügen über dauerhafte Kreise der Teleportation. Jeder dieser Kreise besitzt eine einzigartige Siegelsequenz, eine Reihe magischer Runen, die in einem bestimmten Muster angeordnet sind. Wenn du diesen Zauber erlernst, erhältst du die Siegelsequenzen zweier Zielorte auf der materiellen Ebene nach Wahl des SL. Im Laufe deiner Abenteuer kannst du weitere Siegelsequenzen lernen. Du prägst dir eine neue Siegelsequenz ein, wenn du sie eine Minute lang studierst.\n\nWenn du diesen Zauber ein Jahr lang jeden Tag an demselben Ort wirkst, kannst du einen dauerhaften Kreis der Teleportation erschaffen. Du musst den Kreis nicht zur Teleportation nutzen, wenn du den Zauber auf diese Art wirkst.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:kugel-der-unverwundbarkeit",
    "slug": "kugel-der-unverwundbarkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Kugel der Unverwundbarkeit",
    "school": "abjuration",
    "level": 6,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst (Radius von 3 m)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Perle aus Glas oder Kristall, die zerbricht, wenn der Zauber endet"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Eine unbewegliche, leicht schimmernde Barriere entsteht in einem Radius von drei Metern um dich herum und bleibt für die Wirkungsdauer bestehen. Jeder Zauber des maximal 5. Grades, der außerhalb der Barriere gewirkt wird, hat keinen Effekt auf Kreaturen oder Gegenstände im Innern, selbst wenn der Zauber mit einem Zauberplatz eines höheren Grades gewirkt wird. Ein derartiger Zauber kann Kreaturen und Objekte innerhalb der Barriere zum Ziel haben, hat jedoch keinen Effekt auf sie. Gleichermaßen ist der Bereich innerhalb der Barriere von Flächeneffekten solcher Zauber ausgeschlossen.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 7. Grades oder höher nutzt, blockiert die Barriere einen Grad höhere Zauber für jeden Zauberplatzgrad über dem 6. Grad.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:lange-schritte",
    "slug": "lange-schritte",
    "source": "srd51",
    "edition": "2014",
    "name": "Lange Schritte",
    "school": "transmutation",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Erde"
    },
    "duration": "1 Stunde",
    "description": "Du berührst eine Kreatur. Während der Wirkungsdauer steigt die Bewegungsrate des Ziels um drei Meter.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, kannst du für jeden Grad über dem 1. eine zusätzliche Kreatur als Ziel wählen.",
    "classes": [
      "bard",
      "druid",
      "wizard",
      "ranger"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 1
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": [
            {
              "kind": "stat",
              "stat": "speed",
              "operation": "add",
              "value": 3
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:lautloses-trugbild",
    "slug": "lautloses-trugbild",
    "source": "srd51",
    "edition": "2014",
    "name": "Lautloses Trugbild",
    "school": "illusion",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Stück Vlies"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du erschaffst ein Abbild eines Gegenstands, einer Kreatur oder eines anderen sichtbaren Phänomens, das nicht größer als ein Würfel mit 4,5 Metern Kantenlänge sein darf. Das Abbild erscheint an einem Punkt in Reichweite und bleibt während der Wirkungsdauer bestehen. Das Abbild ist ein rein visueller Eindruck ohne Geräusche, Gerüche oder andere Sinneseffekte.\n\nAls Aktion kannst du das Abbild an einen Ort deiner Wahl in Reichweite bewegen. Dabei kannst du das Bild so verändern, dass seine Bewegung natürlich erscheint. Beispiel: Wenn du das Abbild einer Kreatur erstellst und bewegst, kannst du es so verändern, dass es zu laufen scheint.\n\nPhysische Interaktionen mit dem Abbild enttarnen es als Illusion, da Dinge es einfach durchdringen können. Eine Kreatur, die ihre Aktion verwendet, um das Abbild zu untersuchen, kann einen Intelligenzwurf (Nachforschungen) gegen deinen Zauberrettungswurf-SG ausführen. Erkennt eine Kreatur die Illusion als solche, wird das Abbild für sie durchscheinend.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:leid",
    "slug": "leid",
    "source": "srd51",
    "edition": "2014",
    "name": "Leid",
    "school": "necromancy",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du entfesselst eine infektiöse Krankheit bei einer Kreatur in Reichweite, die du sehen kannst. Das Ziel muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet das Ziel 14W6 nekrotischen Schaden, anderenfalls die Hälfte.\n\nDer Schaden kann die Trefferpunkte des Ziels nicht unter 1 senken. Scheitert der Wurf, ist das Trefferpunktemaximum des Ziels eine Stunde lang um den Betrag des erlittenen nekrotischen Schadens verringert. Effekte, die Krankheiten heilen, stellen das Trefferpunktemaximum der Kreatur vor Ablauf dieser Zeit wieder her.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:lenkendes-geschoss",
    "slug": "lenkendes-geschoss",
    "source": "srd51",
    "edition": "2014",
    "name": "Lenkendes Geschoss",
    "school": "evocation",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Runde",
    "description": "Ein Lichtblitz schießt auf eine Kreatur deiner Wahl in Reichweite zu. Führe einen Fernkampf-Zauberangriff gegen das Ziel aus. Bei einem Erfolg erleidet das Ziel 4W6 gleißenden Schaden. Dank des mystischen dämmrigen Lichts, das auf dem Ziel glitzert, ist der nächste Angriffswurf gegen das Ziel vor Ende deines nächsten Zugs im Vorteil.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 1. um 1W6.",
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:leuchtfeuer-der-hoffnung",
    "slug": "leuchtfeuer-der-hoffnung",
    "source": "srd51",
    "edition": "2014",
    "name": "Leuchtfeuer der Hoffnung",
    "school": "abjuration",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Dieser Zauber verleiht Hoffnung und Lebenskraft. Wähle eine beliebige Anzahl Kreaturen in Reichweite aus. Während der Wirkungsdauer ist jedes Ziel bei Weisheits- und Todesrettungswürfen im Vorteil und gewinnt durch Heilung die maximal mögliche Anzahl an Trefferpunkten zurück.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 99,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": [
            {
              "kind": "rollMode",
              "scope": {
                "test": "savingThrow",
                "ability": "wisdom"
              },
              "mode": "advantage"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:licht",
    "slug": "licht",
    "source": "srd51",
    "edition": "2014",
    "name": "Licht",
    "school": "evocation",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": "ein Glühwürmchen oder phosphoreszierendes Moos"
    },
    "duration": "1 Stunde",
    "description": "Du berührst einen Gegenstand, der in keiner Abmessung größer als drei Meter ist. Während der Wirkungsdauer strahlt dieser Gegenstand helles Licht in einem Radius von sechs Metern und dämmriges Licht im Radius von weiteren sechs Metern aus. Du kannst die Farbe des Lichts frei wählen. Wenn der Gegenstand mit etwas Blickdichtem abgedeckt wird, wird das Licht blockiert. Der Zauber endet vorzeitig, wenn du ihn erneut wirkst oder ihn als Aktion aufhebst.\n\nWählst du ein Ziel, das von einer feindlichen Kreatur gehalten oder getragen wird, muss diese einen Geschicklichkeitsrettungswurf ausführen, um den Zauber zu verhindern.",
    "higherLevels": null,
    "classes": [
      "bard",
      "cleric",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:maechtige-unsichtbarkeit",
    "slug": "maechtige-unsichtbarkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Mächtige Unsichtbarkeit",
    "school": "illusion",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du − oder eine Kreatur, die du berührst − wirst unsichtbar, bis der Zauber endet. Alles, was das Ziel trägt, ist unsichtbar, solange es an der Person bleibt.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": [],
          "condition": "invisible"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:maechtiges-trugbild",
    "slug": "maechtiges-trugbild",
    "source": "srd51",
    "edition": "2014",
    "name": "Mächtiges Trugbild",
    "school": "illusion",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Stück Vlies"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du erschaffst ein Abbild eines Objekts, einer Kreatur oder eines anderen sichtbaren Phänomens, das nicht größer als ein Würfel mit sechs Metern Kantenlänge sein darf. Das Abbild erscheint an einem Punkt in Reichweite und bleibt während der Wirkungsdauer bestehen. Es ist von der Realität nicht zu unterscheiden und simuliert auch die dazu passenden Geräusche, Gerüche und Temperatur. Da die Hitze oder Kälte eine Illusion ist, verursacht sie keinen Schaden. Du kannst keine Geräusche erzeugen, die laut genug sind, um Schallschaden zu verursachen oder eine Kreatur zu betäuben, und keinen Geruch, der Übelkeit auslösen könnte − wie den Gestank eines Troglodyten.\n\nSolange du dich in der Reichweite der Illusion befindest, kannst du mit deiner Aktion das Abbild an einen anderen Ort deiner Wahl in Reichweite bewegen. Dabei kannst du das Bild so verändern, dass seine Bewegung natürlich erscheint. Beispiel: Wenn du das Abbild einer Kreatur erstellst und bewegst, kannst du es so verändern, dass es zu laufen scheint. Außerdem kann die Illusion verschiedene Geräusche machen oder sogar ein Gespräch führen.\n\nPhysische Interaktionen mit dem Abbild enttarnen es als Illusion, da Dinge es einfach durchdringen können. Eine Kreatur, die ihre Aktion verwendet, um das Abbild zu untersuchen, kann einen Intelligenzwurf (Nachforschungen) gegen deinen Zauberrettungswurf-SG ausführen. Bei einem Erfolg erkennt eine Kreatur das Abbild als Illusion und es wird für sie durchscheinend. Die anderen sensorischen Eigenschaften werden ebenfalls abgeschwächt.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades oder höher nutzt, bleibt der Zauber bestehen, bis er gebannt wird und erfordert keine Konzentration deinerseits.",
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:magie-bannen",
    "slug": "magie-bannen",
    "source": "srd51",
    "edition": "2014",
    "name": "Magie bannen",
    "school": "abjuration",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Wähle eine Kreatur, ein Objekt oder einen magischen Effekt in Reichweite. Jeder Zauber des 3. Grades oder niedriger, der auf dem Ziel liegt, endet. Führe für jeden Zauber des 4. Grades oder höher, der auf dem Ziel liegt, einen Attributswurf mit deinem Attribut zum Zauberwirken aus. Der SG ist gleich 10 + der Grad des Zaubers. Bei einem erfolgreichen Wurf endet der Zauber.",
    "higherLevels": "Wenn du diesen Zauber wirkst, indem du einen Zauberplatz des 4. Grades oder höher nutzt, beendest du automatisch die Effekte von Zaubern, die auf dem Ziel liegen und deren Grad gleich oder niedriger als der Grad des Zauberplatzes ist, den du gerade nutzt.",
    "classes": [
      "bard",
      "druid",
      "warlock",
      "cleric",
      "wizard",
      "paladin",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:magie-entdecken",
    "slug": "magie-entdecken",
    "source": "srd51",
    "edition": "2014",
    "name": "Magie entdecken",
    "school": "divination",
    "level": 1,
    "ritual": true,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Während der Wirkungsdauer nimmst du die Gegenwart von Magie im Abstand von bis zu neun Metern von dir wahr. Wenn du auf diese Weise Magie wahrnimmst, kannst du deine Aktion verwenden, um schwache Auren um sichtbare magische Kreaturen oder Objekte sowie ihre magische Schule zu erkennen, falls vorhanden.\n\nDieser Zauber durchdringt die meisten Barrieren, wird aber von 30 Zentimetern Stein, 2,5 Zentimetern gewöhnlichem Metall, dünnem Bleiblech sowie von einem Meter Holz oder Erde blockiert.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "cleric",
      "wizard",
      "paladin",
      "ranger",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:magierhand",
    "slug": "magierhand",
    "source": "srd51",
    "edition": "2014",
    "name": "Magierhand",
    "school": "conjuration",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Minute",
    "description": "Eine spektrale, schwebende Hand erscheint in Reichweite an einem Punkt deiner Wahl. Die Hand bleibt während der Wirkungsdauer bestehen, oder bis du sie als Aktion beendest. Die Hand verschwindet, wenn sie mehr als neun Meter von dir entfernt ist oder falls du den Zauber erneut wirkst.\n\nDu kannst eine Aktion verwenden, um die Hand zu kontrollieren. Damit kannst du mit Gegenständen interagieren, unverschlossene Türen oder Behälter öffnen, Gegenstände in einem Behälter verstauen oder daraus hervorholen oder den Inhalt einer Phiole ausgießen. Wann immer du sie kontrollierst, kannst du sie um bis zu neun Meter bewegen.\n\nDie Hand kann nicht angreifen, keine magischen Gegenstände aktivieren und nicht mehr als 5 Kilogramm Gewicht tragen.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:magierruestung",
    "slug": "magierruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Magierrüstung",
    "school": "abjuration",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Stück gehärtetes Leder"
    },
    "duration": "8 Stunden",
    "description": "Du berührst eine willige Kreatur, die keine Rüstung trägt. Sie wird von einer schützenden magischen Energie umgeben, bis der Zauber endet. Die Basis-Rüstungsklasse des Ziels beträgt 13 + sein Geschicklichkeitsmodifikator. Der Zauber endet vorzeitig, wenn das Ziel eine Rüstung anlegt oder du den Zauber als Aktion beendest.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null,
            "endsOnRest": "longRest"
          },
          "changes": [
            {
              "kind": "armorClassFormula",
              "formula": {
                "name": "Magierrüstung",
                "base": 13,
                "abilities": [
                  "dexterity"
                ]
              }
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:magische-aura-des-arkanisten",
    "slug": "magische-aura-des-arkanisten",
    "source": "srd51",
    "edition": "2014",
    "name": "Magische Aura des Arkanisten",
    "school": "illusion",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein kleines Quadrat aus Seide"
    },
    "duration": "24 Stunden",
    "description": "Du berührst eine Kreatur oder einen Gegenstand und platzierst damit eine Illusion, so dass Erkenntniszauber falsche Informationen darüber vermitteln. Beim Ziel kann es sich um eine bereitwillige Kreatur oder um einen Gegenstand handeln, der nicht von einer anderen Kreatur getragen wird.\n\nWenn du diesen Zauber wirkst, wähle einen oder beide der folgenden Effekte. Der Effekt bleibt für die Wirkungsdauer bestehen. Wenn du diesen Zauber 30 Tage lang auf dieselbe Kreatur oder denselben Gegenstand wirkst und dabei jedes Mal denselben Effekt auswählst, hält die Illusion an, bis sie gebannt wird.\n\n**Falsche Aura:** Du veränderst die Art, wie das Ziel für Zauber und magische Effekte wie Magie entdecken erscheint, die magische Auren entdecken. Du kannst einen nichtmagischen Gegenstand magisch oder einen magischen Gegenstand nichtmagisch erscheinen lassen oder die magische Aura des Gegenstands verändern, so dass er einer Schule der Magie deiner Wahl angehören zu scheint. Wirkst du diesen Effekt auf einen Gegenstand, kannst du entscheiden, dass die Illusion von jeder Kreatur entdeckt wird, die den Gegenstand aufnimmt.\n\n**Maskierung:** Du veränderst die Art, wie das Ziel für Zauber und magische Effekte erscheint, die Kreaturentypen entdecken (wie das göttliche Gespür des Paladins oder die Auslösebedingung des Zaubers Symbol). Du wählst einen Kreaturentyp aus und andere Zauber und magische Effekte behandeln das Ziel, als sei es eine Kreatur dieses Typs oder dieser Gesinnung.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:magische-waffe",
    "slug": "magische-waffe",
    "source": "srd51",
    "edition": "2014",
    "name": "Magische Waffe",
    "school": "transmutation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Bonusaktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du berührst eine nichtmagische Waffe. Während der Wirkungsdauer gilt diese Waffe als magisch mit einem Bonus von +1 bei Angriffs- und Schadenswürfen.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 4. Grades oder höher nutzt, steigt der Bonus auf +2. Mit einem Zauberplatz des 6. Grades oder höher steigt der Bonus auf +3.",
    "classes": [
      "wizard",
      "paladin"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": null
          },
          "changes": [
            {
              "kind": "weaponBonus",
              "attack": 1,
              "damage": 1,
              "when": "meleeWeapon"
            },
            {
              "kind": "weaponBonus",
              "attack": 1,
              "damage": 1,
              "when": "rangedWeapon"
            }
          ],
          "higherSlots": [
            {
              "minSlot": 4,
              "changes": [
                {
                  "kind": "weaponBonus",
                  "attack": 2,
                  "damage": 2,
                  "when": "meleeWeapon"
                },
                {
                  "kind": "weaponBonus",
                  "attack": 2,
                  "damage": 2,
                  "when": "rangedWeapon"
                }
              ]
            },
            {
              "minSlot": 6,
              "changes": [
                {
                  "kind": "weaponBonus",
                  "attack": 3,
                  "damage": 3,
                  "when": "meleeWeapon"
                },
                {
                  "kind": "weaponBonus",
                  "attack": 3,
                  "damage": 3,
                  "when": "rangedWeapon"
                }
              ]
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:magischer-mund",
    "slug": "magischer-mund",
    "source": "srd51",
    "edition": "2014",
    "name": "Magischer Mund",
    "school": "illusion",
    "level": 2,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine kleine Honigwabe und Jadestaub im Wert von mindestens 10 GM, den der Zauber verbraucht"
    },
    "duration": "Bis der Zauber gebannt wird",
    "description": "Du implantierst eine Botschaft in einen Gegenstand in Reichweite. Diese Nachricht wird bei einer bestimmten Auslösebedingung ausgesprochen.\n\nWähle einen Gegenstand, den du sehen kannst und der nicht von einer anderen Kreatur getragen oder gehalten wird. Sprich dann eine Nachricht von maximal 25 Wörtern. Sie kann über einen Zeitraum von bis zu zehn Minuten übermittelt werden.\n\nBestimme dann den Umstand, der den Zauber auslöst und deine Nachricht übermittelt.\n\nTritt dieser Umstand ein, erscheint ein magischer Mund auf dem Gegenstand und spricht die Botschaft in deiner Stimme und in derselben Lautstärke.\n\nVerfügt der gewählte Gegenstand über einen Mund oder etwas, das wie ein Mund aussieht, etwa der Mund einer Statue, erscheint der magische Mund dort, so dass die Worte aus dem Mund des Gegenstands zu kommen scheinen. Wenn du diesen Zauber wirkst, kannst du entscheiden, ob er nach dem Übermitteln der Botschaft endet, oder bestehen bleibt und die Botschaft immer wiederholt, wenn die Auslösebedingung erfüllt ist.\n\nDie Auslösebedingung kann so allgemein oder so detailliert sein, wie du willst. Sie muss jedoch auf sichtbaren und hörbaren Umständen basieren, die im Abstand von bis zu neun Metern um den Gegenstand auftreten. Beispielweise könntest du den Mund anweisen, die Botschaft zu sprechen, wenn sich eine Kreatur dem Gegenstand im Abstand von neun Metern nähert oder wenn eine Silberglocke im Abstand von bis zu neun Metern um ihn läutet.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:magisches-gefaess",
    "slug": "magisches-gefaess",
    "source": "srd51",
    "edition": "2014",
    "name": "Magisches Gefäß",
    "school": "necromancy",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Edelstein, ein Kristall, eine Reliquie oder ein anderer verzierter Behälter im Wert von mindestens 500 GM"
    },
    "duration": "Bis der Zauber gebannt wird",
    "description": "Dein Körper verfällt in einen katatonischen Zustand, während deine Seele deinen Körper verlässt und in den Behälter eindringt, den du als Materialkomponente des Zaubers verwendest. Während sich deine Seele im Behälter befindet, nimmst du deine Umgebung wahr, als würdest du dich im Bereich des Behälters aufhalten. Du kannst dich nicht bewegen oder reagieren.\n\nAls einzige mögliche Aktion kannst du deine Seele bis zu 30 Meter außerhalb des Behälters projizieren und entweder in deinen lebenden Körper zurückkehren − und den Zauber beenden − oder versuchen, dich des Körpers eines Humanoiden zu bemächtigen.\n\nDu kannst versuchen, von einem beliebigen Humanoiden im Abstand von bis zu 30 Metern von dir Besitz zu ergreifen, den du sehen kannst.\n\nAusgenommen sind Kreaturen, die unter dem Zauber Schutz vor Gut und Böse oder Schutzkreis stehen. Das Ziel muss einen Charismarettungswurf ausführen. Scheitert der Wurf, besetzt deine Seele den Körper des Ziels und dessen Seele wird im Behälter gefangen. Bei einem Erfolg widersteht das Ziel dir und du kannst 24 Stunden lang keinen weiteren Versuch unternehmen.\n\nSobald du vom Körper einer Kreatur Besitz ergriffen hast, kontrollierst du ihn. Deine Spielwerte werden durch die Werte der Kreatur ersetzt, du behältst jedoch deine Gesinnung sowie deine Intelligenz-, Weisheits- und Charismawerte.\n\nDu behältst zudem die Vorzüge deiner eigenen Klassenmerkmale. Verfügt das Ziel über Klassenstufen, kannst du keine seiner Klassenmerkmale verwenden.\n\nWährenddessen kann die Seele der Kreatur die Umgebung um den Behälter mit ihren eigenen Sinnen wahrnehmen, kann sich jedoch nicht bewegen und keine Aktionen ausführen.\n\nWährend du von einem Körper Besitz ergriffen hast, kannst du als Aktion vom Wirtskörper zum Behälter zurückkehren, sofern sich dieser im Abstand von bis zu 30 Metern von dir befindet.\n\nDadurch wird die Seele der Kreatur in ihren Körper zurückbefördert. Stirbt der Wirtskörper, während du dich darin befindest, stirbt die Kreatur und du musst einen Charismarettungswurf gegen deinen eigenen Zauberrettungswurf-SG ausführen. Bei einem Erfolg kehrst du in den Behälter zurück, wenn er sich im Abstand von bis zu 30 Metern von dir befindet. Anderenfalls stirbst du.\n\nWird der Behälter zerstört oder endet der Zauber, kehrt deine Seele sofort in deinen Körper zurück. Befindet sich dein Körper mehr als 30 Meter von dir entfernt oder ist dein Körper tot, wenn du in ihn zurückkehren willst, stirbst du. Befindet sich die Seele einer anderen Kreatur im Behälter, wenn er zerstört wird, kehrt ihre Seele in ihren Körper zurück, sofern dieser am Leben ist und sich im Abstand von bis zu 30 Metern von ihr befindet.\n\nAnsonsten stirbt die Kreatur.\n\nWenn der Zauber endet, wird der Behälter zerstört.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:magisches-geschoss",
    "slug": "magisches-geschoss",
    "source": "srd51",
    "edition": "2014",
    "name": "Magisches Geschoss",
    "school": "evocation",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du erschaffst drei leuchtende Wurfpfeile aus magischer Energie. Jeder Pfeil trifft eine Kreatur deiner Wahl in Reichweite, die du sehen kannst. Ein Pfeil fügt seinem Ziel 1W4+1 Energieschaden zu. Die Wurfpfeile treffen alle gleichzeitig und du kannst bestimmen, ob sie dieselbe oder verschiedene Kreaturen treffen.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, wird pro Grad über dem 1. ein weiterer Pfeil erschaffen.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:massen-einfluesterung",
    "slug": "massen-einfluesterung",
    "source": "srd51",
    "edition": "2014",
    "name": "Massen-Einflüsterung",
    "school": "enchantment",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": "eine Schlangenzunge und entweder eine kleine Honigwabe oder ein Tropfen süßes Öl"
    },
    "duration": "24 Stunden",
    "description": "Du schlägst eine Vorgehensweise vor (auf einen oder zwei Sätze beschränkt) und beeinflusst auf magische Weise bis zu zwölf Kreaturen deiner Wahl in Reichweite, die du sehen kannst und die dich hören und verstehen können. Kreaturen, die nicht bezaubert werden können, sind gegen diesen Effekt immun. Die Einflüsterung muss so formuliert sein, dass die vorgeschlagene Vorgehensweise angemessen erscheint.\n\nAufforderungen, sich selbst zu erstechen, sich in einen Speer zu stürzen, sich anzuzünden oder auf andere Weise zu verletzen, heben die Wirkung des Zaubers auf.\n\nJedes Ziel muss einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, führt es die von dir beschriebene Vorgehensweise nach Kräften aus.\n\nDie vorgeschlagene Vorgehensweise kann während der gesamten Wirkungsdauer fortgesetzt werden. Wenn die vorgeschlagene Aktivität in kürzerer Zeit abgeschlossen werden kann, endet der Zauber, sobald das Ziel die Aktivität beendet hat.\n\nDu kannst auch Bedingungen festlegen, die während der Wirkungsdauer eine besondere Handlung auslösen. Beispielsweise könntest du vorschlagen, dass eine Gruppe Soldaten dem ersten Bettler, den sie treffen, all ihr Geld geben. Wird die Bedingung vor Ablauf der Wirkungsdauer nicht erfüllt, wird die Handlung nicht ausgeführt.\n\nFügt einer deiner Begleiter oder du einer Kreatur Schaden zu, die von diesem Zauber betroffen ist, endet der Zauber für diese Kreatur.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 7. Grades nutzt, beträgt die Wirkungsdauer zehn Tage. Bei einem Zauberplatz des 8. Grades beträgt die Wirkungsdauer 30 Tage. Bei einem Zauberplatz des 9. Grades beträgt die Wirkungsdauer ein Jahr und einen Tag.",
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:massen-heilendes-wort",
    "slug": "massen-heilendes-wort",
    "source": "srd51",
    "edition": "2014",
    "name": "Massen-Heilendes Wort",
    "school": "evocation",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Bonusaktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du sprichst magische Worte der Heilung und bis zu sechs Kreaturen deiner Wahl in Reichweite, die du sehen kannst, erhalten Trefferpunkte in Höhe von 1W4 + deinem Zauberwirken-Attributsmodifikator zurück. Dieser Zauber wirkt nicht auf Untote oder Konstrukte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 4. Grades oder höher nutzt, steigt die Heilung für jeden Grad über dem 3. um 1W4.",
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "heal",
          "targets": {
            "allies": 6,
            "perSlotAbove": 0
          },
          "amount": "entered",
          "roll": {
            "dice": "1W4",
            "dicePerSlotAbove": 1,
            "ability": "spellcasting"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:massen-heilung",
    "slug": "massen-heilung",
    "source": "srd51",
    "edition": "2014",
    "name": "Massen-Heilung",
    "school": "evocation",
    "level": 9,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Eine Flut aus heilender Energie strömt von dir zu verletzten Kreaturen um dich herum. Du stellst bis zu 700 Trefferpunkte wieder her, die du auf eine beliebige Anzahl an Kreaturen in Reichweite aufteilen kannst, die du sehen kannst. Kreaturen, die von diesem Zauber geheilt werden, werden auch von sämtlichen Krankheiten befreit, sowie von Effekten, die sie blind oder taub machen. Dieser Zauber wirkt nicht auf Untote oder Konstrukte.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "heal",
          "targets": {
            "allies": 99,
            "perSlotAbove": 0
          },
          "amount": "entered",
          "shared": {
            "total": 700
          }
        },
        {
          "kind": "removeConditions",
          "targets": {
            "allies": 99,
            "perSlotAbove": 0
          },
          "conditions": [
            "blinded",
            "deafened"
          ],
          "pick": "all"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:massen-wunden-heilen",
    "slug": "massen-wunden-heilen",
    "source": "srd51",
    "edition": "2014",
    "name": "Massen-Wunden heilen",
    "school": "evocation",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Eine Woge aus heilender Energie geht von einem Punkt deiner Wahl in Reichweite aus. Wähle bis zu sechs Kreaturen innerhalb einer Sphäre mit einem Radius von neun Metern aus, die um den Zielort zentriert ist. Jedes Ziel gewinnt Trefferpunkte in Höhe von 3W8 + deinem Zauberwirken-Attributsmodifikator zurück. Dieser Zauber wirkt nicht auf Untote oder Konstrukte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades oder höher nutzt, steigt die Heilung für jeden Grad über dem 5. um 1W8.",
    "classes": [
      "bard",
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "heal",
          "targets": {
            "allies": 6,
            "perSlotAbove": 0
          },
          "amount": "entered",
          "roll": {
            "dice": "3W8",
            "dicePerSlotAbove": 1,
            "ability": "spellcasting"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:metall-erhitzen",
    "slug": "metall-erhitzen",
    "source": "srd51",
    "edition": "2014",
    "name": "Metall erhitzen",
    "school": "transmutation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Stück Eisen und eine Flamme"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Wähle einen verarbeiteten Gegenstand aus Metall in Reichweite, den du sehen kannst − etwa eine metallene Waffe oder eine schwere oder mittelschwere Rüstung. Du lässt den Gegenstand glühend heiß werden. Wenn du den Zauber wirkst, erleiden alle Kreaturen in physischem Kontakt mit dem Gegenstand 2W8 Feuerschaden. Bis der Zauber endet, kannst du in jedem deiner darauffolgenden Züge eine Bonusaktion verwenden, um diesen Schaden erneut zu verursachen.\n\nTrägt eine Kreatur den Gegenstand oder hält sie ihn in der Hand, während sie den Schaden erleidet, muss sie einen Konstitutionsrettungswurf bestehen, um den Gegenstand falls möglich fallenzulassen.\n\nFalls sie den Gegenstand nicht fallenlässt, ist sie bis zum Beginn deines nächsten Zuges bei Angriffs- und Attributswürfen im Nachteil.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 2. um 1W8.",
    "classes": [
      "bard",
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:meteoritenschwarm",
    "slug": "meteoritenschwarm",
    "source": "srd51",
    "edition": "2014",
    "name": "Meteoritenschwarm",
    "school": "evocation",
    "level": 9,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "1,6 km",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Lodernde Feuerkugeln stürzen an vier verschiedenen Punkten in Reichweite zu Boden, die du sehen kannst. Jede Kreatur in einer Sphäre mit einem Radius von zwölf Metern um jeden gewählten Punkt muss einen Geschicklichkeitsrettungswurf ausführen. Die Sphäre breitet sich um Ecken aus. Scheitert der Wurf, erleidet die Kreatur 20W6 Feuerschaden und 20W6 Wuchtschaden, anderenfalls die Hälfte. Kreaturen im Wirkungsbereich von mehr als einem feurigen Ausbruch sind nur einmal betroffen.\n\nDer Zauber verursacht Schaden bei Gegenständen in der Umgebung und entzündet brennbare Gegenstände, die nicht getragen oder gehalten werden.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:mit-pflanzen-sprechen",
    "slug": "mit-pflanzen-sprechen",
    "source": "srd51",
    "edition": "2014",
    "name": "Mit Pflanzen sprechen",
    "school": "transmutation",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst (Radius von 9 m)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "10 Minuten",
    "description": "Du erfüllst Pflanzen im Abstand von bis zu neun Metern von dir mit begrenztem Bewusstsein und Leben, so dass sie mit dir kommunizieren und einfache Befehle befolgen können. Du kannst die Pflanzen über Ereignisse des letzten Tags im Bereich des Zaubers befragen und so Information über vorbeiziehende Kreaturen, das Wetter und andere Umstände erhalten.\n\nDu kannst auch schwieriges Gelände wie Dickicht oder Unterholz aufgrund von Pflanzenwachstum für die Wirkungsdauer in normales Gelände verwandeln. Gleichermaßen kannst du normales Gelände mit Pflanzen für die Wirkungsdauer zu schwierigem Gelände machen, indem Ranken und Äste beispielsweise Verfolger behindern.\n\nNach Ermessen des SL könnten die Pflanzen auch andere Aufgaben für dich erfüllen. Der Zauber ermöglicht es ihnen zwar nicht, sich zu entwurzeln und umherzulaufen, aber sie sind in der Lage, ihre Zweige, Ranken und Stiele frei zu bewegen.\n\nBefindet sich eine Pflanzenkreatur in der Umgebung, kannst du mit ihr kommunizieren, als würdet ihr dieselbe Sprache sprechen. Du kannst sie jedoch nicht magisch beeinflussen.\n\nDieser Zauber kann bewirken, dass Pflanzen, die mit dem Zauber Verstricken erschaffen wurden, eine festgesetzte Kreatur freilassen.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:mit-stein-verschmelzen",
    "slug": "mit-stein-verschmelzen",
    "source": "srd51",
    "edition": "2014",
    "name": "Mit Stein verschmelzen",
    "school": "transmutation",
    "level": 3,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "8 Stunden",
    "description": "Du betrittst einen steinernen Gegenstand oder eine Oberfläche, die groß genug ist, um deinen Körper aufzunehmen, und verschmilzt für die Wirkungsdauer mitsamt deiner gesamten Ausrüstung mit dem Stein. Du verwendest deine Bewegungsrate, um an einem Punkt, den du berühren kannst, in den Stein zu treten. Du bist nicht sichtbar und kannst nur auf magische Weise wahrgenommen werden.\n\nWährend du mit dem Stein verschmolzen bist, kannst du nicht sehen, was außerhalb vor sich geht. Du bist zudem bei Weisheitswürfen (Wahrnehmung), um Geräusche von außen zu hören, im Nachteil.\n\nDu bemerkst, wie die Zeit vergeht, und kannst Zauber auf dich selbst wirken. Zudem kannst du deine Bewegungsrate verwenden, um den Stein dort zu verlassen, wo du ihn betreten hast. Dadurch endet der Zauber. Anderenfalls kannst du dich nicht bewegen.\n\nGeringer physischer Schaden am Stein verletzt dich nicht. Wird er teilweise zerstört oder seine Form verändert, so dass du nicht mehr hineinpasst, wirst du ausgestoßen und erleidest 6W6 Wuchtschaden. Wird der Stein vollständig zerstört oder in eine andere Substanz verwandelt, wirst du ausgestoßen und erleidest 50 Wuchtschaden. Wenn du ausgestoßen wirst, fällst du auf eine freie Stelle, die deinem Eintrittsort am nächsten liegt.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:mit-tieren-sprechen",
    "slug": "mit-tieren-sprechen",
    "source": "srd51",
    "edition": "2014",
    "name": "Mit Tieren sprechen",
    "school": "divination",
    "level": 1,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "10 Minuten",
    "description": "Für die Wirkungsdauer kannst du Tiere verstehen und verbal mit ihnen kommunizieren. Das Wissen und die Wahrnehmung vieler Tiere wird durch ihre Intelligenz eingeschränkt. Sie sind jedoch zumindest in der Lage, Informationen über nahe Orte und Monster mitzuteilen − sowie über Ereignisse, die sie wahrnehmen können oder innerhalb des letzten Tages erlebt haben. Nach Ermessen des SL kannst du ein Tier überreden, dir einen kleinen Gefallen zu erweisen.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:mit-toten-sprechen",
    "slug": "mit-toten-sprechen",
    "source": "srd51",
    "edition": "2014",
    "name": "Mit Toten sprechen",
    "school": "necromancy",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "3 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "brennender Weihrauch"
    },
    "duration": "10 Minuten",
    "description": "Du erfüllst einen Leichnam deiner Wahl in Reichweite mit dem Anschein von Leben und Intelligenz, damit er Fragen beantworten kann, die du ihm stellst. Die Leiche muss einen Mund besitzen und darf nicht untot sein. Der Zauber scheitert, wenn die Leiche innerhalb der letzten zehn Tage bereits Ziel dieses Zaubers war.\n\nBis der Zauber endet, kannst du der Leiche bis zu fünf Fragen stellen. Die Leiche besitzt nur das Wissen, das sie zu Lebzeiten hatte, und spricht nur die zu Lebzeiten bekannten Sprachen. Die Antworten sind normalerweise kurz, kryptisch oder monoton. Der Leichnam muss dir nicht wahrheitsgemäß antworten, wenn du ihm feindlich gesinnt bist oder er dich als Feind ansieht. Dieser Zauber bringt nicht die Seele der Kreatur in ihren Körper zurück, nur ihren belebenden Geist. Daher kann die Leiche keine neuen Informationen erhalten, nichts verstehen, das nach ihrem Tod geschehen ist, und nicht über zukünftige Ereignisse mutmaßen.",
    "higherLevels": null,
    "classes": [
      "bard",
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:mondstrahl",
    "slug": "mondstrahl",
    "source": "srd51",
    "edition": "2014",
    "name": "Mondstrahl",
    "school": "evocation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "mehrere Samen einer Mondsamenpflanze und ein Stück schimmernder Feldspat"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Ein silbriger Strahl fahlen Lichts scheint in einem zwölf Meter hohen Zylinder mit einem Radius von bis zu 1,5 Metern herab, der auf einem Punkt in Reichweite zentriert ist. Bis der Zauber endet, erfüllt dämmriges Licht den Zylinder.\n\nWenn eine Kreatur den Bereich des Zaubers in einem Zug erstmals betritt oder ihren Zug darin beginnt, wird sie von geisterhaften Flammen eingehüllt, die brennende Schmerzen verursachen. Sie muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet sie 2W10 gleißenden Schaden, anderenfalls die Hälfte.\n\nEin Gestaltwandler ist bei diesem Rettungswurf im Nachteil. Scheitert der Wurf, nimmt der Gestaltwandler zudem sofort seine ursprüngliche Gestalt an und kann keine andere Gestalt annehmen, bis er das Licht des Zaubers verlässt.\n\nNachdem du den Zauber gewirkt hast, kannst du den Mondstrahl in jedem deiner Züge als Aktion 18 Meter in eine beliebige Richtung bewegen.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 2. um 1W10.",
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:monster-beherrschen",
    "slug": "monster-beherrschen",
    "source": "srd51",
    "edition": "2014",
    "name": "Monster beherrschen",
    "school": "enchantment",
    "level": 8,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du versuchst, eine Kreatur in Reichweite zu betören, die du sehen kannst. Sie muss einen Weisheitsrettungswurf bestehen oder sie wird für die Wirkungsdauer von dir bezaubert. Wenn du oder deine Verbündeten gegen die Kreatur kämpfen, ist sie beim Rettungswurf im Vorteil.\n\nWährend die Kreatur bezaubert ist und ihr euch auf derselben Existenzebene aufhaltet, verfügst du über eine telepathische Verbindung mit ihr. Diese kannst du verwenden, um der Kreatur Befehle zu erteilen, solange du bei Bewusstsein bist (erfordert keine Aktion). Die Kreatur befolgt diese nach Kräften.\n\nDu kannst eine einfache, allgemeine Aktion angeben, wie „Greife diese Kreatur an“, „Lauf dorthin“ oder „Hole diesen Gegenstand“. Wenn die Kreatur den Befehl erfüllt hat und keine weiteren Anweisungen von dir erhält, verteidigt sie sich und versucht nach Kräften, am Leben zu bleiben.\n\nDu kannst eine Aktion verwenden, um vollständige und präzise Kontrolle über das Ziel zu erlangen.\n\nBis zum Ende deines nächsten Zugs führt die Kreatur nur Aktionen deiner Wahl aus und tut nichts, was du ihr nicht erlaubst. Währenddessen kannst du die Kreatur auch reagieren lassen, allerdings musst du dafür deine eigene Reaktion verwenden.\n\nJedes Mal, wenn das Ziel Schaden erleidet, führt es einen neuen Weisheitsrettungswurf gegen den Zauber aus. Ist der Rettungswurf erfolgreich, endet der Zauber.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 9. Grades nutzt, ändert sich die Wirkungsdauer zu: Konzentration, bis zu 8 Stunden.",
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:monster-festhalten",
    "slug": "monster-festhalten",
    "source": "srd51",
    "edition": "2014",
    "name": "Monster festhalten",
    "school": "enchantment",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein kleines, gerades Stück Eisen"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Wähle eine Kreatur in Reichweite, die du sehen kannst. Das Ziel muss einen Weisheitsrettungswurf ausführen oder es wird für die Wirkungsdauer gelähmt. Dieser Zauber wirkt nicht auf Untote.\n\nAm Ende jedes seiner Züge kann das Ziel einen weiteren Weisheitsrettungswurf ausführen.\n\nBei einem Erfolg endet die Wirkung des Zaubers auf das Ziel.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades oder höher nutzt, kannst du für jeden Grad über dem 5. eine zusätzliche Kreatur als Ziel wählen. Die Kreaturen müssen sich im Abstand von bis zu neun Metern voneinander befinden, wenn du sie als Ziel wählst.",
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:nahrung-und-wasser-erschaffen",
    "slug": "nahrung-und-wasser-erschaffen",
    "source": "srd51",
    "edition": "2014",
    "name": "Nahrung und Wasser erschaffen",
    "school": "conjuration",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du erschaffst 22,5 Kilogramm Nahrung und 120 Liter Wasser auf dem Boden oder in Behältern in Reichweite. Diese Vorräte reichen aus, um bis zu fünfzehn Humanoide oder fünf Reittiere 24 Stunden lang zu versorgen. Das Essen ist fade, aber nahrhaft, und verdirbt, wenn es nicht innerhalb von 24 Stunden gegessen wird. Das Wasser ist sauber und verdirbt nicht.",
    "higherLevels": null,
    "classes": [
      "cleric",
      "paladin"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:nahrung-und-wasser-reinigen",
    "slug": "nahrung-und-wasser-reinigen",
    "source": "srd51",
    "edition": "2014",
    "name": "Nahrung und Wasser reinigen",
    "school": "transmutation",
    "level": 1,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "3 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Alle nichtmagischen Nahrungsmittel und Getränke in einer Sphäre mit einem Radius von 1,5 Metern, die auf einen Punkt deiner Wahl in Reichweite zentriert ist, werden von Giften und Krankheiten gereinigt.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric",
      "paladin"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:nebelschritt",
    "slug": "nebelschritt",
    "source": "srd51",
    "edition": "2014",
    "name": "Nebelschritt",
    "school": "conjuration",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Bonusaktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du wirst kurz von einem silbrigen Nebel umgeben und teleportierst dich bis zu neun Meter weit an eine freie Stelle, die du sehen kannst.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:nebelwolke",
    "slug": "nebelwolke",
    "source": "srd51",
    "edition": "2014",
    "name": "Nebelwolke",
    "school": "conjuration",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du erschaffst eine Sphäre aus Nebel mit einem Radius von sechs Metern an einem Ort in Reichweite.\n\nDie Sphäre breitet sich um Ecken aus und ihr Bereich ist komplett verschleiert. Sie bleibt für die Wirkungsdauer bestehen oder bis ein mäßiger oder stärkerer Wind (mindestens 16 Kilometer pro Stunde) den Nebel auflöst.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, steigt der Radius des Nebels für jeden Grad über dem 1. um sechs Meter.",
    "classes": [
      "druid",
      "wizard",
      "ranger",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:netz",
    "slug": "netz",
    "source": "srd51",
    "edition": "2014",
    "name": "Netz",
    "school": "conjuration",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "einige Spinnweben"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du beschwörst eine Masse aus dichten, klebrigen Netzen an einem Ort deiner Wahl in Reichweite.\n\nWährend der Wirkungsdauer füllen die Netze einen würfelförmigen Bereich mit sechs Metern Kantenlänge. Die Netze gelten als schwieriges Gelände und verschleiern den Bereich leicht.\n\nWenn sich die Spinnweben nicht zwischen zwei festen Gegenständen wie Mauern oder Bäumen befinden oder über einen Fußboden, eine Wand oder eine Decke gespannt sind, fällt das beschworene Netz in sich zusammen und der Zauber endet zu Beginn deines nächsten Zugs. Netze, die über eine flache Oberfläche ausgebreitet sind, besitzen eine Dicke von 1,5 Metern.\n\nJede Kreatur, die ihren Zug in den Netzen beginnt oder diese während ihres Zugs betritt, muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, ist die Kreatur festgesetzt, solange sie sich in den Netzen befindet oder bis sie sich befreit.\n\nEine von den Netzen festgesetzte Kreatur kann als Aktion einen Stärkewurf gegen deinen Zauberrettungswurf-SG ausführen. Bei einem Erfolg ist sie nicht länger festgesetzt.\n\nDie Netze sind brennbar. Alle Netze innerhalb eines würfelförmigen Bereichs mit 1,5 Metern Kantenlänge verbrennen innerhalb von einer Runde, wenn sie mit Feuer in Kontakt kommen, und verursachen dabei bei allen Kreaturen, die ihren Zug im Feuer beginnen, 2W4 Feuerschaden.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:notfall",
    "slug": "notfall",
    "source": "srd51",
    "edition": "2014",
    "name": "Notfall",
    "school": "evocation",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "10 Minuten",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine kleine Statue deiner selbst aus Elfenbein und mit Edelsteinen verziert im Wert von mindestens 1.500 GM"
    },
    "duration": "10 Tage",
    "description": "Wähle einen Zauber des höchstens 5. Grades, den du auf dich selbst wirken kannst und dessen Zeitaufwand eine Aktion beträgt. Du wirkst diesen Zauber (auch Notfallzauber genannt) gemeinsam mit Notfall und verbrauchst Zauberplätze für beide. Der Notfallzauber tritt allerdings erst in Kraft, wenn ein bestimmter Umstand eintritt, den du beschreibst, wenn du die beiden Zauber wirkst. Beispiel: Wirkst du Notfall gemeinsam mit Wasser atmen, kannst du bestimmen, dass Wasser atmen in Kraft tritt, wenn du in Wasser oder einer ähnlichen Flüssigkeit untertauchst.\n\nDer Notfallzauber tritt sofort in Kraft, wenn der Umstand das erste Mal auftritt, egal, ob du es willst oder nicht. Danach endet Notfall.\n\nDer Notfallzauber wirkt nur auf dich, selbst wenn er normalerweise auch auf andere Ziele gewirkt werden könnte. Du kannst immer nur einen Notfallzauber gleichzeitig verwenden. Wirkst du diesen Zauber erneut, endet der Effekt eines anderen Notfallzaubers auf dich. Notfall endet auch, wenn du die Materialkomponenten nicht mehr bei dir hast.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:person-beherrschen",
    "slug": "person-beherrschen",
    "source": "srd51",
    "edition": "2014",
    "name": "Person beherrschen",
    "school": "enchantment",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du versuchst, eine humanoide Kreatur in Reichweite zu betören, die du sehen kannst. Sie muss einen Weisheitsrettungswurf bestehen oder sie wird für die Wirkungsdauer von dir bezaubert. Wenn du oder deine Verbündeten gegen die Kreatur kämpfen, ist sie beim Rettungswurf im Vorteil.\n\nWährend das Ziel bezaubert ist und ihr euch auf derselben Existenzebene aufhaltet, verfügst du über eine telepathische Verbindung zu ihm. Diese kannst du verwenden, um der Kreatur Befehle zu erteilen, solange du bei Bewusstsein bist (erfordert keine Aktion). Die Kreatur befolgt diese nach Kräften.\n\nDu kannst eine einfache, allgemeine Aktion angeben, wie „Greife diese Kreatur an“, „Lauf dorthin“ oder „Hole diesen Gegenstand“. Wenn die Kreatur den Befehl erfüllt hat und keine weiteren Anweisungen von dir erhält, verteidigt sie sich und versucht nach Kräften, am Leben zu bleiben.\n\nDu kannst eine Aktion verwenden, um vollständige und präzise Kontrolle über das Ziel zu erlangen.\n\nBis zum Ende deines nächsten Zugs führt die Kreatur nur Aktionen deiner Wahl aus und tut nichts, was du ihr nicht erlaubst. Währenddessen kannst du die Kreatur auch reagieren lassen, allerdings musst du dafür deine eigene Reaktion verwenden.\n\nJedes Mal, wenn das Ziel Schaden erleidet, führt es einen neuen Weisheitsrettungswurf gegen den Zauber aus. Ist der Rettungswurf erfolgreich, endet der Zauber.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades nutzt, ändert sich die Wirkungsdauer zu: Konzentration, bis zu 10 Minuten. Bei einem Zauberplatz des 7. Grades beträgt die Wirkungsdauer: Konzentration, bis zu 1 Stunde. Bei einem Zauberplatz des 8. Grades beträgt die Wirkungsdauer: Konzentration, bis zu 8 Stunden.",
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:person-bezaubern",
    "slug": "person-bezaubern",
    "source": "srd51",
    "edition": "2014",
    "name": "Person bezaubern",
    "school": "enchantment",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Stunde",
    "description": "Du versuchst, einen Humanoiden in Reichweite zu bezaubern, den du sehen kannst. Er muss einen Rettungswurf auf Weisheit ausführen. Dabei ist er im Vorteil, wenn du oder deine Begleiter gegen ihn kämpft. Scheitert der Wurf, ist der Humanoide von dir bezaubert, bis der Zauber endet oder du und deine Begleiter dem Humanoiden Schaden zufügt. Die bezauberte Kreatur betrachtet dich als freundlichen Bekannten. Nach Ende des Zaubers weiß die Kreatur, dass sie von dir bezaubert wurde.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, kannst du für jeden Grad über dem 1. eine zusätzliche Kreatur als Ziel wählen. Die Kreaturen müssen sich im Abstand von bis zu neun Metern voneinander befinden, wenn du sie als Ziel wählst.",
    "classes": [
      "bard",
      "druid",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:person-festhalten",
    "slug": "person-festhalten",
    "source": "srd51",
    "edition": "2014",
    "name": "Person festhalten",
    "school": "enchantment",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein kleines, gerades Stück Eisen"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Wähle einen Humanoiden in Reichweite, den du sehen kannst. Das Ziel muss einen Weisheitsrettungswurf ausführen oder es wird für die Wirkungsdauer gelähmt. Am Ende jedes seiner Züge kann das Ziel einen weiteren Weisheitsrettungswurf ausführen. Bei einem Erfolg endet die Wirkung des Zaubers auf das Ziel.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, kannst du für jeden Grad über dem 2. einen zusätzlichen Humanoiden als Ziel wählen.\n\nDeine humanoiden Ziele, die du festhältst, dürfen nicht mehr als neun Meter voneinander entfernt sein.",
    "classes": [
      "bard",
      "druid",
      "warlock",
      "cleric",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:pflanzentor",
    "slug": "pflanzentor",
    "source": "srd51",
    "edition": "2014",
    "name": "Pflanzentor",
    "school": "conjuration",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "3 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Runde",
    "description": "Dieser Zauber erschafft eine magische Verbindung zwischen einer mindestens großen, unbelebten Pflanze in Reichweite und einer anderen Pflanze in beliebiger Entfernung auf derselben Existenzebene. Du musst die Zielpflanze mindestens einmal gesehen oder berührt haben. Für die Wirkungsdauer kann jede Kreatur die verzauberte Pflanze betreten und steigt aus der Zielpflanze wieder heraus. Dafür benötigt sie 1,5 Meter ihrer Bewegungsrate.",
    "higherLevels": null,
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:pflanzenwachstum",
    "slug": "pflanzenwachstum",
    "source": "srd51",
    "edition": "2014",
    "name": "Pflanzenwachstum",
    "school": "transmutation",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion oder 8 Stunden",
    "range": "45 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Dieser Zauber kanalisiert Vitalität in Pflanzen in einem bestimmten Bereich. Es gibt zwei Anwendungsarten für diesen Zauber, die entweder unmittelbare oder langfristige Effekte haben.\n\nWirkst du diesen Zauber als Aktion, wähle einen Punkt in Reichweite aus. Alle normalen Pflanzen in einem Radius von 30 Metern um diesen Punkt wachsen und wuchern. Jede Kreatur in dem Bereich muss für jeden Meter, den sie sich bewegt, vier Meter ihrer Bewegungsrate verwenden.\n\nDu kannst einen oder mehrere Bereiche beliebiger Größe im Wirkungsbereich davon ausschließen.\n\nWirkst du diesen Zauber im Verlauf von acht Stunden, machst du das Land fruchtbar. Alle Pflanzen in einem Radius von 0,8 Kilometern, der auf einem Punkt in Reichweite zentriert ist, werden ein Jahr lang ertragreich. Bei der Ernte erzeugen sie doppelt so viel Nahrung wie gewöhnlich.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:plage",
    "slug": "plage",
    "source": "srd51",
    "edition": "2014",
    "name": "Plage",
    "school": "necromancy",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Nekromantische Energie trifft eine Kreatur deiner Wahl in Reichweite, die du sehen kannst, und entzieht ihr Feuchtigkeit und Vitalität. Das Ziel muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet das Ziel 8W8 nekrotischen Schaden, anderenfalls die Hälfte. Dieser Zauber wirkt nicht auf Untote oder Konstrukte.\n\nWenn du eine Pflanzenkreatur oder eine magische Pflanze als Ziel des Zaubers wählst, ist sie beim Rettungswurf im Nachteil und der Zauber fügt ihr maximalen Schaden zu.\n\nWenn du eine nichtmagische Pflanze als Ziel wählst, die keine Kreatur ist, etwa einen Baum oder Strauch, führt sie keinen Rettungswurf aus. Sie verdorrt einfach und stirbt.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 5. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 4. um 1W8.",
    "classes": [
      "druid",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:privates-heiligtum",
    "slug": "privates-heiligtum",
    "source": "srd51",
    "edition": "2014",
    "name": "Privates Heiligtum",
    "school": "abjuration",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "10 Minuten",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein dünnes Bleiblech, eine undurchsichtige Glasscherbe, ein Bausch Baumwolle oder Stoff und Chrysolith-Pulver"
    },
    "duration": "24 Stunden",
    "description": "Du sicherst einen Bereich in Reichweite auf magische Weise. Dabei handelt es sich um einen Würfel mit einer Kantenlänge zwischen 1,5 und 30 Metern. Der Zauber bleibt für die Wirkungsdauer bestehen oder bis du ihn als Aktion beendest.\n\nBeim Wirken des Zaubers entscheidest du, welche Sicherheit er bietet. Du kannst beliebig viele der folgenden Eigenschaften auswählen:\n\n- Geräusche können die Barriere am Rand des geschützten Bereichs nicht durchdringen.\n- Die Barriere des geschützten Bereichs erscheint dunkel und neblig und verhindert jegliche Sicht (auch Dunkelsicht).\n- Sensoren, die von Erkenntniszaubern erschaffen werden, können nicht im geschützten Bereich erscheinen oder den Rand der Barriere durchdringen.\n- Kreaturen in dem Bereich können nicht das Ziel von Erkenntniszaubern sein.\n- Nichts kann in den bewachten Bereich hinein- oder aus ihm herausteleportieren.\n- Ebenenreisen werden innerhalb des geschützten Bereichs blockiert.\n\nWirkst du diesen Zauber ein Jahr lang jeden Tag am selben Ort, wird der Effekt dauerhaft.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 5. Grades oder höher nutzt, kannst du für jeden Grad über dem 4. die Größe des Würfels um 30 Meter erweitern. Somit könntest du mit einem Zauberplatz des 5. Grades einen Würfel mit 60 Metern Kantenlänge schützen.",
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:rascher-rueckzug",
    "slug": "rascher-rueckzug",
    "source": "srd51",
    "edition": "2014",
    "name": "Rascher Rückzug",
    "school": "transmutation",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Bonusaktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Mit diesem Zauber kannst du dich mit unglaublicher Geschwindigkeit bewegen. Wenn du diesen Zauber wirkst, sowie als Bonusaktion in jedem deiner Züge während der Wirkungsdauer, kannst du die Spurt-Aktion verwenden.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:redegewandtheit",
    "slug": "redegewandtheit",
    "source": "srd51",
    "edition": "2014",
    "name": "Redegewandtheit",
    "school": "transmutation",
    "level": 8,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "1 Stunde",
    "description": "Bis der Zauber endet, kannst du das Würfelergebnis deiner Charismawürfe durch eine 15 ersetzen. Magie, die feststellt, ob du die Wahrheit sagst, zeigt immer an, dass du die Wahrheit sagst − egal, was du in Wirklichkeit von dir gibst.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": [
            {
              "kind": "minimumRoll",
              "scope": {
                "test": "abilityCheck",
                "ability": "charisma"
              },
              "value": 15,
              "proficientOnly": false
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:regenbogenspiel",
    "slug": "regenbogenspiel",
    "source": "srd51",
    "edition": "2014",
    "name": "Regenbogenspiel",
    "school": "evocation",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst (Kegel von 18 m)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Acht bunte Lichtstrahlen schießen aus deiner Hand. Jeder Strahl leuchtet in einer anderen Farbe und besitzt eine andere Macht und einen anderen Zweck. Kreaturen innerhalb eines Kegels von 18 Metern müssen einen Geschicklichkeitsrettungswurf ausführen. Würfle für jedes Ziel mit einem W8, um die Farbe zu bestimmen, die es trifft.\n\n**1. Rot:** Scheitert der Wurf, erleidet das Ziel 10W6 Feuerschaden, anderenfalls die Hälfte.\n\n**2. Orange:** Scheitert der Wurf, erleidet das Ziel 10W6 Säureschaden, anderenfalls die Hälfte.\n\n**3. Gelb:** Scheitert der Wurf, erleidet das Ziel 10W6 Blitzschaden, anderenfalls die Hälfte.\n\n**4. Grün:** Scheitert der Wurf, erleidet das Ziel 10W6 Giftschaden, anderenfalls die Hälfte.\n\n**5. Blau:** Scheitert der Wurf, erleidet das Ziel 10W6 Kälteschaden, anderenfalls die Hälfte.\n\n**6. Indigo:** Scheitert der Wurf, ist das Ziel festgesetzt. Am Ende jedes seiner Züge muss es einen Konstitutionsrettungswurf ausführen. Bei drei erfolgreichen Rettungswürfen endet dieser Zauber. Scheitert der Wurf dreimal, wird es dauerhaft zu Stein und leidet unter dem Versteinert-Zustand.\n\nDie erfolgreichen und gescheiterten Würfe müssen nicht unmittelbar aufeinanderfolgen. Notiere dir einfach beide, bis das Ziel drei der gleichen hat.\n\n**7. Violett:** Scheitert der Wurf, ist das Ziel blind. Es muss zu Beginn deines nächsten Zugs einen Weisheitsrettungswurf ausführen. Bei einem erfolgreichen Rettungswurf endet die Blindheit.\n\nScheitert der Wurf, wird die Kreatur auf eine andere Existenzebene nach Wahl des SL transportiert und ist nicht länger blind. (Normalerweise wird eine Kreatur, die sich nicht auf ihrer Heimatebene befindet, dorthin transportiert, während andere Kreaturen auf die Astral- oder Ätherebene transportiert werden.)\n\n**8. Besonders:** Das Ziel wird von zwei Strahlen getroffen. Würfle noch zweimal und wiederhole den Wurf, falls du eine 8 würfelst.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:regenbogenwand",
    "slug": "regenbogenwand",
    "source": "srd51",
    "edition": "2014",
    "name": "Regenbogenwand",
    "school": "abjuration",
    "level": 9,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "10 Minuten",
    "description": "Schimmerndes, buntes Licht bildet eine vertikale, undurchsichtige Wand, die auf einen Punkt in Reichweite zentriert ist, den du sehen kannst.\n\nDie Wand ist bis zu 27 Meter lang, neun Meter hoch und 2,5 Zentimeter dick. Alternativ kannst du die Wand in eine Sphäre mit bis zu neun Metern Durchmesser formen, die auf einem Punkt deiner Wahl in Reichweite zentriert ist. Die Wand bleibt für die Wirkungsdauer bestehen. Platzierst du die Wand so, dass sie durch den von einer Kreatur besetzten Bereich verläuft, schlägt der Zauber fehl und deine Aktion und der Zauberplatz sind vergeudet.\n\nDie Wand verströmt helles Licht bis zu einer Reichweite von 30 Metern und dämmriges Licht für weitere 30 Meter. Du und Kreaturen, die du beim Wirken des Zaubers bestimmst, könnt die Wand durchqueren und sich in ihrer Nähe aufhalten, ohne Schaden zu erleiden. Wenn eine andere Kreatur, die die Wand sehen kann, sich ihr auf sechs Meter nähert oder ihren Zug dort beginnt, muss die Kreatur einen Konstitutionsrettungswurf bestehen, oder sie wird eine Minute lang blind.\n\nDie Wand besteht aus sieben Schichten, jede in einer anderen Farbe. Versucht eine Kreatur, durch die Wand zu greifen oder zu gehen, geschieht dies Schicht für Schicht für alle sieben Schichten der Wand. Für jede Schicht muss die Kreatur einen Geschicklichkeitsrettungswurf ausführen und wird von den unten beschriebenen Eigenschaften dieser Schicht betroffen.\n\nDie Wand kann auch Schicht für Schicht von Rot nach Violett zerstört werden, wobei die Art für jede Schicht anders ist. Sobald eine Schicht zerstört wurde, bleibt sie es für die Wirkungsdauer des Zaubers.\n\nEine Rute des Abbruchs zerstört eine Regenbogenwand, ein antimagisches Feld hat jedoch keinen Effekt.\n\n**1. Rot:** Scheitert der Wurf, erleidet die Kreatur 10W6 Feuerschaden, anderenfalls die Hälfte.\n\nSolange diese Schicht existiert, können nichtmagische Fernkampfangriffe die Wand nicht durchdringen. Die Schicht kann zerstört werden, wenn ihr mindestens 25 Kälteschaden zugefügt wird.\n\n**2. Orange:** Scheitert der Wurf, erleidet die Kreatur 10W6 Säureschaden, anderenfalls die Hälfte. Solange diese Schicht existiert, können magische Fernkampfangriffe die Wand nicht durchdringen. Die Schicht wird durch einen starken Wind zerstört.\n\n**3. Gelb:** Scheitert der Wurf, erleidet die Kreatur 10W6 Blitzschaden, anderenfalls die Hälfte.\n\nDie Schicht kann zerstört werden, wenn ihr mindestens 60 Energieschaden zugefügt wird.\n\n**4. Grün:** Scheitert der Wurf, erleidet die Kreatur 10W6 Giftschaden, anderenfalls die Hälfte. Der Zauber Wände passieren oder ein Zauber desselben oder eines höheren Grades, der ein Portal auf einer festen Oberfläche öffnet, zerstört diese Schicht.\n\n**5. Blau:** Scheitert der Wurf, erleidet die Kreatur 10W6 Kälteschaden, anderenfalls die Hälfte.\n\nDie Schicht kann zerstört werden, wenn ihr mindestens 25 Feuerschaden zugefügt wird.\n\n**6. Indigo:** Scheitert der Wurf, ist die Kreatur festgesetzt. Am Ende jedes seiner Züge muss sie einen Konstitutionsrettungswurf ausführen. Bei drei erfolgreichen Rettungswürfen endet dieser Zauber. Scheitert der Wurf dreimal, wird sie dauerhaft zu Stein und leidet unter dem Versteinert-Zustand.\n\nDie erfolgreichen und gescheiterten Würfe müssen nicht unmittelbar aufeinanderfolgen. Notiere dir einfach beide, bis die Kreatur drei der gleichen hat.\n\nSolange diese Schicht existiert, können keine Zauber durch die Wand gewirkt werden. Die Schicht wird von hellem Licht des Zaubers Tageslicht oder eines Zaubers desselben oder eines höheren Grades zerstört.\n\n**7. Violett:** Scheitert der Wurf, wird die Kreatur blind. Sie muss zu Beginn deines nächsten Zugs einen Weisheitsrettungswurf ausführen. Bei einem erfolgreichen Rettungswurf endet die Blindheit.\n\nScheitert der Wurf, wird die Kreatur auf eine andere Existenzebene nach Wahl des SL transportiert und ist nicht länger blind. (Normalerweise wird eine Kreatur, die sich nicht auf ihrer Heimatebene befindet, dorthin transportiert, während andere Kreaturen auf die Astral- oder Ätherebene transportiert werden.) Diese Schicht wird durch den Zauber Magie bannen oder einen Zauber desselben oder eines höheren Grades zerstört, der Zauber und magische Effekte bannt.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:regeneration",
    "slug": "regeneration",
    "source": "srd51",
    "edition": "2014",
    "name": "Regeneration",
    "school": "transmutation",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Gebetsmühle und Weihwasser"
    },
    "duration": "1 Stunde",
    "description": "Du berührst eine Kreatur und regst ihre natürliche Heilung an. Das Ziel gewinnt 4W8+15 Trefferpunkte zurück. Für die Wirkungsdauer erhält das Ziel zudem zu Beginn jedes seiner Züge 1 Trefferpunkt zurück (10 Trefferpunkte pro Minute).\n\nEventuelle abgetrennte Gliedmaßen des Ziels (Finger, Beine, Schweif und dergleichen) werden nach zwei Minuten wiederhergestellt. Hältst du eine abgetrennte Gliedmaße an den Stumpf, lässt der Zauber sie sofort wieder anwachsen.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "heal",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "amount": "entered",
          "roll": {
            "dice": "4W8",
            "bonus": 15
          }
        },
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:reittier-finden",
    "slug": "reittier-finden",
    "source": "srd51",
    "edition": "2014",
    "name": "Reittier finden",
    "school": "conjuration",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "10 Minuten",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du beschwörst einen Geist, der die Gestalt eines ungewöhnlich intelligenten, starken und treuen Reittiers annimmt, und gehst eine langanhaltende Bindung mit ihm ein. Das Reittier erscheint an einer freien Stelle in Reichweite und nimmt eine Gestalt deiner Wahl an: Dogge, Elch, Kamel, Pony oder Schlachtross. (Dein SL kann Reittiere anderer Gestalten zulassen.) Das Reittier besitzt die Spielwerte der gewählten Gestalt, ist jedoch stattdessen ein celestisches Wesen, ein Feenwesen oder ein Unhold (deine Wahl). Verfügt dein Reittier über eine Intelligenz von höchstens 5, steigt dieser Wert auf 6. Zudem kann es eine Sprache deiner Wahl verstehen, die du ebenfalls sprichst.\n\nDie instinktive Bindung zwischen deinem Reittier und dir macht euch zu einer perfekten Einheit, sowohl im Kampf als auch außerhalb. Während du reitest, kannst du bestimmen, dass jeder von dir gewirkte Zauber, der dich zum Ziel hat, auch dein Reittier betrifft.\n\nSinken die Trefferpunkte des Reittiers auf 0, verschwindet es und hinterlässt keine physische Form. Du kannst dein Reittier auch jederzeit als Aktion fortschicken, wodurch es verschwindet.\n\nIn beiden Fällen beschwörst du dasselbe Reittier, wenn du diesen Zauber erneut wirkst, und es verfügt wieder über sein Trefferpunktemaximum.\n\nWährend sich dein Reittier im Abstand von bis zu 1,6 Kilometern von dir aufhält, kannst du telepathisch mit ihm kommunizieren.\n\nDu kannst mit diesem Zauber nur mit einem Reittier gleichzeitig eine Bindung eingehen. Als Aktion kannst du das Reittier jederzeit aus seiner Bindung entlassen, wodurch es verschwindet.",
    "higherLevels": null,
    "classes": [
      "paladin"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "summon",
          "creatures": [
            "Dogge",
            "Elch",
            "Kamel",
            "Pony",
            "Streitross"
          ],
          "count": 1,
          "exclusive": true
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:rieseninsekt",
    "slug": "rieseninsekt",
    "source": "srd51",
    "edition": "2014",
    "name": "Rieseninsekt",
    "school": "transmutation",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Für die Wirkungsdauer verwandelst du bis zu zehn Tausendfüßler, drei Spinnen, fünf Wespen oder einen Skorpion in Reichweite in riesige Versionen ihrer normalen Gestalt. Ein Tausendfüßler wird zu einem Riesentausendfüßler, eine Spinne zu einer Riesenspinne, eine Wespe zu einer Riesenwespe und ein Skorpion zu einem Riesenskorpion.\n\nJede Kreatur gehorcht deinen verbalen Befehlen. Im Kampf handelt sie in jeder Runde in deinem Zug. Der SL hat die Spielwerte für diese Kreaturen und wickelt ihre Aktionen und Bewegung ab.\n\nKreaturen bleiben in ihrer Riesengestalt, bis die Wirkungsdauer abgelaufen ist, ihre Trefferpunkte auf 0 sinken oder du den Zauber als Aktion beendest.\n\nDer SL erlaubt dir möglicherweise, andere Ziele auszuwählen. Beispielsweise könntest du eine Biene verwandeln, die über dieselben Spielwerte wie eine Riesenwespe verfügt.",
    "higherLevels": null,
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:rindenhaut",
    "slug": "rindenhaut",
    "source": "srd51",
    "edition": "2014",
    "name": "Rindenhaut",
    "school": "transmutation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Handvoll Eichenrinde"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du berührst eine bereitwillige Kreatur. Bis der Zauber endet, wird die Haut des Ziels rau und rindenartig und seine RK beträgt mindestens 16, egal, welche Rüstung es trägt.",
    "higherLevels": null,
    "classes": [
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": null
          },
          "changes": [
            {
              "kind": "stat",
              "stat": "armorClass",
              "operation": "atLeast",
              "value": 16
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:rueckruf",
    "slug": "rueckruf",
    "source": "srd51",
    "edition": "2014",
    "name": "Rückruf",
    "school": "conjuration",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "1,5 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Dieser Zauber teleportiert dich und bis zu fünf bereitwillige Kreaturen, die sich im Abstand von bis zu 1,5 Metern von dir befinden, sofort zu einer zuvor festgelegten Zuflucht. Du und alle Kreaturen, die mit dir teleportiert werden, erscheint an einer freien Stelle, die der von dir als Zuflucht bestimmten Ort am nächsten liegt (siehe unten). Wirkst du diesen Zauber, ohne zuvor eine Zuflucht festzulegen, hat er keinen Effekt.\n\nDu bestimmst eine Zuflucht, indem du diesen Zauber an einem Ort wirkst, der deiner Gottheit geweiht oder stark mit ihr verbunden ist − beispielweise in einem Tempel. Versuchst du, diesen Zauber auf diese Weise in einem Bereich zu wirken, der nicht deiner Gottheit gewidmet ist, hat der Zauber keinen Effekt.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:sagenkunde",
    "slug": "sagenkunde",
    "source": "srd51",
    "edition": "2014",
    "name": "Sagenkunde",
    "school": "divination",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "10 Minuten",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Weihrauch im Wert von mindestens 250 GM, den der Zauber verbraucht, und vier Stücke Elfenbein im Wert von jeweils mindestens 50 GM"
    },
    "duration": "Unmittelbar",
    "description": "Nenne oder beschreibe eine Person, einen Ort oder einen Gegenstand. Der Zauber zeigt dir mental eine kurze Zusammenfassung der Überlieferungen des Genannten. Dabei kann es sich um aktuelle Geschichten, vergessene Erzählungen oder sogar geheimes Wissen handeln, das nicht allgemein bekannt ist. Ist das Genannte nicht von legendärer Bedeutung, erhältst du keine Informationen. Je mehr Informationen dir bereits zur Verfügung stehen, desto präzisere und detailliertere Informationen erhältst du durch den Zauber.\n\nDie erhaltenen Informationen sind korrekt, können aber in bildlicher Sprache erscheinen.\n\nHast du beispielsweise eine mysteriöse Axt vor dir, übermittelt der Zauber vielleicht die folgenden Informationen: „Wehe dem Übeltäter, der die Axt berührt, denn selbst der Griff schneidet die Hand des Bösen. Nur ein wahres Kind des Steins, Jünger und Schützling von Moradin, vermag die wahre Macht der Axt zu erwecken, und nur mit dem heiligen Wort Rudnogg auf den Lippen.“",
    "higherLevels": null,
    "classes": [
      "bard",
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:sanfte-ruhe",
    "slug": "sanfte-ruhe",
    "source": "srd51",
    "edition": "2014",
    "name": "Sanfte Ruhe",
    "school": "necromancy",
    "level": 2,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Salz und eine Kupfermünze, die auf den Augen der Leiche platziert werden und für die Wirkungsdauer dort verbleiben müssen"
    },
    "duration": "10 Tage",
    "description": "Du berührst einen Leichnam oder andere sterbliche Überreste. Für die Wirkungsdauer wird das Ziel vor Verfall geschützt und kann nicht untot werden.\n\nDer Zauber verlängert dadurch auch die Zeit, in der das Ziel wiederbelebt werden kann, da die Tage unter dem Einfluss dieses Zaubers nicht als verstrichene Zeit für Zauber wie Tote erwecken zählen.",
    "higherLevels": null,
    "classes": [
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:saeurepfeil",
    "slug": "saeurepfeil",
    "source": "srd51",
    "edition": "2014",
    "name": "Säurepfeil",
    "school": "evocation",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein zerstoßenes Rhabarberblatt und der Magen einer Natter"
    },
    "duration": "Unmittelbar",
    "description": "Ein schimmernder grüner Pfeil schießt auf ein Ziel in Reichweite und explodiert in einem Sprühregen aus Säure. Führe einen Fernkampf-Zauberangriff gegen das Ziel aus. Bei einem Treffer erleidet das Ziel sofort 4W4 Säureschaden und 2W4 Säureschaden am Ende seines nächsten Zugs. Verfehlst du, spritzt genug Säure auf das Ziel, um die Hälfte des anfänglichen Schadens zu verursachen. Das Ziel erleidet am Ende seines nächsten Zugs keinen Schaden.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, steigt der Schaden (sowohl der anfängliche als auch der spätere) für jeden Grad über dem 2. um 1W4.",
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:saeurespritzer",
    "slug": "saeurespritzer",
    "source": "srd51",
    "edition": "2014",
    "name": "Säurespritzer",
    "school": "conjuration",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du wirfst eine Säureblase. Wähle eine oder zwei Kreaturen in Reichweite, sofern sie nicht weiter als 1,5 Meter voneinander entfernt sind. Ziele müssen einen Geschicklichkeitsrettungswurf bestehen, oder sie erleiden 1W6 Säureschaden.\n\nDer Schaden des Zaubers steigt um je 1W6, wenn du die 5. Stufe (2W6), die 11. Stufe (3W6) und die 17. Stufe (4W6) erreichst.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:scheingelaende",
    "slug": "scheingelaende",
    "source": "srd51",
    "edition": "2014",
    "name": "Scheingelände",
    "school": "illusion",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "10 Minuten",
    "range": "90 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Stein, ein Zweig und ein Stück einer grünen Pflanze"
    },
    "duration": "24 Stunden",
    "description": "Du lässt natürliches Gelände innerhalb eines Würfels mit 45 Metern Kantenlänge wie ein anderes natürliches Gelände aussehen, klingen und riechen. Weite Felder oder eine Straße können somit wie ein Sumpf, ein Hügel, eine Erdspalte oder anderes schwieriges oder unpassierbares Gelände erscheinen. Ein Tümpel kann wie eine grüne Wiese wirken, ein Abhang wie ein sanftes Gefälle oder ein mit Felsen übersäter Graben wie eine breite, flache Straße. Bauwerke, Ausrüstung und Kreaturen im Bereich verändern ihr Aussehen nicht.\n\nDie ertastbaren Eigenschaften des Geländes bleiben unverändert, so dass Kreaturen, die den Bereich betreten, die Illusion wahrscheinlich durchschauen. Ist der Unterschied bei Berührung nicht offensichtlich, kann eine Kreatur die Illusion sorgfältig untersuchen. Sie kann einen Intelligenzwurf (Nachforschungen) gegen deinen Zauberrettungswurf-SG ausführen, um sie zu durchschauen. Eine Kreatur, die die Illusion als solche erkennt, sieht sie als vages Bild über dem darunter befindlichen Gelände.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schild",
    "slug": "schild",
    "source": "srd51",
    "edition": "2014",
    "name": "Schild",
    "school": "abjuration",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Reaktion, die du ausführst, wenn du von einem Angriff getroffen oder als Ziel für den Zauber Magisches Geschoss gewählt wirst",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Runde",
    "description": "Eine unsichtbare Barriere aus magischer Energie erscheint und schützt dich. Bis zum Beginn deines nächsten Zuges hast du einen Bonus von +5 auf RK, auch gegen den auslösenden Angriff, und du erleidest keinen Schaden durch Magisches Geschoss.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "duration": {
            "concentration": false,
            "rounds": 1
          },
          "changes": [
            {
              "kind": "stat",
              "stat": "armorClass",
              "operation": "add",
              "value": 5
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schild-des-glaubens",
    "slug": "schild-des-glaubens",
    "source": "srd51",
    "edition": "2014",
    "name": "Schild des Glaubens",
    "school": "abjuration",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Bonusaktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein kleines Pergament mit ein wenig heiligem Text darauf"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Ein schimmerndes Feld erscheint, umgibt eine Kreatur deiner Wahl in Reichweite und gewährt ihr für die Wirkungsdauer einen Bonus von +2 auf ihre RK.",
    "higherLevels": null,
    "classes": [
      "cleric",
      "paladin"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": 100
          },
          "changes": [
            {
              "kind": "stat",
              "stat": "armorClass",
              "operation": "add",
              "value": 2
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schlaf",
    "slug": "schlaf",
    "source": "srd51",
    "edition": "2014",
    "name": "Schlaf",
    "school": "enchantment",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise feiner Sand, Rosenblütenblätter oder eine Grille"
    },
    "duration": "1 Minute",
    "description": "Dieser Zauber versetzt Kreaturen in einen magischen Schlaf. Würfle mit fünf W8. Die Summe gibt an, auf wie viele Trefferpunkte an Kreaturen dieser Zauber wirken kann. Kreaturen im Abstand von bis zu sechs Metern um einen Punkt deiner Wahl in Reichweite sind in aufsteigender Reihenfolge ihrer aktuellen Trefferpunkte betroffen (bewusstlose Kreaturen werden ignoriert).\n\nBeginnend mit der Kreatur mit den niedrigsten aktuellen Trefferpunkten verliert jede Kreatur, auf die der Zauber wirkt, das Bewusstsein. Dieser Zustand hält an, bis die Wirkungsdauer endet, der Schlafende Schaden erleidet oder jemand den Schlafenden mit einer Aktion aufweckt. Subtrahiere die Trefferpunkte jeder Kreatur von der Summe, bevor du zur Kreatur mit den nächstniedrigsten Trefferpunkten übergehst. Die Trefferpunkte einer Kreatur müssen kleiner oder gleich der verbleibenden Summe sein, damit der Zauber auf die Kreatur wirkt.\n\nDer Zauber wirkt nicht auf Untote und Kreaturen, die nicht bezaubert werden können.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, würfle für jeden Grad über dem 1. zusätzlich mit zwei W8.",
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schmieren",
    "slug": "schmieren",
    "source": "srd51",
    "edition": "2014",
    "name": "Schmieren",
    "school": "conjuration",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Stück Schweineschwarte oder Butter"
    },
    "duration": "1 Minute",
    "description": "Schmieriges Fett bedeckt den Boden in einem würfelförmigen Bereich mit drei Metern Kantenlänge, der um einen Punkt in Reichweite zentriert ist, und macht ihn für die Wirkungsdauer zu schwierigem Gelände.\n\nWenn das Schmierfett erscheint, muss jede Kreatur, die in diesem Bereich steht, einen Geschicklichkeitsrettungswurf bestehen, um nicht hinzufallen. Kreaturen, die den Bereich betreten oder ihren Zug darin beginnen, müssen ebenfalls einen Geschicklichkeitsrettungswurf bestehen, oder sie rutschen aus und sind liegend.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schneesturm",
    "slug": "schneesturm",
    "source": "srd51",
    "edition": "2014",
    "name": "Schneesturm",
    "school": "conjuration",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "45 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Staub und ein paar Tropfen Wasser"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Bis der Zauber endet, fallen Regen und Schnee in einem sechs Meter hohen Zylinder mit einem Radius von zwölf Metern, der auf einen Punkt deiner Wahl in Reichweite zentriert ist. Der Bereich ist komplett verschleiert und offene Flammen erlöschen darin.\n\nDer Boden in dem Bereich ist mit glattem Eis bedeckt und wird zu schwierigem Gelände. Wenn eine Kreatur den Bereich des Zaubers in einem Zug erstmals betritt oder ihren Zug darin beginnt, muss sie einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, fällt sie hin und ist liegend.\n\nKonzentriert sich eine Kreatur im Bereich des Zaubers, muss sie einen Konstitutionsrettungswurf gegen deinen Zauberrettungswurf-SG bestehen, um nicht die Konzentration zu verlieren.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schockgriff",
    "slug": "schockgriff",
    "source": "srd51",
    "edition": "2014",
    "name": "Schockgriff",
    "school": "evocation",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Ein Blitz springt von deiner Hand auf eine Kreatur über, die du zu berühren versuchst, und versetzt ihr einen elektrischen Schlag. Führe einen Nahkampf-Zauberangriff gegen das Ziel aus. Du bist beim Angriffswurf im Vorteil, wenn das Ziel eine Rüstung aus Metall trägt. Bei einem Treffer erleidet das Ziel 1W8 Blitzschaden und kann erst zu Beginn seines nächsten Zugs Reaktionen ausführen.\n\nDer Schaden des Zaubers steigt um je 1W8, wenn du die 5. Stufe (2W8), die 11. Stufe (3W8) und die 17. Stufe (4W8) erreichst.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schutz-vor-energie",
    "slug": "schutz-vor-energie",
    "source": "srd51",
    "edition": "2014",
    "name": "Schutz vor Energie",
    "school": "abjuration",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Für die Wirkungsdauer ist eine willige Kreatur, die du berührst, gegen eine Schadensart deiner Wahl resistent: Blitz, Feuer, Kälte, Säure oder Schall.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric",
      "wizard",
      "ranger",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": null
          },
          "changes": [],
          "variants": [
            {
              "name": "Blitz",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "lightning"
                }
              ]
            },
            {
              "name": "Feuer",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "fire"
                }
              ]
            },
            {
              "name": "Kälte",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "cold"
                }
              ]
            },
            {
              "name": "Säure",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "acid"
                }
              ]
            },
            {
              "name": "Schall",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "thunder"
                }
              ]
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schutz-vor-gift",
    "slug": "schutz-vor-gift",
    "source": "srd51",
    "edition": "2014",
    "name": "Schutz vor Gift",
    "school": "abjuration",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Stunde",
    "description": "Du berührst eine Kreatur. Ist sie vergiftet, neutralisierst du das Gift. Ist das Ziel von mehr als einem Gift betroffen, neutralisierst du ein Gift, von dem du weißt, dass es vorhanden ist, oder ein zufälliges.\n\nFür die Wirkungsdauer ist das Ziel bei Rettungswürfen gegen Gift im Vorteil und gegen Giftschaden resistent.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric",
      "paladin",
      "ranger"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "removeConditions",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "conditions": [
            "poisoned"
          ],
          "pick": "all"
        },
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": [
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "poison"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schutz-vor-gut-und-boese",
    "slug": "schutz-vor-gut-und-boese",
    "source": "srd51",
    "edition": "2014",
    "name": "Schutz vor Gut und Böse",
    "school": "abjuration",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Weihwasser oder Silber- und Eisenpulver, das der Zauber verbraucht"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Bis der Zauber endet, ist eine willige Kreatur, die du berührst, vor bestimmten Kreaturentypen geschützt: vor Aberrationen, celestischen Wesen, Feenwesen, Unholden und Untoten.\n\nDer Schutz gewährt mehrere Vorteile. Angriffswürfe von Kreaturen dieses Typs sind bei Angriffen auf das Ziel im Nachteil. Das Ziel kann auch nicht von ihnen besessen, bezaubert oder verängstigt sein. Ist das Ziel bereits von einer solchen Kreatur besessen, bezaubert oder verängstigt, ist das Ziel bei jedem neuen Rettungswurf gegen den entsprechenden Effekt im Vorteil.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "cleric",
      "wizard",
      "paladin"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": 100
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schuetzendes-band",
    "slug": "schuetzendes-band",
    "source": "srd51",
    "edition": "2014",
    "name": "Schützendes Band",
    "school": "abjuration",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Paar Platinringe im Wert von jeweils mindestens 50 GM, die du und das Ziel für die Wirkungsdauer tragen müsst"
    },
    "duration": "1 Stunde",
    "description": "Dieser Zauber schützt eine bereitwillige Kreatur, die du berührst, und erschafft für die Wirkungsdauer eine magische Verbindung zwischen dir und dem Ziel. Solange sich das Ziel im Abstand von bis zu 18 Metern von dir befindet, erhält es einen Bonus von +1 auf seine RK und auf Rettungswürfe und ist gegen alle Schadensarten resistent. Allerdings erleidest du jedes Mal, wenn dem Ziel Schaden zugefügt wird, die gleiche Menge an Schaden.\n\nDer Zauber endet, falls deine Trefferpunkte auf 0 sinken oder du und das Ziel sich mehr als 18 Meter voneinander entfernt. Der Zauber endet auch, wenn er erneut auf einen der beiden Beteiligten gewirkt wird. Du kannst den Zauber als Aktion aufheben.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": [
            {
              "kind": "stat",
              "stat": "armorClass",
              "operation": "add",
              "value": 1
            },
            {
              "kind": "d20Bonus",
              "scope": {
                "test": "savingThrow"
              },
              "amount": 1
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "all"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schutzhuelle-gegen-lebendes",
    "slug": "schutzhuelle-gegen-lebendes",
    "source": "srd51",
    "edition": "2014",
    "name": "Schutzhülle gegen Lebendes",
    "school": "abjuration",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst (Radius von 3 m)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Eine schimmernde Barriere mit einem Radius von drei Metern umgibt dich. Sie bewegt sich mit dir im Mittelpunkt und hält Kreaturen auf Abstand, die keine Untoten oder Konstrukte sind. Die Barriere bleibt für die Wirkungsdauer bestehen.\n\nDie Barriere verhindert, dass betroffene Kreaturen hindurchgehen oder hindurchgreifen. Sie können jedoch Zauber wirken oder mit Fernkampfwaffen oder Waffen mit Reichweite durch die Barriere angreifen.\n\nBewegst du dich, so dass eine betroffene Kreatur durch die Barriere passieren muss, endet der Zauber.",
    "higherLevels": null,
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schutzkreis",
    "slug": "schutzkreis",
    "source": "srd51",
    "edition": "2014",
    "name": "Schutzkreis",
    "school": "abjuration",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "3 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Weihwasser oder Silber- und Eisenpulver im Wert von mindestens 100 GM, die der Zauber verbraucht"
    },
    "duration": "1 Stunde",
    "description": "Du erschaffst einen sechs Meter hohen Zylinder aus magischer Energie mit einem Radius von drei Metern, der in Reichweite auf einen Punkt auf dem Boden zentriert ist, den du sehen kannst.\n\nLeuchtende Runen erscheinen dort, wo der Zylinder den Boden oder eine andere Oberfläche überschneidet.\n\nWähle einen oder mehrere der folgenden Kreaturentypen: celestische Wesen, Elementare, Feenwesen, Unholde oder Untote. Der Kreis beeinflusst eine Kreatur des gewählten Typs auf die folgende Art:\n\n- Die Kreatur kann den Zylinder nicht freiwillig auf nichtmagische Weise betreten. Versucht die Kreatur, Teleportation oder Ebenenreisen zu verwenden, muss sie zuerst einen Charismarettungswurf bestehen.\n- Die Kreatur ist bei Angriffswürfen gegen Ziele innerhalb des Zylinders im Nachteil.\n- Ziele im Zylinder können nicht von der Kreatur besessen, bezaubert oder verängstigt werden.\n\nWenn du diesen Zauber wirkst, kannst du seine Wirkung umkehren, so dass Kreaturen des ausgewählten Typs den Zylinder nicht verlassen können und Ziele außerhalb des Zylinders geschützt sind.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 4. Grades oder höher nutzt, steigt die Wirkungsdauer für jeden Grad über dem 3. um eine Stunde.",
    "classes": [
      "warlock",
      "cleric",
      "wizard",
      "paladin"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schwache-elementare-beschwoeren",
    "slug": "schwache-elementare-beschwoeren",
    "source": "srd51",
    "edition": "2014",
    "name": "Schwache Elementare beschwören",
    "school": "conjuration",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Minute",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du beschwörst Elementare, die in freien Bereichen in Reichweite erscheinen, die du sehen kannst.\n\nWähle eine der folgenden Optionen aus:\n\n- Ein Elementar mit Herausforderungsgrad 2 oder niedriger\n- Zwei Elementare mit Herausforderungsgrad 1 oder niedriger\n- Vier Elementare mit Herausforderungsgrad 1/2 oder niedriger\n- Acht Elementare mit Herausforderungsgrad 1/4 oder niedriger Ein auf diese Weise beschworener Elementar verschwindet, wenn der Zauber endet oder seine Trefferpunkte auf 0 sinken.\n\nDie beschworenen Kreaturen sind dir und deinen Gefährten freundlich gesinnt. Würfle die Initiative für die beschworenen Kreaturen als Gruppe aus, die über ihren eigenen Zug verfügt. Sie gehorchen deinen mündlichen Befehlen (erfordert keine Aktion). Wenn du ihnen keine Befehle erteilst, verteidigen sie sich gegen feindlich gesinnte Kreaturen, führen aber anderenfalls keine Aktionen aus.\n\nDer SL hat die Werte der Kreaturen.",
    "higherLevels": "Wirkst du diesen Zauber mit bestimmten Zauberplätzen höheren Grades, erscheinen mehr Kreaturen, wenn du eine der oben genannten Optionen auswählst: doppelt so viele mit einem Zauberplatz des 6. Grades und dreimal so viele mit einem Zauberplatz des 8. Grades.",
    "classes": [
      "druid",
      "wizard"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "summon",
          "creatures": [],
          "count": 1,
          "exclusive": false,
          "byChallenge": {
            "types": [
              "elemental"
            ],
            "options": [
              {
                "count": 1,
                "maxChallenge": 2
              },
              {
                "count": 2,
                "maxChallenge": 1
              },
              {
                "count": 4,
                "maxChallenge": 0.5
              },
              {
                "count": 8,
                "maxChallenge": 0.25
              }
            ],
            "higherSlots": [
              {
                "minSlot": 6,
                "factor": 2,
                "challengeBonus": 0
              },
              {
                "minSlot": 8,
                "factor": 3,
                "challengeBonus": 0
              }
            ]
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schwache-genesung",
    "slug": "schwache-genesung",
    "source": "srd51",
    "edition": "2014",
    "name": "Schwache Genesung",
    "school": "abjuration",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du berührst eine Kreatur und beendest entweder eine Krankheit oder einen Zustand, unter dem sie leidet. Mögliche Zustände sind blind, gelähmt, taub oder vergiftet.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "cleric",
      "paladin",
      "ranger"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "removeConditions",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "conditions": [
            "blinded",
            "deafened",
            "paralyzed",
            "poisoned"
          ],
          "pick": "one"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schwaechestrahl",
    "slug": "schwaechestrahl",
    "source": "srd51",
    "edition": "2014",
    "name": "Schwächestrahl",
    "school": "necromancy",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Ein schwarzer Strahl aus entkräftender Energie schießt aus deinem Finger auf eine Kreatur in Reichweite. Führe einen Fernkampf-Zauberangriff gegen das Ziel aus. Bei einem Treffer verursacht das Ziel mit Waffenangriffen, die Stärke verwenden, bis der Zauber endet nur den halben Schaden.\n\nAm Ende jedes seiner Züge kann das Ziel einen Konstitutionsrettungswurf gegen den Zauber ausführen. Bei einem Erfolg endet der Zauber.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schwachsinn",
    "slug": "schwachsinn",
    "source": "srd51",
    "edition": "2014",
    "name": "Schwachsinn",
    "school": "enchantment",
    "level": 8,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "45 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Handvoll Kugeln aus Lehm, Kristall, Glas oder Mineralien"
    },
    "duration": "Unmittelbar",
    "description": "Du attackierst den Verstand einer Kreatur in Reichweite, die du sehen kannst, und versuchst, ihren Intellekt und ihre Persönlichkeit zu brechen. Das Ziel erleidet 4W6 psychischen Schaden und muss einen Intelligenzrettungswurf ausführen.\n\nScheitert der Wurf, fallen der Intelligenz- und der Charismawert der Kreatur auf 1. Die Kreatur kann keine Zauber wirken, keine magischen Gegenstände aktivieren, versteht keine Sprache und kann nicht verständlich kommunizieren. Sie kann jedoch ihre Freunde erkennen, ihnen folgen und sie sogar beschützen.\n\nNach jeweils 30 Tagen kann die Kreatur den Rettungswurf gegen den Zauber wiederholen.\n\nIst der Rettungswurf erfolgreich, endet der Zauber.\n\nDer Zauber kann zudem durch Heilung, Vollständige Genesung oder Wunsch aufgehoben werden.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schwarze-tentakel",
    "slug": "schwarze-tentakel",
    "source": "srd51",
    "edition": "2014",
    "name": "Schwarze Tentakel",
    "school": "conjuration",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Stück Tentakel von einem Riesenoktopus oder einem Riesenkalmar"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Zuckende tiefschwarze Tentakel füllen einen sechs Meter großen, würfelförmigen Bereich in Reichweite, den du sehen kannst. Während der Wirkungsdauer verwandeln diese Tentakel den Boden im Bereich in schwieriges Gelände.\n\nKreaturen, die in ihrem Zug in den betroffenen Bereich gelangen oder den Zug darin beginnen, müssen einen Geschicklichkeitsrettungswurf bestehen. Anderenfalls erleiden sie 3W6 Wuchtschaden und sind von den Tentakeln festgesetzt, bis der Zauber endet. Jede Kreatur, die ihren Zug im Bereich beginnt und bereits von den Tentakeln festgesetzt wurde, erleidet 3W6 Wuchtschaden.\n\nEine von den Tentakeln festgesetzte Kreatur kann als Aktion einen Stärke- oder Geschicklichkeitswurf (ihrer Wahl) gegen deinen Zauberrettungswurf-SG ausführen. Bei einem Erfolg befreit sie sich.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schweben",
    "slug": "schweben",
    "source": "srd51",
    "edition": "2014",
    "name": "Schweben",
    "school": "transmutation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "entweder eine kleine Lederschlaufe oder ein Stück Golddraht, das zu einer Becherform mit einem langen Schaft an einem Ende gebogen ist"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Eine Kreatur oder ein Gegenstand deiner Wahl in Reichweite steigt sechs Meter senkrecht empor und verbleibt für die Wirkungsdauer schwebend in der Luft. Der Zauber kann Ziele mit einem Maximalgewicht von 250 Kilogramm anheben. Hat eine unwillige Kreatur bei einem Konstitutionsrettungswurf Erfolg, ist sie nicht betroffen.\n\nDas Ziel kann sich nur bewegen, indem es sich von festen Gegenständen oder Oberflächen wie Wänden oder Decken in Reichweite abstößt oder sich an diesen entlanghangelt. Dabei gilt die Klettergeschwindigkeit. Während deines Zugs kannst du das Ziel um bis zu sechs Meter anheben oder absenken. Wenn du das Ziel bist, kannst du dich im Rahmen deiner Bewegung selbst anheben oder absenken. Anderenfalls kannst du das Ziel mit deiner Aktion bewegen und musst dabei die Reichweite des Zaubers einhalten.\n\nWenn der Zauber endet und das Ziel noch schwebt, sinkt es sanft zu Boden.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schwebende-scheibe",
    "slug": "schwebende-scheibe",
    "source": "srd51",
    "edition": "2014",
    "name": "Schwebende Scheibe",
    "school": "conjuration",
    "level": 1,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Tropfen Quecksilber"
    },
    "duration": "1 Stunde",
    "description": "Dieser Zauber erschafft eine kreisförmige, waagrechte Fläche aus Energie mit 90 Zentimetern Durchmesser und 2,5 Zentimetern Dicke. Sie schwebt an einer freien Stelle deiner Wahl in Reichweite, die du sehen kannst, 90 Zentimeter über dem Boden. Die Scheibe bleibt für die Wirkungsdauer bestehen und kann bis zu 250 Kilogramm tragen. Lastet mehr Gewicht auf ihr, endet der Zauber, und alles auf der Scheibe fällt zu Boden.\n\nDie Scheibe ist unbeweglich, wenn du dich im Abstand von bis zu sechs Metern von ihr befindest. Entfernst du dich mehr als sechs Meter von ihr, folgt dir die Scheibe, so dass sie im Abstand von bis zu sechs Metern von dir bleibt. Sie kann sich über unebenes Gelände, Treppen, Abhänge und dergleichen bewegen, kann jedoch keinen Höhenunterschied von drei Metern oder mehr überwinden. Beispielsweise kann die Scheibe nicht über eine drei Meter tiefe Grube hinwegschweben oder eine derartige Grube verlassen, falls sie in ihr erschaffen wurde.\n\nEntfernst du dich mehr als 30 Meter von der Scheibe (meist, weil sie sich nicht um ein Hindernis bewegen kann, um dir zu folgen), endet der Zauber.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:schwerkraft-umkehren",
    "slug": "schwerkraft-umkehren",
    "source": "srd51",
    "edition": "2014",
    "name": "Schwerkraft umkehren",
    "school": "transmutation",
    "level": 7,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "30 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Magnetstein und Eisenspäne"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Dieser Zauber kehrt die Schwerkraft in einem 30 Meter hohen Zylinder mit einem Radius von 15 Metern um, der auf einen Punkt in Reichweite zentriert ist. Wenn du diesen Zauber wirkst, fallen alle Kreaturen und Gegenstände, die nicht mit dem Boden im Bereich verankert sind, nach oben bis zur Oberseite des Zylinders. Eine Kreatur kann einen Geschicklichkeitsrettungswurf ausführen, um sich an einem verankerten Gegenstand in Reichweite festzuhalten und somit den Fall verhindern.\n\nWenn ein solider Gegenstand (wie eine Decke) bei dem umgekehrten Sturz im Weg ist, treffen fallende Gegenstände und Kreaturen diesen wie bei einem normalen Sturz. Erreicht ein Gegenstand oder eine Kreatur die Oberseite des Zylinders, ohne etwas zu treffen, bleibt das Ziel dort und hängt für die Wirkungsdauer schwingend in der Luft.\n\nAm Ende der Wirkungsdauer fallen betroffene Gegenstände und Kreaturen wieder herunter.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:segnen",
    "slug": "segnen",
    "source": "srd51",
    "edition": "2014",
    "name": "Segnen",
    "school": "enchantment",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Spritzer Weihwasser"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du segnest bis zu drei Kreaturen deiner Wahl in Reichweite. Wenn ein Ziel während der Wirkungsdauer einen Angriffs- oder Rettungswurf ausführt, darf es mit einem W4 würfeln und das Würfelergebnis zu seinem Angriffs- oder Rettungswurf addieren.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, kannst du für jeden Grad über dem 1. eine zusätzliche Kreatur als Ziel wählen.",
    "classes": [
      "cleric",
      "paladin"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 3,
            "perSlotAbove": 1
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": [
            {
              "kind": "d20Dice",
              "scope": {
                "test": "attackRoll"
              },
              "dice": "1W4"
            },
            {
              "kind": "d20Dice",
              "scope": {
                "test": "savingThrow"
              },
              "dice": "1W4"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:seiltrick",
    "slug": "seiltrick",
    "source": "srd51",
    "edition": "2014",
    "name": "Seiltrick",
    "school": "transmutation",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Maisextrakt-Pulver und eine verdrehte Pergamentschlaufe"
    },
    "duration": "1 Stunde",
    "description": "Du berührst ein bis zu 18 Meter langes Seil.\n\nEin Seilende erhebt sich dann in die Luft, bis das gesamte Seil senkrecht zum Boden in der Luft hängt. Am oberen Ende des Seils öffnet sich ein unsichtbarer Eingang zu einem extradimensionalen Raum, der bis zum Ende der Wirkungsdauer bestehen bleibt.\n\nKreaturen können diesen Raum erreichen, indem sie das Seil entlang nach oben klettern. Der Raum fasst bis zu acht maximal mittelgroße Kreaturen.\n\nDas Seil kann in den Raum gezogen werden, wodurch es von außen nicht mehr zu sehen ist.\n\nAngriffe und Zauber können den extradimensionalen Raum weder von innen noch von außen durchdringen. Kreaturen im Raum können jedoch wie durch ein Fenster mit einer Größe von 0,9 Metern mal 1,5 Metern nach draußen sehen, das um das Seil zentriert ist.\n\nAlles im extradimensionalen Raum fällt heraus, wenn der Zauber endet.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:selbstverkleidung",
    "slug": "selbstverkleidung",
    "source": "srd51",
    "edition": "2014",
    "name": "Selbstverkleidung",
    "school": "illusion",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Stunde",
    "description": "Verändere dein Aussehen einschließlich Kleidung, Rüstung, Waffen und anderer Habseligkeiten, bis der Zauber endet oder du deine Aktion verwendest, um ihn zu beenden. Du kannst 30 Zentimeter größer oder kleiner sowie dick, dünn oder normal erscheinen. Deinen Körpertyp kannst du nicht verändern, musst also eine Form mit der gleichen Grundanordnung von Gliedmaßen annehmen. Abgesehen davon sind Form und Ausmaß der Illusion dir überlassen.\n\nEiner genauen körperlichen Untersuchung halten die Veränderungen dieser Illusion nicht stand. Nutzt du diesen Zauber beispielsweise, um dir einen Hut aufzusetzen, durchdringen Gegenstände diesen einfach. Will jemand den Hut berühren, fühlt er dort nichts außer deinen Haaren und deinem Kopf. Lässt du dich durch den Zauber dünner erscheinen, würde eine nach dir greifende Hand schon mit dir kollidieren, wenn sie noch in der Luft zu sein scheint.\n\nEine Kreatur kann deine Verkleidung als solche erkennen, wenn sie mit ihrer Aktion dein Aussehen untersucht und einen Intelligenzwurf (Nachforschungen) gegen deinen Zauberrettungswurf-SG besteht.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:sengender-strahl",
    "slug": "sengender-strahl",
    "source": "srd51",
    "edition": "2014",
    "name": "Sengender Strahl",
    "school": "evocation",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du erschaffst drei Feuerstrahlen und schleuderst sie auf ein oder mehrere Ziele in Reichweite.\n\nFühre für jeden Strahl einen Fernkampf-Zauberangriff aus. Bei einem Treffer erleidet das Ziel 2W6 Feuerschaden.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, erschaffst du für jeden Grad über dem 2. einen zusätzlichen Strahl.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:shillelagh",
    "slug": "shillelagh",
    "source": "srd51",
    "edition": "2014",
    "name": "Shillelagh",
    "school": "transmutation",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Bonusaktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Mistelzweig, Glückskleeblatt und ein Knüppel oder Kampfstab"
    },
    "duration": "1 Minute",
    "description": "Das Holz eines Knüppels oder Kampfstabs, den du in der Hand hältst, wird von der Macht der Natur erfüllt. Für die Wirkungsdauer kannst du für Angriffs- und Schadenswürfe von Nahkampfangriffen mit dieser Waffe dein Attribut zum Zauberwirken anstatt Stärke verwenden.\n\nDer Schadenswürfel der Waffe wird zu einem W8. Sie wird zudem magisch, falls sie es nicht bereits ist. Der Zauber endet, wenn du ihn erneut wirkst oder die Waffe loslässt.",
    "higherLevels": null,
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:simulakrum",
    "slug": "simulakrum",
    "source": "srd51",
    "edition": "2014",
    "name": "Simulakrum",
    "school": "illusion",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "12 Stunden",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Schnee oder Eis in ausreichender Menge, um ein lebensgroßes Duplikat des Ziels anzufertigen, einige Haare, Fingernägel oder andere Körperteile des Ziels, die im Schnee oder Eis platziert werden, sowie Rubinstaub im Wert von mindestens 1.500 GM, der über das Duplikat gestreut wird und den der Zauber verbraucht"
    },
    "duration": "Bis der Zauber gebannt wird",
    "description": "Du erschaffst ein illusionäres Duplikat eines Tiers oder einer humanoiden Kreatur. Sie muss sich für die gesamte Zeit, während du den Zauber wirkst, in Reichweite befinden. Beim Duplikat handelt sich um eine teilweise reale Kreatur, die aus Eis oder Schnee geformt wurde. Sie kann Aktionen ausführen und wie eine normale Kreatur beeinflusst werden. Es erscheint identisch zum Original, verfügt jedoch nur über die Hälfte des Trefferpunktemaximums der Kreatur und wird ohne Ausrüstung erschaffen. Ansonsten verwendet die Illusion alle Spielwerte der duplizierten Kreatur.\n\nDas Simulakrum ist dir und allen von dir bestimmten Kreaturen freundlich gesinnt. Es befolgt deine verbalen Befehle, bewegt sich und handelt nach deinen Wünschen und agiert im Kampf in deinem Zug.\n\nDas Simulakrum kann nicht dazulernen oder mächtiger werden. Es erlangt also niemals eine neue Stufe oder andere Fähigkeiten, noch kann es verbrauchte Zauberplätze zurückerhalten.\n\nWird das Simulakrum beschädigt, kannst du es in einem Alchemielabor reparieren, indem du seltene Kräuter und Mineralien im Wert von 100 GM pro wiederhergestelltem Trefferpunkt verwendest.\n\nDas Simulakrum bleibt bestehen, bis seine Trefferpunkte auf 0 sinken. Dann wird es zu Schnee und schmilzt.\n\nWirkst du diesen Zauber erneut, werden alle aktiven Duplikate, die du mit diesem Zauber erschaffen hast, sofort zerstört.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:sofortige-beschwoerung",
    "slug": "sofortige-beschwoerung",
    "source": "srd51",
    "edition": "2014",
    "name": "Sofortige Beschwörung",
    "school": "conjuration",
    "level": 6,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Saphir im Wert von 1.000 GM"
    },
    "duration": "Bis der Zauber gebannt wird",
    "description": "Du berührst einen Gegenstand mit einem Gewicht von maximal 4,5 Kilogramm und einer Länge von maximal 1,8 Metern. Der Zauber hinterlässt ein unsichtbares Mal auf der Oberfläche des Gegenstands und schreibt dessen Namen auf den Saphir, den du als Materialkomponente verwendest. Jedes Mal, wenn du diesen Zauber wirkst, musst du einen anderen Saphir verwenden.\n\nDanach kannst du jederzeit deine Aktion verwenden, um den Namen des Gegenstands auszusprechen und den Saphir zu zerbrechen.\n\nDer Gegenstand erscheint sofort in deiner Hand, unabhängig von seiner physischen oder planaren Entfernung, und der Zauber endet.\n\nHält oder trägt eine andere Kreatur den Gegenstand, wird er beim Zerbrechen des Saphirs nicht zu dir transportiert. Stattdessen erfährst du, welche Kreatur den Gegenstand besitzt und wo sie sich in diesem Augenblick ungefähr aufhält.\n\nWird der Zauber Magie bannen oder ein ähnlicher Effekt erfolgreich auf den Saphir gewirkt, endet dieser Zauber.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:sonnenfeuer",
    "slug": "sonnenfeuer",
    "source": "srd51",
    "edition": "2014",
    "name": "Sonnenfeuer",
    "school": "evocation",
    "level": 8,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "45 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Feuer und ein Stück Sonnenstein"
    },
    "duration": "Unmittelbar",
    "description": "Gleißendes Sonnenlicht erfüllt einen Radius von 18 Metern, der um einen Punkt deiner Wahl in Reichweite zentriert ist. Jede Kreatur in diesem Licht muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet sie 12W6 gleißenden Schaden und ist eine Minute lang blind. Bei einem erfolgreichen Rettungswurf erleidet sie halb so viel Schaden und wird nicht blind. Untote und Schlicke sind bei diesem Rettungswurf im Nachteil.\n\nEine von diesem Zauber geblendete Kreatur führt am Ende jedes ihrer Züge einen weiteren Konstitutionsrettungswurf aus. Bei einem erfolgreichen Rettungswurf ist sie nicht mehr blind.\n\nDieser Zauber bannt jede Dunkelheit in der Umgebung, die von einem Zauber erschaffen wurde.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:sonnenstrahl",
    "slug": "sonnenstrahl",
    "source": "srd51",
    "edition": "2014",
    "name": "Sonnenstrahl",
    "school": "evocation",
    "level": 6,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst (Linie von 18 m)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Lupe"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Ein heller Lichtstrahl schießt in einer 1,5 Meter breiten und 18 Meter langen Linie aus deiner Hand. Jede Kreatur in der Linie muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet sie 6W8 gleißenden Schaden und ist bis zu deinem nächsten Zug blind. Bei einem erfolgreichen Rettungswurf erleidet sie halb so viel Schaden und wird nicht blind. Untote und Schlicke sind bei diesem Rettungswurf im Nachteil.\n\nAls Aktion kannst du in jedem deiner Züge eine neue Linie aus Licht erschaffen, bis der Zauber endet.\n\nFür die Wirkungsdauer erstrahlt ein heller Funke in deiner Hand. Er spendet in einem Radius von neun Metern helles Licht und von weiteren neun Metern dämmriges Licht. Beim Licht handelt es sich um Sonnenlicht.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:spaetzuendender-feuerball",
    "slug": "spaetzuendender-feuerball",
    "source": "srd51",
    "edition": "2014",
    "name": "Spätzündender Feuerball",
    "school": "evocation",
    "level": 7,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "45 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine winzige Kugel aus Fledermausguano und Schwefel"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Ein gelber Lichtstrahl schießt aus deinem deutenden Finger, verdichtet sich an einem Punkt deiner Wahl in Reichweite zu einer leuchtenden Perle und verweilt dort für die Wirkungsdauer. Wenn der Zauber endet (entweder, weil deine Konzentration unterbrochen wird oder du ihn willentlich beendest), wird die Perle mit einem dumpfen Grollen zu einer lodernden Flammenexplosion, die sich um Ecken ausbreitet. Jede Kreatur in einer Sphäre mit einem Radius von sechs Metern um diesen Punkt muss einen Geschicklichkeitsrettungswurf ausführen.\n\nScheitert der Wurf, erleidet die Kreatur Feuerschaden in Höhe des gesamten angesammelten Schadens, anderenfalls die Hälfte.\n\nDer Grundschaden des Zaubers beträgt 12W6.\n\nWenn die Perle am Ende deines Zugs noch nicht detoniert ist, erhöht sich der Schaden um 1W6.\n\nBerührt eine Kreatur die leuchtende Perle, bevor die Zeitspanne abgelaufen ist, muss die Kreatur einen Geschicklichkeitsrettungswurf ausführen.\n\nScheitert der Wurf, endet der Zauber sofort und die Perle explodiert. Bei einem erfolgreichen Rettungswurf kann die Kreatur die Perle bis zu zwölf Meter weit werfen. Trifft sie eine Kreatur oder einen soliden Gegenstand, endet der Zauber und die Perle explodiert.\n\nDas Feuer verursacht Schaden bei Objekten in der Umgebung und entzündet brennbare Gegenstände, die nicht getragen oder gehalten werden.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 8. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 7. um 1W6.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:spiegelbilder",
    "slug": "spiegelbilder",
    "source": "srd51",
    "edition": "2014",
    "name": "Spiegelbilder",
    "school": "illusion",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Minute",
    "description": "Drei illusionäre Duplikate deiner selbst erscheinen in deinem Bereich. Bis der Zauber endet, bewegen sich die Duplikate mit dir, ahmen deine Aktionen nach und verändern ihre Position, so dass es unmöglich ist, zu erkennen, was real ist. Du kannst deine Aktion verwenden, um die illusionären Duplikate fortzuschicken.\n\nJedes Mal, wenn dich eine Kreatur während der Wirkungsdauer angreift, würfle mit einem W20, um zu bestimmen, ob der Angriff stattdessen eines deiner Duplikate zum Ziel hat.\n\nWenn du drei Duplikate hast, musst du eine 6 oder höher würfeln, damit ein Duplikat das Ziel des Angriffs wird. Bei zwei Duplikaten musst du eine 8 oder höher würfeln. Bei einem Duplikat musst du eine 11 oder höher würfeln.\n\nDie RK eines Duplikats beträgt 10 + dein Geschicklichkeitsmodifikator. Wenn ein Angriff ein Duplikat trifft, wird dieses zerstört. Ein Duplikat kann nur von einem Angriff zerstört werden, der es trifft. Es ignoriert alle anderen Schadensquellen und Effekte. Der Zauber endet, wenn alle drei Duplikate zerstört wurden.\n\nEine Kreatur ist von diesem Zauber nicht betroffen, wenn sie nicht sehen kann, wenn sie sich auf andere Sinne als Sicht verlässt (wie Blindsicht) oder wenn sie Illusionen als solche erkennen kann (wie mit Wahrer Blick).",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:spinnenklettern",
    "slug": "spinnenklettern",
    "source": "srd51",
    "edition": "2014",
    "name": "Spinnenklettern",
    "school": "transmutation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "etwas Pech und eine Spinne"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Eine bereitwillige Kreatur, die du berührst, erhält für die Wirkungsdauer die Fähigkeit, sich in alle Richtungen und mit freien Händen über senkrechte Oberflächen sowie an Decken zu bewegen. Ihre Kletterbewegungsrate entspricht zudem ihrer Schrittbewegungsrate.",
    "higherLevels": null,
    "classes": [
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": null
          },
          "changes": [
            {
              "kind": "movement",
              "mode": "climb",
              "value": "walking"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:sprachen-verstehen",
    "slug": "sprachen-verstehen",
    "source": "srd51",
    "edition": "2014",
    "name": "Sprachen verstehen",
    "school": "divination",
    "level": 1,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Ruß und Salz"
    },
    "duration": "1 Stunde",
    "description": "Für die Wirkungsdauer verstehst du die wörtliche Bedeutung jeder gesprochenen Sprache, die du hörst. Außerdem verstehst du jede Schriftsprache, die du liest, sofern du die Oberfläche berührst, auf der die Worte geschrieben stehen. Eine Seite Text zu lesen dauert etwa eine Minute.\n\nDieser Zauber entschlüsselt weder Geheimbotschaften in Texten noch Glyphen wie arkane Siegel, die nicht Teil der geschriebenen Sprache sind.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:springen",
    "slug": "springen",
    "source": "srd51",
    "edition": "2014",
    "name": "Springen",
    "school": "transmutation",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "das Hinterbein einer Heuschrecke"
    },
    "duration": "1 Minute",
    "description": "Du berührst eine Kreatur. Die Sprungdistanz der Kreatur wird bis zum Ende des Zaubers verdreifacht.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard",
      "ranger",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": 10
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:spruehende-farben",
    "slug": "spruehende-farben",
    "source": "srd51",
    "edition": "2014",
    "name": "Sprühende Farben",
    "school": "illusion",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst (Kegel von 4,5 m)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Pulver oder Sand in den Farben Blau, Gelb und Rot"
    },
    "duration": "1 Runde",
    "description": "Schillernde, bunte Lichter entspringen deiner Hand. Würfle 6W10. Die Summe gibt an, auf wie viele Trefferpunkte an Kreaturen dieser Zauber wirken kann. Kreaturen in einem von dir ausgehenden Kegel von 4,5 Metern sind in aufsteigender Reihenfolge ihrer aktuellen Trefferpunkte betroffen (bewusstlose Kreaturen und Kreaturen, die nicht sehen können, werden ignoriert).\n\nBeginnend mit der Kreatur mit den niedrigsten aktuellen Trefferpunkten wird jede Kreatur, auf die der Zauber wirkt, bis zum Ende der Wirkungsdauer blind. Subtrahiere die Trefferpunkte jeder Kreatur von der Summe, bevor du zur Kreatur mit den nächstniedrigsten Trefferpunkten übergehst.\n\nDie Trefferpunkte einer Kreatur müssen kleiner oder gleich der verbleibenden Summe sein, damit der Zauber auf die Kreatur wirkt.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, würfle für jeden Grad über dem 1. zusätzlich mit 2W10.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:spurloses-gehen",
    "slug": "spurloses-gehen",
    "source": "srd51",
    "edition": "2014",
    "name": "Spurloses Gehen",
    "school": "abjuration",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Asche eines verbrannten Mistelblatts und ein Fichtenzweig"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Ein Schleier aus Schatten und Stille geht von dir aus und schützt dich und deine Gefährten vor Entdeckung. Für die Wirkungsdauer erhält jede Kreatur deiner Wahl im Abstand von bis zu neun Metern von dir (einschließlich dir selbst) einen Bonus von +10 auf Geschicklichkeitswürfe (Heimlichkeit) und kann nur durch Magie aufgespürt werden. Eine Kreatur mit diesem Bonus hinterlässt keine Fährten oder andere Spuren ihrer Anwesenheit.",
    "higherLevels": null,
    "classes": [
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 99,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": null
          },
          "changes": [
            {
              "kind": "d20Bonus",
              "scope": {
                "test": "abilityCheck",
                "skill": "stealth"
              },
              "amount": 10
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:stein-formen",
    "slug": "stein-formen",
    "source": "srd51",
    "edition": "2014",
    "name": "Stein formen",
    "school": "transmutation",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "weicher Lehm, der grob in die gewünschte Form des steinernen Gegenstands geknetet wird"
    },
    "duration": "Unmittelbar",
    "description": "Du berührst einen maximal mittelgroßen, steinernen Gegenstand oder einen Bereich aus Stein, der in keiner Abmessung größer als 1,5 Meter sein darf, und verformst ihn nach deinen Wünschen. Du könntest beispielsweise einen großen Felsen in eine Waffe, einen Götzen oder eine Truhe formen, oder einen kleinen Durchgang durch eine Mauer schaffen, solange die Mauer nicht dicker als 1,5 Meter ist.\n\nDu könntest auch eine Steintür oder ihren Rahmen umformen, um sie zu versiegeln. Der von dir erschaffene Gegenstand kann bis zu zwei Scharniere und einen Riegel besitzen, feinere mechanische Details sind jedoch nicht möglich.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:steinhaut",
    "slug": "steinhaut",
    "source": "srd51",
    "edition": "2014",
    "name": "Steinhaut",
    "school": "abjuration",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Diamantstaub im Wert von 100 GM, den der Zauber verbraucht"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Der Zauber macht das Fleisch einer bereitwilligen Kreatur, die du berührst, so hart wie Stein. Bis der Zauber endet, ist das Ziel gegen nichtmagischen Hieb-, Stich und Wuchtschaden resistent.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard",
      "ranger",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": null
          },
          "changes": [
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "bludgeoning"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "piercing"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "slashing"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:steinwand",
    "slug": "steinwand",
    "source": "srd51",
    "edition": "2014",
    "name": "Steinwand",
    "school": "evocation",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein kleiner Granitblock"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Eine nichtmagische Steinwand erscheint an einem Punkt deiner Wahl in Reichweite. Die Wand ist 15 Zentimeter dick und besteht aus zehn neun Quadratmeter großen Platten. Jede Platte muss an mindestens eine andere angrenzen. Alternativ kannst du drei Meter mal sechs Meter große Platten erschaffen, die nur 7,5 Zentimeter dick sind.\n\nErschaffst du die Wand so, dass sie den Bereich einer Kreatur durchdringt, wird die Kreatur auf eine Seite der Wand gestoßen (deine Wahl). Wenn eine Kreatur von allen Seiten von der Wand eingeschlossen wäre (oder zwischen der Wand und einer anderen soliden Oberfläche), kann diese Kreatur einen Geschicklichkeitsrettungswurf ausführen. Bei einem Erfolg kann sie ihre Reaktion verwenden, um sich bis zu ihrer Bewegungsrate zu bewegen, so dass sie nicht länger von der Wand eingeschlossen ist.\n\nDie Wand kann jede gewünschte Form annehmen, kann jedoch nicht denselben Bereich wie eine Kreatur oder ein Gegenstand einnehmen. Die Wand muss nicht senkrecht sein oder auf festem Untergrund stehen. Allerdings muss sie mit bestehendem Stein verschmelzen und von ihm getragen werden. Somit kannst du diesen Zauber verwenden, um eine Schlucht zu überwinden oder eine Rampe zu erschaffen.\n\nWenn du eine Brücke von mehr als sechs Metern Länge erschaffen willst, musst du die halbe Größe jeder Platte für Stützpfeiler verbrauchen. Du kannst die Steinwand grob formen, um Zinnen, Wehranlagen oder dergleichen zu erschaffen.\n\nDie Wand ist ein Objekt aus Stein, das beschädigt und somit durchbrochen werden kann. Jede Platte besitzt eine RK von 15 und 30 Trefferpunkte pro 2,5 Zentimetern Dicke. Sinken die Trefferpunkte einer Platte auf 0, wird sie zerstört, was angrenzende Platten nach Ermessen des SL zum Einsturz bringen könnte.\n\nKonzentrierst du dich für die gesamte Wirkungsdauer auf diesen Zauber, wird die Wand dauerhaft und kann nicht gebannt werden. Ansonsten verschwindet sie, wenn der Zauber endet.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:stille",
    "slug": "stille",
    "source": "srd51",
    "edition": "2014",
    "name": "Stille",
    "school": "illusion",
    "level": 2,
    "ritual": true,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Für die Wirkungsdauer kann kein Ton in einer Sphäre mit einem Radius von sechs Metern erzeugt werden oder die Sphäre durchdringen. Die Sphäre wird an einem Ort deiner Wahl in Reichweite erzeugt. Alle Kreaturen und Objekte, die sich vollständig in der Sphäre befinden, sind taub und gegen Schallschaden immun. In der Sphäre kann kein Zauber gewirkt werden, der eine verbale Komponente enthält.",
    "higherLevels": null,
    "classes": [
      "bard",
      "cleric",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:stinkende-wolke",
    "slug": "stinkende-wolke",
    "source": "srd51",
    "edition": "2014",
    "name": "Stinkende Wolke",
    "school": "conjuration",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein verfaultes Ei oder einige Stinkkohlblätter"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du erschaffst eine Sphäre aus gelbem, übelriechendem Gas mit einem Radius von sechs Metern an einem Ort in Reichweite. Die Wolke breitet sich um Ecken aus und ihr Bereich ist komplett verschleiert. Sie schwebt für die Wirkungsdauer in der Luft.\n\nJede Kreatur, die sich zu Beginn ihres Zugs vollständig in der Wolke befindet, muss einen Konstitutionsrettungswurf gegen Gift ausführen.\n\nScheitert der Wurf, verbringt die Kreatur ihre Aktion in dieser Runde mit Würgen und Taumeln. Kreaturen, die nicht atmen müssen oder gegen Gift immun sind, bestehen diesen Rettungswurf automatisch.\n\nEin mäßiger Wind (mindestens 16 Kilometer pro Stunde) löst die Wolke nach vier Runden auf. Ein starker Wind (mindestens 32 Kilometer pro Stunde) löst sie nach einer Runde auf.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:sturm-der-vergeltung",
    "slug": "sturm-der-vergeltung",
    "source": "srd51",
    "edition": "2014",
    "name": "Sturm der Vergeltung",
    "school": "conjuration",
    "level": 9,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Sicht",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Eine brodelnde Sturmwolke bildet sich zentriert auf einen Punkt, den du sehen kannst, und breitet sich auf einen Radius von 110 Metern aus. Blitze zucken in dem Bereich herab, Donner grollt und starke Winde heulen. Jede Kreatur, die sich beim Erscheinen der Wolke maximal 1,5 Kilometer darunter befindet, muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 2W6 Schallschaden und ist fünf Minuten lang taub.\n\nIn jeder Runde, in der du dich auf diesen Zauber konzentrierst, erzeugt der Sturm in deinem Zug einen zusätzlichen Effekt.\n\n**Runde 2:** Säureregen regnet aus der Wolke.\n\nJede Kreatur und jeder Gegenstand unter der Wolke erleidet 1W6 Säureschaden.\n\n**Runde 3:** Du rufst sechs Blitze aus der Wolke hervor, die sechs Kreaturen oder Gegenstände deiner Wahl unter der Wolke treffen. Jedes Ziel kann nur von maximal einem Blitz getroffen werden. Eine getroffene Kreatur muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 10W6 Blitzschaden, anderenfalls die Hälfte.\n\n**Runde 4:** Hagelkörner regnen aus der Wolke herab. Jede Kreatur unter der Wolke erleidet 2W6 Wuchtschaden.\n\n**Runde 5–10:** Windstöße und Eisregen fegen durch den Bereich unter der Wolke. Der Bereich wird zu schwierigem Gelände und ist komplett verschleiert. Jede Kreatur im Bereich erleidet 1W6 Kälteschaden. Fernkampfwaffenangriffe sind in diesem Bereich unmöglich. Wind und Regen stellen eine starke Ablenkung dar, wenn sich eine Kreatur auf einen Zauber konzentrieren will. Außerdem zerstreuen starke Winde (die zwischen 32 bis 80 Kilometer pro Stunde erreichen) automatisch Nebel, Dunst und ähnliche Effekte in dem Bereich, egal ob sie magischer Natur sind oder nicht.",
    "higherLevels": null,
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:symbol",
    "slug": "symbol",
    "source": "srd51",
    "edition": "2014",
    "name": "Symbol",
    "school": "abjuration",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Quecksilber, Phosphor und Diamant- und Opalpulver im Wert von mindestens 1.000 GM, das der Zauber verbraucht"
    },
    "duration": "Bis der Zauber gebannt oder ausgelöst wird",
    "description": "Wenn du diesen Zauber wirkst, zeichnest du eine schädliche Glyphe auf eine Oberfläche (wie einem Tisch, dem Fußboden oder einer Wand) oder in einen Gegenstand, der verschlossen werden kann, um die Glyphe zu verbergen (wie ein Buch, eine Schriftrolle oder eine Schatztruhe). Wählst du eine Oberfläche, kann die Glyphe einen Bereich mit einem Radius von maximal drei Metern abdecken. Wählst du einen Gegenstand, muss dieser an seinem Standort bleiben. Wird er mehr als drei Meter von dem Ort entfernt, an dem du den Zauber gewirkt hast, wird die Glyphe zerstört und der Zauber endet, ohne ausgelöst zu werden.\n\nDie Glyphe ist nahezu unsichtbar. Es wird ein erfolgreicher Intelligenzwurf (Nachforschungen) gegen deinen Zauberrettungswurf-SG benötigt, um sie zu entdecken.\n\nWenn du den Zauber wirkst, entscheidest du, was die Glyphe auslöst. Glyphen auf Oberflächen werden meist dadurch ausgelöst, dass jemand sie berührt oder darauf steht, einen Gegenstand bewegt, der die Glyphe verdeckt, sich der Glyphe auf eine bestimmte Entfernung nähert oder mit dem Gegenstand interagiert, in den die Glyphe geschrieben wurde. Glyphen auf Gegenständen werden meist dadurch ausgelöst, dass jemand den Gegenstand öffnet, sich ihm auf eine bestimmte Entfernung nähert oder die Glyphe sieht oder liest.\n\nDu kannst die Auslösebedingung des Zaubers weiter verfeinern, so dass der Zauber nur bei bestimmten Umständen oder körperlichen Eigenschaften einer Kreatur (wie Größe oder Gewicht) oder bestimmten Typen ausgelöst wird. Der Zauber könnte beispielsweise nur Vetteln oder Gestaltwandler betreffen. Du kannst auch Kreaturen festlegen, die die Glyphe nicht auslösen, beispielsweise wenn sie ein bestimmtes Passwort aussprechen.\n\nWähle beim Schreiben der Glyphe eine der folgenden Optionen als Effekt. Sobald sie ausgelöst wurde, leuchtet die Glyphe und erfüllt eine Sphäre mit einem Radius von 18 Metern zehn Minuten lang mit dämmrigem Licht. Danach endet der Zauber.\n\nJede Kreatur, die sich beim Aktivieren der Glyphe in der Sphäre befindet, diese das erste Mal in einem Zug betritt oder ihren Zug dort beendet, wird Ziel des vorher festgelegten Effekts.\n\n**Betäubung:** Jedes Ziel muss einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, wird es eine Minute lang betäubt.\n\n**Furcht:** Jedes Ziel muss einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, ist es eine Minute lang verängstigt. Während es verängstigt ist, lässt das Ziel fallen, was es gerade hält, und muss sich in jedem seiner Züge mindestens neun Meter von der Glyphe entfernen, sofern dies möglich ist.\n\n**Hoffnungslosigkeit:** Jedes Ziel muss einen Charismarettungswurf ausführen. Scheitert der Wurf, wird das Ziel eine Minute lang von Verzweiflung überwältigt. Während dieser Zeit kann es weder angreifen noch Kreaturen als Ziel für schädigende Fähigkeiten, Zauber oder andere magische Effekte wählen.\n\n**Schlaf:** Jedes Ziel muss einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, wird es zehn Minuten lang bewusstlos. Eine Kreatur erwacht, wenn sie Schaden erleidet oder jemand eine Aktion verwendet, um sie zu schütteln oder zu ohrfeigen.\n\n**Schmerz:** Jedes Ziel muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, wird es eine Minute lang von schrecklichen Schmerzen geplagt und kampfunfähig.\n\n**Tod:** Jedes Ziel muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet das Ziel 10W10 nekrotischen Schaden, anderenfalls die Hälfte.\n\n**Wahnsinn:** Jedes Ziel muss einen Intelligenzrettungswurf ausführen. Scheitert der Wurf, verfällt das Ziel eine Minute lang dem Wahnsinn. Eine wahnsinnige Kreatur kann keine Aktionen ausführen, versteht nicht, was andere Kreaturen sagen, kann nicht lesen und sich nicht verständlich ausdrücken. Der SL kontrolliert ihre Bewegungen, die unberechenbar sind.\n\n**Zwietracht:** Jedes Ziel muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, streitet sich das Ziel eine Minute lang mit anderen Kreaturen. Während dieser Zeit ist es nicht zu sinnvollen Gesprächen in der Lange und ist bei Angriffs- und Attributswürfen im Nachteil.",
    "higherLevels": null,
    "classes": [
      "bard",
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:tageslicht",
    "slug": "tageslicht",
    "source": "srd51",
    "edition": "2014",
    "name": "Tageslicht",
    "school": "evocation",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Stunde",
    "description": "Eine Sphäre aus Licht breitet sich von einem Punkt deiner Wahl in Reichweite mit einem Radius von 18 Metern aus. Bei der Sphäre handelt es sich um helles Licht, das weitere 18 Meter dämmriges Licht gewährt.\n\nWenn der gewählte Punkt ein Objekt ist, das du hältst oder das nicht getragen wird, geht das Licht von diesem Objekt aus und bewegt sich mit ihm mit. Das Licht wird blockiert, wenn seine Quelle mit einem undurchsichtigen Objekt wie einer Schüssel oder einem Helm bedeckt wird.\n\nWenn sich der Wirkbereich dieses Zaubers mit dem einer Dunkelheit überschneidet, die durch einen Zauber des 3. Grades oder niedriger erzeugt wurde, so wird die Dunkelheit gebannt.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric",
      "paladin",
      "ranger",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:tanzende-lichter",
    "slug": "tanzende-lichter",
    "source": "srd51",
    "edition": "2014",
    "name": "Tanzende Lichter",
    "school": "evocation",
    "level": 0,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "etwas Phosphor oder Bergulme oder ein Glühwürmchen"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du kannst bis zu vier Lichter in Fackelgröße in Reichweite erstellen und sie als Fackeln, Laternen oder Leuchtkugeln erscheinen lassen, die während der Wirkungsdauer in der Luft schweben. Du kannst die vier Lichter auch zu einer humanoiden Gestalt mittlerer Größe kombinieren. Jedes Licht strahlt unabhängig von der Form dämmriges Licht im Radius von drei Metern aus.\n\nAls Bonusaktion kannst du die Lichter bis zu 18 Meter an einen neuen Ort in Reichweite bewegen. Die Lichter müssen sich im Abstand von bis zu sechs Metern zueinander befinden. Wenn sie die Reichweite des Zaubers verlassen, erlöschen sie.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:taschenspielerei",
    "slug": "taschenspielerei",
    "source": "srd51",
    "edition": "2014",
    "name": "Taschenspielerei",
    "school": "transmutation",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "3 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Bis zu 1 Stunde",
    "description": "Dies ist ein einfacher Zaubertrick, den Zauberlehrlinge zum Üben verwenden. Du erzeugst einen der folgenden magischen Effekte in Reichweite:\n\n- Du erzeugst einen unmittelbaren, harmlosen sensorischen Effekt, etwa einen Funkenregen, einen Windstoß, eine leise Melodie oder einen merkwürdigen Geruch.\n- Du entzündest oder löschst unmittelbar eine Kerze, eine Fackel oder ein kleines Lagerfeuer.\n- Du kannst unmittelbar einen Gegenstand, der nicht größer als ein Würfel mit 30 Zentimetern Metern Kantenlänge ist, säubern oder verschmutzen.\n- Du kannst nichtlebendes Material, das nicht größer als ein Würfel mit 30 Zentimetern Metern Kantenlänge ist, abkühlen, erhitzen oder würzen. Dies hält eine Stunde lang an.\n- Du lässt einen Farbfleck, ein Mal oder ein Symbol eine Stunde lang auf einem Gegenstand oder einer Oberfläche erscheinen.\n- Du erzeugst ein nichtmagisches Schmuckstück oder ein illusorisches Bild, das in deine Hand passt und das bis zum Ende deines nächsten Zuges erhalten bleibt.\n\nWirkst du diesen Zauber mehrmals, können bis zu drei der langfristigen Effekte gleichzeitig aktiv sein. Du kannst einen solchen Effekt als Aktion beenden.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:telekinese",
    "slug": "telekinese",
    "source": "srd51",
    "edition": "2014",
    "name": "Telekinese",
    "school": "transmutation",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du erhältst die Fähigkeit, Kreaturen oder Gegenstände mit deinen Gedanken zu bewegen oder zu manipulieren. Wenn du den Zauber wirkst und als deine Aktion in jeder Runde während der Wirkungsdauer, kannst du deinen Willen auf eine Kreatur oder einen Gegenstand in Reichweite konzentrieren, den du sehen kannst, und den entsprechenden Effekt auslösen. Du kannst jede Runde dasselbe Ziel beeinflussen oder ein neues wählen. Wechselst du das Ziel, ist das vorherige nicht mehr von dem Zauber betroffen.\n\n**Kreatur:** Du kannst versuchen, eine maximal riesige Kreatur zu bewegen. Führe einen vergleichenden Attributswurf mit deinem Attribut zum Zauberwirken gegen den Stärkewurf der Kreatur aus. Ist dein Ergebnis höher, kannst du die Kreatur um bis zu neun Meter in eine beliebige Richtung bewegen, auch nach oben, solange sie in Reichweite des Zaubers bleibt. Bis zum Ende deines nächsten Zugs ist die Kreatur in deinem telekinetischen Griff festgesetzt. Eine Kreatur, die nach oben gehoben wird, schwebt in der Luft.\n\nIn darauffolgenden Runden kannst du als Aktion versuchen, deinen telekinetischen Griff um die Kreatur aufrecht zu erhalten, indem du den Vergleich wiederholst.\n\n**Gegenstand:** Du kannst versuchen, einen Gegenstand mit einem Gewicht von bis zu 500 Kilogramm zu bewegen. Wird der Gegenstand weder getragen noch gehalten, bewegst du ihn automatisch bis zu neun Meter in eine beliebige Richtung, solange er in Reichweite des Zaubers bleibt.\n\nWird der Gegenstand getragen oder gehalten, führe einen vergleichenden Attributswurf mit deinem Attribut zum Zauberwirken gegen den Stärkewurf der Kreatur aus. Ist dein Ergebnis höher, ziehst du den Gegenstand von der Kreatur weg und kannst ihn bis zu neun Meter in eine beliebige Richtung bewegen, solange er in Reichweite des Zaubers bleibt.\n\nDu kannst mit deinem telekinetischen Griff Gegenstände präzise steuern, beispielsweise ein einfaches Werkzeug benutzen, eine Tür oder einen Behälter öffnen, einen Gegenstand aus einem offenen Behälter holen oder ihn verstauen, oder den Inhalt einer Phiole ausgießen.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:telepathische-bindung",
    "slug": "telepathische-bindung",
    "source": "srd51",
    "edition": "2014",
    "name": "Telepathische Bindung",
    "school": "divination",
    "level": 5,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Eierschalen von zwei unterschiedlichen Arten von Kreaturen"
    },
    "duration": "1 Stunde",
    "description": "Du erschaffst eine telepathische Bindung zwischen bis zu acht bereitwilligen Kreaturen deiner Wahl in Reichweite. Dadurch werden alle Kreaturen für die Wirkungsdauer geistig miteinander verbunden. Kreaturen mit einem Intelligenzwert von höchstens 2 sind von diesem Zauber nicht betroffen.\n\nBis der Zauber endet, können die Ziele telepathisch miteinander kommunizieren, unabhängig davon, ob sie dieselbe Sprache sprechen oder nicht.\n\nDie Kommunikation ist auf jede Entfernung möglich, reicht allerdings nicht bis auf andere Ebenen der Existenz.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 8,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:teleportieren",
    "slug": "teleportieren",
    "source": "srd51",
    "edition": "2014",
    "name": "Teleportieren",
    "school": "conjuration",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "3 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Dieser Zauber transportiert dich und bis zu acht bereitwillige Kreaturen deiner Wahl in Reichweite, die du sehen kannst, sofort zu einem von dir ausgewählten Ort. Du kannst auch einen einzelnen Gegenstand in Reichweite, den du sehen kannst, teleportieren. In diesem Fall muss der Gegenstand in einen Würfel mit drei Metern Kantenlänge passen und kann nicht von einer unwilligen Kreatur gehalten oder getragen werden.\n\nDer von dir ausgewählte Zielort muss dir bekannt sein und sich auf derselben Existenzebene wie du befinden. Deine Vertrautheit mit dem Zielort bestimmt, ob du dort erfolgreich eintriffst. Der SL würfelt anhand der folgenden Tabelle mit einem W100.\n\n| Vertrautheit | Unglück | Ähnliches Gebiet | Abseits des Zielorts | Am Zielort |\n| --- | --- | --- | --- | --- |\n| Dauerhafter Kreis | − | − | − | 1–100 |\n| Zugehöriger Gegenstand | − | − | − | 1–100 |\n| Sehr vertraut | 1–5 | 6–13 | 14–24 | 25-100 |\n| Beiläufig gesehen | 1–33 | 34–43 | 44–53 | 54–100 |\n| Einmal gesehen | 1–43 | 44–53 | 54–73 | 74–100 |\n| Beschreibung | 1–43 | 44–53 | 54–73 | 74–100 |\n| Falscher Zielort | 1–50 | 51–100 | − | − |\n\n**Vertrautheit:** Mit „dauerhafter Kreis“ ist ein dauerhafter Kreis der Teleportation gemeint, dessen Siegelsequenz dir bekannt ist. „Zugehöriger Gegenstand“ bedeutet, dass du einen Gegenstand besitzt, der innerhalb der letzten sechs Monate vom gewünschten Zielort entfernt wurde, etwa ein Buch aus dem Archiv eines Magiers, Bettlaken aus einer königlichen Kammer oder ein Stück Marmor aus der geheimen Gruft eines Lichs.\n\n„Sehr vertraut“ beschreibt einen Ort, an dem du oft gewesen bist, den du genau studiert hast oder den du beim Wirken des Zaubers sehen kannst. „Beiläufig gesehen“ beschreibt einen Ort, den du mehr als einmal gesehen hast, mit dem du jedoch nicht sehr vertraut bist. „Einmal gesehen“ beschreibt einen Ort, den du einmal gesehen hast, wahrscheinlich durch Magie. „Beschreibung“ bezieht sich auf einen Ort, dessen Position und Aussehen dir durch eine Beschreibung bekannt sind, etwa durch eine Karte.\n\n„Falscher Zielort“ bedeutet, dass ein Ort nicht existiert. Vielleicht hast du versucht, das Heiligtum eines Feindes magisch auszuspähen, konntest jedoch nur eine Illusion sehen. Oder du versuchst, dich an einen vertrauten Ort zu teleportieren, der nicht mehr existiert.\n\n**Am Zielort:** Du und deine Gruppe (oder der Zielgegenstand) erscheint dort, wo du willst.\n\n**Abseits des Zielorts:** Du und deine Gruppe (oder der Zielgegenstand) erscheint in einer zufälligen Entfernung und in einer zufälligen Richtung abseits des Zielorts. Die Entfernung vom Ziel beträgt 1W10 x 1W10 Prozent der Entfernung, die teleportiert werden sollte. Beispiel: Du versuchst, 190 Kilometer weit zu reisen und landest abseits des Zielorts. Du würfelst eine 5 und eine 3 mit den beiden W10. Daher befindest du dich 15 Prozent abseits des Ziels, also 28 Kilometer. Der SL bestimmt zufällig die Richtung, in der du vom Zielort entfernt landest, indem er einen W8 würfelt und 1 als Norden, 2 als Nordosten, 3 als Osten und so weiter bestimmt. Teleportierst du dich zu einer Küstenstadt und landest 28 Kilometer weit im Meer, könntest du in Schwierigkeiten sein.\n\n**Ähnliches Gebiet:** Du und deine Gruppe (oder der Zielgegenstand) erscheint in einem anderen Gebiet, das dem Zielort visuell oder thematisch ähnlich ist. Wolltest du dich beispielsweise in dein heimisches Labor teleportieren, landest du vielleicht im Labor eines anderen Magiers oder in einem Alchemieladen, der über viele ähnliche Geräte wie dein Labor verfügt. Grundsätzlich erscheinst du am nächstgelegenen ähnlichen Ort. Da der Zauber jedoch keine Reichweitenbegrenzung besitzt, kannst du theoretisch überall auf der Ebene landen.\n\n**Unglück:** Die unvorhersehbare Magie des Zaubers führt zu einer holprigen Reise. Jede teleportierte Kreatur (oder der Zielgegenstand) erleidet 3W10 Energieschaden. Zudem würfelt der SL anhand der Tabelle, um zu bestimmen, wo du landest. Es kann zu mehreren Unglücken kommen, die jedes Mal Schaden verursachen.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:thaumaturgie",
    "slug": "thaumaturgie",
    "source": "srd51",
    "edition": "2014",
    "name": "Thaumaturgie",
    "school": "transmutation",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Bis zu 1 Minute",
    "description": "Du manifestierst ein kleines Wunder, ein Zeichen übernatürlicher Kraft in Reichweite. Du erzeugst einen der folgenden magischen Effekte in Reichweite:\n\n- Deine Stimme klingt eine Minute lang bis zu dreimal so laut wie sonst.\n- Du lässt eine Minute lang Flammen auflodern, stärker oder schwächer leuchten oder ihre Farbe ändern.\n- Du verursachst eine Minute lang ein harmloses Erdbeben.\n- Du erzeugst einen unmittelbaren Klang, der von einem Punkt deiner Wahl in Reichweite ausgeht, etwa Donnergrollen, das Krächzen eines Raben oder bedrohliches Flüstern.\n- Du lässt unmittelbar eine unverschlossene Tür oder ein unverschlossenes Fenster auffliegen oder zuschlagen.\n- Du veränderst eine Minute lang das Aussehen deiner Augen.\n\nWenn du diesen Zauber mehrmals wirkst, können bis zu drei seiner einminütigen Effekte gleichzeitig wirken, und du kannst als Aktion einen der Effekte beenden.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:tier-beherrschen",
    "slug": "tier-beherrschen",
    "source": "srd51",
    "edition": "2014",
    "name": "Tier beherrschen",
    "school": "enchantment",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du versuchst, ein Tier in Reichweite zu betören, das du sehen kannst. Es muss einen Weisheitsrettungswurf bestehen oder es wird für die Wirkungsdauer von dir bezaubert. Wenn du oder deine Verbündeten gegen das Tier kämpfen, ist es beim Rettungswurf im Vorteil.\n\nWährend das Tier bezaubert ist und ihr euch auf derselben Existenzebene aufhaltet, verfügst du über eine telepathische Verbindung zu ihm. Diese kannst du verwenden, um der Kreatur Befehle zu erteilen, solange du bei Bewusstsein bist (erfordert keine Aktion). Die Kreatur befolgt diese nach Kräften.\n\nDu kannst eine einfache, allgemeine Aktion angeben, wie „Greife diese Kreatur an“, „Lauf dorthin“ oder „Hole diesen Gegenstand“. Wenn die Kreatur den Befehl erfüllt hat und keine weiteren Anweisungen von dir erhält, verteidigt sie sich und versucht nach Kräften, am Leben zu bleiben.\n\nDu kannst eine Aktion verwenden, um vollständige und präzise Kontrolle über das Ziel zu erlangen.\n\nBis zum Ende deines nächsten Zugs führt die Kreatur nur Aktionen deiner Wahl aus und tut nichts, was du ihr nicht erlaubst. Währenddessen kannst du die Kreatur auch reagieren lassen, allerdings musst du dafür deine eigene Reaktion verwenden.\n\nJedes Mal, wenn das Ziel Schaden erleidet, führt es einen neuen Weisheitsrettungswurf gegen den Zauber aus. Ist der Rettungswurf erfolgreich, endet der Zauber.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 5. Grades nutzt, ändert sich die Wirkungsdauer zu: Konzentration, bis zu 10 Minuten. Bei einem Zauberplatz des 6. Grades beträgt die Wirkungsdauer: Konzentration, bis zu 1 Stunde. Bei einem Zauberplatz des 7. Grades beträgt die Wirkungsdauer: Konzentration, bis zu 8 Stunden.",
    "classes": [
      "druid",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:tierbote",
    "slug": "tierbote",
    "source": "srd51",
    "edition": "2014",
    "name": "Tierbote",
    "school": "enchantment",
    "level": 2,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Happen Nahrung"
    },
    "duration": "24 Stunden",
    "description": "Mit diesem Zauber kannst du ein Tier eine Nachricht überbringen lassen. Wähle ein winziges Tier in Reichweite, das du sehen kannst, beispielsweise ein Eichhörnchen, einen Blauhäher oder eine Fledermaus. Bestimme einen Ort, an dem du schon einmal warst, sowie einen Empfänger, der einer allgemeinen Beschreibung entspricht, etwa „ein Mann oder eine Frau in einer Stadtwachenuniform“ oder „ein rothaariger Zwerg mit einem spitzen Hut“. Dann sprichst du eine Botschaft mit bis zu 25 Wörtern. Das Tier reist für die Wirkungsdauer des Zaubers in Richtung Zielort. Ein fliegender Bote legt in 24 Stunden etwa 80 Kilometer zurück, andere Tiere etwa 40 Kilometer.\n\nAm Zielort übermittelt der Bote deine Botschaft an die von dir beschriebene Kreatur und ahmt dabei den Klang deiner Stimme nach. Der Bote spricht nur mit einer Kreatur, die deiner Beschreibung entspricht. Erreicht das Tier sein Ziel nicht vor dem Ende des Zaubers, geht die Botschaft verloren und das Tier kehrt an den Ort zurück, an dem du den Zauber gewirkt hast.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, erhöht sich die Wirkungsdauer für jeden Grad über dem 2. um 48 Stunden.",
    "classes": [
      "bard",
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:tiere-beschwoeren",
    "slug": "tiere-beschwoeren",
    "source": "srd51",
    "edition": "2014",
    "name": "Tiere beschwören",
    "school": "conjuration",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du beschwörst Feengeister in Form von Tieren, die in freien Bereichen in Reichweite erscheinen, die du sehen kannst. Wähle eine der folgenden Optionen aus:\n\n- Ein Tier mit Herausforderungsgrad 2 oder niedriger\n- Zwei Tiere mit Herausforderungsgrad 1 oder niedriger\n- Vier Tiere mit Herausforderungsgrad 1/2 oder niedriger\n- Acht Tiere mit Herausforderungsgrad 1/4 oder niedriger Jedes Tier ist gleichzeitig ein Feenwesen und verschwindet, wenn der Zauber endet oder seine Trefferpunkte auf 0 sinken.\n\nDie beschworenen Kreaturen sind dir und deinen Gefährten freundlich gesinnt. Würfle die Initiative für die beschworenen Kreaturen als Gruppe aus, die über ihren eigenen Zug verfügt. Sie gehorchen deinen mündlichen Befehlen (erfordert keine Aktion). Wenn du ihnen keine Befehle erteilst, verteidigen sie sich gegen feindlich gesinnte Kreaturen, führen aber anderenfalls keine Aktionen aus.\n\nDer SL hat die Werte der Kreaturen.",
    "higherLevels": "Wirkst du diesen Zauber mit bestimmten Zauberplätzen höheren Grades, erscheinen mehr Kreaturen, wenn du eine der oben genannten Optionen auswählst: doppelt so viele mit einem Zauberplatz des 5. Grades, dreimal so viele mit einem Zauberplatz des 7. Grades und viermal so viele mit einem Zauberplatz des 9. Grades.",
    "classes": [
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "summon",
          "creatures": [],
          "count": 1,
          "exclusive": false,
          "byChallenge": {
            "types": [
              "beast"
            ],
            "options": [
              {
                "count": 1,
                "maxChallenge": 2
              },
              {
                "count": 2,
                "maxChallenge": 1
              },
              {
                "count": 4,
                "maxChallenge": 0.5
              },
              {
                "count": 8,
                "maxChallenge": 0.25
              }
            ],
            "higherSlots": [
              {
                "minSlot": 5,
                "factor": 2,
                "challengeBonus": 0
              },
              {
                "minSlot": 7,
                "factor": 3,
                "challengeBonus": 0
              },
              {
                "minSlot": 9,
                "factor": 4,
                "challengeBonus": 0
              }
            ]
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:tiere-oder-pflanzen-aufspueren",
    "slug": "tiere-oder-pflanzen-aufspueren",
    "source": "srd51",
    "edition": "2014",
    "name": "Tiere oder Pflanzen aufspüren",
    "school": "divination",
    "level": 2,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "etwas Fell von einem Bluthund"
    },
    "duration": "Unmittelbar",
    "description": "Beschreibe oder nenne ein bestimmtes Tier oder eine bestimmte Pflanze. Du konzentrierst dich auf die Stimme der Natur in deiner Umgebung und erfährst, wie weit entfernt und in welcher Richtung im Abstand von bis zu acht Kilometern die nächste Kreatur oder Pflanze dieser Art ist, sofern vorhanden.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:tierform",
    "slug": "tierform",
    "source": "srd51",
    "edition": "2014",
    "name": "Tierform",
    "school": "transmutation",
    "level": 8,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 24 Stunden",
    "description": "Deine Magie verwandelt andere in Tiere. Wähle eine beliebige Anzahl bereitwilliger Kreaturen in Reichweite, die du sehen kannst. Du verwandelst jedes Ziel in die Gestalt eines maximal großen Tieres mit maximal Herausforderungsgrad 4. In darauffolgenden Zügen kannst du mit deiner Aktion betroffene Kreaturen in neue Gestalten verwandeln.\n\nDie Verwandlung hält für jedes Ziel bis zum Ende der Wirkungsdauer an, oder bis seine Trefferpunkte auf 0 fallen oder es stirbt. Du kannst für jedes Ziel eine andere Gestalt wählen. Die Werte eines Ziels werden durch die Werte des gewählten Tiers ersetzt. Das Ziel behält jedoch seine Gesinnung, sowie seine Intelligenz-, Weisheit- und Charismawerte. Das Ziel erhält die Trefferpunkte seiner neuen Gestalt.\n\nNimmt es wieder seine ursprüngliche Gestalt an, besitzt es die gleichen Trefferpunkte wie vor der Verwandlung. Findet die Rückverwandlung statt, weil die Trefferpunkte des Ziels auf 0 sinken, wird überschüssiger Schaden auf seine ursprüngliche Gestalt übertragen. Sofern dieser überschüssige Schaden die ursprüngliche Gestalt der Kreatur nicht auf 0 Trefferpunkte reduziert, wird sie nicht bewusstlos. Die Kreatur kann nur Aktionen durchführen, die in ihrer neuen Gestalt möglich sind. Sie kann weder sprechen noch Zauber wirken.\n\nDie Ausrüstung des Ziels verschmilzt mit seiner neuen Gestalt. Das Ziel kann seine Ausrüstung nicht aktivieren oder nutzen.",
    "higherLevels": null,
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:tierfreundschaft",
    "slug": "tierfreundschaft",
    "source": "srd51",
    "edition": "2014",
    "name": "Tierfreundschaft",
    "school": "enchantment",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Happen Nahrung"
    },
    "duration": "24 Stunden",
    "description": "Mit diesem Zauber kannst du ein Tier davon überzeugen, dass du ihm nichts Böses willst. Wähle ein Tier in Reichweite, das du sehen kannst. Es muss dich sehen und hören können. Wenn die Intelligenz des Tiers mindestens 4 beträgt, schlägt der Zauber fehl. Anderenfalls muss das Tier einen Weisheitsrettungswurf ausführen oder es wird für die Wirkungsdauer des Zaubers von dir bezaubert. Wenn du oder einer deiner Begleiter das Ziel verletzt, endet der Zauber.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, kann für jeden Grad über dem 1. ein zusätzliches Tier betroffen sein.",
    "classes": [
      "bard",
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:todeskreis",
    "slug": "todeskreis",
    "source": "srd51",
    "edition": "2014",
    "name": "Todeskreis",
    "school": "necromancy",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "45 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "das Pulver einer zerstoßenen schwarzen Perle im Wert von mindestens 500 GM"
    },
    "duration": "Unmittelbar",
    "description": "Negative Energie breitet sich von einem Punkt in Reichweite in einer Sphäre mit einem Radius von 18 Metern aus. Jede Kreatur in dem Bereich muss einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet das Ziel 8W6 nekrotischen Schaden, anderenfalls die Hälfte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 7. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 6. um 2W6.",
    "classes": [
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:todesschutz",
    "slug": "todesschutz",
    "source": "srd51",
    "edition": "2014",
    "name": "Todesschutz",
    "school": "abjuration",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "8 Stunden",
    "description": "Du berührst eine Kreatur und verleihst ihr einen gewissen Schutz vor dem Tod.\n\nWenn die Trefferpunkte des Ziels durch erlittenen Schaden erstmals auf 0 sinken würden, sinken sie stattdessen auf 1 Trefferpunkt und der Zauber endet.\n\nErleidet das Ziel während der Wirkungsdauer einen Effekt, der es sofort töten würde, ohne Schaden zu verursachen, wird die Kreatur nicht von diesem Effekt betroffen und der Zauber endet.",
    "higherLevels": null,
    "classes": [
      "cleric",
      "paladin"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null,
            "endsOnRest": "longRest"
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:todeswolke",
    "slug": "todeswolke",
    "source": "srd51",
    "edition": "2014",
    "name": "Todeswolke",
    "school": "conjuration",
    "level": 5,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du erschaffst eine Sphäre aus giftigem, gelb-grünen Nebel mit einem Radius von sechs Metern an einem Ort deiner Wahl in Reichweite. Der Nebel breitet sich um Ecken aus. Die Sphäre bleibt für die Wirkungsdauer bestehen, oder bis starker Wind den Nebel zerstreut und den Zauber beendet. Ihr Bereich ist komplett verschleiert.\n\nWenn eine Kreatur den Bereich des Zaubers in einem Zug erstmals betritt oder ihren Zug darin beginnt, muss sie einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet sie 5W8 Giftschaden, anderenfalls die Hälfte. Kreaturen sind auch dann betroffen, wenn sie den Atem anhalten oder nicht atmen müssen.\n\nZu Beginn jedes deiner Züge bewegt sich der Nebel drei Meter von dir weg und wabert über den Boden. Die Dämpfe sind schwerer als Luft und sinken daher bis in die unterste Ebene des Bodens und strömen sogar durch Öffnungen.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 6. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 5. um 1W8.",
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:toedliches-phantom",
    "slug": "toedliches-phantom",
    "source": "srd51",
    "edition": "2014",
    "name": "Tödliches Phantom",
    "school": "illusion",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du zapfst die Alpträume einer Kreatur in Reichweite an, die du sehen kannst, und erschaffst eine illusionäre Manifestation ihrer tiefsten Ängste, die nur für diese Kreatur sichtbar ist. Das Ziel muss einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, ist das Ziel für die Wirkungsdauer verängstigt. Bis der Zauber endet, muss das Ziel am Ende jedes seiner Züge einen Weisheitsrettungswurf bestehen, oder es erleidet 4W10 psychischen Schaden.\n\nBei einem erfolgreichen Wurf endet der Zauber.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 5. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 4. um 1W10.",
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:tor",
    "slug": "tor",
    "source": "srd51",
    "edition": "2014",
    "name": "Tor",
    "school": "conjuration",
    "level": 9,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Diamant im Wert von mindestens 5.000 GM"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du beschwörst ein Portal, das eine freie Stelle in Reichweite, die du sehen kannst, mit einem bestimmten Ort auf einer anderen Existenzebene verbindet. Bei dem Portal handelt es sich um eine kreisrunde Öffnung mit einem Durchmesser von 1,5 bis sechs Metern. Du kannst das Portal in jede beliebige Richtung ausrichten. Es bleibt für die Wirkungsdauer bestehen.\n\nDas Portal hat auf beiden Ebenen eine Vorder- und eine Rückseite. Reisen durch das Portal sind nur durch die Vorderseite möglich. Alles, was das Portal passiert, wird sofort auf die andere Ebene transportiert und erscheint an einer freien Stelle, die dem Portal am nächsten liegt.\n\nGottheiten und andere Herrscher über die Ebenen können verhindern, dass sich Portale dieses Zaubers in ihrer Gegenwart oder in ihren Domänen öffnen.\n\nWenn du diesen Zauber wirkst, kannst du den Namen einer bestimmten Kreatur aussprechen (ein Pseudonym, Titel oder Spitzname funktioniert nicht). Befindet sich die Kreatur auf einer anderen Ebene als du, öffnet sich das Portal in unmittelbarer Nähe der genannten Kreatur und zieht sie durch das Portal an die nächstgelegene freie Stelle auf deiner Seite des Portals. Du erlangst keine besondere Macht über die Kreatur und sie handelt nach Ermessen des SL. Sie kann verschwinden, dich angreifen oder dir helfen.",
    "higherLevels": null,
    "classes": [
      "cleric",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:tote-beleben",
    "slug": "tote-beleben",
    "source": "srd51",
    "edition": "2014",
    "name": "Tote beleben",
    "school": "necromancy",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "3 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Tropfen Blut, ein Stück Fleisch und eine Prise Knochenstaub"
    },
    "duration": "Unmittelbar",
    "description": "Dieser Zauber erschafft einen untoten Diener.\n\nWähle einen Knochenhaufen oder die Leiche eines kleinen oder mittelgroßen Humanoiden in Reichweite. Dein Zauber durchdringt das Ziel mit einer verdorbenen Nachahmung des Lebens und erweckt es zu einer untoten Kreatur. Das Ziel wird zu einem Skelett, wenn du Knochen wählst, oder zu einem Zombie, wenn du eine Leiche wählst (der SL hat die Spielwerte der Kreatur).\n\nDu kannst deine Bonusaktion in jedem deiner Züge verwenden, um jede Kreatur, die du mit diesem Zauber belebt hast und die sich im Abstand von bis zu 18 Metern von dir befindet, mental zu befehligen. Wenn du mehrere Kreaturen kontrollierst, kannst du gleichzeitig eine oder alle befehligen, wobei jeder derselbe Befehl erteilt wird. Du entscheidest über die Aktion der Kreatur und ihre Bewegung in ihrem nächsten Zug. Alternativ kannst du einen allgemeinen Befehl erteilen, etwa das Bewachen einer bestimmten Kammer oder eines Korridors. Erteilst du keine Befehle, verteidigt sich die Kreatur lediglich gegen feindlich gesinnte Kreaturen. Sobald die Kreatur einen Befehl erhalten hat, führt sie ihn aus, bis die Aufgabe abgeschlossen ist.\n\nDie Kreatur steht 24 Stunden lang unter deiner Kontrolle. Danach folgt sie keinem deiner Befehle mehr. Um weitere 24 Stunden die Kontrolle über die Kreatur zu behalten, musst du diesen Zauber vor dem Ablauf der ersten 24 Stunden erneut auf die Kreatur wirken. Setzt du den Zauber auf diese Weise ein, erlangst du die Kontrolle über bis zu vier Kreaturen, die du mit diesem Zauber belebt hast, anstatt einen neuen Diener zu erschaffen.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 4. Grades oder höher nutzt, kannst du für jeden Grad über dem 3. Grad zwei zusätzliche untote Kreaturen beleben oder wieder unter deine Kontrolle bringen. Für jede Kreatur benötigst du eine separate Leiche oder einen separaten Knochenhaufen.",
    "classes": [
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "summon",
          "creatures": [
            "Skelett",
            "Zombie"
          ],
          "count": 1,
          "exclusive": false,
          "perSlotAbove": 2
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:tote-erwecken",
    "slug": "tote-erwecken",
    "source": "srd51",
    "edition": "2014",
    "name": "Tote erwecken",
    "school": "necromancy",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Stunde",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Diamant im Wert von mindestens 500 GM, den der Zauber verbraucht"
    },
    "duration": "Unmittelbar",
    "description": "Du berührst eine tote Kreatur und erweckst sie wieder zum Leben, sofern sie maximal zehn Tage lang tot war. Wenn die Seele des Ziels willig und frei ist, wieder in den Körper zurückzukehren, wird die Kreatur mit 1 Trefferpunkt zum Leben erweckt.\n\nDieser Zauber neutralisiert zudem sämtliche Gifte und heilt nichtmagische Krankheiten, unter denen das Ziel zum Zeitpunkt seines Todes gelitten hat.\n\nDieser Zauber hebt jedoch keine magischen Krankheiten, Flüche oder ähnlichen Effekte auf. Werden diese nicht vor dem Wirken des Zaubers gebannt, wirken sie wieder, wenn die Kreatur zum Leben erweckt wird. Der Zauber kann keine untote Kreatur zum Leben erwecken.\n\nDieser Zauber schließt alle tödlichen Wunden, kann jedoch keine abgetrennten Gliedmaßen wiederherstellen. Fehlen der Kreatur lebensnotwendige Körperteile oder Organe, beispielsweise ihr Kopf, schlägt der Zauber automatisch fehl.\n\nVon den Toten aufzuerstehen ist eine Tortur.\n\nDas Ziel erhält einen Malus von −4 auf alle Angriffs-, Attributs- und Rettungswürfe. Nach jeder langen Rast wird der Malus um 1 reduziert, bis er verschwindet.",
    "higherLevels": null,
    "classes": [
      "bard",
      "cleric",
      "paladin"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": [
            {
              "kind": "d20Bonus",
              "scope": {
                "test": "attackRoll"
              },
              "amount": -4
            },
            {
              "kind": "d20Bonus",
              "scope": {
                "test": "abilityCheck"
              },
              "amount": -4
            },
            {
              "kind": "d20Bonus",
              "scope": {
                "test": "savingThrow"
              },
              "amount": -4
            }
          ]
        },
        {
          "kind": "heal",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "amount": 1,
          "withoutBonus": true
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:traum",
    "slug": "traum",
    "source": "srd51",
    "edition": "2014",
    "name": "Traum",
    "school": "illusion",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Besonders",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Handvoll Sand, ein Klecks Tinte und ein Federkiel, der einem schlafenden Vogel ausgerupft wurde"
    },
    "duration": "8 Stunden",
    "description": "Dieser Zauber formt die Träume einer Kreatur.\n\nWähle als Ziel eine Kreatur, die du kennst. Sie muss sich auf derselben Existenzebene befinden wie du. Kreaturen, die nicht schlafen, wie beispielsweise Elfen, sind von diesem Zauber nicht betroffen.\n\nDer Zauber versetzt dich oder eine bereitwillige Kreatur, die du berührst, in Trance − als Boten.\n\nWährend der Trance ist sich der Bote seiner Umgebung bewusst, kann jedoch keine Aktionen ausführen oder sich bewegen.\n\nWenn das Ziel schläft, erscheint der Bote in den Träumen des Ziels und kann mit ihm für die Wirkungsdauer des Zaubers sprechen, solange es schläft. Der Bote kann zudem die Umgebung des Traums gestalten und Landschaften, Gegenstände oder andere Bilder erschaffen. Der Bote kann die Trance jederzeit verlassen und den Zauber somit vorzeitig beenden. Das Ziel erinnert sich beim Aufwachen perfekt an den Traum. Ist das Ziel wach, wenn du den Zauber wirkst, weiß der Bote dies und kann die Trance (und den Zauber) entweder beenden oder warten, bis das Ziel einschläft und dann in dessen Träumen erscheinen.\n\nDu kannst den Boten für das Ziel monströs und furchteinflößend erscheinen lassen. In diesem Fall kann der Bote eine Nachricht von höchstens zehn Wörtern übermitteln. Dann muss das Ziel einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, erschaffen die Echos der trügerischen Monstrosität einen Alptraum, der anhält, solange das Ziel schläft und verhindert, dass es die Effekte der Rast erhält. Außerdem erleidet das Ziel beim Aufwachen 3W6 psychischen Schaden.\n\nBesitzt du eine Haarsträhne, einen Fingernagel oder dergleichen vom Körper des Ziels, ist es beim Rettungswurf im Nachteil.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:treuer-hund",
    "slug": "treuer-hund",
    "source": "srd51",
    "edition": "2014",
    "name": "Treuer Hund",
    "school": "conjuration",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine winzige Silberpfeife, ein Knochenstück und ein Faden"
    },
    "duration": "8 Stunden",
    "description": "Du beschwörst einen geisterhaften Wachhund an einer freien Stelle in Reichweite, die du sehen kannst. Der Wachhund bleibt für die Wirkungsdauer bestehen, bis du ihn als Aktion fortschickst oder du dich mehr als 30 Meter von ihm entfernst.\n\nDer Hund ist für alle Kreaturen außer dir unsichtbar und kann nicht verletzt werden. Wenn sich ihm eine mindestens kleine Kreatur auf neun Meter nähert, ohne zuvor das Passwort zu sprechen, das du beim Wirken des Zaubers festlegst, bellt der Hund laut.\n\nDer Hund sieht unsichtbare Kreaturen und kann in die Ätherebene sehen. Er ignoriert Illusionen.\n\nZu Beginn jedes deiner Züge versucht der Hund, eine Kreatur im Abstand von bis zu 1,5 Metern von ihm zu beißen, die dir feindlich gesinnt ist.\n\nDer Angriffsbonus des Hunds entspricht deinem Zauberwirken-Attributsmodifikator + deinem Übungsbonus. Bei einem Treffer verursacht er 4W8 Stichschaden.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:trugbild-projizieren",
    "slug": "trugbild-projizieren",
    "source": "srd51",
    "edition": "2014",
    "name": "Trugbild projizieren",
    "school": "illusion",
    "level": 7,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "800 km",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein kleines Abbild deiner selbst aus Materialien im Wert von mindestens 5 GM"
    },
    "duration": "Konzentration, bis zu 1 Tag",
    "description": "Du erschaffst ein illusionäres Abbild von dir selbst, das für die Wirkungsdauer bestehen bleibt. Das Abbild kann an einem beliebigen Ort in Reichweite erscheinen, den du schon einmal gesehen hast, unabhängig von dazwischenliegenden Hindernissen. Die Illusion sieht aus und klingt wie du, ist aber immateriell. Erleidet die Illusion Schaden, verschwindet sie und der Zauber endet.\n\nAls Aktion kannst du diese Illusion bis zu deiner doppelten Bewegungsrate bewegen und sie gestikulieren, sprechen und auf eine beliebige Art handeln lassen. Sie ahmt dein Verhalten perfekt nach.\n\nDu kannst durch ihre Augen sehen und durch ihre Ohren hören, als befändest du dich am selben Ort. In jedem deiner Züge kannst du als Bonusaktion von den Sinnen der Illusion zu deinen eigenen wechseln, und wieder zurück. Während du seine Sinne benutzt, bist du in deiner eigenen Umgebung blind und taub.\n\nPhysische Interaktionen mit dem Abbild enttarnen es als Illusion, da Dinge es einfach durchdringen können. Eine Kreatur, die ihre Aktion verwendet, um das Abbild zu untersuchen, kann einen Intelligenzwurf (Nachforschungen) gegen deinen Zauberrettungswurf-SG ausführen. Erkennt eine Kreatur die Illusion als solche, wird das Abbild für sie durchscheinend, und sämtliche Geräusche klingen für die Kreatur hohl.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:unauffindbarkeit",
    "slug": "unauffindbarkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Unauffindbarkeit",
    "school": "abjuration",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Diamantstaub im Wert von mindestens 25 GM, die über das Ziel gestreut wird und die der Zauber verbraucht"
    },
    "duration": "8 Stunden",
    "description": "Für die Wirkungsdauer verbirgst du ein Ziel, das du berührst, vor Erkenntniszaubern. Beim Ziel kann es sich um eine bereitwillige Kreatur, einen Ort oder einen Gegenstand handeln, die oder der in keiner Abmessung größer als drei Meter sein darf. Das Ziel kann nicht von Erkenntniszaubern beeinflusst oder durch magische Ausspähungssensoren wahrgenommen werden.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "ranger"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null,
            "endsOnRest": "longRest"
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:unheimlicher-strahl",
    "slug": "unheimlicher-strahl",
    "source": "srd51",
    "edition": "2014",
    "name": "Unheimlicher Strahl",
    "school": "evocation",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Ein Strahl aus knisternder Energie schießt auf eine Kreatur in Reichweite zu. Führe einen Fernkampf-Zauberangriff gegen das Ziel aus. Bei einem Treffer erleidet das Ziel 1W10 Energieschaden.\n\nAuf höheren Stufen erschafft der Zauber mehr als einen Strahl: zwei Strahlen auf der 5. Stufe, drei Strahlen auf der 11. Stufe und vier Strahlen auf der 17. Stufe. Du kannst die Strahlen auf dasselbe oder auf unterschiedliche Ziele lenken. Führe für jeden Strahl einen eigenen Angriffswurf aus.",
    "higherLevels": null,
    "classes": [
      "warlock"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:unheimliches-schicksal",
    "slug": "unheimliches-schicksal",
    "source": "srd51",
    "edition": "2014",
    "name": "Unheimliches Schicksal",
    "school": "illusion",
    "level": 9,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du schöpfst aus den tiefsten Ängsten einer Gruppe von Kreaturen und erschaffst illusionäre Monster in ihren Köpfen, die nur für sie sichtbar sind.\n\nJede Kreatur in einer Sphäre mit einem Radius von neun Metern, die um einen Punkt deiner Wahl in Reichweite zentriert ist, muss einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, ist die Kreatur für die Wirkungsdauer verängstigt. Die Illusion manifestiert die schlimmsten Albträume einer Kreatur als unerbittliche Bedrohung. Am Ende jedes ihrer Züge muss die verängstigte Kreatur einen Weisheitsrettungswurf bestehen, oder sie erleidet 4W10 psychischen Schaden.\n\nBei einem Erfolg endet der Zauber für diese Kreatur.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:unsichtbarer-diener",
    "slug": "unsichtbarer-diener",
    "source": "srd51",
    "edition": "2014",
    "name": "Unsichtbarer Diener",
    "school": "conjuration",
    "level": 1,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Stück Schnur und etwas Holz"
    },
    "duration": "1 Stunde",
    "description": "Dieser Zauber erschafft eine unsichtbare, geist- und formlose Kraft, die auf deinen Befehl einfache Aufgaben erfüllt, bis der Zauber endet. Der Diener erscheint in einem freien Bereich in Reichweite auf dem Boden. Er besitzt eine RK von 10, einen Stärkewert von 2, 1 Trefferpunkt und kann nicht angreifen. Wenn seine Trefferpunkte auf 0 sinken, endet der Zauber.\n\nAls Bonusaktion kannst du in jedem deiner Züge dem Diener mental befehlen, sich bis zu 4,5 Meter zu bewegen und mit einem Gegenstand zu interagieren. Der Diener kann einfache Aufgaben übernehmen, die auch ein menschlicher Diener ausführen könnte: Er kann Dinge holen, reinigen und reparieren, Kleidung zusammenlegen, Feuer entfachen, Essen servieren und Wein einschenken. Sobald du einen Befehl erteilst, erfüllt der Diener diesen nach Kräften, bis die Aufgabe erledigt ist. Dann wartet er auf deinen nächsten Befehl.\n\nBefiehlst du dem Diener, sich für eine Aufgabe mehr als 18 Meter von dir zu entfernen, endet der Zauber.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:unsichtbares-sehen",
    "slug": "unsichtbares-sehen",
    "source": "srd51",
    "edition": "2014",
    "name": "Unsichtbares sehen",
    "school": "divination",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein wenig Talk und eine Prise Silberpulver"
    },
    "duration": "1 Stunde",
    "description": "Für die Wirkungsdauer siehst du unsichtbare Kreaturen und Gegenstände, als wären sie sichtbar. Du kannst zudem in die Ätherebene blicken. Ätherische Kreaturen und Gegenstände erscheinen geisterhaft und durchscheinend.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:unsichtbarkeit",
    "slug": "unsichtbarkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Unsichtbarkeit",
    "school": "illusion",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Wimper, mit Gummiarabikum ummantelt"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Eine Kreatur, die du berührst, wird unsichtbar, bis der Zauber endet. Alles, was das Ziel trägt, ist unsichtbar, solange es an der Person bleibt.\n\nDer Zauber endet, sobald das Ziel einen Angriff ausführt oder selbst einen Zauber wirkt.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, kannst du für jeden Grad über dem 2. eine zusätzliche Kreatur als Ziel wählen.",
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 1
          },
          "duration": {
            "concentration": true,
            "rounds": null
          },
          "changes": [],
          "condition": "invisible"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:untote-erschaffen",
    "slug": "untote-erschaffen",
    "source": "srd51",
    "edition": "2014",
    "name": "Untote erschaffen",
    "school": "necromancy",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "3 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Tontopf mit Graberde, ein Tontopf mit abgestandenem Wasser und je ein schwarzer Onyx im Wert von 150 GM für jeden Leichnam"
    },
    "duration": "Unmittelbar",
    "description": "Du kannst diesen Zauber nur nachts wirken.\n\nWähle bis zu drei Leichen kleiner oder mittelgroßer Humanoiden in Reichweite. Jede Leiche wird zu einem Ghul unter deiner Kontrolle. (Der SL hat die Spielwerte für diese Kreaturen.)\n\nDu kannst als Bonusaktion in jedem deiner Züge jede Kreatur, die du mit diesem Zauber belebt hast und die sich im Abstand von bis zu 36 Metern von dir befindet, mental befehligen. Wenn du mehrere Kreaturen kontrollierst, kannst du gleichzeitig eine oder alle befehligen, wobei jeder derselbe Befehl erteilt wird. Du entscheidest über die Aktion der Kreatur und ihre Bewegung in ihrem nächsten Zug. Alternativ kannst du einen allgemeinen Befehl erteilen, etwa das Bewachen einer bestimmten Kammer oder eines Korridors. Erteilst du keine Befehle, verteidigt sich die Kreatur lediglich gegen feindlich gesinnte Kreaturen. Sobald die Kreatur einen Befehl erhalten hat, führt sie ihn aus, bis die Aufgabe abgeschlossen ist.\n\nDie Kreatur steht 24 Stunden lang unter deiner Kontrolle. Danach folgt sie keinem deiner Befehle mehr. Um weitere 24 Stunden die Kontrolle über die Kreatur zu behalten, musst du diesen Zauber vor dem Ablauf der ersten 24 Stunden erneut auf die Kreatur wirken. Setzt du den Zauber auf diese Weise ein, erlangst du die Kontrolle über bis zu drei Kreaturen, die du mit diesem Zauber belebt hast, anstatt eine neue zu beleben.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 7. Grades nutzt, kannst du vier Ghule beleben oder wieder unter deine Kontrolle bringen. Wirkst du diesen Zauber, indem du einen Zauberplatz des 8. Grades nutzt, kannst du fünf Ghule oder zwei Grule oder zwei Gruftschrecken beleben oder wieder unter deine Kontrolle bringen. Wirkst du diesen Zauber, indem du einen Zauberplatz des 9. Grades nutzt, kannst du sechs Ghule oder drei Grule oder drei Gruftschrecken oder zwei Mumien beleben oder wieder unter deine Kontrolle bringen.",
    "classes": [
      "warlock",
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "summon",
          "creatures": [
            "Ghul",
            "Grul",
            "Gruftschrecken",
            "Mumie"
          ],
          "count": 3,
          "exclusive": false,
          "perSlotAbove": 1
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:unverwuestliche-sphaere",
    "slug": "unverwuestliche-sphaere",
    "source": "srd51",
    "edition": "2014",
    "name": "Unverwüstliche Sphäre",
    "school": "evocation",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein halbrundes Stück eines klaren Kristalls und ein dazu passendes halbrundes Stück Gummiarabikum"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Eine Sphäre aus schimmernder Energie umschließt eine maximal große Kreatur oder einen maximal großen Gegenstand in Reichweite. Eine unwillige Kreatur muss einen Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, ist die Kreatur für die Wirkungsdauer eingeschlossen.\n\nPhysische Objekte, Energie und Zaubereffekte können die Barriere nicht durchdringen, weder von außen noch von innen. Eine Kreatur in der Sphäre kann jedoch atmen. Die Sphäre ist gegen alle Schadensarten immun, und eine Kreatur oder ein Gegenstand im Innern kann nicht von Angriffen oder Effekten von außerhalb verletzt werden. Gleichermaßen kann eine Kreatur in der Sphäre nichts außerhalb davon verletzten.\n\nDie Sphäre ist schwerelos und gerade groß genug für die Kreatur oder den Gegenstand im Innern.\n\nEine gefangene Kreatur kann sich als Aktion gegen die Wand der Sphäre lehnen und die Sphäre so bis zur halben Schrittbewegungsrate der Kreatur bewegen. Ebenso kann die Sphäre von anderen Kreaturen aufgehoben und bewegt werden.\n\nWird der Zauber Auflösung auf die Sphäre gewirkt, zerstört er sie, ohne etwas im Innern zu verletzten.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:unwiderstehlicher-tanz",
    "slug": "unwiderstehlicher-tanz",
    "source": "srd51",
    "edition": "2014",
    "name": "Unwiderstehlicher Tanz",
    "school": "enchantment",
    "level": 6,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Wähle eine Kreatur in Reichweite, die du sehen kannst. Das Ziel beginnt einen komischen Tanz an Ort und Stelle: Für die Wirkungsdauer wiegt es sich, wippt mit den Füßen und springt umher. Kreaturen, die nicht bezaubert werden können, sind gegen diesen Zauber immun.\n\nEine tanzende Kreatur muss ihre gesamte Bewegungsrate für den Tanz verwenden, ohne ihren Bereich zu verlassen. Sie ist zudem bei Angriffs- und Rettungswürfen auf Geschicklichkeit im Nachteil. Während die Kreatur von diesem Zauber betroffen ist, sind andere Kreaturen bei Angriffswürfen gegen sie im Vorteil. Als Aktion kann eine tanzende Kreatur einen Weisheitsrettungswurf ausführen, um die Kontrolle wiederzuerlangen. Bei einem erfolgreichen Wurf endet der Zauber.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:vampirgriff",
    "slug": "vampirgriff",
    "source": "srd51",
    "edition": "2014",
    "name": "Vampirgriff",
    "school": "necromancy",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Die Berührung deiner in Schatten gehüllten Hand entzieht anderen Lebenskraft, um dich zu heilen.\n\nFühre einen Nahkampf-Zauberangriff gegen eine Kreatur innerhalb deiner Reichweite aus. Bei einem Treffer erleidet das Ziel 3W6 nekrotischen Schaden und du erhältst Trefferpunkte in Höhe der Hälfte des nekrotischen Schadens zurück. Bis der Zauber endet, kannst du in jedem deiner Züge den Angriff als Aktion wiederholen.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 4. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 3. um 1W6.",
    "classes": [
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "heal",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "amount": "entered",
          "roll": {
            "dice": "3W6",
            "dicePerSlotAbove": 1,
            "half": true
          }
        },
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:verarbeitung",
    "slug": "verarbeitung",
    "source": "srd51",
    "edition": "2014",
    "name": "Verarbeitung",
    "school": "transmutation",
    "level": 4,
    "ritual": false,
    "concentration": false,
    "castingTime": "10 Minuten",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du wandelst Rohmaterial in Erzeugnisse desselben Materials um. Du kannst beispielsweise eine Holzbrücke aus einem Stück Baum erschaffen, ein Seil aus etwas Hanf und Kleider aus Flachs oder Wolle.\n\nWähle Rohmaterial in Reichweite, das du sehen kannst. Du kannst einen maximal großen Gegenstand herstellen (der in einen Würfel mit drei Metern Kantenlänge oder in acht verbundene Würfel mit jeweils 1,5 Metern Kantenlänge passt), sofern du über genug Rohmaterial verfügst. Wenn du mit Metall, Stein oder einem anderen Mineral arbeitest, kann der hergestellte Gegenstand maximal groß sein und muss in einen einzelnen Würfel mit 1,5 Metern Kantenlänge passen. Die Qualität der mit dem Zauber erschaffenen Gegenstände hängt von der Qualität des Rohmaterials ab.\n\nKreaturen oder magische Gegenstände können mit diesem Zauber nicht erschaffen oder verwandelt werden. Du kannst zudem keine Gegenstände wie Schmuck, Waffen, Glas oder Rüstung erschaffen, die normalerweise ein hohes Maß an Handwerkskunst erfordern, es sei denn, du bist im Umgang mit Handwerkszeug geübt, das für die Herstellung dieser Gegenstände erforderlich ist.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:verbannung",
    "slug": "verbannung",
    "source": "srd51",
    "edition": "2014",
    "name": "Verbannung",
    "school": "abjuration",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Gegenstand, der dem Ziel zuwider ist"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du versuchst, eine Kreatur in Reichweite, die du sehen kannst, auf eine andere Existenzebene zu verbannen. Das Ziel muss einen Charismarettungswurf bestehen, oder es wird verbannt.\n\nIst das Ziel auf der Existenzebene heimisch, auf der du dich befindest, verbannst du das Ziel auf eine harmlose Halbebene. Solange sich das Ziel dort befindet, ist es kampfunfähig. Das Ziel bleibt dort, bis der Zauber endet. Dann erscheint es wieder an der Stelle, von der es wegteleportiert wurde, oder an der nächstgelegenen freien Stelle.\n\nIst das Ziel auf einer anderen Existenzebene heimisch als der, auf der du dich befindest, verbannst du das Ziel mit einem leisen Knall und es kehrt auf seine Heimatebene zurück. Endet der Zauber, bevor eine Minute vergangen ist, erscheint das Ziel wieder an der Stelle, von der es wegteleportiert wurde, oder an der nächstgelegenen freien Stelle. Anderenfalls kehrt das Ziel nicht zurück.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 5. Grades oder höher nutzt, kannst du für jeden Grad über dem 4. eine zusätzliche Kreatur als Ziel wählen.",
    "classes": [
      "warlock",
      "cleric",
      "wizard",
      "paladin",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:verbergen",
    "slug": "verbergen",
    "source": "srd51",
    "edition": "2014",
    "name": "Verbergen",
    "school": "transmutation",
    "level": 7,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Pulver aus Diamant-, Rubin-, Saphir- und Smaragdstaub im Wert von mindestens 5.000 GM, das der Zauber verbraucht"
    },
    "duration": "Bis der Zauber gebannt wird",
    "description": "Mit diesem Zauber kannst du eine bereitwillige Kreatur oder einen Gegenstand verbergen. Das Ziel kann für die Wirkungsdauer nicht entdeckt werden. Wenn du den Zauber wirkst und das Ziel berührst, wird es unsichtbar und kann weder von Erkenntniszaubern aufgespürt noch durch Ausspähungssensoren von Erkenntniszaubern wahrgenommen werden.\n\nHandelt es sich bei dem Ziel um eine Kreatur, fällt es in einen scheintoten Zustand. Für das Ziel stoppt die Zeit und es altert nicht.\n\nDu kannst eine Bedingung festlegen, durch die der Zauber vorzeitig endet. Dabei hast du freie Wahl, solange die Bedingung im Abstand von bis zu 1,6 Kilometern um das Ziel auftritt oder sichtbar ist. Beispiele dafür wären „nach 1.000 Jahren“ oder „wenn die Tarraske erwacht“. Dieser Zauber endet auch, wenn das Ziel Schaden erleidet.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:verbuendeter-aus-den-ebenen",
    "slug": "verbuendeter-aus-den-ebenen",
    "source": "srd51",
    "edition": "2014",
    "name": "Verbündeter aus den Ebenen",
    "school": "conjuration",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "10 Minuten",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du bittest ein außerweltliches Wesen um Hilfe.\n\nDas Wesen muss dir sein: eine Gottheit, eine Elementarmacht, ein Dämonenprinz oder ein anderes Wesen kosmischer Macht. Dieses Wesen schickt ein ihm treu ergebenes celestisches Wesen, einen Elementar oder einen Unhold, um dir zu helfen.\n\nDie Kreatur erscheint an einer freien Stelle in Reichweite. Kennst du den Namen einer bestimmten Kreatur, kannst du ihn aussprechen, wenn du diesen Zauber wirkst, um diese Kreatur zu erbitten.\n\nDu könntest jedoch nach Wahl des SL trotzdem eine andere Kreatur erhalten.\n\nWenn die Kreatur erscheint, ist sie nicht gezwungen, sich auf eine bestimmte Weise zu verhalten. Du kannst sie bitten, einen Dienst gegen Bezahlung auszuführen, sie ist jedoch nicht dazu verpflichtet. Die Aufgabe kann einfach oder komplex sein, von „Fliege uns über den Abgrund!“ oder „Hilf uns im Kampf!“ bis zu „Spioniere unsere Feinde aus!“ oder „Beschützte uns, während wir in das Gewölbe vordringen!“. Du musst mit der Kreatur kommunizieren können, damit du um ihre Dienste feilschen kannst.\n\nDie Bezahlung kann auf verschiedene Weise erfolgen. Ein celestisches Wesen verlangt möglicherweise eine beträchtliche Spende an Gold oder magischen Gegenständen, während ein Unhold ein lebendiges Opfer oder einen Schatz erwartet. Einige Kreaturen bieten ihre Dienste im Gegenzug für eine Quest an, die du für sie durchführen musst.\n\nAls Faustregel erfordert eine Aufgabe, die in Minuten gemessen wird, eine Bezahlung von 100 GM pro Minute. Eine Aufgabe, die in Stunden gemessen wird, kostet 1.000 GM pro Stunde. Eine Aufgabe, die in Tagen gemessen wird (maximal zehn Tage) erfordert 10.000 GM pro Tag. Der SL kann diese Bezahlung an die Umstände anpassen, unter denen du den Zauber wirkst. Steht die Aufgabe im Einklang mit dem Ethos der Kreatur, kann die Bezahlung halbiert werden oder sogar entfallen. Ungefährliche Aufgaben erfordern meist nur die Hälfte der genannten Bezahlung, während besonders gefährliche Aufgaben eine größere Spende benötigen. Kreaturen nehmen selten Aufgaben an, die selbstmörderisch erscheinen.\n\nNachdem die Kreatur den Auftrag abgeschlossen hat oder wenn die abgesprochene Dauer des Dienstes endet, kehrt die Kreatur auf ihre Heimatebene zurück, nachdem sie dir Bericht erstattet hat − sofern dies zur Aufgabe passt und möglich ist. Kannst du dich mit der Kreatur nicht auf einen Preis für ihren Dienst einigen, kehrt sie sofort auf ihre Heimatebene zurück.\n\nEine Kreatur, die sich deiner Gruppe anschließt, zählt als Mitglied und erhält den vollen Anteil an Erfahrungspunkten.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:verderben",
    "slug": "verderben",
    "source": "srd51",
    "edition": "2014",
    "name": "Verderben",
    "school": "enchantment",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Tropfen Blut"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Bis zu drei Kreaturen deiner Wahl in Reichweite, die du sehen kannst, müssen Charismarettungswürfe ausführen. Wenn ein Ziel, das diesen Rettungswurf nicht besteht, während der Wirkungsdauer einen Angriffs- oder Rettungswurf ausführt, muss es einen W4 würfeln und das Würfelergebnis von seinem Angriffs- oder Rettungswurf abziehen.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, kannst du für jeden Grad über dem 1. eine zusätzliche Kreatur als Ziel wählen.",
    "classes": [
      "bard",
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:vergroessern-verkleinern",
    "slug": "vergroessern-verkleinern",
    "source": "srd51",
    "edition": "2014",
    "name": "Vergrößern/Verkleinern",
    "school": "transmutation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Eisenpulver"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Für die Wirkungsdauer vergrößerst oder verkleinerst du eine Kreatur oder einen Gegenstand in Reichweite, die oder den du sehen kannst. Wähle eine Kreatur oder einen Gegenstand, die oder der nicht getragen wird. Ist das Ziel nicht bereitwillig, kann es einen Konstitutionsrettungswurf ausführen. Bei einem Erfolg hat der Zauber keine Wirkung.\n\nWenn das Ziel eine Kreatur ist, verändert ihre gesamte Ausrüstung ebenfalls die Größe. Wird ein Gegenstand von einer betroffenen Kreatur fallengelassen, kehrt er sofort zu seiner normalen Größe zurück.\n\n**Vergrößern:** Die Größe des Ziels verdoppelt sich in alle Richtungen und sein Gewicht wird mit acht multipliziert. Dadurch steigt seine Größenkategorie um eins, beispielsweise von mittelgroß zu groß. Gibt es nicht genug Raum, um seine Größe zu verdoppelt, erreicht die Kreatur oder der Gegenstand die maximale Größe, die aufgrund der Gegebenheiten möglich ist. Bis der Zauber endet, ist das Ziel zudem bei Stärke-Attributs- und -rettungswürfen im Vorteil. Die Waffen des Ziels passen sich ebenfalls der neuen Größe an. Während sie vergrößert sind, fügen die Waffenangriffe des Ziels 1W4 zusätzlichen Schaden zu.\n\n**Verkleinern:** Die Größe des Ziels halbiert sich in alle Richtungen und sein Gewicht wird auf ein Achtel verringert. Dadurch verringert sich seine Größenkategorie um eins, beispielsweise von mittelgroß zu klein. Bis der Zauber endet, ist das Ziel zudem bei Stärke-Attributs- und -rettungswürfen im Nachteil. Die Waffen des Ziels passen sich ebenfalls der neuen Größe an. Während sie verkleinert sind, fügen die Waffenangriffe des Ziels 1W4 weniger Schaden zu (der Schaden kann allerdings nicht unter 1 sinken).",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": [],
          "variants": [
            {
              "name": "Vergrößern",
              "changes": [
                {
                  "kind": "rollMode",
                  "scope": {
                    "test": "abilityCheck",
                    "ability": "strength"
                  },
                  "mode": "advantage"
                },
                {
                  "kind": "rollMode",
                  "scope": {
                    "test": "savingThrow",
                    "ability": "strength"
                  },
                  "mode": "advantage"
                },
                {
                  "kind": "weaponDamageDice",
                  "dice": "1W4",
                  "damageType": null
                }
              ]
            },
            {
              "name": "Verkleinern",
              "changes": [
                {
                  "kind": "rollMode",
                  "scope": {
                    "test": "abilityCheck",
                    "ability": "strength"
                  },
                  "mode": "disadvantage"
                },
                {
                  "kind": "rollMode",
                  "scope": {
                    "test": "savingThrow",
                    "ability": "strength"
                  },
                  "mode": "disadvantage"
                }
              ]
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:verlangsamen",
    "slug": "verlangsamen",
    "source": "srd51",
    "edition": "2014",
    "name": "Verlangsamen",
    "school": "transmutation",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Tropfen Melasse"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du verlangsamst die Zeit um bis zu sechs Kreaturen deiner Wahl in einem Würfel mit zwölf Metern Kantenlänge in Reichweite. Jedes Ziel muss einen Weisheitsrettungswurf bestehen oder es wird für die Wirkungsdauer von diesem Zauber betroffen.\n\nDie Bewegungsrate eines betroffenen Ziels wird halbiert, es erleidet einen Malus von −2 auf seine RK und Geschicklichkeitsrettungswürfe. Außerdem kann es keine Reaktionen verwenden. Es kann in seinem Zug entweder eine Aktion oder eine Bonusaktion einsetzen, aber nicht beides. Unabhängig von den Fähigkeiten oder magischen Gegenständen der Kreatur kann sie in ihrem Zug maximal einen Nahkampf- oder Fernkampfangriff ausführen.\n\nVersucht die Kreatur, einen Zauber mit einem Zeitaufwand von einer Aktion zu wirken, würfle mit einem W20. Bei einer 11 oder höher tritt der Zauber erst beim nächsten Zug der Kreatur in Kraft und die Kreatur muss ihre Aktion in jenem Zug verwenden, um den Zauber abzuschließen. Falls dies nicht möglich ist, ist der Zauber vergeudet.\n\nEine von diesem Zauber betroffene Kreatur muss am Ende ihres Zugs einen weiteren Weisheitsrettungswurf ausführen. Ist der Rettungswurf erfolgreich, endet der Effekt für die Kreatur.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:verschonung-der-sterbenden",
    "slug": "verschonung-der-sterbenden",
    "source": "srd51",
    "edition": "2014",
    "name": "Verschonung der Sterbenden",
    "school": "necromancy",
    "level": 0,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du berührst eine lebende Kreatur, die 0 Trefferpunkte hat. Die Kreatur wird stabil. Dieser Zauber wirkt nicht auf Untote oder Konstrukte.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:verschwimmen",
    "slug": "verschwimmen",
    "source": "srd51",
    "edition": "2014",
    "name": "Verschwimmen",
    "school": "illusion",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Alle, die dich sehen können, nehmen deinen Körper als unscharf und oszillierend wahr. Während der Wirkungsdauer sind Kreaturen bei Angriffswürfen gegen dich im Nachteil. Angreifer, die nicht auf ihre Sicht angewiesen sind (etwa durch Blindsicht) oder Illusionen durchschauen können (etwa mit wahrer Sicht), sind gegen diesen Effekt immun.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:verstaendigung",
    "slug": "verstaendigung",
    "source": "srd51",
    "edition": "2014",
    "name": "Verständigung",
    "school": "evocation",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Unbegrenzt",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein kurzes Stück feiner Kupferdraht"
    },
    "duration": "1 Runde",
    "description": "Du sendest eine kurze Nachricht von höchstens 25 Wörtern an eine Kreatur, mit der du vertraut bist. Die Kreatur hört die Nachricht in ihrem Kopf, erkennt dich als Absender, wenn sie dich kennt, und kann auf gleiche Weise sofort antworten. Der Zauber ermöglicht es Kreaturen mit einem Intelligenzwert von mindestens 1, die Bedeutung deiner Nachricht zu verstehen.\n\nDu kannst die Nachricht über beliebige Entfernungen und sogar auf andere Ebenen senden. Befindet sich das Ziel jedoch auf einer anderen Ebene als du, besteht ein Risiko von fünf Prozent, dass die Nachricht nicht ankommt.",
    "higherLevels": null,
    "classes": [
      "bard",
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:verstricken",
    "slug": "verstricken",
    "source": "srd51",
    "edition": "2014",
    "name": "Verstricken",
    "school": "conjuration",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Unkraut und Ranken wachsen in einem viereckigen Bereich mit sechs Metern Kantenlänge in Reichweite aus dem Boden. Während der Wirkungsdauer verwandeln diese Pflanzen den Boden im Bereich in schwieriges Gelände.\n\nJede Kreatur, die sich in dem Bereich aufhält, wenn du den Zauber wirkst, muss einen Stärkerettungswurf bestehen, anderenfalls wird sie von den umschlingenden Pflanzen festgesetzt, bis der Zauber endet. Eine von den Pflanzen festgesetzte Kreatur kann als Aktion einen Stärkewurf gegen deinen Zauberrettungswurf-SG ausführen. Bei einem Erfolg befreit sie sich.\n\nWenn der Zauber endet, verwelken die beschworenen Pflanzen.",
    "higherLevels": null,
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:vertrauten-finden",
    "slug": "vertrauten-finden",
    "source": "srd51",
    "edition": "2014",
    "name": "Vertrauten finden",
    "school": "conjuration",
    "level": 1,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Stunde",
    "range": "3 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Holzkohle, Weihrauch und Kräuter im Wert von 10 GM, die in einer Feuerschale aus Messing von Flammen verzehrt werden"
    },
    "duration": "Unmittelbar",
    "description": "Du erhältst die Dienste eines Vertrauten. Dabei handelt es sich um einen Geist, der die Gestalt eines Tiers deiner Wahl annimmt: Eidechse, Eule, Falke, Fisch (Quipper) Fledermaus, Frosch (Kröte), Giftschlange, Katze, Krabbe, Oktopus, Rabe, Ratte, Seepferdchen, Spinne oder Wiesel. Der Vertraute erscheint an einer freien Stelle in Reichweite.\n\nEr besitzt die Spielwerte der gewählten Gestalt, ist jedoch ein celestisches Wesen, ein Feenwesen oder ein Unhold (deine Wahl) und kein Tier.\n\nDein Vertrauter agiert unabhängig von dir, befolgt aber immer deine Befehle. Im Kampf würfelt er seine eigene Initiative aus und hat seinen eigenen Zug. Ein Vertrauter kann nicht angreifen, kann jedoch andere Aktionen wie gewohnt ausführen.\n\nSinken die Trefferpunkte des Vertrauten auf 0, verschwindet er und hinterlässt keine physische Form. Er erscheint wieder, wenn du den Zauber erneut wirkst.\n\nWährend sich dein Vertrauter im Abstand von bis zu 30 Metern von dir aufhält, kannst du telepathisch mit ihm kommunizieren. Zudem kannst du als Aktion bis zum Beginn deines nächsten Zugs durch die Augen deines Vertrauten sehen und hören, was er hört.\n\nDabei erhältst du etwaige Spezialsinne des Vertrauten. Währenddessen bist du blind und taub, was deine eigenen Sinne betrifft.\n\nAls Aktion kannst du deinen Vertrauten kurzzeitig fortschicken. Er verschwindet in eine Taschendimension, wo er auf deinen Ruf wartet. Alternativ kannst du ihn für immer fortschicken. Solange dein Vertrauter kurzzeitig fortgeschickt ist, kannst du ihn als Aktion an einer freien Stelle im Abstand von bis zu neun Metern von dir erscheinen lassen.\n\nDu kannst maximal einen Vertrauten gleichzeitig haben. Wirkst du diesen Zauber, während du bereits einen Vertrauten hast, lässt du ihn stattdessen eine neue Gestalt annehmen. Wähle eine aus der Liste weiter oben aus. Dein Vertrauter verwandelt sich in die gewählte Kreatur.\n\nWirkst du zudem einen Zauber mit Berührungsreichweite, kann dein Vertrauter den Zauber ausführen, als hättest du ihn gewirkt. Dein Vertrauter muss sich im Abstand von bis zu 30 Metern von dir befinden und muss seine Reaktion verwenden, um den Zauber auszuführen, wenn du ihn wirkst. Erfordert der Zauber einen Angriffswurf, verwende deinen Angriffsmodifikator.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "summon",
          "creatures": [
            "Eidechse",
            "Eule",
            "Falke",
            "Fledermaus",
            "Frosch",
            "Giftschlange",
            "Katze",
            "Krabbe",
            "Oktopus",
            "Quipper",
            "Rabe",
            "Ratte",
            "Seepferdchen",
            "Spinne",
            "Wiesel"
          ],
          "count": 1,
          "exclusive": true
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:verwandlung",
    "slug": "verwandlung",
    "source": "srd51",
    "edition": "2014",
    "name": "Verwandlung",
    "school": "transmutation",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Kokon einer Raupe"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Dieser Zauber verwandelt eine Kreatur in Reichweite, die du sehen kannst, in eine neue Gestalt. Eine unwillige Kreatur muss einen Weisheitsrettungswurf ausführen, um den Effekt zu verhindern. Der Zauber wirkt nicht auf einen Gestaltwandler oder eine Kreatur mit 0 Trefferpunkten.\n\nDie Verwandlung hält bis zum Ende der Wirkungsdauer an, oder bis die Trefferpunkte des Ziels auf 0 fallen oder es stirbt. Bei der neuen Gestalt kann es sich um ein beliebiges Tier handeln, dessen Herausforderungsgrad gleich oder niedriger als der des Ziels ist (wenn das Ziel keinen Herausforderungsgrad hat, verwende seine Stufe). Die Spielwerte des Ziels, inklusive mentaler Attributswerte, werden durch die Werte des gewählten Tiers ersetzt. Es behält seine Gesinnung und Persönlichkeit.\n\nDas Ziel erhält die Trefferpunkte seiner neuen Gestalt. Nimmt es wieder seine ursprüngliche Gestalt an, besitzt es die gleichen Trefferpunkte wie vor der Verwandlung. Findet die Rückverwandlung statt, weil die Trefferpunkte des Ziels auf 0 sinken, wird überschüssiger Schaden auf seine ursprüngliche Gestalt übertragen. Sofern dieser überschüssige Schaden die ursprüngliche Gestalt der Kreatur nicht auf 0 Trefferpunkte reduziert, wird sie nicht bewusstlos.\n\nDie Kreatur kann nur Aktionen durchführen, die in ihrer neuen Gestalt möglich sind. Sie kann nicht sprechen, Zauber wirken oder andere Aktionen ausführen, die Hände oder Sprache erfordern.\n\nDie Ausrüstung des Ziels verschmilzt mit seiner neuen Gestalt. Es kann die Ausrüstung nicht aktivieren, verwenden, führen oder anderweitig nutzen.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:verwirrung",
    "slug": "verwirrung",
    "source": "srd51",
    "edition": "2014",
    "name": "Verwirrung",
    "school": "enchantment",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "drei Nussschalen"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Dieser Zauber attackiert und verdreht den Verstand von Kreaturen, was zu Wahnvorstellungen und unkontrollierten Handlungen führt. Wenn du diesen Zauber wirkst, muss jede Kreatur in einer Sphäre mit einem Radius von drei Metern, die auf einen Punkt deiner Wahl in Reichweite zentriert ist, einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, ist die Kreatur von dem Zauber betroffen.\n\nEin betroffenes Ziel kann nicht reagieren und muss zu Beginn jedes seiner Züge mit einem W10 würfeln, um sein Verhalten in diesem Zug zu bestimmen.\n\n| W10 | Verhalten |\n| --- | --- |\n| 1 | Die Kreatur verwendet ihre gesamte Bewegungsrate, um sich in eine zufällige Richtung zu bewegen. Würfle dazu mit einem W8 und weise jeder Augenzahl eine Richtung zu. Die Kreatur führt in diesem Zug keine Aktion aus. |\n| 2–6 | Die Kreatur bewegt sich nicht und führt in diesem Zug keine Aktion aus. |\n| 7–8 | Die Kreatur muss ihre Aktion verwenden, um einen Nahkampfangriff gegen eine zufällig ausgewählte Kreatur in Reichweite auszuführen. Ist keine Kreatur in Reichweite, so unternimmt die Kreatur in ihrem Zug nichts. |\n| 9–10 | Die Kreatur kann normal agieren und sich bewegen. |\n\nAm Ende jedes seiner Züge kann ein betroffenes Ziel einen Weisheitsrettungswurf ausführen.\n\nBei einem Erfolg endet der Effekt für dieses Ziel.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 5. Grades oder höher nutzt, erhöht sich der Radius der Sphäre für jeden Grad über dem 4. um 1,5 Meter.",
    "classes": [
      "bard",
      "druid",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:vollstaendige-genesung",
    "slug": "vollstaendige-genesung",
    "source": "srd51",
    "edition": "2014",
    "name": "Vollständige Genesung",
    "school": "abjuration",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Diamantenstaub im Wert von mindestens 100 GM, die der Zauber verbraucht"
    },
    "duration": "Unmittelbar",
    "description": "Du berührst eine Kreatur und erfüllst sie mit positiver Energie, um einen schwächenden Effekt aufzuheben. Du kannst die Erschöpfung des Ziels um eine Stufe senken oder einen der folgenden Effekte auf dem Ziel beenden:\n\n- Einen Effekt, der das Ziel bezaubert oder versteinert.\n- Einen Fluch, darunter auch die Einstimmung des Ziels auf einen verfluchten magischen Gegenstand.\n- Jegliche Verringerung der Attributswerte des Ziels.\n- Einen Effekt, der das Trefferpunktemaximum des Ziels verringert.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "removeConditions",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "conditions": [
            "charmed",
            "petrified"
          ],
          "pick": "one"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:vorahnung",
    "slug": "vorahnung",
    "source": "srd51",
    "edition": "2014",
    "name": "Vorahnung",
    "school": "divination",
    "level": 2,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "besonders markierte Stöcke, Knochen oder ähnliche Gegenstände im Wert von mindestens 25 GM"
    },
    "duration": "Unmittelbar",
    "description": "Wirf edelsteinverzierte Stöcke oder Drachenknochen, lege kunstvolle Karten oder nutze ein anderes Hilfsmittel und erhalte ein Omen von einem außerweltlichen Wesen zu einer bestimmten Vorgehensweise, die innerhalb der nächsten 30 Minuten geplant ist. Der SL wählt aus den folgenden möglichen Omen aus:\n\n- Wohl für positive Ergebnisse\n- Wehe für negative Ergebnisse\n- Wohl und Wehe für positive und negative Ergebnisse\n- Nichts für Ergebnisse, die weder besonders positiv noch negativ sind Der Zauber berücksichtigt keinerlei Umstände, die das Ergebnis ändern könnten, etwa das Wirken von zusätzlichen Zaubern oder der Verlust oder Gewinn eines Begleiters.\n\nWenn du den Zauber vor deiner nächsten langen Rast mindestens zweimal wirkst, steigt die Chance auf zufällige Omen mit jedem Wirken nach dem ersten um zusätzliche 25 Prozent. Der SL würfelt das Ergebnis geheim aus.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:voraussicht",
    "slug": "voraussicht",
    "source": "srd51",
    "edition": "2014",
    "name": "Voraussicht",
    "school": "divination",
    "level": 9,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Kolibrifeder"
    },
    "duration": "8 Stunden",
    "description": "Du berührst eine bereitwillige Kreatur und verleihst ihr die eingeschränkte Fähigkeit, in die unmittelbare Zukunft zu blicken. Für die Wirkungsdauer kann das Ziel nicht überrascht werden und ist bei Angriffs-, Attributs- und Rettungswürfen im Vorteil. Zudem sind andere Kreaturen für die Wirkungsdauer bei Angriffswürfen gegen das Ziel im Nachteil.\n\nDer Zauber endet sofort, wenn du ihn vor Ablauf der Wirkungsdauer erneut wirkst.",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null,
            "endsOnRest": "longRest"
          },
          "changes": [
            {
              "kind": "rollMode",
              "scope": {
                "test": "attackRoll"
              },
              "mode": "advantage"
            },
            {
              "kind": "rollMode",
              "scope": {
                "test": "abilityCheck"
              },
              "mode": "advantage"
            },
            {
              "kind": "rollMode",
              "scope": {
                "test": "savingThrow"
              },
              "mode": "advantage"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:vorbestimmtes-trugbild",
    "slug": "vorbestimmtes-trugbild",
    "source": "srd51",
    "edition": "2014",
    "name": "Vorbestimmtes Trugbild",
    "school": "illusion",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Stück Vlies und Jadestaub im Wert von mindestens 25 GM"
    },
    "duration": "Bis der Zauber gebannt wird",
    "description": "Du erschaffst eine Illusion eines Objekts, einer Kreatur oder eines anderen sichtbaren Phänomens in Reichweite, die unter einer bestimmten Bedingung aktiviert wird. Bis dahin ist die Illusion nicht wahrnehmbar. Sie darf nicht größer als ein Würfel mit neun Metern Kantenlänge sein. Beim Wirken des Zaubers bestimmst du, wie sich die Illusion verhält und welche Geräusche sie verursacht. Diese vorbestimmte Darbietung kann bis zu fünf Minuten andauern.\n\nTritt die festgelegte Bedingung ein, entsteht die Illusion und verhält sich auf die von dir beschriebene Weise. Sobald die Illusion ihre Darbietung beendet hat, verschwindet sie und ist zehn Minuten lang inaktiv. Danach kann sie wieder aktiviert werden.\n\nDie Auslösebedingung kann so allgemein oder detailliert sein, wie du möchtest, muss jedoch auf sichtbaren oder hörbaren Bedingungen basieren, die im Abstand von bis zu neun Metern des Bereichs auftreten. Beispielsweise könntest du eine Illusion deiner selbst erschaffen, die andere davor warnt, eine Tür mit einer Falle zu öffnen, oder die Illusion nur dann auslösen, wenn eine Kreatur ein bestimmtes Wort oder einen Satz ausspricht.\n\nPhysische Interaktionen mit dem Abbild enttarnen es als Illusion, da Dinge es einfach durchdringen können. Eine Kreatur, die ihre Aktion verwendet, um das Abbild zu untersuchen, kann einen Intelligenzwurf (Nachforschungen) gegen deinen Zauberrettungswurf-SG ausführen. Erkennt eine Kreatur die Illusion als solche, wird das Abbild für sie durchscheinend, und sämtliche Geräusche klingen für die Kreatur hohl.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:waechter-und-hueter",
    "slug": "waechter-und-hueter",
    "source": "srd51",
    "edition": "2014",
    "name": "Wächter und Hüter",
    "school": "abjuration",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "10 Minuten",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "brennender Weihrauch, etwas Schwefel und Öl, ein verknoteter Faden, etwas Blut eines Erdkolosses und ein kleiner Silberstab im Wert von mindestens 10 GM"
    },
    "duration": "24 Stunden",
    "description": "Du erschaffst einen Schutz, der einen Bereich von bis zu 232 Quadratmetern auf dem Boden abdeckt (entweder ein Quadrat mit 15 Metern Kantenlänge oder hundert Quadrate mit 1,5 Metern Kantenlänge oder 25 Quadrate mit drei Metern Kantenlänge).\n\nDer geschützte Bereich kann bis zu sechs Meter hoch sein und eine beliebige Form haben. Du kannst mehrere Stockwerke einer Festung schützen, indem du den Bereich auf sie aufteilst, solange du jeden zusammenhängenden Bereich betreten kannst, während du den Zauber wirkst.\n\nWenn du diesen Zauber wirkst, kannst du Individuen festlegen, die von bestimmten oder allen Effekten deiner Wahl nicht betroffen sind. Du kannst auch ein Passwort festlegen, mit dem der Sprecher gegen diese Effekte immun ist.\n\nWächter und Hüter erschafft die folgenden Effekte innerhalb des geschützten Bereichs:\n\n**Korridore:** Nebel füllt alle gesicherten Korridore, so dass sie komplett verschleiert sind. Außerdem besteht an jeder Kreuzung oder Abzweigung eine Chance von 50 Prozent, dass eine Kreatur außer dir selbst glaubt, in die entgegengesetzte Richtung zu gehen.\n\n**Treppen:** Spinnennetze blockieren alle Treppen im geschützten Bereich von der Decke bis zum Boden, wie beim Zauber Netz. Diese Fäden wachsen innerhalb von zehn Minuten nach, wenn sie verbrannt oder zerrissen werden, solange Wächter und Hüter anhält.\n\n**Türen:** Alle Türen im geschützten Bereich sind magisch verschlossen, als wären sie durch den Zauber Arkanes Schloss versiegelt. Außerdem kannst du bis zu zehn Türen mit einer Illusion verbergen, so dass sie als normale Wand erscheinen (dies entspricht einem illusionären Gegenstand des Zaubers Einfache Illusion).\n\n**Andere Zaubereffekte:** Du kannst einen der folgenden magischen Effekte deiner Wahl im geschützten Bereich der Festung platzieren:\n\n- Platziere Einflüsterung an einem Ort. Du wählst einen würfelförmigen Bereich mit bis zu 1,5 Metern Kantenlänge aus. Jede Kreatur, die diesen Bereich betritt oder sich hindurchbewegt, wird mental von dem Effekt des Zaubers betroffen.\n- Platziere Magischer Mund an zwei Orten.\n- Platziere Stinkende Wolke an zwei Orten. Die Dämpfe erscheinen an den von dir bestimmten Orten und kehren während der Wirkungsdauer von Wächter und Hüter innerhalb von zehn Minuten zurück, wenn sie vom Wind zerstreut werden.\n- Platziere Tanzende Lichter in vier Korridoren.\n\nDu kannst die Lichter ein einfaches Muster\n\nwiederholen lassen, solange Wächter und Hüter\n\nanhält.\n\n- Platziere einen dauerhaften Windstoß in einem Korridor oder einen Raum.\n\nDer gesamte geschützte Bereich strahlt Magie aus. Wird Magie bannen erfolgreich auf einen bestimmten Effekt gewirkt, wird nur dieser eine Effekt entfernt.\n\nWenn du diesen Zauber ein Jahr lang jeden Tag an demselben Ort wirkst, kannst du eine dauerhaft geschützte Struktur erschaffen.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:waechtergeister",
    "slug": "waechtergeister",
    "source": "srd51",
    "edition": "2014",
    "name": "Wächtergeister",
    "school": "conjuration",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst (Radius von 4,5 Metern)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein heiliges Symbol"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Du rufst Geister herbei, die dich beschützen.\n\nSie schwirren während der Wirkungsdauer in einer Entfernung von 4,5 Metern um dich herum. Wenn du gut oder neutral bist, erscheint ihre Spektralform engelsgleich oder feenhaft (deine Wahl). Wenn du böse bist, erscheinen sie teuflisch.\n\nWenn du diesen Zauber wirkst, kannst du eine beliebige Anzahl von Kreaturen bestimmen, die du sehen kannst. Sie werden von dem Zauber nicht betroffen. Die Bewegungsrate betroffener Kreaturen wird im Wirkungsbereich halbiert. Wenn eine Kreatur den Wirkungsbereich in einem Zug erstmals betritt oder ihren Zug darin beginnt, muss sie einen Weisheitsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 3W8 gleißenden Schaden (wenn du gut oder neutral bist) oder 3W8 nekrotischen Schaden (wenn du böse bist). Bei einem erfolgreichen Rettungswurf erleidet die Kreatur halb so viel Schaden.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 4. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 3. um 1W8.",
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:waffe-des-glaubens",
    "slug": "waffe-des-glaubens",
    "source": "srd51",
    "edition": "2014",
    "name": "Waffe des Glaubens",
    "school": "evocation",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Bonusaktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "1 Minute",
    "description": "Du erzeugst eine schwebende Spektralwaffe in Reichweite, die während der Wirkungsdauer oder bis du diesen Zauber erneut wirkst bestehen bleibt. Wenn du den Zauber wirkst, kannst du einen Nahkampf-Zauberangriff gegen eine Kreatur im Abstand von bis zu 1,5 Metern von der Waffe ausführen. Bei einem Treffer erleidet das Ziel Energieschaden in Höhe von 1W8 + deinem Zauberwirken-Attributsmodifikator.\n\nAls Bonusaktion kannst du die Waffe in deinem Zug um bis zu sechs Meter bewegen und einen weiteren Angriff gegen eine Kreatur im Abstand von bis zu 1,5 Metern von ihr ausführen.\n\nDie Waffe kann eine Form deiner Wahl annehmen. Kleriker von Gottheiten, die mit einer bestimmten Waffe assoziiert sind − wie St. Cuthbert mit seinem Streitkolben und Thor mit seinem Hammer −, lassen den Effekt des Zaubers wie diese Waffe aussehen.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, erhöht sich der Schaden alle zwei Grade über dem 2. um 1W8.",
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wahre-auferstehung",
    "slug": "wahre-auferstehung",
    "source": "srd51",
    "edition": "2014",
    "name": "Wahre Auferstehung",
    "school": "necromancy",
    "level": 9,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Stunde",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Spritzer Weihwasser und Diamanten im Wert von mindestens 25.000 GM, die der Zauber verbraucht"
    },
    "duration": "Unmittelbar",
    "description": "Du berührst eine tote Kreatur. Ihr Tod darf maximal 200 Jahre zurückliegen und sie darf nicht an Altersschwäche gestorben sein. Ist die Seele der Kreatur frei und bereitwillig, wird sie mit all ihren Trefferpunkten wieder zum Leben erweckt.\n\nDieser Zauber schließt alle Wunden, neutralisiert jedes Gift, heilt alle Krankheiten und bannt sämtliche Flüche, unter denen die Kreatur zum Zeitpunkt ihres Todes gelitten hat. Der Zauber ersetzt beschädigte oder fehlende Organe und Gliedmaßen.\n\nDer Zauber kann sogar einen neuen Körper erschaffen, wenn der ursprüngliche Körper nicht mehr existiert. In diesem Fall musst du den Namen der Kreatur aussprechen. Sie erscheint dann an einer freien Stelle deiner Wahl im Abstand von bis zu drei Metern von dir.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wahre-verwandlung",
    "slug": "wahre-verwandlung",
    "source": "srd51",
    "edition": "2014",
    "name": "Wahre Verwandlung",
    "school": "transmutation",
    "level": 9,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Tropfen Quecksilber, ein Stück Gummiarabikum und eine Rauchschwade"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Wähle eine Kreatur oder einen nichtmagischen Gegenstand in Reichweite, die oder den du sehen kannst. Du verwandelst die Kreatur in eine andere Kreatur, die Kreatur in einen Gegenstand oder den Gegenstand in eine Kreatur. Der Gegenstand darf von keiner anderen Kreatur getragen oder gehalten werden. Die Verwandlungszauber hält bis zum Ende der Wirkungsdauer an, oder bis die Trefferpunkte des Ziels auf 0 fallen oder es stirbt. Konzentrierst du dich für die gesamte Wirkungsdauer auf den Zauber, hält die Verwandlung an, bis sie gebannt wird.\n\nDieser Zauber wirkt nicht auf Gestaltwandler oder auf Kreaturen mit 0 Trefferpunkten. Eine unwillige Kreatur kann einen Charismarettungswurf ausführen. Bei einem Erfolg wird sie nicht von diesem Zauber betroffen.\n\n**Kreatur in Kreatur:** Verwandelst du eine Kreatur in eine andere Kreatur, kannst du eine beliebige Gestalt wählen, solange deren Herausforderungsgrad gleich oder niedriger ist als der des Ziels (wenn das Ziel keinen Herausforderungsgrad hat, verwende seine Stufe). Die Spielwerte des Ziels, inklusive mentaler Attributswerte, werden durch die Werte der neuen Gestalt ersetzt. Es behält seine Gesinnung und Persönlichkeit.\n\nDas Ziel erhält die Trefferpunkte seiner neuen Gestalt. Nimmt es wieder seine ursprüngliche Gestalt an, besitzt es die gleichen Trefferpunkte wie vor der Verwandlung. Findet die Rückverwandlung statt, weil die Trefferpunkte des Ziels auf 0 sinken, wird überschüssiger Schaden auf seine ursprüngliche Gestalt übertragen. Sofern dieser überschüssige Schaden die ursprüngliche Gestalt der Kreatur nicht auf 0 Trefferpunkte reduziert, wird sie nicht bewusstlos.\n\nDie Kreatur kann nur Aktionen durchführen, die in ihrer neuen Gestalt möglich sind. Sie kann nicht sprechen, Zauber wirken oder andere Aktionen ausführen, die Hände oder Sprache erfordern, es sei denn, ihre neue Gestalt ist dazu in der Lage.\n\nDie Ausrüstung des Ziels verschmilzt mit seiner neuen Gestalt. Es kann die Ausrüstung nicht aktivieren, verwenden, führen oder anderweitig nutzen.\n\n**Gegenstand in Kreatur:** Du kannst einen Gegenstand in eine beliebige Kreatur verwandeln, solange die Kreatur nicht größer als der Gegenstand ist und der Herausforderungsgrad der Kreatur maximal 9 beträgt. Die Kreatur ist dir und deinen Verbündeten gegenüber freundlich gesinnt. Sie handelt in jedem deiner Züge. Du entscheidest, welche Aktion sie ausführt und wie sie sich bewegt. Der SL hat die Spielwerte der Kreatur und führt ihre Aktionen und Bewegungen aus.\n\nWird der Zauber dauerhaft, kontrollierst du die Kreatur nicht mehr. Sie kann dir freundlich gesinnt bleiben, je nachdem, wie du sie behandelt hast.\n\n**Kreatur in Gegenstand:** Verwandelst du eine Kreatur in einen Gegenstand, verwandelt sie sich mit allem, was sie trägt und in der Hand hält.\n\nDie Spielwerte der Kreatur werden zu denen des Gegenstands. Wenn der Zauber endet und das Ziel wieder seine normale Form annimmt, besitzt es keine Erinnerungen an die Zeit, die es als Gegenstand verbracht hat.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wahrer-blick",
    "slug": "wahrer-blick",
    "source": "srd51",
    "edition": "2014",
    "name": "Wahrer Blick",
    "school": "divination",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Augensable im Wert von 25 GM, die aus Pilzpulver, Safran und Fett hergestellt wird und die der Zauber verbraucht"
    },
    "duration": "1 Stunde",
    "description": "Berührst du mit diesem Zauber eine bereitwillige Kreatur, sieht sie die Dinge so, wie sie wirklich sind. Für die Wirkungsdauer verfügt die Kreatur über Wahrer Blick, bemerkt von Magie verborgene Geheimtüren und kann bis zu einer Reichweite von 36 Metern in die Ätherebene blicken.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "cleric",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:waende-passieren",
    "slug": "waende-passieren",
    "source": "srd51",
    "edition": "2014",
    "name": "Wände passieren",
    "school": "transmutation",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Prise Sesamkörner"
    },
    "duration": "1 Stunde",
    "description": "Ein Durchgang erscheint an einem Punkt deiner Wahl in Reichweite, den du auf einer Oberfläche aus Holz, Gips oder Stein sehen kannst (etwa eine Mauer, eine Decke oder ein Fußboden). Er bleibt für die Wirkungsdauer bestehen. Du bestimmst die Ausmaße des Durchgangs: maximal 1,5 Meter breit, 2,5 Meter hoch und sechs Meter tief. Der Durchgang macht die umgebende Struktur nicht instabil.\n\nWenn der Durchgang verschwindet, werden sämtliche Kreaturen und Gegenstände, die sich noch darin befinden, sicher an eine freie Stelle ausgestoßen, die der Oberfläche am nächsten liegt, auf die der Zauber gewirkt wurde.",
    "higherLevels": null,
    "classes": [
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wasser-atmen",
    "slug": "wasser-atmen",
    "source": "srd51",
    "edition": "2014",
    "name": "Wasser atmen",
    "school": "transmutation",
    "level": 3,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein kurzes Schilfrohr oder ein Stück Stroh"
    },
    "duration": "24 Stunden",
    "description": "Bis zu zehn bereitwillige Kreaturen in Reichweite, die du sehen kannst, können bis zum Ende des Zaubers unter Wasser atmen. Betroffene Kreaturen verfügen weiterhin über ihre normale Atmung.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard",
      "ranger",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 10,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null,
            "endsOnRest": "longRest"
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wasser-erschaffen-oder-zerstoeren",
    "slug": "wasser-erschaffen-oder-zerstoeren",
    "source": "srd51",
    "edition": "2014",
    "name": "Wasser erschaffen oder zerstören",
    "school": "transmutation",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Tropfen Wasser zum Erschaffen oder einige Sandkörner zum Zerstören"
    },
    "duration": "Unmittelbar",
    "description": "Du erschaffst oder zerstörst Wasser.\n\n**Wasser erschaffen:** Du erschaffst bis zu 40 Liter sauberes Wasser in einem offenen Behälter in Reichweite. Alternativ fällt das Wasser als Regen in einem Würfel mit neun Metern Kantenlänge in Reichweite und löscht offene Flammen in dem Bereich.\n\n**Wasser zerstören:** Du zerstörst bis zu 40 Liter Wasser in einem offenen Behälter in Reichweite.\n\nAlternativ zerstörst du Nebel in einem Würfel mit neun Metern Kantenlänge in Reichweite.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, kannst du für jeden Grad über dem 1. zusätzliche 40 Liter Wasser erschaffen oder zerstören, oder die Kantenlänge des Würfels um 1,5 Meter vergrößern.",
    "classes": [
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wasser-kontrollieren",
    "slug": "wasser-kontrollieren",
    "source": "srd51",
    "edition": "2014",
    "name": "Wasser kontrollieren",
    "school": "transmutation",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "90 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Tropfen Wasser und eine Prise Staub"
    },
    "duration": "Konzentration, bis zu 10 Minuten",
    "description": "Bis der Zauber endet, kontrollierst du jedes offene Gewässer in einem Bereich deiner Wahl, der einem Würfel mit bis zu 30 Metern Kantenlänge entspricht. Wähle beim Wirken des Zaubers einen der folgenden Effekte aus. Als Aktion in deinem Zug kannst du denselben Effekt wiederholen oder einen anderen auswählen.\n\n**Fluss umlenken:** Du bewirkst, dass sich fließendes Wasser im Bereich in eine Richtung deiner Wahl bewegt, selbst wenn es dafür über Hindernisse, Wände empor oder in andere unwahrscheinliche Richtungen strömen muss. Das Wasser im Bereich bewegt sich nach deinen Vorgaben. Sobald es jedoch den Bereich des Zaubers verlässt, fließt es wieder nach den Geländebedingungen. Das Wasser strömt in die Richtung deiner Wahl, bis der Zauber endet oder du einen anderen Effekt wählst.\n\n**Flut:** Du lässt den Wasserspiegel aller stehenden Gewässer im Bereich um bis zu sechs Meter ansteigen. Ist ein Ufer Teil des Bereichs, tritt das Wasser auf das Land über.\n\nWählst du einen Bereich in einem größeren Gewässer, erschaffst du stattdessen eine sechs Meter hohe Welle, die sich von einer Seite des Bereichs zum anderen bewegt und sich dann bricht. Alle maximal riesigen Fahrzeuge im Pfad der Welle werden mit ihr zur anderen Seite bewegt. Wird ein derartiges Fahrzeug von der Welle getroffen, besteht eine Chance von 25 Prozent, dass es kentert.\n\nDer Wasserspiegel bleibt erhöht, bis der Zauber endet oder du einen anderen Effekt auswählst.\n\nErzeugt dieser Effekt eine Welle, wiederholt sich diese zu Beginn deines nächsten Zugs, solange die Flut anhält.\n\n**Wasserstrudel:** Dieser Effekt benötigt ein Gewässer mit einer Fläche von mindestens 15 Metern mal 15 Metern und einer Tiefe von 7,5 Metern.\n\nDu erschaffst einen Wasserstrudel in der Mitte des Bereichs. Dieser Wirbel ist an der Basis 1,5 Meter breit, an der Spitze bis zu 15 Meter breit und 7,5 Meter hoch. Alle Kreaturen und Objekte, die sich im Wasser im Abstand von bis zu 7,5 Metern um den Wirbel befinden, werden drei Meter in seine Richtung gezogen. Eine Kreatur kann vom Wirbel wegschwimmen, indem sie einen Stärkewurf (Athletik) gegen deinen Zauberrettungswurf-SG ausführt.\n\n**Wasser teilen:** Du bewegst Wasser in dem Bereich auseinander und erschaffst einen Graben, der sich durch den Wirkungsbereich zieht. Das Wasser ragt auf beiden Seiten wie eine Mauer auf. Der Graben bleibt bestehen, bis der Zauber endet, oder du einen anderen Effekt auswählst. Anschließend füllt das Wasser im Verlauf der nächsten Runde langsam den Graben, bis der normale Wasserspiegel wiederhergestellt ist.\n\nWenn eine Kreatur den Bereich des Wirbels in einem Zug erstmals betritt oder ihren Zug darin beginnt, muss sie einen Stärkerettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 2W8 Wuchtschaden und ist im Wirbel gefangen, bis der Zauber endet. Bei einem erfolgreichen Rettungswurf erleidet die Kreatur halb so viel Schaden und ist nicht im Wirbel gefangen. Eine Kreatur, die im Wirbel gefangen ist, kann ihre Aktion verwenden, um wie oben beschrieben wegzuschwimmen. Sie ist jedoch beim entsprechenden Stärkewurf (Athletik) im Nachteil.\n\nWird ein Gegenstand zum ersten Mal in einem Zug in den Wirbel gezogen, erleidet der Gegenstand 2W8 Wuchtschaden. Dieser Schaden wird jede Runde verursacht, die der Gegenstand im Strudel verbleibt.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:weg-finden",
    "slug": "weg-finden",
    "source": "srd51",
    "edition": "2014",
    "name": "Weg finden",
    "school": "divination",
    "level": 6,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Minute",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Satz Weissagungsgegenstände wie Knochen, Elfenbeinstöcke, Karten, Zähne oder gravierte Runen im Wert von 100 GM und ein Gegenstand von dem Ort, den du finden möchtest"
    },
    "duration": "Konzentration, bis zu 1 Tag",
    "description": "Dieser Zauber ermöglicht es dir, den kürzesten, direktesten physischen Weg zu einem bestimmten Ort auf derselben Existenzebene zu finden, mit dem du vertraut bist. Wählst du einen Ort auf einer anderen Existenzebene, einen Ort, der sich bewegt (etwa eine bewegliche Festung) oder einen unspezifischen Ort (wie etwa „der Hort eines grünen Drachen“), schlägt der Zauber fehl.\n\nWährend der Wirkungsdauer weißt du, wie weit der Zielort entfernt ist und in welcher Richtung er liegt, sofern du dich auf derselben Existenzebene befindest. Während du dorthin reist, ist dir an jeder Kreuzung automatisch bewusst, welcher Weg der kürzere und direktere zum Zielort ist (aber nicht unbedingt, welcher sicherer ist).",
    "higherLevels": null,
    "classes": [
      "bard",
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:weihen",
    "slug": "weihen",
    "source": "srd51",
    "edition": "2014",
    "name": "Weihen",
    "school": "evocation",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "24 Stunden",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Kräuter, Öle und Weihrauch im Wert von mindestens 1.000 GM, die der Zauber verbraucht"
    },
    "duration": "Bis der Zauber gebannt wird",
    "description": "Du berührst einen Punkt und erfüllst den Bereich um ihn herum mit heiliger (oder unheiliger) Macht. Der Bereich kann einen Radius von bis zu 18 Metern haben. Der Zauber schlägt fehlt, wenn zum Radius ein Bereich gehört, der bereits unter dem Effekt des Zaubers Weihen steht. Der betroffene Bereich unterliegt den folgenden Effekten:\n\nCelestische Wesen, Elementare, Feenwesen, Unholde und Untote können den Bereich weder betreten noch Kreaturen innerhalb des Bereichs besessen machen, bezaubern oder verängstigen.\n\nWenn eine Kreatur von diesen Kreaturen besessen, bezaubert oder verängstigt ist, endet dieser Zustand, sobald sie den Bereich betritt. Du kannst einen oder mehrere Arten von Kreaturen von diesem Effekt ausschließen.\n\nZudem kannst du einen zusätzlichen Effekt an den Bereich binden. Wähle einen Effekt aus der folgenden Liste oder einen, den dir dein SL anbietet. Einige dieser Effekte wirken auf Kreaturen in dem Bereich. Du kannst bestimmen, ob der Effekt auf alle Kreaturen wirkt, nur auf Kreaturen, die einer bestimmten Gottheit oder einem Anführer folgen, oder auf Kreaturen einer bestimmten Art wie Orks oder Trolle. Wenn eine Kreatur, die davon betroffen wäre, den Bereich des Zaubers in einem Zug erstmals betritt oder ihren Zug darin beginnt, kann sie einen Charismarettungswurf ausführen. Bei einem Erfolg ignoriert die Kreatur den zusätzlichen Effekt, bis sie den Bereich verlässt.\n\n**Anfälligkeit gegen Energie:** Betroffene Kreaturen in dem Bereich sind anfällig für eine Schadensart deiner Wahl, mit Ausnahme von Hieb-, Stich- oder Wuchtschaden.\n\n**Dunkelheit:** Dunkelheit erfüllt den Bereich.\n\nNatürliches und magisches Licht, das von Zaubern eines niedrigeren Grades erschaffen wurde als der Zauberplatz, den du zum Wirken von Weihen verwendet hast, kann den Bereich nicht erhellen.\n\n**Ewige Ruhe:** Leichen innerhalb des Bereichs können nicht in Untote verwandelt werden.\n\n**Extradimensionale Interferenz:** Betroffene Kreaturen können nicht mittels Teleportation oder auf extradimensionale oder interplanare Art reisen.\n\n**Furcht:** Betroffene Kreaturen sind verängstigt, während sie sich in dem Bereich befinden.\n\n**Mut:** Betroffene Kreaturen können nicht verängstigt werden, während sie sich in dem Bereich befinden.\n\n**Schutz vor Energie:** Betroffene Kreaturen in dem Bereich sind gegen eine Schadensart deiner Wahl resistent, mit Ausnahme von Hieb-, Stich- oder Wuchtschaden.\n\n**Stille:** Aus dem Bereich können keine Geräusche dringen, ebenso wenig wie in ihn hinein.\n\n**Tageslicht:** Helles Licht erfüllt den Bereich.\n\nMagische Dunkelheit, die von Zaubern eines niedrigeren Grades erschaffen wurde als der Zauberplatz, den du zum Wirken von Weihen verwendet hast, kann das Licht nicht löschen.\n\n**Zungen:** Betroffene Kreaturen können mit allen anderen Kreaturen in dem Bereich kommunizieren, selbst wenn sie keine gemeinsame Sprache sprechen.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:weissagung",
    "slug": "weissagung",
    "source": "srd51",
    "edition": "2014",
    "name": "Weissagung",
    "school": "divination",
    "level": 4,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Weihrauch und eine Opfergabe, die deiner Religion entspricht, im Wert von mindestens 25 GM, die der Zauber verbraucht"
    },
    "duration": "Unmittelbar",
    "description": "Mit deiner Magie und einer Opfergabe kannst du mit einer Gottheit oder ihren Dienern Kontakt aufnehmen. Du stellst eine einzige Frage über ein bestimmtes Ziel, ein Ereignis oder eine Aktivität, die in den nächsten sieben Tagen stattfindet. Der SL antwortet wahrheitsgemäß. Bei der Antwort kann es sich um einen kurzen Satz, einen kryptischen Reim oder ein Omen handeln.\n\nDer Zauber berücksichtigt keinerlei Umstände, die das Ergebnis ändern könnten, wie das Wirken von zusätzlichen Zaubern oder der Verlust oder Gewinn eines Begleiters.\n\nWenn du den Zauber vor deiner nächsten langen Rast mindestens zweimal wirkst, steigt die Chance auf zufällige Omen mit jedem Wirken nach dem ersten um zusätzliche 25 Prozent. Der SL würfelt das Ergebnis geheim aus.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wesen-des-waldes-beschwoeren",
    "slug": "wesen-des-waldes-beschwoeren",
    "source": "srd51",
    "edition": "2014",
    "name": "Wesen des Waldes beschwören",
    "school": "conjuration",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine Stechpalmenbeere pro beschworener Kreatur"
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du beschwörst Feenwesen, die in freien Bereichen in Reichweite erscheinen, die du sehen kannst.\n\nWähle eine der folgenden Optionen aus:\n\n- Ein Feenwesen mit Herausforderungsgrad 2 oder niedriger\n- Zwei Feenwesen mit Herausforderungsgrad 1 oder niedriger\n- Vier Feenwesen mit Herausforderungsgrad 1/2 oder niedriger\n- Acht Feenwesen mit Herausforderungsgrad 1/4 oder niedriger Eine beschworene Kreatur verschwindet, wenn der Zauber endet oder ihre Trefferpunkte auf 0 sinken. Die beschworenen Kreaturen sind dir und deinen Gefährten freundlich gesinnt. Würfle die Initiative für die beschworenen Kreaturen als Gruppe aus, die über ihren eigenen Zug verfügt. Sie gehorchen deinen mündlichen Befehlen (erfordert keine Aktion). Wenn du ihnen keine Befehle erteilst, verteidigen sie sich gegen feindlich gesinnte Kreaturen, führen aber anderenfalls keine Aktionen aus.\n\nDer SL hat die Werte der Kreaturen.",
    "higherLevels": "Wirkst du diesen Zauber mit bestimmten Zauberplätzen höheren Grades, erscheinen mehr Kreaturen, wenn du eine der oben genannten Optionen auswählst: doppelt so viele mit einem Zauberplatz des 6. Grades und dreimal so viele mit einem Zauberplatz des 8. Grades.",
    "classes": [
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "summon",
          "creatures": [],
          "count": 1,
          "exclusive": false,
          "byChallenge": {
            "types": [
              "fey"
            ],
            "options": [
              {
                "count": 1,
                "maxChallenge": 2
              },
              {
                "count": 2,
                "maxChallenge": 1
              },
              {
                "count": 4,
                "maxChallenge": 0.5
              },
              {
                "count": 8,
                "maxChallenge": 0.25
              }
            ],
            "higherSlots": [
              {
                "minSlot": 6,
                "factor": 2,
                "challengeBonus": 0
              },
              {
                "minSlot": 8,
                "factor": 3,
                "challengeBonus": 0
              }
            ]
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wetterkontrolle",
    "slug": "wetterkontrolle",
    "source": "srd51",
    "edition": "2014",
    "name": "Wetterkontrolle",
    "school": "transmutation",
    "level": 8,
    "ritual": false,
    "concentration": true,
    "castingTime": "10 Minuten",
    "range": "Selbst (Radius von 8 km)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "brennender Weihrauch und in Wasser gemischte Erd- und Holzstücke"
    },
    "duration": "Konzentration, bis zu 8 Stunden",
    "description": "Für die Wirkungsdauer kontrollierst du das Wetter im Umkreis von acht Kilometern. Du musst dich im Freien befinden, um diesen Zauber zu wirken. Wenn du keine freie Sicht mehr zum Himmel hast, endet der Zauber vorzeitig.\n\nWenn du den Zauber wirkst, änderst du die aktuellen Wetterbedingungen, die vom SL je nach Klima und Jahreszeit bestimmt werden. Du kannst Niederschlag, Temperatur und Wind beeinflussen. Es dauert 1W4 mal zehn Minuten, bis die neuen Bedingungen in Kraft treten. Danach kannst du die Bedingungen erneut ändern. Wenn der Zauber endet, normalisiert sich das Wetter allmählich.\n\nFinde zum Ändern des Wetters eine aktuelle Wetterbedingung in der folgenden Tabelle und ändere sie eine Stufe nach oben oder unten. Wenn du den Wind änderst, kannst du auch seine Richtung festlegen.\n\n**Niederschlag**\n\n| Stufe | Bedingung |\n| --- | --- |\n| 1 | Wolkenlos |\n| 2 | Leicht bewölkt |\n| 3 | Bewölkt oder Bodennebel |\n| 4 | Regen, Hagel oder Schnee |\n| 5 | Starkregen, Hagelsturm oder Schneesturm |\n\n**Temperatur**\n\n| Stufe | Bedingung |\n| --- | --- |\n| 1 | Unerträglich heiß |\n| 2 | Heiß |\n| 3 | Warm |\n| 4 | Kühl |\n| 5 | Kalt |\n| 6 | Arktisch kalt |\n\n**Wind**\n\n| Stufe | Bedingung |\n| --- | --- |\n| 1 | Flaute |\n| 2 | Mäßiger Wind |\n| 3 | Starker Wind |\n| 4 | Starke Böen |\n| 5 | Sturm |",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:widerstand",
    "slug": "widerstand",
    "source": "srd51",
    "edition": "2014",
    "name": "Widerstand",
    "school": "abjuration",
    "level": 0,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Miniaturumhang"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Du berührst eine bereitwillige Kreatur. Einmal vor dem Ende des Zaubers kann das Ziel mit einem W4 würfeln und das Ergebnis zu einem Rettungswurf seiner Wahl addieren. Der Würfel kann vor oder nach dem Rettungswurf geworfen werden. Dann endet der Zauber.",
    "higherLevels": null,
    "classes": [
      "druid",
      "cleric"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": true,
            "rounds": 10
          },
          "changes": [
            {
              "kind": "d20Dice",
              "scope": {
                "test": "savingThrow"
              },
              "dice": "1W4"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wiederbeleben",
    "slug": "wiederbeleben",
    "source": "srd51",
    "edition": "2014",
    "name": "Wiederbeleben",
    "school": "necromancy",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Diamanten im Wert von 300 GM, die der Zauber verbraucht"
    },
    "duration": "Unmittelbar",
    "description": "Du berührst eine Kreatur, die innerhalb der letzten Minute gestorben ist. Diese Kreatur wird mit 1 Trefferpunkt wieder lebendig. Dieser Zauber kann keine Kreatur wieder zum Leben erwecken, die an Altersschwäche gestorben ist, und auch keine fehlenden Körperteile wiederherstellen.",
    "higherLevels": null,
    "classes": [
      "cleric",
      "paladin"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "heal",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "amount": 1,
          "withoutBonus": true
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wiedergeburt",
    "slug": "wiedergeburt",
    "source": "srd51",
    "edition": "2014",
    "name": "Wiedergeburt",
    "school": "transmutation",
    "level": 5,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Stunde",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Seltene Öle und Salben im Wert von mindestens 1.000 GM, die der Zauber verbraucht"
    },
    "duration": "Unmittelbar",
    "description": "Du berührst eine tote humanoide Kreatur oder ihre Überreste. Falls die Kreatur maximal zehn Tage lang tot war, erschafft der Zauber einen neuen, erwachsenen Körper für sie und ruft dann die Seele in diesen Körper herbei. Ist die Seele des Ziels nicht frei oder bereitwillig zurückzukehren, schlägt der Zauber fehl.\n\nDie Magie erschafft einen neuen Körper für die Kreatur, der wahrscheinlich einem anderen Volk angehört. Der SL würfelt mit einem W100 und bestimmt anhand der folgenden Tabelle, welche Gestalt die Kreatur annimmt, wenn sie zum Leben erweckt wird. Alternativ kann der SL eine Gestalt auswählen.\n\n| W100 | Volk |\n| --- | --- |\n| 1–4 | Drachenblütiger |\n| 5–8 | Dunkelelf |\n| 9–14 | Felsengnom |\n| 15–22 | Gebirgszwerg |\n| 23–26 | Halbelf |\n| 27–30 | Halbork |\n| 31–39 | Hochelf |\n| 40–48 | Hügelzwerg |\n| 49–56 | Leichtfußhalbling |\n| 57–76 | Mensch |\n| 77–84 | Stämmiger Halbling |\n| 85–88 | Tiefling |\n| 89–96 | Waldelf |\n| 97–100 | Waldgnom |\n\nDie wiedergeborene Kreatur erinnert sich an ihr früheres Leben und ihre Erfahrungen. Sie behält die Fähigkeiten ihrer ursprünglichen Gestalt. Nur die Volksmerkmale ihres bisherigen Volks werden durch die des neuen ersetzt.",
    "higherLevels": null,
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:windstoss",
    "slug": "windstoss",
    "source": "srd51",
    "edition": "2014",
    "name": "Windstoß",
    "school": "evocation",
    "level": 2,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "Selbst (Linie von 18 m)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Hülsenfruchtsamen"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Für die Wirkungsdauer weht ein starker Wind von dir ausgehend in einer Linie mit 18 Metern Länge und drei Metern Breite in eine Richtung deiner Wahl. Jede Kreatur, die ihren Zug innerhalb der Linie beginnt, muss einen Stärkerettungswurf bestehen, oder sie wird 4,5 Meter entlang der Linie von dir weggestoßen.\n\nJede Kreatur innerhalb der Linie muss für jeden Meter, den sie sich auf dich zu bewegt, zwei Meter Bewegungsrate verwenden.\n\nDer Windstoß zerstreut Gas oder Dampf und löscht Kerzen, Fackeln und ähnliche ungeschützte Flammen in seinem Bereich. Geschützte Flammen, wie die von Laternen, flackern wild und haben eine Chance von 50 Prozent, gelöscht zu werden.\n\nAls Bonusaktion kannst du in jedem deiner Züge vor Ablauf der Wirkungsdauer die Richtung ändern, in die der Wind weht.",
    "higherLevels": null,
    "classes": [
      "druid",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:windwall",
    "slug": "windwall",
    "source": "srd51",
    "edition": "2014",
    "name": "Windwall",
    "school": "evocation",
    "level": 3,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "36 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein winziger Fächer und eine exotische Feder"
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Eine Wand aus starkem Wind erscheint an einem Punkt deiner Wahl in Reichweite. Die Wand kann bis zu 15 Meter lang, 4,5 Meter hoch und 30 Zentimeter dick sein. Du kannst die Wand beliebig formen, solange sie einem ununterbrochenen Pfad auf dem Boden folgt. Sie bleibt für die Wirkungsdauer bestehen.\n\nWenn die Wand erscheint, muss jede Kreatur in ihrem Bereich einen Stärkerettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 3W8 Wuchtschaden, anderenfalls die Hälfte.\n\nDer starke Wind hält Nebel, Rauch und andere Gase auf Abstand. Maximal kleine fliegende Kreaturen oder Gegenstände können die Wand nicht durchdringen. Lose, leichte Materialien, die in die Wand gebracht werden, fliegen nach oben. Pfeile, Bolzen und andere gewöhnliche Geschosse, die auf Ziele hinter der Wand geschossen werden, werden nach oben abgelenkt und verfehlen ihr Ziel automatisch. (Felsbrocken, die von Riesen oder Belagerungsmaschinen geschleudert werden, und ähnliche Geschosse sind hiervon nicht betroffen.) Kreaturen in gasförmiger Gestalt können die Wand nicht passieren.",
    "higherLevels": null,
    "classes": [
      "druid",
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:windwandeln",
    "slug": "windwandeln",
    "source": "srd51",
    "edition": "2014",
    "name": "Windwandeln",
    "school": "transmutation",
    "level": 6,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "Feuer und Weihwasser"
    },
    "duration": "8 Stunden",
    "description": "Dieser Zauber verwandelt dich und bis zu zehn bereitwillige Kreaturen in Reichweite, die du sehen kannst, für die Wirkungsdauer in eine gasförmige Gestalt, die als Wolkenschwaden erscheint. In Wolkengestalt verfügt eine Kreatur über eine Flugbewegungsrate von 90 Metern und ist gegen Schaden von nichtmagischen Waffen resistent. Die einzigen Aktionen, die sie in dieser Gestalt ausführen kann, sind die Spurt-Aktion und die Rückverwandlung in ihre normale Gestalt. Die Rückverwandlung dauert eine Minute, während der die Kreatur kampfunfähig ist und sich nicht bewegen kann. Bis der Zauber endet, kann sich die Kreatur wieder in die Wolkengestalt verwandeln, was ebenfalls eine Minute dauert.\n\nBefindet sich eine Kreatur in Wolkengestalt in der Luft, wenn der Zauber endet, sinkt sie eine Minute lang 18 Meter pro Runde hinab, bis sie sicher landet. Wenn sie nach einer Minute nicht landen kann, stürzt sie die verbleibende Entfernung.",
    "higherLevels": null,
    "classes": [
      "druid"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 11,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null,
            "endsOnRest": "longRest"
          },
          "changes": [
            {
              "kind": "movement",
              "mode": "fly",
              "value": 90
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:winzige-huette",
    "slug": "winzige-huette",
    "source": "srd51",
    "edition": "2014",
    "name": "Winzige Hütte",
    "school": "evocation",
    "level": 2,
    "ritual": true,
    "concentration": false,
    "castingTime": "1 Minute",
    "range": "Selbst (Halbkugel mit 3 m Radius)",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "eine kleine Kristallperle"
    },
    "duration": "8 Stunden",
    "description": "Eine unbewegliche Kuppel aus Energie mit einem Radius von drei Metern entsteht um dich herum und bleibt für die Wirkungsdauer bestehen. Der Zauber endet, wenn du den Bereich verlässt.\n\nAußer dir passen in die Kuppel bis zu neun maximal mittelgroße Kreaturen. Der Zauber schlägt fehl, wenn der Bereich eine größere Kreatur oder mehr als neun Kreaturen enthält. Kreaturen und Gegenstände, die sich beim Wirken des Zaubers in der Kuppel aufhalten, können sich frei durch sie bewegen. Allen anderen Kreaturen und Gegenständen ist der Zugang verwehrt. Zauber und andere magische Effekte können nicht in die Kuppel eindringen oder durch sie hindurch gewirkt werden. Die Atmosphäre innerhalb des Bereichs ist angenehm und trocken, ungeachtet des Wetters außerhalb.\n\nBis der Zauber endet, kannst du das Innere in dämmriges Licht tauchen oder verdunkeln.\n\nDie Kuppel ist von außen undurchsichtig und erscheint in einer Farbe deiner Wahl. Von innen ist sie durchsichtig.",
    "higherLevels": null,
    "classes": [
      "bard",
      "wizard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wort-der-macht-betaeubung",
    "slug": "wort-der-macht-betaeubung",
    "source": "srd51",
    "edition": "2014",
    "name": "Wort der Macht: Betäubung",
    "school": "enchantment",
    "level": 8,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du sprichst ein Wort der Macht, das den Verstand einer Kreatur in Reichweite, die du sehen kannst, überwältigt. Wenn die gewählte Kreatur maximal 150 Trefferpunkte hat, wird sie betäubt.\n\nAnderenfalls hat der Zauber keine Wirkung.\n\nAm Ende jedes seiner Züge muss das Ziel einen Konstitutionsrettungswurf ausführen. Bei einem erfolgreichen Rettungswurf endet dieser Betäubungseffekt.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wort-der-macht-tod",
    "slug": "wort-der-macht-tod",
    "source": "srd51",
    "edition": "2014",
    "name": "Wort der Macht: Tod",
    "school": "enchantment",
    "level": 9,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du sprichst ein Wort der Macht, das eine Kreatur in Reichweite, die du sehen kannst, sofort tötet. Wenn die gewählte Kreatur maximal 100 Trefferpunkte hat, stirbt sie. Anderenfalls hat der Zauber keine Wirkung.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wunden-heilen",
    "slug": "wunden-heilen",
    "source": "srd51",
    "edition": "2014",
    "name": "Wunden heilen",
    "school": "evocation",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Eine Kreatur, die du berührst, gewinnt Trefferpunkte in Höhe von 1W8 + deinem Attributsmodifikator im Zauberwirken zurück. Dieser Zauber wirkt nicht auf Untote oder Konstrukte.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, steigt die Heilung für jeden Grad über dem 1. um 1W8.",
    "classes": [
      "bard",
      "druid",
      "cleric",
      "paladin",
      "ranger"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "heal",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "amount": "entered",
          "roll": {
            "dice": "1W8",
            "dicePerSlotAbove": 1,
            "ability": "spellcasting"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wunden-verursachen",
    "slug": "wunden-verursachen",
    "source": "srd51",
    "edition": "2014",
    "name": "Wunden verursachen",
    "school": "necromancy",
    "level": 1,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Führe einen Nahkampf-Zauberangriff gegen eine Kreatur innerhalb deiner Reichweite aus. Bei einem Treffer erleidet das Ziel 3W10 nekrotischen Schaden.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 2. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 1. um 1W10.",
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:wunsch",
    "slug": "wunsch",
    "source": "srd51",
    "edition": "2014",
    "name": "Wunsch",
    "school": "conjuration",
    "level": 9,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Wunsch ist der mächtigste Zauber, den eine sterbliche Kreatur wirken kann. Indem du deinen Willen laut aussprichst, kannst du das Fundament der Realität im Einklang mit deinen Wünschen verändern.\n\nAls grundlegende Verwendung dieses Zaubers kannst du einen beliebigen anderen Zauber des maximal 8. Grades kopieren. Du musst weder dessen Voraussetzungen erfüllen noch teure Materialkomponenten bezahlen. Der Zauber tritt einfach in Kraft.\n\nAlternativ kannst du einen der folgenden Effekte erzeugen:\n\n- Du erschaffst einen nichtmagischen Gegenstand im Wert von bis zu 25.000 GM. Dieser darf in keiner Abmessung größer als 90 Meter sein und erscheint an einer freien Stelle auf dem Boden, die du sehen kannst.\n- Bis zu zwanzig Kreaturen, die du sehen kannst, erhalten all ihre Trefferpunkte zurück. Du beendest zudem alle auf sie wirkenden Effekte, wie unter dem Zauber Vollständige Genesung beschrieben.\n- Du gewährst bis zu zehn Kreaturen, die du sehen kannst, Resistenz gegen eine Schadensart deiner Wahl.\n- Du verleihst bis zu zehn Kreaturen, die du sehen kannst, acht Stunden lang Immunität gegen einen einzelnen Zauber oder magischen Effekt. Beispielsweise könntest du dich und deine Gefährten gegen den Lebensentzug eines Lichs immun machen.\n- Du machst ein kurz zurückliegendes Ereignis ungeschehen, indem du eine Wiederholung eines beliebigen Wurfs in der letzten Runde erzwingst (einschließlich deines letzten Zugs). Die Realität verändert sich entsprechend des neuen Ergebnisses. Der Zauber Wunsch könnte beispielsweise den erfolgreichen Rettungswurf oder kritischen Treffer eines Gegners rückgängig machen, oder den gescheiterten Rettungswurf eines Gefährten. Du kannst einen Vorteil oder Nachteil beim neuen Wurf bestimmen und kannst zudem wählen, ob das ursprüngliche Ergebnis oder das wiederholte verwendet wird.\n\nDu kannst auch etwas erreichen, das über die oben genannten Beispiele hinausgeht. Beschreibe dem SL deinen Wunsch so genau wie möglich. Der SL hat einigen Spielraum bei der Entscheidung, was in einem solchen Fall geschieht. Je größer der Wunsch ist, desto wahrscheinlicher ist es, dass etwas schief geht. Der Zauber könnte einfach fehlschlagen, der gewünschte Effekt nur zum Teil erfüllt werden oder du selbst eine unvorhersehbare Nebenwirkung erleiden, die von deiner Formulierung des Wunsches abhängt. Wenn du dir beispielsweise wünschst, dass ein Bösewicht tot wäre, könntest du in eine Zukunft katapultiert werden, in der der Schurke nicht mehr am Leben ist − wodurch du praktisch aus dem Spiel entfernt wirst. Wünscht du dir einen legendären magischen Gegenstand oder ein Artefakt, könntest du zum aktuellen Besitzer des Gegenstands teleportiert werden.\n\nMit diesem Zauber einen anderen Effekt zu erzielen, als einen Zauber zu kopieren, belastet dich stark.\n\nJedes Mal, wenn du nach dieser Belastung einen Zauber wirkst, erleidest du 1W10 nekrotischen Schaden pro Grad des Zaubers. Dieser Effekt verschwindet nach einer langen Rast. Dieser Schaden kann nicht verringert oder verhindert werden. Zudem fällt deine Stärke 2W4 Tage lang auf 3, wenn sie nicht bereits 3 oder weniger beträgt. Für jeden dieser Tage, an dem du dich nur ausruhst oder leichten Tätigkeiten nachgehst, verringerst du die übrige Erholungszeit um 2 Tage. Zuletzt besteht eine Chance von 33 Prozent, dass du Wunsch aufgrund dieser Belastung niemals erneut wirken kannst.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:zeichen-des-jaegers",
    "slug": "zeichen-des-jaegers",
    "source": "srd51",
    "edition": "2014",
    "name": "Zeichen des Jägers",
    "school": "divination",
    "level": 1,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Bonusaktion",
    "range": "27 m",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Stunde",
    "description": "Du wählst eine Kreatur in Reichweite, die du sehen kannst, und markierst sie auf mystische Weise als deine Beute. Bis der Zauber endet, fügst du dem Ziel bei jedem Treffer mit einem Waffenangriff zusätzliche 1W6 Schaden zu. Zudem bist du bei Weisheitswürfen (Wahrnehmung) oder Weisheitswürfen (Überlebenskunst), um das Ziel ausfindig zu machen, im Vorteil. Sinken die Trefferpunkte des Ziels auf 0, bevor der Zauber endet, kannst du in darauffolgenden Zügen eine Bonusaktion verwenden, um eine neue Kreatur zu markieren.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. oder 4. Grades nutzt, kannst du die Konzentration auf diesen Zauber bis zu acht Stunden aufrechterhalten.\n\nBei einem Zauberplatz des 5. Grades oder höher kannst du die Konzentration auf diesen Zauber bis zu 24 Stunden aufrechterhalten.",
    "classes": [
      "ranger"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:zeitstopp",
    "slug": "zeitstopp",
    "source": "srd51",
    "edition": "2014",
    "name": "Zeitstopp",
    "school": "transmutation",
    "level": 9,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Selbst",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": null
    },
    "duration": "Unmittelbar",
    "description": "Du stoppst kurzzeitig den Fluss der Zeit für alle außer dir selbst. Für andere Kreaturen vergeht keine Zeit, während du 1W4+1 Züge hintereinander bekommst, in denen du wie gewohnt Aktionen ausführen und dich bewegen kannst.\n\nDieser Zauber endet, wenn eine deiner Aktionen oder ein von dir erschaffener Effekt während dieser Zeitspanne eine Kreatur außer dir selbst oder einen Gegenstand beeinflusst, den jemand anderes außer dir trägt. Zudem endet der Zauber, wenn du dich mehr als 300 Meter von dem Ort entfernst, an dem du ihn gewirkt hast.",
    "higherLevels": null,
    "classes": [
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:zerbersten",
    "slug": "zerbersten",
    "source": "srd51",
    "edition": "2014",
    "name": "Zerbersten",
    "school": "evocation",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Mica-Splitter"
    },
    "duration": "Unmittelbar",
    "description": "Von einem Punkt deiner Wahl in Reichweite geht ein schmerzhaft lautes Klingelgeräusch aus. Alle Kreaturen im Radius von drei Metern um diesen Punkt müssen einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleiden sie 3W8 Schallschaden, anderenfalls die Hälfte. Kreaturen aus anorganischem Material wie Stein, Kristall oder Metall sind beim Rettungswurf im Nachteil.\n\nNichtmagische Objekte, die nicht getragen werden, erleiden innerhalb des Bereichs den gleichen Schaden.",
    "higherLevels": "Wirkst du diesen Zauber, indem du einen Zauberplatz des 3. Grades oder höher nutzt, steigt der Schaden für jeden Grad über dem 2. um 1W8.",
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:zielsicherer-schlag",
    "slug": "zielsicherer-schlag",
    "source": "srd51",
    "edition": "2014",
    "name": "Zielsicherer Schlag",
    "school": "divination",
    "level": 0,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": false,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Runde",
    "description": "Du streckst deine Hand aus und deutest mit dem Finger auf ein Ziel in Reichweite. Deine Magie gewährt dir einen kurzen Einblick in die Verteidigung des Ziels. In deinem nächsten Zug bist du bei deinem ersten Angriffswurf gegen das Ziel im Vorteil, sofern dieser Zauber noch aktiv ist.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:zone-der-wahrheit",
    "slug": "zone-der-wahrheit",
    "source": "srd51",
    "edition": "2014",
    "name": "Zone der Wahrheit",
    "school": "enchantment",
    "level": 2,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "18 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "10 Minuten",
    "description": "Du erschaffst eine magische Zone in einer Sphäre mit einem Radius von 4,5 Metern, die auf einen Punkt deiner Wahl in Reichweite zentriert ist.\n\nDie Zone schützt vor Täuschung. Bis der Zauber endet, muss jede Kreatur, die den Bereich des Zaubers in einem Zug erstmals betritt oder ihren Zug darin beginnt, einen Charismarettungswurf ausführen. Scheitert der Wurf, so kann die Kreatur innerhalb des Radius nicht absichtlich lügen. Du weißt, ob eine Kreatur ihren Rettungswurf besteht oder nicht.\n\nEine betroffene Kreatur ist sich des Zaubers bewusst und kann somit Fragen vermeiden, bei denen sie als Antwort lügen würde. In diesem Fall kann eine Kreatur die Antwort ausweichend formulieren, solange sie innerhalb der Grenzen der Wahrheit bleibt.",
    "higherLevels": null,
    "classes": [
      "bard",
      "cleric",
      "paladin"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:zungen",
    "slug": "zungen",
    "source": "srd51",
    "edition": "2014",
    "name": "Zungen",
    "school": "divination",
    "level": 3,
    "ritual": false,
    "concentration": false,
    "castingTime": "1 Aktion",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": false,
      "material": "ein kleines Lehmmodell einer Zikkurat"
    },
    "duration": "1 Stunde",
    "description": "Dieser Zauber gewährt der berührten Kreatur die Fähigkeit, jede gesprochene Sprache zu verstehen, die sie hört. Wenn das Ziel spricht, können außerdem alle Kreaturen verstehen, was es sagt, die mindestens eine Sprache beherrschen und das Ziel hören können.",
    "higherLevels": null,
    "classes": [
      "bard",
      "warlock",
      "cleric",
      "wizard",
      "sorcerer"
    ],
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "duration": {
            "concentration": false,
            "rounds": null
          },
          "changes": []
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:zutritt-verwehren",
    "slug": "zutritt-verwehren",
    "source": "srd51",
    "edition": "2014",
    "name": "Zutritt verwehren",
    "school": "abjuration",
    "level": 6,
    "ritual": true,
    "concentration": false,
    "castingTime": "10 Minuten",
    "range": "Berührung",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": "ein Spritzer Weihwasser, seltener Weihrauch und Rubinstaub im Wert von mindestens 1.000 GM"
    },
    "duration": "1 Tag",
    "description": "Du erschaffst einen Schutz gegen magische Reisen, der einen Bereich von bis zu 3.700 Quadratmetern mit einer Höhe von bis zu neun Metern über dem Boden abdeckt. Für die Wirkungsdauer können sich Kreaturen nicht in den Bereich teleportieren oder Portale wie durch den Zauber Tor verwenden, um in den Bereich einzudringen. Der Zauber schützt den Bereich gegen Ebenenreisen und verhindert damit, dass Kreaturen den Bereich aus der Astralebene, der Ätherebene, dem Feywild, dem Schattenfell oder mit dem Zauber Ebenenwechsel betreten.\n\nAußerdem fügt der Zauber Kreaturentypen, die du beim Wirken bestimmst, Schaden zu. Wähle einen oder mehrere der folgenden Typen: celestische Wesen, Elementare, Feenwesen, Unholde und Untote. Wenn eine gewählte Kreatur den Bereich des Zaubers in einem Zug erstmals betritt oder ihren Zug darin beginnt, erleidet sie 5W10 gleißenden oder nekrotischen Schaden (deine Wahl beim Wirken des Zaubers).\n\nWenn du diesen Zauber wirkst, kannst du ein Passwort festlegen. Spricht eine Kreatur das Passwort, wenn sie den Bereich betritt, erleidet sie durch den Zauber keinen Schaden.\n\nDer Bereich von Zutritt verwehren kann sich nicht mit dem Bereich eines anderen Zaubers derselben Art überschneiden. Wirkst du Zutritt verwehren 30 Tage lang am selben Ort, hält der Effekt an, bis er gebannt wird. Die Materialkomponenten werden beim letzten Wirken verbraucht.",
    "higherLevels": null,
    "classes": [
      "cleric"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  },
  {
    "id": "2014:zwang",
    "slug": "zwang",
    "source": "srd51",
    "edition": "2014",
    "name": "Zwang",
    "school": "enchantment",
    "level": 4,
    "ritual": false,
    "concentration": true,
    "castingTime": "1 Aktion",
    "range": "9 m",
    "components": {
      "verbal": true,
      "somatic": true,
      "material": null
    },
    "duration": "Konzentration, bis zu 1 Minute",
    "description": "Kreaturen deiner Wahl in Reichweite, die du sehen kannst und die dich hören können, müssen Weisheitsrettungswürfe ausführen. Ein Ziel besteht den Rettungswurf automatisch, wenn es nicht bezaubert werden kann. Scheitert der Wurf, ist das Ziel von diesem Zauber betroffen. Bis der Zauber endet, kannst du in jedem deiner Züge eine Bonusaktion verwenden, um eine Richtung zu bestimmen, die horizontal von dir verläuft.\n\nJedes betroffene Ziel muss in seinem nächsten Zug so viel seiner Bewegungsrate wie möglich verwenden, um sich in diese Richtung zu bewegen. Es kann vor der Bewegung eine Aktion ausführen. Nachdem es sich auf diese Weise bewegt hat, kann es einen erneuten Weisheitsrettungswurf ausführen, um den Effekt zu beenden.\n\nEin Ziel kann nicht gezwungen werden, sich in eine offensichtlich tödliche Gefahr zu begeben, etwa ein Feuer oder eine Grube. Es provoziert jedoch Gelegenheitsangriffe, wenn es sich in die angegebene Richtung bewegt.",
    "higherLevels": null,
    "classes": [
      "bard"
    ],
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    }
  }
];
