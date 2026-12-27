// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.
import type { Item } from '@dnd/domain';

export const SRD51_ITEMS: readonly Item[] = [
  {
    "id": "2014:abakus",
    "slug": "abakus",
    "source": "srd51",
    "edition": "2014",
    "name": "Abakus",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:adamantruestung",
    "slug": "adamantruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Adamantrüstung",
    "category": "armor",
    "rarity": "uncommon",
    "variant": "mittelschwer oder schwer, nicht Fell",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Rüstung ist mit Adamant verstärkt, einem der härtesten Materialien, die es gibt. Wenn du sie trägst, wird jeder kritische Treffer gegen dich zu einem normalen Treffer."
  },
  {
    "id": "2014:alchemistenausruestung",
    "slug": "alchemistenausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Alchemistenausrüstung",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 4,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:alchemistenfeuer-flasche",
    "slug": "alchemistenfeuer-flasche",
    "source": "srd51",
    "edition": "2014",
    "name": "Alchemistenfeuer (Flasche)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese klebrige Flüssigkeit entzündet sich, wenn sie mit Luft in Kontakt kommt. Du kannst als Aktion diese Flasche bis zu sechs Meter weit werfen, wobei sie beim Aufprall zerbricht. Führe einen Fernkampfangriff gegen eine Kreatur oder einen Gegenstand deiner Wahl aus, wobei du das Alchemistenfeuer als improvisierte Waffe einsetzt. Bei einem Treffer erleidet das Ziel zu Beginn jedes seiner Züge 1W4 Feuerschaden. Eine Kreatur kann diesen Schaden beenden, indem sie mit einer Aktion einen SG-10-Geschicklichkeitswurf besteht und die Flammen löscht."
  },
  {
    "id": "2014:amulett-der-ebenen",
    "slug": "amulett-der-ebenen",
    "source": "srd51",
    "edition": "2014",
    "name": "Amulett der Ebenen",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ebenenwechsel",
          "effect": {
            "kind": "spell",
            "spell": "Ebenenwechsel"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Amulett trägst, kannst du als Aktion einen Ort auf einer anderen Existenzebene benennen, mit dem du vertraut bist. Führe dann einen SG-15-Intelligenzwurf aus. Bei einem Erfolg wirkst du den Zauber Ebenenwechsel. Anderenfalls reist du und jede Kreatur und jeder Gegenstand im Abstand von bis zu 4,5 Metern von dir an einen zufälligen Ort.\n\nWürfle mit einem W100. Bei einer 1–60 reist ihr an einen zufälligen Ort auf der von dir genannten Ebene. Bei einer 61–100 reist ihr auf eine zufällig bestimmte Existenzebene."
  },
  {
    "id": "2014:amulett-der-gesundheit",
    "slug": "amulett-der-gesundheit",
    "source": "srd51",
    "edition": "2014",
    "name": "Amulett der Gesundheit",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "constitution",
            "operation": "atLeast",
            "value": 19
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Amulett trägst, ist dein Konstitutionswert 19. Es hat keinen Effekt, wenn er bereits 19 oder höher ist."
  },
  {
    "id": "2014:amulett-des-schutzes-gegen-ortung-und-ausspaehung",
    "slug": "amulett-des-schutzes-gegen-ortung-und-ausspaehung",
    "source": "srd51",
    "edition": "2014",
    "name": "Amulett des Schutzes gegen Ortung und Ausspähung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Amulett trägst, bist du vor Erkenntnismagie versteckt. Du kannst nicht das Ziel solcher Magie sein oder durch magische Ausspähungssensoren wahrgenommen werden."
  },
  {
    "id": "2014:angelausruestung",
    "slug": "angelausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Angelausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Ausrüstung besteht aus einer hölzernen Rute, seidener Angelsehne, Schwimmern aus Kork, Stahlhaken, Senkblei, Samtködern und einem engmaschigen Netz."
  },
  {
    "id": "2014:anhaenger-der-gesundheit",
    "slug": "anhaenger-der-gesundheit",
    "source": "srd51",
    "edition": "2014",
    "name": "Anhänger der Gesundheit",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Anhänger trägst, bist du gegen alle Krankheiten immun. Wenn du bereits eine Krankheit hast, werden die Effekte der Krankheit unterdrückt, solange du den Anhänger trägst."
  },
  {
    "id": "2014:anhaenger-der-wundheilung",
    "slug": "anhaenger-der-wundheilung",
    "source": "srd51",
    "edition": "2014",
    "name": "Anhänger der Wundheilung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Anhänger trägst und sterben würdest, stabilisierst du dich zum Beginn deines Zugs. Wenn du einen Trefferwürfel verwendest, um Trefferpunkte zurückzuerhalten, verdoppelst du außerdem jedes Mal die zurückerhaltenen Trefferpunkte."
  },
  {
    "id": "2014:anhaenger-des-giftschutzes",
    "slug": "anhaenger-des-giftschutzes",
    "source": "srd51",
    "edition": "2014",
    "name": "Anhänger des Giftschutzes",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "immunity",
            "damageType": "poison"
          }
        },
        {
          "change": {
            "kind": "conditionImmunity",
            "condition": "poisoned"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "An dieser feinen Silberkette hängt ein schwarzer Edelsteinanhänger im Brillantschliff. Wenn du ihn trägst, haben Gifte keinen Effekt auf dich. Du bist gegen den Zustand Vergiftet und gegen Giftschaden immun."
  },
  {
    "id": "2014:apparat-der-krabbe",
    "slug": "apparat-der-krabbe",
    "source": "srd51",
    "edition": "2014",
    "name": "Apparat der Krabbe",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Gegenstand scheint zunächst ein großes, versiegeltes Eisenfass zu sein, das 250 Kilogramm wiegt. Das Fass hat einen versteckten Haken, der mit einem erfolgreichen SG-20-Intelligenzwurf (Nachforschungen) gefunden werden kann. Wird der Haken gelöst, öffnet sich eine Luke am Ende des Fasses, durch die zwei höchstens mittelgroße Kreaturen ins Innere kriechen können. Am anderen Ende des Fassinneren befindet sich eine Reihe mit zehn Hebeln in neutraler Stellung. Die Hebel können nach oben und nach unten bewegt werden. Wenn bestimmte Hebel bewegt werden, verwandelt sich der Apparat in einen Riesenhummer.\n\nDer Apparat der Krabbe ist ein großer Gegenstand mit den folgenden Werten:\n\n**Rüstungsklasse:** 20\n\n**Trefferpunkte:** 200\n\n**Bewegungsrate:** 9 m, Schwimmen 9 m (oder 0 m für beides, wenn Beine und Schwanz nicht ausgefahren sind)\n\n**Schadensimmunitäten:** Gift, psychisch\n\nUm als Fahrzeug verwendet zu werden, benötigt der Apparat einen Piloten. Wenn die Luke des Apparats geschlossen ist, ist er luft- und wasserdicht. Der Innenraum enthält genug Atemluft für zehn Stunden (geteilt durch die Anzahl atmender Kreaturen im Apparat).\n\nDer Apparat schwimmt auf dem Wasser. Er kann auch bis auf 270 Meter Tiefe tauchen. Bei größeren Tiefen erleidet das Fahrzeug durch den Druck 2W6 Wuchtschaden pro Minute.\n\nEine Kreatur im Apparat kann als Aktion bis zu zwei Hebel nach oben oder unten bewegen. Nach jedem Gebrauch kehren die Hebel in ihre neutrale Position zurück. Jeder Hebel funktioniert, von links nach rechts gelesen, wie in der Tabelle „Hebel des Apparats der Krabbe“ angegeben.\n\n**Hebel des Apparats der Krabbe**\n\n| Hebel | Oben | Unten |\n| --- | --- | --- |\n| 1 | Beine und Schwanz ausgefahren, der Apparat kann gehen und schwimmen. | Beine und Schwanz eingefahren, die Bewegungsrate des Apparats ist 0 und er kann nicht von Boni auf die Bewegungsrate profitieren. |\n| 2 | Vorderer Fensterladen öffnet sich. | Vorderer Fensterladen schließt sich. |\n| 3 | Seitliche Fensterläden öffnen sich (zwei pro Seite). | Seitliche Fensterläden schließen sich (zwei pro Seite). |\n| 4 | Zwei Greifscheren werden vorne seitlich ausgefahren. | Die Greifscheren werden eingefahren. |\n| 5 | Jede ausgefahrene Greifschere führt den folgenden Nahkampfwaffenangriff aus: +8 auf Treffer, Reichweite 1,5 m, ein Ziel. Treffer: 7 (2W6) Wuchtschaden. | Jede ausgefahrene Greifschere führt den folgenden Nahkampfwaffenangriff aus: +8 auf Treffer, Reichweite 1,5 m, ein Ziel. Treffer: Das Ziel wird gepackt (Rettungswurf-SG 15). |\n| 6 | Der Apparat geht oder schwimmt vorwärts. | Der Apparat geht oder schwimmt rückwärts. |\n| 7 | Der Apparat dreht sich um 90 Grad nach links. | Der Apparat dreht sich um 90 Grad nach rechts. |\n| 8 | Augenartige Vorrichtungen spenden im Radius von neun Metern helles Licht und im Radius von weiteren neun Metern dämmriges Licht. | Das Licht geht aus. |\n| 9 | Der Apparat sinkt in einer Flüssigkeit bis zu sechs Meter. | Der Apparat steigt in einer Flüssigkeit bis zu sechs Meter auf. |\n| 10 | Die hintere Luke entriegelt und öffnet sich. | Die hintere Luke schließt und verriegelt sich. |"
  },
  {
    "id": "2014:arkaner-fokus-kristall",
    "slug": "arkaner-fokus-kristall",
    "source": "srd51",
    "edition": "2014",
    "name": "Arkaner Fokus (Kristall)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein arkaner Fokus ist ein spezieller Gegenstand − eine Kristallkugel, ein Edelstein, eine Rute, ein besonders gearbeiteter Stab, ein zauberstabartiges Stück Holz oder dergleichen −, der dazu entworfen wurde, die Kraft von arkanen Zaubern zu bündeln. Ein Hexenmeister, Magier oder Zauberer kann einen solchen Gegenstand als Zauberfokus verwenden."
  },
  {
    "id": "2014:arkaner-fokus-kugel",
    "slug": "arkaner-fokus-kugel",
    "source": "srd51",
    "edition": "2014",
    "name": "Arkaner Fokus (Kugel)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 20,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein arkaner Fokus ist ein spezieller Gegenstand − eine Kristallkugel, ein Edelstein, eine Rute, ein besonders gearbeiteter Stab, ein zauberstabartiges Stück Holz oder dergleichen −, der dazu entworfen wurde, die Kraft von arkanen Zaubern zu bündeln. Ein Hexenmeister, Magier oder Zauberer kann einen solchen Gegenstand als Zauberfokus verwenden."
  },
  {
    "id": "2014:arkaner-fokus-rute",
    "slug": "arkaner-fokus-rute",
    "source": "srd51",
    "edition": "2014",
    "name": "Arkaner Fokus (Rute)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein arkaner Fokus ist ein spezieller Gegenstand − eine Kristallkugel, ein Edelstein, eine Rute, ein besonders gearbeiteter Stab, ein zauberstabartiges Stück Holz oder dergleichen −, der dazu entworfen wurde, die Kraft von arkanen Zaubern zu bündeln. Ein Hexenmeister, Magier oder Zauberer kann einen solchen Gegenstand als Zauberfokus verwenden."
  },
  {
    "id": "2014:arkaner-fokus-stab",
    "slug": "arkaner-fokus-stab",
    "source": "srd51",
    "edition": "2014",
    "name": "Arkaner Fokus (Stab)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein arkaner Fokus ist ein spezieller Gegenstand − eine Kristallkugel, ein Edelstein, eine Rute, ein besonders gearbeiteter Stab, ein zauberstabartiges Stück Holz oder dergleichen −, der dazu entworfen wurde, die Kraft von arkanen Zaubern zu bündeln. Ein Hexenmeister, Magier oder Zauberer kann einen solchen Gegenstand als Zauberfokus verwenden."
  },
  {
    "id": "2014:arkaner-fokus-zauberstab",
    "slug": "arkaner-fokus-zauberstab",
    "source": "srd51",
    "edition": "2014",
    "name": "Arkaner Fokus (Zauberstab)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein arkaner Fokus ist ein spezieller Gegenstand − eine Kristallkugel, ein Edelstein, eine Rute, ein besonders gearbeiteter Stab, ein zauberstabartiges Stück Holz oder dergleichen −, der dazu entworfen wurde, die Kraft von arkanen Zaubern zu bündeln. Ein Hexenmeister, Magier oder Zauberer kann einen solchen Gegenstand als Zauberfokus verwenden."
  },
  {
    "id": "2014:armbrust-handarmbrust",
    "slug": "armbrust-handarmbrust",
    "source": "srd51",
    "edition": "2014",
    "name": "Armbrust (Handarmbrust)",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 75,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "ranged",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "loading",
        "light"
      ],
      "versatileDice": null,
      "range": {
        "normal": 9,
        "long": 36
      },
      "propertiesText": "Geschosse (Reichweite 9/36), laden, leicht",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst eine Waffe mit der Geschosse-Eigenschaft nur für einen Fernkampfangriff verwenden, wenn du über entsprechende Geschosse verfügst, um mit der Waffe zu schießen. Jedes Mal, wenn du mit der Waffe angreifst, verbrauchst du Geschosse. Diese aus dem Köcher, Beutel oder anderem Behälter zu ziehen, ist Teil des Angriffs. Zum Laden einer Einhandwaffe muss die andere Hand frei sein. Am Ende des Kampfes kannst du das Schlachtfeld nach der Hälfte der verbrauchten Geschosse absuchen.\n\nWenn du eine Waffe mit dieser Eigenschaft im Nahkampf verwendest, wird sie wie eine improvisierte Waffe behandelt (siehe „Improvisierte Waffen“ weiter unten in diesem Abschnitt). Eine Schleuder muss geladen sein, damit du im Nahkampf Schaden damit verursachen kannst.\n\n**Laden:** Da das Laden einer solchen Waffe lange dauert, kannst du mit einer Aktion, Bonusaktion oder Reaktion immer nur ein Geschoss abfeuern, unabhängig davon, wie viele Angriffe dir zur Verfügung stehen.\n\n**Leicht:** Leichte Waffen sind klein und einfach zu handhaben, wodurch sie ideal für den Kampf mit zwei Waffen geeignet sind."
  },
  {
    "id": "2014:armbrust-leicht",
    "slug": "armbrust-leicht",
    "source": "srd51",
    "edition": "2014",
    "name": "Armbrust (leicht)",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "ranged",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "loading",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": {
        "normal": 24,
        "long": 96
      },
      "propertiesText": "Geschosse (Reichweite 24/96), laden, zweihändig",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst eine Waffe mit der Geschosse-Eigenschaft nur für einen Fernkampfangriff verwenden, wenn du über entsprechende Geschosse verfügst, um mit der Waffe zu schießen. Jedes Mal, wenn du mit der Waffe angreifst, verbrauchst du Geschosse. Diese aus dem Köcher, Beutel oder anderem Behälter zu ziehen, ist Teil des Angriffs. Zum Laden einer Einhandwaffe muss die andere Hand frei sein. Am Ende des Kampfes kannst du das Schlachtfeld nach der Hälfte der verbrauchten Geschosse absuchen.\n\nWenn du eine Waffe mit dieser Eigenschaft im Nahkampf verwendest, wird sie wie eine improvisierte Waffe behandelt (siehe „Improvisierte Waffen“ weiter unten in diesem Abschnitt). Eine Schleuder muss geladen sein, damit du im Nahkampf Schaden damit verursachen kannst.\n\n**Laden:** Da das Laden einer solchen Waffe lange dauert, kannst du mit einer Aktion, Bonusaktion oder Reaktion immer nur ein Geschoss abfeuern, unabhängig davon, wie viele Angriffe dir zur Verfügung stehen.\n\n**Zweihändig:** Diese Waffen müssen mit zwei Händen geführt werden."
  },
  {
    "id": "2014:armbrust-schwer",
    "slug": "armbrust-schwer",
    "source": "srd51",
    "edition": "2014",
    "name": "Armbrust (schwer)",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 9,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "ranged",
      "damage": {
        "dice": "1W10",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "loading",
        "heavy",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": {
        "normal": 30,
        "long": 120
      },
      "propertiesText": "Geschosse (Reichweite 30/120), laden, schwer, zweihändig",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst eine Waffe mit der Geschosse-Eigenschaft nur für einen Fernkampfangriff verwenden, wenn du über entsprechende Geschosse verfügst, um mit der Waffe zu schießen. Jedes Mal, wenn du mit der Waffe angreifst, verbrauchst du Geschosse. Diese aus dem Köcher, Beutel oder anderem Behälter zu ziehen, ist Teil des Angriffs. Zum Laden einer Einhandwaffe muss die andere Hand frei sein. Am Ende des Kampfes kannst du das Schlachtfeld nach der Hälfte der verbrauchten Geschosse absuchen.\n\nWenn du eine Waffe mit dieser Eigenschaft im Nahkampf verwendest, wird sie wie eine improvisierte Waffe behandelt (siehe „Improvisierte Waffen“ weiter unten in diesem Abschnitt). Eine Schleuder muss geladen sein, damit du im Nahkampf Schaden damit verursachen kannst.\n\n**Laden:** Da das Laden einer solchen Waffe lange dauert, kannst du mit einer Aktion, Bonusaktion oder Reaktion immer nur ein Geschoss abfeuern, unabhängig davon, wie viele Angriffe dir zur Verfügung stehen.\n\n**Schwer:** Kleine Kreaturen sind bei Angriffswürfen mit schweren Waffen im Nachteil. Der Grund ist, dass die Größe und Masse der Waffen ihren effektiven Einsatz erschweren.\n\n**Zweihändig:** Diese Waffen müssen mit zwei Händen geführt werden."
  },
  {
    "id": "2014:armbrustbolzen",
    "slug": "armbrustbolzen",
    "source": "srd51",
    "edition": "2014",
    "name": "Armbrustbolzen",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.0375,
    "bundle": 20,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:armschienen-der-verteidigung",
    "slug": "armschienen-der-verteidigung",
    "source": "srd51",
    "edition": "2014",
    "name": "Armschienen der Verteidigung",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "armorClass",
            "operation": "add",
            "value": 2
          },
          "when": "noArmorNoShield"
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Armschienen trägst, erhältst du einen Bonus von +2 auf deine RK, falls du keine Rüstung trägst und keinen Schild verwendest."
  },
  {
    "id": "2014:armschienen-des-bogenschuetzen",
    "slug": "armschienen-des-bogenschuetzen",
    "source": "srd51",
    "edition": "2014",
    "name": "Armschienen des Bogenschützen",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponBonus",
            "attack": 0,
            "damage": 2,
            "when": "bow"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": [
          "Langbogen, Kurzbogen"
        ]
      },
      "variants": []
    },
    "description": "Wenn du diese Armschienen trägst, bist du im Umgang mit Langbögen und Kurzbögen geübt und erhältst einen Bonus von +2 auf Schadenswürfe nach Fernkampfangriffen mit solchen Waffen."
  },
  {
    "id": "2014:augen-der-bezauberung",
    "slug": "augen-der-bezauberung",
    "source": "srd51",
    "edition": "2014",
    "name": "Augen der Bezauberung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": "all"
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Person bezaubern",
          "effect": {
            "kind": "spell",
            "spell": "Person bezaubern",
            "saveDc": 13
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese kristallenen Gläser können als Brille getragen werden. Sie haben drei Ladungen. Wenn du sie trägst, kannst du als Aktion eine Ladung verbrauchen und den Zauber Person bezaubern (Zauberrettungswurf-SG 13) auf eine humanoide Kreatur im Abstand von bis zu neun Metern von dir wirken, sofern du und das Ziel euch gegenseitig sehen könnt. Die Gläser erhalten täglich im Morgengrauen alle verbrauchten Ladungen zurück."
  },
  {
    "id": "2014:augen-des-adlers",
    "slug": "augen-des-adlers",
    "source": "srd51",
    "edition": "2014",
    "name": "Augen des Adlers",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese kristallenen Gläser können als Brille getragen werden. Wenn du sie trägst, bist du bei Weisheitswürfen (Wahrnehmung), die einen klaren Blick erfordern, im Vorteil. Bei klaren Sichtverhältnissen kannst du selbst bei extrem weit entfernten Kreaturen und Gegenständen Details erkennen, wenn diese mindestens 60 Zentimeter groß sind."
  },
  {
    "id": "2014:augen-des-praezisen-sehens",
    "slug": "augen-des-praezisen-sehens",
    "source": "srd51",
    "edition": "2014",
    "name": "Augen des präzisen Sehens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese kristallenen Gläser können als Brille getragen werden. Wenn du sie trägst, kannst du im Abstand von bis zu 30 Zentimetern viel besser sehen als sonst. Du bist bei Intelligenzwürfen (Nachforschungen), die einen scharfen Blick erfordern, im Vorteil, wenn du einen Bereich oder einen Gegenstand innerhalb dieser Reichweite untersuchst."
  },
  {
    "id": "2014:behaelter-armbrustbolzen",
    "slug": "behaelter-armbrustbolzen",
    "source": "srd51",
    "edition": "2014",
    "name": "Behälter (Armbrustbolzen)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": null,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "In diese hölzerne Kassette passen bis zu 20 Armbrustbolzen."
  },
  {
    "id": "2014:behaelter-karte-oder-schriftrolle",
    "slug": "behaelter-karte-oder-schriftrolle",
    "source": "srd51",
    "edition": "2014",
    "name": "Behälter (Karte oder Schriftrolle)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "In diesen zylindrischen Lederbehälter passen bis zu zehn zusammengerollte Blätter Papier oder fünf zusammengerollte Pergamentblätter."
  },
  {
    "id": "2014:beil",
    "slug": "beil",
    "source": "srd51",
    "edition": "2014",
    "name": "Beil",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "light",
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Leicht, Wurfwaffe (Reichweite 6/18)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Leicht:** Leichte Waffen sind klein und einfach zu handhaben, wodurch sie ideal für den Kampf mit zwei Waffen geeignet sind.\n\n**Wurfwaffe:** Du kannst Waffen mit dieser Eigenschaft werfen, um einen Fernkampfangriff auszuführen. Wenn die Waffe eine Nahkampfwaffe ist, verwendest du denselben Attributsmodifikator für diesen Angriffs- und Schadenswurf wie für einen Nahkampfangriff mit der Waffe. Wirfst du zum Beispiel ein Beil, verwendest du deine Stärke, und wenn du einen Dolch wirfst, kannst du entweder deine Stärke oder deine Geschicklichkeit verwenden, da der Dolch die Finesse-Eigenschaft hat."
  },
  {
    "id": "2014:belebter-schild",
    "slug": "belebter-schild",
    "source": "srd51",
    "edition": "2014",
    "name": "Belebter Schild",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "Schild",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Beleben",
          "effect": {
            "kind": "actions",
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
                  "rounds": 10
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, kannst du als Bonusaktion sein Befehlswort sprechen und ihn animieren. Der Schild springt in die Luft und schwebt in deinem Bereich. Er schützt dich, als würdest du ihn führen, wobei du die Hände frei hast. Der Schild bleibt eine Minute lang animiert, bis du eine Bonusaktion verwendest, um diesen Effekt zu beenden oder bis du kampfunfähig wirst oder stirbst. Daraufhin fällt der Schild auf den Boden oder in deine Hand, falls du eine Hand frei hast."
  },
  {
    "id": "2014:berserkeraxt",
    "slug": "berserkeraxt",
    "source": "srd51",
    "edition": "2014",
    "name": "Berserkeraxt",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebige Axt",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Wenn du auf diese Waffe eingestimmt bist, erhöht sich dein Trefferpunktemaximum außerdem für jede Stufe, die du erreicht hast, um 1.\n\n**Fluch:** Diese Axt ist verflucht, und wenn du dich auf sie einstimmst, geht der Fluch auf dich über.\n\nSolange du verflucht bist, bist du nicht bereit, dich von der Axt zu trennen. Du behältst sie stets in Reichweite. Außerdem bist du bei Angriffswürfen mit anderen Waffen als dieser im Nachteil, es sei denn, es befinden sich im Abstand von bis zu 18 Metern von dir keine Gegner, die du sehen oder hören kannst.\n\nWenn eine feindlich gesinnte Kreatur dir Schaden zufügt, während du die Axt besitzt, musst du einen SG-15-Weisheitsrettungswurf bestehen, oder du wirst rasend. Während du rasend bist, musst du deine Aktion in jeder Runde verwenden, um die Kreatur, die dir am nächsten ist, mit der Axt anzugreifen.\n\nFalls zu deiner Angriffsaktion zusätzliche Angriffe gehören, verwendest du diese zusätzlichen Angriffe. Wenn du dein aktuelles Ziel niedergestreckt hast, gehst du zur zweitnächsten Kreatur über. Wenn du mehrere mögliche Ziele hast, greifst du zufällig eins davon an. Du bist rasend, bist du deinen Zug beginnst, ohne dass sich Kreaturen im Abstand von bis zu 18 Metern von dir befinden, die du sehen oder hören kannst."
  },
  {
    "id": "2014:beschlagene-lederruestung",
    "slug": "beschlagene-lederruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Beschlagene Lederrüstung",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 45,
      "coin": "gp"
    },
    "weight": 6.5,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "light",
      "armorClass": 12,
      "strength": null,
      "stealthDisadvantage": false
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Beschlagenes Leder besteht aus widerstandsfähigem, aber flexiblem Leder, das mit dicht gesetzten Nieten oder Stiften verstärkt wurde."
  },
  {
    "id": "2014:beutel",
    "slug": "beutel",
    "source": "srd51",
    "edition": "2014",
    "name": "Beutel",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": 3,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "In einen Beutel aus Stoff oder Leder passen beispielsweise bis zu 20 Schleuderkugeln oder 50 Blasrohrpfeile. Ein unterteilter Beutel für Zauberkomponenten ist ein Materialkomponentenbeutel (wird weiter unten in diesem Abschnitt beschrieben)."
  },
  {
    "id": "2014:blasrohr",
    "slug": "blasrohr",
    "source": "srd51",
    "edition": "2014",
    "name": "Blasrohr",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "ranged",
      "damage": {
        "dice": "1",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "loading"
      ],
      "versatileDice": null,
      "range": {
        "normal": 7.5,
        "long": 30
      },
      "propertiesText": "Geschosse (Reichweite 7,5/30), laden",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst eine Waffe mit der Geschosse-Eigenschaft nur für einen Fernkampfangriff verwenden, wenn du über entsprechende Geschosse verfügst, um mit der Waffe zu schießen. Jedes Mal, wenn du mit der Waffe angreifst, verbrauchst du Geschosse. Diese aus dem Köcher, Beutel oder anderem Behälter zu ziehen, ist Teil des Angriffs. Zum Laden einer Einhandwaffe muss die andere Hand frei sein. Am Ende des Kampfes kannst du das Schlachtfeld nach der Hälfte der verbrauchten Geschosse absuchen.\n\nWenn du eine Waffe mit dieser Eigenschaft im Nahkampf verwendest, wird sie wie eine improvisierte Waffe behandelt (siehe „Improvisierte Waffen“ weiter unten in diesem Abschnitt). Eine Schleuder muss geladen sein, damit du im Nahkampf Schaden damit verursachen kannst.\n\n**Laden:** Da das Laden einer solchen Waffe lange dauert, kannst du mit einer Aktion, Bonusaktion oder Reaktion immer nur ein Geschoss abfeuern, unabhängig davon, wie viele Angriffe dir zur Verfügung stehen."
  },
  {
    "id": "2014:blasrohrpfeile",
    "slug": "blasrohrpfeile",
    "source": "srd51",
    "edition": "2014",
    "name": "Blasrohrpfeile",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.01,
    "bundle": 50,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:bohnenbeutel",
    "slug": "bohnenbeutel",
    "source": "srd51",
    "edition": "2014",
    "name": "Bohnenbeutel",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 12,
      "recharge": null,
      "start": {
        "dice": "3W4"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Bohne pflanzen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "In diesem schweren Stoffbeutel befinden sich 3W4 getrocknete Bohnen. Der Beutel wiegt 250 Gramm plus 125 Gramm für jede darin enthaltene Bohne.\n\nWenn du den Inhalt des Beutels auf den Boden ausleerst, explodieren die Bohnen in einem Radius von drei Metern. Jede Kreatur im Wirkungsbereich − einschließlich dir − muss einen SG-15-Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet sie 5W4 Feuerschaden, anderenfalls die Hälfte. Das Feuer entzündet brennbare Gegenstände in der Umgebung, die nicht getragen oder gehalten werden.\n\nWenn du eine Bohne aus dem Beutel nimmst, sie in Erde oder Sand einpflanzt und bewässerst, produziert die Bohne eine Minute nach dem Pflanzen einen Effekt an der Stelle, wo sie gepflanzt wurde. Der SL kann einen Effekt aus der folgenden Tabelle auswählen, zufällig bestimmen oder einen Effekt erschaffen.\n\n| W100 | Effekt |\n| --- | --- |\n| 1 | 5W4 Pilze sprießen. Wenn eine Kreatur einen Pilz isst, würfle mit einem beliebigen Würfel. Bei einem ungeraden Ergebnis muss die Kreatur, die den Pilz gegessen hat, einen SG-15-Konstitutionsrettungswurf bestehen, oder sie erleidet 5W6 Giftschaden und ist eine Stunde lang vergiftet. Bei einem geraden Ergebnis erhält die Kreatur, die den Pilz gegessen hat, eine Stunde lang 5W6 temporäre Trefferpunkte. |\n| 2–10 | Ein Geysir bricht aus und speit 1W12 Runden lang Wasser, Bier, Beerensaft, Tee, Essig, Wein oder Öl (der SL entscheidet) neun Meter weit in die Höhe. |\n| 11–20 | Ein Baumhirte sprießt. Es besteht eine 50-prozentige Wahrscheinlichkeit, dass der Baumhirte chaotisch böse ist und angreift. |\n| 21–30 | Eine belebte, unbewegliche Steinstatue deiner selbst wächst aus dem Boden. Sie bedroht dich verbal. Wenn du die Statue verlässt und andere sich ihr nähern, beschreibt sie dich als den schlimmsten Schurken und weist die Neuankömmlinge an, dich zu finden und anzugreifen. Wenn du dich auf derselben Existenzebene wie die Statue befindest, weiß sie, wo du bist. Die Statue wird nach 24 Stunden unbelebt. |\n| 31–40 | Ein Lagerfeuer mit blauen Flammen erscheint und brennt 24 Stunden lang (oder bis es gelöscht wird). |\n| 41–50 | 1W6+6 Kreischer sprießen. |\n| 51–60 | 1W4+8 grellrosa Kröten kriechen hervor. Wenn eine Kröte berührt wird, verwandelt sie sich in ein großes oder kleineres Monster, das der SL bestimmt. Das Monster existiert eine Minute lang und verschwindet dann in einer hellrosa Rauchwolke. |\n| 61–70 | Ein hungriger Landhai gräbt sich an die Oberfläche und greift an. |\n| 71–80 | Ein Obstbaum wächst. Er trägt 1W10+20 Früchte, wovon 1W8 Früchte wie zufällig bestimmte magische Tränke wirken. Eine Frucht wirkt wie ein trinkbares Gift, das der SL bestimmt. Der Baum verschwindet nach einer Stunde. Gepflückte Früchte bleiben zurück und behalten 30 Tage lang etwaige Magie. |\n| 81–90 | Ein Nest mit 1W4+3 Eiern erscheint. Jede Kreatur, die ein Ei isst, muss einen SG-20-Konstitutionsrettungswurf ausführen. Bei einem erfolgreichen Rettungswurf erhöht die jeweilige Kreatur ihren niedrigsten Attributswert dauerhaft um 1, wobei sie zufällig zwischen gleich niedrigen Werten auswählt. Scheitert der Wurf, erleidet die Kreatur durch eine interne magische Explosion 10W6 Energieschaden. |\n| 91–99 | Eine Pyramide mit einer quadratischen Basis von 18 Metern Kantenlänge bricht hervor. Im Inneren befindet sich ein Sarkophag mit einem Mumienfürsten. Die Pyramide ist der Hort des Mumienfürsten und der Sarkophag enthält Schätze, die der SL bestimmt. |\n| 100 | Eine riesige Bohnenranke sprießt aus dem Boden und wächst auf eine Höhe heran, die der SL bestimmt. Das obere Ende führt an einen Ort, den der SL bestimmt. Der Ort kann beispielsweise eine herrliche Aussicht, das Schloss eines Wolkenriesen oder eine andere Existenzebene sein. |"
  },
  {
    "id": "2014:boesartige-waffe",
    "slug": "boesartige-waffe",
    "source": "srd51",
    "edition": "2014",
    "name": "Bösartige Waffe",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebig",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "2W6",
            "damageType": null,
            "when": "thisWeapon",
            "onNatural20": true
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du bei einem Angriffswurf mit dieser magischen Waffe eine 20 würfelst, verursacht dein kritischer Treffer zusätzlich 2W6 Schaden des Typs, den die Waffe verursacht."
  },
  {
    "id": "2014:brauereizubehoer",
    "slug": "brauereizubehoer",
    "source": "srd51",
    "edition": "2014",
    "name": "Brauereizubehör",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 20,
      "coin": "gp"
    },
    "weight": 4.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:brechstange",
    "slug": "brechstange",
    "source": "srd51",
    "edition": "2014",
    "name": "Brechstange",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du eine Brechstange hast, bist du bei Stärkewürfen, bei denen du Hebelwirkung brauchst, im Vorteil."
  },
  {
    "id": "2014:brosche-des-abschirmens",
    "slug": "brosche-des-abschirmens",
    "source": "srd51",
    "edition": "2014",
    "name": "Brosche des Abschirmens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "force"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Brosche trägst, bist du gegen Energieschaden resistent und gegen Schaden durch den Zauber Magisches Geschoss immun."
  },
  {
    "id": "2014:brunnen-der-vielen-welten",
    "slug": "brunnen-der-vielen-welten",
    "source": "srd51",
    "edition": "2014",
    "name": "Brunnen der vielen Welten",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses feine, schwarze Tuch ist seidenweich und auf die Größe eines Taschentuchs zusammengefaltet. Ausgebreitet ist es ein kreisrundes Tuch mit einem Durchmesser von 1,8 Metern.\n\nDu kannst den Brunnen der vielen Welten als Aktion ausbreiten und auf einer festen Oberfläche platzieren, woraufhin er ein in beide Richtungen funktionierendes Portal zu einer anderen Welt oder Existenzebene erzeugt. Jedes Mal, wenn mit dem Gegenstand ein Portal geöffnet wird, entscheidet der SL, wohin es führt. Du kannst ein offenes Portal als Aktion schließen, indem du den Rand des Tuchs greifst und es zusammenfaltest. Nachdem ein Brunnen der vielen Welten ein Portal geöffnet hat, kann er erst in 1W8 Stunden wieder auf diese Weise verwendet werden."
  },
  {
    "id": "2014:brustplatte",
    "slug": "brustplatte",
    "source": "srd51",
    "edition": "2014",
    "name": "Brustplatte",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 400,
      "coin": "gp"
    },
    "weight": 10,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 14,
      "strength": null,
      "stealthDisadvantage": false
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Rüstung besteht aus einem maßgefertigten Brustpanzer aus Metall, der mit weichem Leder getragen wird. Arme und Beine des Trägers bleiben zwar relativ ungeschützt, doch diese Rüstung schützt die lebenswichtigen Organe des Trägers, ohne dessen Bewegungsfreiheit allzu sehr einzuschränken."
  },
  {
    "id": "2014:buch",
    "slug": "buch",
    "source": "srd51",
    "edition": "2014",
    "name": "Buch",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Buch kann Gedichte, historische Aufzeichnungen, Informationen zu einem bestimmten Themengebiet, Diagramme und Notizen zu gnomischen Erfindungen oder auch jegliche anderen Inhalte enthalten, die in Text- oder Bildform darstellbar sind. Ein Buch, das Zauber enthält, ist ein Zauberbuch (und wird weiter unten in diesem Abschnitt erläutert)."
  },
  {
    "id": "2014:daemonenruestung",
    "slug": "daemonenruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Dämonenrüstung",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "Ritterrüstung",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 32.5,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 18,
      "strength": 15,
      "stealthDisadvantage": true
    },
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "attackRoll",
              "against": "demons"
            },
            "mode": "disadvantage"
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "demons"
            },
            "mode": "disadvantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, erhältst du einen Bonus von +1 auf deine RK und kannst Abyssisch verstehen und sprechen. Außerdem wandeln die klauenbesetzten Panzerhandschuhe der Rüstung waffenlose Angriffe mit deinen Händen in magische Waffen um, die Hiebschaden verursachen. Dabei hast du einen Bonus von +1 auf Angriffs- und Schadenswürfe und einen 1W8 als Schadenswürfel.\n\n**Fluch:** Nachdem du diese verfluchte Rüstung angelegt hast, kannst du sie nur wieder ablegen, wenn du das Ziel des Zaubers Fluch brechen oder ähnlicher Magie wirst. Wenn du die Rüstung trägst, bist du bei Angriffswürfen gegen Dämonen und bei Rettungswürfen gegen ihre Zauber und Spezialfähigkeiten im Nachteil."
  },
  {
    "id": "2014:decke",
    "slug": "decke",
    "source": "srd51",
    "edition": "2014",
    "name": "Decke",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:diadem-des-versengens",
    "slug": "diadem-des-versengens",
    "source": "srd51",
    "edition": "2014",
    "name": "Diadem des Versengens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Sengender Strahl",
          "effect": {
            "kind": "spell",
            "spell": "Sengender Strahl",
            "attackBonus": 5
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Diadem trägst, kannst du damit als Aktion den Zauber Sengender Strahl wirken.\n\nWenn du die Angriffswürfe für den Zauber ausführst, ist dein Angriffsbonus +5. Das Diadem kann erst im nächsten Morgengrauen wieder auf diese Weise verwendet werden."
  },
  {
    "id": "2014:dieb-der-neun-leben",
    "slug": "dieb-der-neun-leben",
    "source": "srd51",
    "edition": "2014",
    "name": "Dieb der neun Leben",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "beliebiges Schwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": {
      "maximum": 9,
      "recharge": null,
      "start": {
        "dice": "1W8+1"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Lebensentzug",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +2 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst.\n\nDas Schwert hat 1W8+1 Ladungen. Wenn du einen kritischen Treffer gegen eine Kreatur landest, die weniger als 100 Trefferpunkte hat, muss die Kreatur einen SG-15-Konstitutionsrettungswurf bestehen, oder sie stirbt auf der Stelle, da das Schwert ihr ihre Lebensenergie entzieht (Konstrukte und Untote sind immun). Das Schwert verliert eine Ladung, wenn die Kreatur getötet wird. Wenn das Schwert keine Ladungen mehr hat, verliert es diese Eigenschaft."
  },
  {
    "id": "2014:diebeswerkzeug",
    "slug": "diebeswerkzeug",
    "source": "srd51",
    "edition": "2014",
    "name": "Diebeswerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Werkzeugsatz enthält eine kleine Feile, einen Satz Dietriche, einen kleinen Spiegel mit Metallgriff, eine schmale Schere und eine Zange. Wenn du im Umgang mit diesem Werkzeug geübt bist, kannst du deinen Übungsbonus zu allen Attributswürfen hinzuaddieren, die du ausführst, um Fallen zu entschärfen oder Schlösser zu öffnen."
  },
  {
    "id": "2014:dimensionsfesseln",
    "slug": "dimensionsfesseln",
    "source": "srd51",
    "edition": "2014",
    "name": "Dimensionsfesseln",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst diese Fesseln als Aktion einer kampfunfähigen Kreatur anlegen. Die Fesseln passen sich an kleine bis große Kreaturen an. Zusätzlich zu ihrer Funktion als normale Handschellen verhindern diese Fesseln, dass eine mit ihnen gefesselte Kreatur irgendeine Form von extradimensionaler Bewegung nutzen kann. Dazu gehören Teleportation und Reisen in eine andere Existenzebene. Sie hindern die Kreatur nicht daran, ein interdimensionales Portal zu durchqueren.\n\nDu und jede Kreatur, die du bestimmst, wenn du die Fesseln verwendest, könnt sie als Aktion abnehmen. Die gefesselte Kreatur kann alle 30 Tage einmal einen SG-30-Stärkewurf (Athletik) ausführen. Bei einem Erfolg befreit sich die Kreatur und zerstört die Fesseln."
  },
  {
    "id": "2014:diplomatenausruestung",
    "slug": "diplomatenausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Diplomatenausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 39,
      "coin": "gp"
    },
    "weight": 18,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "truhe",
        "quantity": 1
      },
      {
        "slug": "behaelter-karte-oder-schriftrolle",
        "quantity": 2
      },
      {
        "slug": "kleidung-fein",
        "quantity": 1
      },
      {
        "slug": "tinte-flasche-30-ml",
        "quantity": 1
      },
      {
        "slug": "lampe",
        "quantity": 1
      },
      {
        "slug": "oel-flasche",
        "quantity": 2
      },
      {
        "slug": "papier-ein-blatt",
        "quantity": 5
      },
      {
        "slug": "parfuem-phiole",
        "quantity": 1
      },
      {
        "slug": "siegelwachs",
        "quantity": 1
      },
      {
        "slug": "seife",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Truhe, zwei Behälter für Karten und Schriftrollen, ein Satz feiner Kleidung, eine Flasche mit Tinte, Tintenstift, eine Lampe, zwei Flaschen Öl, fünf Blatt Papier, eine Phiole mit Parfüm, Siegelwachs und Seife."
  },
  {
    "id": "2014:dolch",
    "slug": "dolch",
    "source": "srd51",
    "edition": "2014",
    "name": "Dolch",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W4",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "light",
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Finesse, leicht, Wurfwaffe (Reichweite 6/18)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Finesse:** Wenn du mit einer Waffe mit Finesse angreifst, hast du bei Angriffs- und Schadenswürfen die Wahl zwischen deinem Stärke- oder Geschicklichkeitsmodifikator. Du musst allerdings bei beiden Würfen denselben Modifikator verwenden.\n\n**Leicht:** Leichte Waffen sind klein und einfach zu handhaben, wodurch sie ideal für den Kampf mit zwei Waffen geeignet sind.\n\n**Wurfwaffe:** Du kannst Waffen mit dieser Eigenschaft werfen, um einen Fernkampfangriff auszuführen. Wenn die Waffe eine Nahkampfwaffe ist, verwendest du denselben Attributsmodifikator für diesen Angriffs- und Schadenswurf wie für einen Nahkampfangriff mit der Waffe. Wirfst du zum Beispiel ein Beil, verwendest du deine Stärke, und wenn du einen Dolch wirfst, kannst du entweder deine Stärke oder deine Geschicklichkeit verwenden, da der Dolch die Finesse-Eigenschaft hat."
  },
  {
    "id": "2014:dolch-des-gifts",
    "slug": "dolch-des-gifts",
    "source": "srd51",
    "edition": "2014",
    "name": "Dolch des Gifts",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Dolch",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 0.5,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W4",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "light",
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Finesse, leicht, Wurfwaffe (Reichweite 6/18)",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Vergiften",
          "effect": {
            "kind": "actions",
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
                  "rounds": 10
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst.\n\nDu kannst als Aktion ein dickflüssiges, schwarzes Gift auf der Klinge erscheinen lassen. Das Gift bleibt eine Minute lang wirksam, oder bis ein Angriff mit dieser Waffe eine Kreatur trifft. Diese Kreatur muss einen SG-15-Konstitutionsrettungswurf bestehen, oder sie erleidet 2W10 Giftschaden und ist eine Minute lang vergiftet. Der Dolch kann erst im nächsten Morgengrauen wieder auf diese Weise verwendet werden."
  },
  {
    "id": "2014:drachenschuppenpanzer",
    "slug": "drachenschuppenpanzer",
    "source": "srd51",
    "edition": "2014",
    "name": "Drachenschuppenpanzer",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "Schuppenpanzer",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 22.5,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 14,
      "strength": null,
      "stealthDisadvantage": true
    },
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "dragonBreath"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [
        {
          "name": "Drachen erspüren",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Blau",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "lightning"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Bronze",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "lightning"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Gold",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "fire"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Grün",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "poison"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Kupfer",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "acid"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Messing",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "fire"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Rot",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "fire"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Schwarz",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "acid"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Silber",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "cold"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Weiß",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "cold"
              }
            }
          ],
          "powers": []
        }
      ]
    },
    "description": "Ein Drachenschuppenpanzer besteht aus den Schuppen einer einzelnen Drachenart. In manchen Fällen sammeln Drachen ihre abgeworfenen Schuppen und schenken sie Humanoiden. In anderen Fällen häuten Jäger einen toten Drachen und machen seine Haut vorsichtig haltbar. Unabhängig von ihrer Herkunft sind Drachenschuppenpanzer extrem wertvoll.\n\nWenn du diese Rüstung trägst, erhältst du einen Bonus von +1 auf deine RK, du bist bei Rettungswürfen gegen die Furchterregende Präsenz und die Odemwaffen von Drachen im Vorteil und bist gegen eine Schadensart resistent. Welche Schadensart das ist, hängt von der Drachenart ab, von der die Schuppen stammen (siehe Tabelle).\n\nAußerdem kannst du dich als Aktion konzentrieren und auf magische Weise die Entfernung und Richtung des nächsten Drachen im Abstand von bis zu 48 Kilometern von dir erspüren, der mit der Art deiner Rüstung übereinstimmt. Diese besondere Aktion kann erst im nächsten Morgengrauen wiederverwendet werden.\n\n| Drache | Resistenz | Drache | Resistenz |\n| --- | --- | --- | --- |\n| Blau | Blitz | Messing | Feuer |\n| Bronze | Blitz | Rot | Feuer |\n| Gold | Feuer | Schwarz | Säure |\n| Grün | Gift | Silber | Kälte |\n| Kupfer | Säure | Weiß | Kälte |"
  },
  {
    "id": "2014:drachentoeter",
    "slug": "drachentoeter",
    "source": "srd51",
    "edition": "2014",
    "name": "Drachentöter",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebiges Schwert",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "3W6",
            "damageType": null,
            "when": "thisWeapon",
            "against": "dragons"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst.\n\nWenn du einen Drachen mit dieser Waffe triffst, erleidet der Drache zusätzlich 3W6 Schaden vom Typ der Waffe. Für diese Waffe zählen alle Kreaturen als Drache, die den Typ „Drache“ haben, auch Drachenschildkröten und Wyvern."
  },
  {
    "id": "2014:dreizack",
    "slug": "dreizack",
    "source": "srd51",
    "edition": "2014",
    "name": "Dreizack",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile",
        "thrown"
      ],
      "versatileDice": "1W8",
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Vielseitig (1W8), Wurfwaffe (Reichweite 6/18)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Diese Waffen können mit einer oder zwei Händen geführt werden. Der zweite Schadenswert in Klammern in der Beschreibung gilt, wenn die Waffe mit zwei Händen für einen Nahkampfangriff verwendet wird.\n\n**Wurfwaffe:** Du kannst Waffen mit dieser Eigenschaft werfen, um einen Fernkampfangriff auszuführen. Wenn die Waffe eine Nahkampfwaffe ist, verwendest du denselben Attributsmodifikator für diesen Angriffs- und Schadenswurf wie für einen Nahkampfangriff mit der Waffe. Wirfst du zum Beispiel ein Beil, verwendest du deine Stärke, und wenn du einen Dolch wirfst, kannst du entweder deine Stärke oder deine Geschicklichkeit verwenden, da der Dolch die Finesse-Eigenschaft hat."
  },
  {
    "id": "2014:dreizack-der-fischherrschaft",
    "slug": "dreizack-der-fischherrschaft",
    "source": "srd51",
    "edition": "2014",
    "name": "Dreizack der Fischherrschaft",
    "category": "weapon",
    "rarity": "uncommon",
    "variant": "Dreizack",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile",
        "thrown"
      ],
      "versatileDice": "1W8",
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Vielseitig (1W8), Wurfwaffe (Reichweite 6/18)",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Tier beherrschen",
          "effect": {
            "kind": "spell",
            "spell": "Tier beherrschen",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Dreizack ist eine magische Waffe. Er hat drei Ladungen. Wenn du ihn trägst, kannst du als Aktion eine Ladung verbrauchen, um den Zauber Tier beherrschen (Rettungswurf-SG 15) damit auf ein Tier zu wirken, das eine angeborene Schwimmbewegungsrate hat. Der Dreizack erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück."
  },
  {
    "id": "2014:druidischer-fokus-holzstab",
    "slug": "druidischer-fokus-holzstab",
    "source": "srd51",
    "edition": "2014",
    "name": "Druidischer Fokus (Holzstab)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein druidischer Fokus kann ein Mistel- oder Stechpalmenzweig, ein Zauberstab oder Zepter aus Eibenholz oder einem anderen speziellen Holz, ein ganz aus einem lebenden Baum gezogener Stab oder auch ein Totemobjekt sein, in das Federn, Fell, Knochen und Zähne von heiligen Tieren eingearbeitet sind. Ein Druide kann einen solchen Gegenstand als Zauberfokus verwenden."
  },
  {
    "id": "2014:druidischer-fokus-mistelzweig",
    "slug": "druidischer-fokus-mistelzweig",
    "source": "srd51",
    "edition": "2014",
    "name": "Druidischer Fokus (Mistelzweig)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein druidischer Fokus kann ein Mistel- oder Stechpalmenzweig, ein Zauberstab oder Zepter aus Eibenholz oder einem anderen speziellen Holz, ein ganz aus einem lebenden Baum gezogener Stab oder auch ein Totemobjekt sein, in das Federn, Fell, Knochen und Zähne von heiligen Tieren eingearbeitet sind. Ein Druide kann einen solchen Gegenstand als Zauberfokus verwenden."
  },
  {
    "id": "2014:druidischer-fokus-totem",
    "slug": "druidischer-fokus-totem",
    "source": "srd51",
    "edition": "2014",
    "name": "Druidischer Fokus (Totem)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein druidischer Fokus kann ein Mistel- oder Stechpalmenzweig, ein Zauberstab oder Zepter aus Eibenholz oder einem anderen speziellen Holz, ein ganz aus einem lebenden Baum gezogener Stab oder auch ein Totemobjekt sein, in das Federn, Fell, Knochen und Zähne von heiligen Tieren eingearbeitet sind. Ein Druide kann einen solchen Gegenstand als Zauberfokus verwenden."
  },
  {
    "id": "2014:druidischer-fokus-zauberstab-aus-eibe",
    "slug": "druidischer-fokus-zauberstab-aus-eibe",
    "source": "srd51",
    "edition": "2014",
    "name": "Druidischer Fokus (Zauberstab aus Eibe)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein druidischer Fokus kann ein Mistel- oder Stechpalmenzweig, ein Zauberstab oder Zepter aus Eibenholz oder einem anderen speziellen Holz, ein ganz aus einem lebenden Baum gezogener Stab oder auch ein Totemobjekt sein, in das Federn, Fell, Knochen und Zähne von heiligen Tieren eingearbeitet sind. Ein Druide kann einen solchen Gegenstand als Zauberfokus verwenden."
  },
  {
    "id": "2014:dudelsack",
    "slug": "dudelsack",
    "source": "srd51",
    "edition": "2014",
    "name": "Dudelsack",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 30,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die häufigsten Musikinstrument-Arten sind beispielhaft in der Tabelle angegeben. Wenn du im Umgang mit Musikinstrumenten geübt bist, kannst du deinen Übungsbonus zu Attributswürfen addieren, die du ausführst, um mit dem Instrument Musik zu machen. Ein Barde kann ein Musikinstrument als Zauberfokus verwenden. Jede Art von Musikinstrument erfordert eigene Übung."
  },
  {
    "id": "2014:edelstein-der-helligkeit",
    "slug": "edelstein-der-helligkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Edelstein der Helligkeit",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 50,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Strahl",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Kegel",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Prisma hat 50 Ladungen. Wenn du es hältst, kannst du als Aktion eins von drei Befehlswörtern aussprechen und den entsprechenden Effekt auslösen:\n\n- Mit dem ersten Befehlswort spendet der Edelstein im Radius von neun Metern helles Licht und im Radius von weiteren neun Metern dämmriges Licht. Dieser Effekt verbraucht keine Ladung.\n\nEr hält an, bis du eine Bonusaktion verwendest, um das Befehlswort nochmals auszusprechen oder bis du einen anderen Effekt des Edelsteins verwendest.\n\n- Das zweite Befehlswort verbraucht eine Ladung und schießt einen blendenden Lichtstrahl auf eine Kreatur im Abstand von bis zu 18 Metern von dir, die du sehen kannst. Die Kreatur muss einen SG-15-Konstitutionsrettungswurf bestehen, oder sie ist eine Minute lang blind. Die Kreatur kann den Rettungswurf am Ende jedes ihrer Züge wiederholen und den Effekt bei einem Erfolg beenden.\n- Das dritte Befehlswort verbraucht fünf Ladungen. Daraufhin geht ein blendender Lichtkegel von neun Metern vom Edelstein aus. Jede Kreatur in dem Kegel muss einen Rettungswurf ausführen, als wäre sie von dem Lichtstrahl getroffen worden, der durch das zweite Befehlswort erzeugt wird. Wenn alle Ladungen des Edelsteins verbraucht wurden, wird der Edelstein zu einem nichtmagischen Edelstein, der 50 GM wert ist."
  },
  {
    "id": "2014:edelstein-des-sehens",
    "slug": "edelstein-des-sehens",
    "source": "srd51",
    "edition": "2014",
    "name": "Edelstein des Sehens",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Hindurchsehen",
          "effect": {
            "kind": "actions",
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
                "changes": [
                  {
                    "kind": "sense",
                    "sense": "truesight",
                    "value": 36
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Edelstein hat drei Ladungen. Du kannst als Aktion das Befehlswort des Edelsteins aussprechen und eine Ladung verbrauchen. Die nächsten zehn Minuten lang hast du Wahrer Blick mit einer Reichweite von 36 Metern, wenn du durch den Edelstein schaust.\n\nDer Edelstein erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück."
  },
  {
    "id": "2014:effizienter-koecher",
    "slug": "effizienter-koecher",
    "source": "srd51",
    "edition": "2014",
    "name": "Effizienter Köcher",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 1,
    "weapon": null,
    "armor": null,
    "container": {
      "capacity": null,
      "weightless": true
    },
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Jedes der drei Fächer des Köchers ist mit einem extradimensionalen Raum verbunden. Dadurch kann der Köcher viele Gegenstände fassen, ohne jemals mehr als ein Kilogramm zu wiegen. Das kürzeste Fach fasst bis zu 60 Pfeile, Bolzen oder ähnliche Gegenstände. Ins mittlere Fach passen bis zu 18 Wurfspeere oder ähnliche Gegenstände. Das längste Fach bietet genug Platz für sechs lange Gegenstände wie Bögen, Kampfstäbe oder Speere.\n\nDu kannst einen Gegenstand aus dem Köcher ziehen, als wäre es ein normaler Köcher oder eine normale Scheide."
  },
  {
    "id": "2014:eimer",
    "slug": "eimer",
    "source": "srd51",
    "edition": "2014",
    "name": "Eimer",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "cp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:einbrecherausruestung",
    "slug": "einbrecherausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Einbrecherausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 16,
      "coin": "gp"
    },
    "weight": 23.75,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "rucksack",
        "quantity": 1
      },
      {
        "slug": "metallkuegelchen-beutel-mit-1-000-stueck",
        "quantity": 1
      },
      {
        "slug": "glocke",
        "quantity": 1
      },
      {
        "slug": "kerze",
        "quantity": 5
      },
      {
        "slug": "brechstange",
        "quantity": 1
      },
      {
        "slug": "hammer",
        "quantity": 1
      },
      {
        "slug": "kletterhaken",
        "quantity": 10
      },
      {
        "slug": "laterne-blendlaterne",
        "quantity": 1
      },
      {
        "slug": "oel-flasche",
        "quantity": 2
      },
      {
        "slug": "rationen-1-tag",
        "quantity": 5
      },
      {
        "slug": "zunderkaestchen",
        "quantity": 1
      },
      {
        "slug": "wasserschlauch",
        "quantity": 1
      },
      {
        "slug": "seil-hanf-15-meter",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Rucksack, ein Beutel mit 1.000 Metallkügelchen, drei Meter Schnur, eine Glocke, fünf Kerzen, eine Brechstange, ein Hammer, zehn Kletterhaken, eine Blendlaterne, zwei Flaschen Öl, fünf Tagesrationen, ein Zunderkästchen und ein Wasserschlauch. Am Rucksack hängt ein 15 Meter langes Hanfseil."
  },
  {
    "id": "2014:eisenbaender-des-bindens",
    "slug": "eisenbaender-des-bindens",
    "source": "srd51",
    "edition": "2014",
    "name": "Eisenbänder des Bindens",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese rostige Eisenkugel misst 7,5 Zentimeter im Durchmesser und wiegt 0,5 Kilogramm. Du kannst als Aktion das Befehlswort aussprechen und die Kugel auf eine höchstens riesige Kreatur werfen, die du im Abstand von bis zu 18 Metern von dir sehen kannst. Während die Kugel in der Luft ist, öffnet sie sich zu einem Gewirr aus Metallbändern.\n\nFühre einen Fernkampfangriff aus, bei dem der Angriffsbonus deinem Geschicklichkeitsmodifikator plus deinem Übungsbonus entspricht. Bei einem Treffer ist das Ziel festgesetzt, bis du das Befehlswort als Bonusaktion erneut aussprichst, um es freizulassen. Dies oder ein fehlgeschlagener Angriff führt dazu, dass die Bänder sich wieder zu einer Kugel zusammenziehen.\n\nEine Kreatur, auch die festgesetzte, kann als Aktion einen SG-20-Stärkewurf ausführen, um die Eisenbänder aufzusprengen. Bei einem Erfolg wird der Gegenstand zerstört und die festgesetzte Kreatur befreit. Anderenfalls scheitern alle weiteren Versuche der Kreatur in den nächsten 24 Stunden automatisch.\n\nNachdem die Bänder verwendet wurden, können sie erst im nächsten Morgengrauen wiederverwendet werden."
  },
  {
    "id": "2014:eisenstachel",
    "slug": "eisenstachel",
    "source": "srd51",
    "edition": "2014",
    "name": "Eisenstachel",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.25,
    "bundle": 10,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:eiserne-flasche",
    "slug": "eiserne-flasche",
    "source": "srd51",
    "edition": "2014",
    "name": "Eiserne Flasche",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Eisenflasche hat einen Messingstopfen.\n\nDu kannst als Aktion das Befehlswort der Flasche aussprechen und eine Kreatur im Abstand von bis zu 18 Metern von dir, die du sehen kannst, als Ziel bestimmen. Wenn das Ziel von einer anderen Existenzebene stammt als der, in der du dich befindest, muss es einen SG-17-Weisheitsrettungswurf bestehen, oder es wird in der Flasche gefangen. Wenn das Ziel bereits in der Flasche gefangen wurde, ist es bei dem Rettungswurf im Vorteil. Nachdem sie in der Flasche gefangen wurde, bleibt die Kreatur darin, bis sie wieder freigelassen wird. Die Flasche kann jeweils nur eine Kreatur gleichzeitig aufnehmen. Eine in der Flasche gefangene Kreatur muss nicht atmen, essen oder trinken und altert nicht.\n\nDu kannst als Aktion den Stopfen der Flasche entfernen und die Kreatur freilassen, die in der Flasche gefangen ist. Die Kreatur ist dir und deinen Verbündeten gegenüber eine Stunde lang freundlich gesinnt und gehorcht während dieser Zeit deinen Befehlen. Wenn du ihr keine Befehle gibst oder ihr einen Befehl erteilst, der sie wahrscheinlich töten würde, verteidigt sie sich, führt aber anderenfalls keine Aktionen aus. Am Ende der Wirkungsdauer verhält sich die Kreatur so, wie es ihrer normalen Veranlagung und Gesinnung entspricht.\n\nDer Zauber Identifizieren offenbart, dass eine Kreatur in der Flasche ist. Um welchen Kreaturentyp es sich handelt, ist nur durch Öffnen der Flasche zu erfahren. Eine gerade entdeckte Flasche kann bereits eine vom SL gewählte oder zufällig bestimmte Kreatur enthalten.\n\n| W100 | Inhalt |\n| --- | --- |\n| 1–50 | Leer |\n| 51–54 | Dämon (Typ 1) |\n| 55–58 | Dämon (Typ 2) |\n| 59–62 | Dämon (Typ 3) |\n| 63–64 | Dämon (Typ 4) |\n| 65 | Dämon (Typ 5) |\n| 66 | Dämon (Typ 6) |\n| 67 | Deva |\n| 68–69 | Dschinni |\n| 70–75 | Elementar (beliebig) |\n| 76–77 | Höherer Teufel |\n| 78–79 | Ifriti |\n| 80–83 | Nachtvettel |\n| 84–87 | Niederer Teufel |\n| 88 | Planetar |\n| 89–92 | Salamander |\n| 93 | Solar |\n| 94–96 | Sukkubus/Inkubus |\n| 97–99 | Unsichtbarer Pirscher |\n| 100 | Xorn |"
  },
  {
    "id": "2014:elementarer-edelstein",
    "slug": "elementarer-edelstein",
    "source": "srd51",
    "edition": "2014",
    "name": "Elementarer Edelstein",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Gelber Diamant",
          "passive": [],
          "powers": [
            {
              "name": "Zerbrechen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Erdelementar"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Roter Korund",
          "passive": [],
          "powers": [
            {
              "name": "Zerbrechen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Feuerelementar"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Blauer Saphir",
          "passive": [],
          "powers": [
            {
              "name": "Zerbrechen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Luftelementar"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Smaragd",
          "passive": [],
          "powers": [
            {
              "name": "Zerbrechen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Wasserelementar"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        }
      ]
    },
    "description": "Dieser Edelstein enthält ein Partikel Elementarenergie. Wenn du deine Aktion verwendest, um den Edelstein zu zerschmettern, wird ein Elementar beschworen, als hättest du den Zauber Elementar beschwören gewirkt. Die Magie des Edelsteins geht dadurch verloren. Die Art des Edelsteins bestimmt, was für ein Elementar durch den Zauber beschworen wird.\n\n| Edelstein | Beschworener Elementar |\n| --- | --- |\n| Gelber Diamant | Erdelementar |\n| Roter Korund | Feuerelementar |\n| Blauer Saphir | Luftelementar |\n| Smaragd | Wasserelementar |"
  },
  {
    "id": "2014:elfenruestung",
    "slug": "elfenruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Elfenrüstung",
    "category": "armor",
    "rarity": "rare",
    "variant": "Kettenhemd",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 10,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 13,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, erhältst du einen Bonus von +1 auf deine RK. Du giltst als im Umgang mit dieser Rüstung geübt, auch wenn du keine Übung im Umgang mit mittelschwerer Rüstung hast."
  },
  {
    "id": "2014:elfenumhang",
    "slug": "elfenumhang",
    "source": "srd51",
    "edition": "2014",
    "name": "Elfenumhang",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "rollMode",
              "scope": {
                "test": "abilityCheck",
                "skill": "stealth"
              },
              "mode": "advantage"
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Umhang mit aufgesetzter Kapuze trägst, sind Weisheitswürfe (Wahrnehmung), die erfolgen, um dich zu entdecken, im Nachteil.\n\nAußerdem du bei Geschicklichkeitswürfen (Heimlichkeit), um dich zu verstecken, im Vorteil, da der Umhang sich zur Tarnung and die Farbe der Umgebung anpasst. Das Auf- oder Absetzen der Kapuze erfordert eine Aktion."
  },
  {
    "id": "2014:entdeckerausruestung",
    "slug": "entdeckerausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Entdeckerausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 29.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "rucksack",
        "quantity": 1
      },
      {
        "slug": "schlafsack",
        "quantity": 1
      },
      {
        "slug": "reisegeschirr",
        "quantity": 1
      },
      {
        "slug": "zunderkaestchen",
        "quantity": 1
      },
      {
        "slug": "fackel",
        "quantity": 10
      },
      {
        "slug": "rationen-1-tag",
        "quantity": 10
      },
      {
        "slug": "wasserschlauch",
        "quantity": 1
      },
      {
        "slug": "seil-hanf-15-meter",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Rucksack, ein Schlafsack, Reisegeschirr, ein Zunderkästchen, zehn Fackeln, zehn Tagesrationen und einen Wasserschlauch. Am Rucksack hängt ein 15 Meter langes Hanfseil."
  },
  {
    "id": "2014:enterhaken",
    "slug": "enterhaken",
    "source": "srd51",
    "edition": "2014",
    "name": "Enterhaken",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:ewiger-leim",
    "slug": "ewiger-leim",
    "source": "srd51",
    "edition": "2014",
    "name": "Ewiger Leim",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese zähflüssige, weiße Masse kann zwei Gegenstände dauerhaft miteinander verkleben.\n\nDer Tiegel oder die Flasche zur Aufbewahrung des Leims muss im Inneren mit Öl der Glätte bestrichen sein. Wenn er gefunden wird, enthält der Behälter 1W6+1 mal 20 Milliliter Leim.\n\n20 Milliliter Leim reichen aus, um ein Quadrat mit 0,3 Metern Kantenlänge zu bedecken. Der Leim braucht eine Minute, um auszuhärten. Nach dem Aushärten kann die Klebeverbindung nur mit Universellem Lösungsmittel, Öl der Körperlosigkeit oder mit dem Zauber Wunsch gelöst werden."
  },
  {
    "id": "2014:fackel",
    "slug": "fackel",
    "source": "srd51",
    "edition": "2014",
    "name": "Fackel",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "cp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Fackel brennt eine Stunde lang. Sie spendet im Radius von sechs Metern helles Licht sowie im Radius von weiteren sechs Metern dämmriges Licht. Führst du einen Nahkampfangriff mit einer brennenden Fackel aus und triffst, verursacht sie 1 Feuerschaden."
  },
  {
    "id": "2014:faelscherausruestung",
    "slug": "faelscherausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Fälscherausrüstung",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 15,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser kleine Kasten enthält verschiedene Papier- und Pergamentsorten, Stifte und Tinten, Siegel und Siegelwachs, Blattgold und -silber und andere Materialien, die zum überzeugenden Fälschen von Dokumenten notwendig sind. Wenn du im Umgang mit dieser Ausrüstung geübt bist, kannst du deinen Übungsbonus zu allen Attributswürfen addieren, die du zum Fälschen eines Dokuments ausführst."
  },
  {
    "id": "2014:faltboot",
    "slug": "faltboot",
    "source": "srd51",
    "edition": "2014",
    "name": "Faltboot",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Gegenstand sieht zunächst aus wie eine 30 Zentimeter lange, 15 Zentimeter breite und 15 Zentimeter hohe Holzkiste. Sie wiegt zwei Kilogramm und schwimmt auf Wasser. Sie kann geöffnet werden, um Gegenstände darin zu verstauen. Dieser Gegenstand hat außerdem drei Befehlswörter. Du kannst als Aktion jeweils eins davon aussprechen.\n\nAuf ein Befehlswort hin entfaltet sich die Kiste zu einem drei Meter langen, 1,2 Meter breiten und 0,6 Meter tiefen Boot. Das Boot hat ein Paar Ruder, einen Anker, einen Mast und ein Lateinersegel. Bis zu vier mittelgroße Kreaturen haben bequem darin Platz.\n\nAuf das zweite Befehlswort hin entfaltet sich die Kiste zu einem 7,2 Meter langen, 2,4 Meter breiten und 1,8 Meter hohen Schiff. Das Schiff hat ein Deck, Rudersitze, fünf Paar Ruder, ein Steuerruder, einen Anker, eine Kabine an Deck und einen Mast mit einem quadratischen Segel. Fünfzehn mittelgroße Kreaturen haben bequem Platz darin.\n\nWenn die Kiste zu einem Gefährt wird, wiegt sie so viel wie ein normales Gefährt dieser Größe, und alles, was in der Kiste verstaut wurde, bleibt im Boot.\n\nWenn das dritte Befehlswort ausgesprochen wird, faltet sich das Faltboot wieder zu einer Kiste, sofern keine Kreaturen an Bord sind. Alle Gegenstände in dem Gefährt, die nicht in die Kiste passen, bleiben außerhalb der Kiste zurück. Alle Gegenstände in dem Gefährt, die in die Kiste passen, bleiben in der Kiste."
  },
  {
    "id": "2014:fass",
    "slug": "fass",
    "source": "srd51",
    "edition": "2014",
    "name": "Fass",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 35,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:federfigur",
    "slug": "federfigur",
    "source": "srd51",
    "edition": "2014",
    "name": "Federfigur",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser winzige Gegenstand sieht aus wie eine Feder. Es gibt verschiedene Federfiguren, die jeweils einen eigenen einmaligen Effekt haben. Der SL wählt die Art der Figur aus oder bestimmt sie zufällig.\n\n| W100 | Federfigur |\n| --- | --- |\n| 1–20 | Anker |\n| 21–45 | Baum |\n| 46–60 | Fächer |\n| 61–70 | Peitsche |\n| 71–85 | Schwanenboot |\n| 86–100 | Vogel |\n\n**Anker:** Du kannst als Aktion mit der Figur ein Boot oder ein Schiff berühren. Die nächsten 24 Stunden lang kann das Gefährt durch nichts und niemanden bewegt werden. Berührt die Figur das Gefährt erneut, endet der Effekt. Wenn der Effekt endet, verschwindet die Figur.\n\n**Baum:** Um diese Figur zu verwenden, musst du dich im Freien befinden. Du kannst als Aktion eine freie Stelle auf dem Boden mit ihr berühren.\n\nDie Figur verschwindet und an ihrer Stelle erscheint eine nichtmagische Eiche. Der Baum ist 18 Meter hoch. Sein Stamm hat einen Durchmesser von 1,5 Metern, und die Krone erreicht einen Durchmesser von sechs Metern.\n\n**Fächer:** Wenn du in einem Boot oder auf einem Schiff bist, kannst du die Figur als Aktion bis zu drei Meter in die Luft werfen. Die Figur verschwindet und an ihrer Stelle erscheint ein riesiger, wedelnder Fächer. Der Fächer schwebt und erzeugt einen Wind, der die Bewegungsrate des Schiffs für acht Stunden um acht Kilometer pro Stunde erhöht. Du kannst den Fächer als Aktion verschwinden lassen.\n\n**Peitsche:** Du kannst die Figur als Aktion an eine Stelle im Abstand von bis zu drei Metern von dir werfen. Die Figur verschwindet und an ihrer Stelle erscheint eine schwebende Peitsche. Du kannst dann als Bonusaktion einen Nahkampf-Zauberangriff gegen eine Kreatur im Abstand von bis zu drei Metern von der Peitsche ausführen. Dein Angriffsbonus ist +9. Bei einem Treffer erleidet das Ziel 1W6+5 Energieschaden.\n\nDu kannst die Peitsche als Bonusaktion in deinem Zug bis zu sechs Meter fliegen lassen und einen weiteren Angriff gegen eine Kreatur im Abstand von bis zu drei Metern von ihr ausführen. Die Peitsche verschwindet nach einer Stunde, wenn du eine Aktion verwendest, um sie verschwinden zu lassen oder wenn du kampfunfähig bist oder stirbst.\n\n**Schwanenboot:** Du kannst als Aktion ein Gewässer von mindestens 18 Metern Durchmesser mit der Figur berühren. Die Figur verschwindet und an ihrer Stelle erscheint ein 15 Meter langes und sechs Meter breites, schwanförmiges Boot. Das Boot bewegt sich von allein und hat eine Bewegungsrate von 9,6 Kilometern pro Stunde. Während du dich im Boot befindest, kannst du es als Aktion fahren oder um bis zu 90 Grad wenden zu lassen. Das Boot kann bis zu 32 höchstens mittelgroße Kreaturen tragen. Eine große Kreatur zählt als vier mittelgroße, eine riesige Kreatur zählt als neun Kreaturen. Das Boot existiert 24 Stunden lang und verschwindet dann. Du kannst das Boot als Aktion verschwinden lassen.\n\n**Vogel:** Du kannst die Figur als Aktion 1,5 Meter in die Luft werfen. Die Figur verschwindet und an ihrer Stelle erscheint ein riesiger, bunter Vogel. Der Vogel hat die Werte eines Rochs, aber er befolgt einfache Befehle von dir und kann nicht angreifen. Er kann bis zu 250 Kilogramm tragen, ohne dass sich seine Bewegungsrate im Flug (25,6 Kilometer pro Stunde für maximal 230,4 Kilometer pro Tag, unterbrochen von einer einstündigen Rast alle drei Stunden) vermindert. Bei halbierter Bewegungsrate kann er bis zu 500 Kilogramm tragen. Der Vogel verschwindet, wenn er seine maximale Entfernung für einen Tag geflogen ist oder wenn seine Trefferpunkte auf 0 sinken. Du kannst den Vogel als Aktion verschwinden lassen."
  },
  {
    "id": "2014:fellruestung",
    "slug": "fellruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Fellrüstung",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 6,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 12,
      "strength": null,
      "stealthDisadvantage": false
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese grobe Rüstung besteht aus dicken Fellen und Pelzen. Sie wird häufig von Barbarenstämmen, bösen Humanoiden und anderen Individuen getragen, denen die Werkzeuge und Materialien zur Herstellung besserer Rüstungen fehlen."
  },
  {
    "id": "2014:fernglas",
    "slug": "fernglas",
    "source": "srd51",
    "edition": "2014",
    "name": "Fernglas",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1000,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Durch ein Fernglas betrachtete Objekte erscheinen doppelt so groß."
  },
  {
    "id": "2014:fesselseil",
    "slug": "fesselseil",
    "source": "srd51",
    "edition": "2014",
    "name": "Fesselseil",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Seil ist neun Meter lang und wiegt 1,5 Kilogramm. Wenn du ein Ende des Seils festhältst und als Aktion das Befehlswort aussprichst, schießt das andere Ende hervor, um eine Kreatur zu verstricken, die du im Abstand von bis zu sechs Metern von dir sehen kannst. Das Ziel muss einen SG-15-Geschicklichkeitsrettungswurf bestehen, oder es wird festgesetzt.\n\nDu kannst die Kreatur wieder freilassen, indem du als Bonusaktion ein zweites Befehlswort aussprichst. Ein vom Seil festgesetztes Ziel kann eine Aktion verwenden, um einen SG-15-Stärke- oder Geschicklichkeitswurf auszuführen (das Ziel entscheidet).\n\nBei einem Erfolg ist die Kreatur nicht mehr vom Seil festgesetzt.\n\nDas Seil besitzt eine RK von 20 und 20 Trefferpunkte. Es erhält alle fünf Minuten 1 Trefferpunkt zurück, solange es noch mindestens 1 Trefferpunkt hat.\n\nWenn die Trefferpunkte des Seils auf 0 sinken, ist das Seil zerstört."
  },
  {
    "id": "2014:feuerschale-der-feuerelementar-herrschaft",
    "slug": "feuerschale-der-feuerelementar-herrschaft",
    "source": "srd51",
    "edition": "2014",
    "name": "Feuerschale der Feuerelementar-Herrschaft",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Herbeirufen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Feuerelementar"
                ],
                "count": 1,
                "exclusive": true
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn in dieser kupfernen Feuerschale ein Feuer brennt, kannst du als Aktion das Befehlswort für die Feuerschale aussprechen und einen Feuerelementar beschwören, als hättest du den Zauber Elementar beschwören gewirkt. Die Feuerschale kann erst im nächsten Morgengrauen wieder auf diese Weise verwendet werden.\n\nDie Feuerschale wiegt 2,5 Kilogramm."
  },
  {
    "id": "2014:figur-der-wundersamen-kraft",
    "slug": "figur-der-wundersamen-kraft",
    "source": "srd51",
    "edition": "2014",
    "name": "Figur der wundersamen Kraft",
    "category": "wondrous",
    "rarity": "varies",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Bronze-Greif",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Greif"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Ebenholz-Fliege",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": []
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Ziege des Reisens",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Reitpferd"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Ziege der Mühsal",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Riesenziege"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Ziege des Schreckens",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Riesenziege"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Goldene Löwen",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Löwe"
                    ],
                    "count": 2,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Marmor-Elefant",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Elefant"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Obsidianpferd",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Nachtmahr"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Onyx-Hund",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Dogge"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Serpentin-Eule",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Rieseneule"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Silber-Rabe",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Rabe"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            },
            {
              "name": "Tierbote",
              "effect": {
                "kind": "spell",
                "spell": "Tierbote"
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        }
      ]
    },
    "description": "Eine Figur der wundersamen Kraft ist eine Tierstatue, die klein genug ist, um in eine Tasche zu passen. Wenn du eine Aktion verwendest, um das Befehlswort auszusprechen und die Figur an eine Stelle im Abstand von bis zu 18 Metern von dir auf den Boden zu werfen, wird die Figur zu einer lebendigen Kreatur. Wenn die Stelle, an der die Kreatur erscheinen würde, von anderen Kreaturen oder Gegenständen besetzt ist oder wenn nicht genug Platz für die Kreatur ist, wird die Figur nicht zu einer Kreatur.\n\nDie Kreatur ist dir und deinen Verbündeten gegenüber freundlich gesinnt. Sie versteht deine Sprachen und gehorcht deinen gesprochenen Befehlen. Erteilst du keine Befehle, verteidigt die Kreatur sich, führt aber keine anderen Aktionen aus.\n\nDie Kreatur existiert für eine für jede Kreatur spezifische Wirkungsdauer. Am Ende der jeweiligen Dauer wird die Kreatur wieder zur Figur. Dies geschieht sofort, wenn ihre Trefferpunkte auf 0 sinken oder du eine Aktion verwendest, um das Befehlswort erneut zu sprechen, während du sie berührst. Ist die Kreatur wieder eine Figur, kann diese Eigenschaft von ihr erst nach der Dauer, die in ihrer Beschreibung genannt ist, wiederverwendet werden.\n\n**Bronze-Greif (selten):** Dies ist die Bronzestatue eines wilden Greifs. Sie kann bis zu sechs Stunden lang zu einem Greif werden. Nachdem sie verwendet wurde, kann sie erst nach fünf Tagen wiederverwendet werden.\n\n**Ebenholz-Fliege (selten):** Diese kleine Statue aus Ebenholz hat die Form einer Pferdebremse. Sie kann bis zu zwölf Stunden lang zu einer Riesenfliege werden und als Reittier verwendet werden. Nachdem sie verwendet wurde, kann sie erst nach zwei Tagen wiederverwendet werden.\n\n**Riesenfliege**\n\nGroßes Tier, gesinnungslos\n\nRüstungsklasse 11 Trefferpunkte 19 (3W10+3) Bewegungsrate 9 m, Fliegen 18 m\n\nSTR GES KON INT WEI CHA 14 (+2) 13 (+1) 13 (+1) 2 (−4) 10 (+0) 3 (−4)\n\nSinne Dunkelsicht 18 m, Passive Wahrnehmung 10 Sprachen −\n\n---\n\n**Elfenbein-Ziegen (selten):** Diese kleinen Ziegenstatuen aus Elfenbein werden immer zu dritt erschaffen. Jede Ziege sieht einzigartig aus und hat eine spezielle Eigenschaft. Die Eigenschaften sind:\n\n- Die Ziege des Reisens kann eine große Ziege mit denselben Werten wie ein Reitpferd werden.\n\nSie hat 24 Ladungen, und jede angefangene Stunde in Tiergestalt kostet eine Ladung. Solange sie Ladungen hat, kannst du sie so oft verwenden, wie du willst. Wenn sie keine Ladungen mehr hat, verwandelt sie sich wieder in eine Figur und kann erst nach sieben Tagen wiederverwendet werden. Sie hat dann wieder alle Ladungen zurückerhalten.\n\n- Die Ziege der Mühsal wird bis zu drei Stunden lang zu einer Riesenziege. Nachdem sie verwendet wurde, kann sie erst nach 30 Tagen wiederverwendet werden.\n- Die Ziege des Schreckens wird bis zu drei Stunden lang zu einer Riesenziege. Die Ziege kann nicht angreifen, aber du kannst ihre Hörner abnehmen und als Waffen verwenden. Ein Horn wird zu einer Lanze +1 und das andere zu einem Langschwert +2. Du musst eine Aktion verwenden, um ein Horn abzunehmen, und die Waffen verschwinden und werden wieder zu Hörnern, wenn die Ziege wieder zu einer Figur wird. Außerdem verströmt die Ziege im Radius von neun Metern eine Aura des Schreckens, wenn du sie reitest. Eine feindlich gesinnte Kreatur, die ihren Zug innerhalb der Aura beginnt, muss einen SG-15-Weisheitsrettungswurf bestehen, oder sie ist eine Minute lang − oder bis die Ziege wieder zu einer Figur wird − durch die Ziege verängstigt. Eine verängstigte Kreatur kann den Rettungswurf am Ende jedes ihrer Züge wiederholen und den Effekt bei einem Erfolg beenden. Nachdem der Rettungswurf gegen den Effekt bestanden wurde, ist eine Kreatur die nächsten 24 Stunden gegen die Aura der Ziege immun. Nachdem die Figur verwendet wurde, kann sie erst nach 15 Tagen wiederverwendet werden.\n\n**Goldene Löwen (selten):** Diese kleinen Goldstatuen zweier Löwen werden immer als Paar erschaffen. Du kannst die Figuren einzeln oder beide gleichzeitig verwenden. Jede kann bis zu einer Stunde lang zu einem Löwen werden. Nachdem ein Löwe verwendet wurde, kann er erst nach sieben Tagen wiederverwendet werden.\n\n**Marmor-Elefant (selten):** Diese Marmorstatuette ist etwa zehn Zentimeter hoch und lang. Sie kann bis zu 24 Stunden lang zu einem Elefanten werden. Nachdem sie verwendet wurde, kann sie erst nach sieben Tagen wiederverwendet werden.\n\n**Obsidianpferd (sehr selten):** Dieses polierte Obsidianpferd kann bis zu 24 Stunden lang zu einem Nachtmahr werden. Der Nachtmahr kämpft nur, um sich selbst zu verteidigen. Nachdem sie verwendet wurde, kann sie erst nach fünf Tagen wiederverwendet werden.\n\nWenn deine Gesinnung gut ist, besteht bei jeder Verwendung der Figur eine zehnprozentige Wahrscheinlichkeit, dass sie deine Befehle ignoriert − einschließlich des Befehls, sich wieder in eine Figur zu verwandeln. Wenn du auf den Nachtmahr aufsitzt, während er deine Befehle ignoriert, werdet du und der Nachtmahr sofort an einen zufälligen Ort auf der Ebene Hades transportiert, wo der Nachtmahr sich wieder in eine Figur verwandelt.\n\n**Onyx-Hund (selten):** Diese Onyxstatue eines Hundes kann bis zu sechs Stunden lang zu einer Dogge werden. Die Dogge hat einen Intelligenzwert von 8 und kann die Gemeinsprache sprechen. Sie hat außerdem Dunkelsicht mit einer Reichweite von bis zu 18 Metern und kann unsichtbare Kreaturen und Objekte innerhalb dieser Reichweite sehen.\n\nNachdem sie verwendet wurde, kann sie erst nach sieben Tagen wiederverwendet werden.\n\n**Serpentin-Eule (selten):** Diese Serpentinstatue einer Eule kann bis zu acht Stunden lang zu einer Rieseneule werden. Nachdem sie verwendet wurde, kann sie erst nach zwei Tagen wiederverwendet werden. Solange du dich auf derselben Existenzebene wie sie befindest, kann die Eule auf unbegrenzte Reichweite telepathisch mit dir kommunizieren.\n\n**Silber-Rabe (ungewöhnlich):** Diese Silberstatue eines Raben kann bis zu zwölf Stunden lang zu einem Raben werden. Nachdem sie verwendet wurde, kann sie erst nach zwei Tagen wiederverwendet werden. Während sie in Rabengestalt ist, erlaubt dir die Figur, den Zauber Tierbote beliebig oft auf sie zu wirken."
  },
  {
    "id": "2014:flammenzunge",
    "slug": "flammenzunge",
    "source": "srd51",
    "edition": "2014",
    "name": "Flammenzunge",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebiges Schwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "weaponDamageDice",
              "dice": "2W6",
              "damageType": "fire",
              "when": "thisWeapon"
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst als Bonusaktion das Befehlswort dieses magischen Schwerts aussprechen. Daraufhin brechen Flammen aus der Klinge hervor. Die Flammen spenden im Radius von zwölf Metern helles Licht und im Radius von weiteren zwölf Metern dämmriges Licht. Solange das Schwert brennt, verursacht es bei allen Zielen, die es trifft, zusätzlich 2W6 Feuerschaden. Die Flammen halten an, bis du eine Bonusaktion verwendest, um das Befehlswort nochmals auszusprechen oder bis du das Schwert fallen lässt oder wegsteckst."
  },
  {
    "id": "2014:flasche-glas",
    "slug": "flasche-glas",
    "source": "srd51",
    "edition": "2014",
    "name": "Flasche (Glas)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:flasche-oder-krug",
    "slug": "flasche-oder-krug",
    "source": "srd51",
    "edition": "2014",
    "name": "Flasche oder Krug",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "cp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:flaschenzug",
    "slug": "flaschenzug",
    "source": "srd51",
    "edition": "2014",
    "name": "Flaschenzug",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Flaschenzug besteht aus mehreren Rollen, die mit einem Seil miteinander verbunden sind. An einem Ende des Seils befindet sich ein Haken. Ein Flaschenzug ermöglicht es dir, viermal schwerere Lasten zu heben, als du es ohne Flaschenzug könntest."
  },
  {
    "id": "2014:flegel",
    "slug": "flegel",
    "source": "srd51",
    "edition": "2014",
    "name": "Flegel",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:fliegender-teppich",
    "slug": "fliegender-teppich",
    "source": "srd51",
    "edition": "2014",
    "name": "Fliegender Teppich",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst als Aktion das Befehlswort des Teppichs aussprechen, um den Teppich zum Schweben und Fliegen zu bringen. Er folgt deinen gesprochenen Anweisungen, solange du dich im Abstand von bis zu neun Metern befindest.\n\nEs gibt vier verschiedene Größen des Fliegenden Teppichs. Der SL wählt die Größe des jeweiligen Teppichs aus oder bestimmt sie zufällig.\n\n| W100 | Größe | Traglast | Flugbewegungsrate |\n| --- | --- | --- | --- |\n| 1–20 | 0,9 m × 1,5 m | 100 kg | 24 m |\n| 21–55 | 1,2 m × 1,8 m | 200 kg | 18 m |\n| 56–80 | 1,5 m × 2,1 m | 300 kg | 12 m |\n| 81–100 | 1,8 m × 2,7 m | 400 kg | 9 m |\n\nEin Teppich kann das Doppelte der in der Tabelle angegebenen Traglast tragen, fliegt jedoch bei mehr als der angegebenen Traglast mit der halben Bewegungsrate."
  },
  {
    "id": "2014:floete",
    "slug": "floete",
    "source": "srd51",
    "edition": "2014",
    "name": "Flöte",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die häufigsten Musikinstrument-Arten sind beispielhaft in der Tabelle angegeben. Wenn du im Umgang mit Musikinstrumenten geübt bist, kannst du deinen Übungsbonus zu Attributswürfen addieren, die du ausführst, um mit dem Instrument Musik zu machen. Ein Barde kann ein Musikinstrument als Zauberfokus verwenden. Jede Art von Musikinstrument erfordert eigene Übung."
  },
  {
    "id": "2014:floete-des-rattenfaengers",
    "slug": "floete-des-rattenfaengers",
    "source": "srd51",
    "edition": "2014",
    "name": "Flöte des Rattenfängers",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Rattenschwarm rufen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "chosenCharges",
            "min": 1,
            "max": 3
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du musst im Umgang mit Blasinstrumenten geübt sein, um diese Flöte zu verwenden. Solange du auf die Flöte eingestimmt bist, verhalten sich normale Ratten und Riesenratten dir gegenüber gleichgültig und greifen dich nicht an − es sei denn, du bedrohst sie oder fügst ihnen Schaden zu.\n\nDie Flöte hat drei Ladungen. Wenn du die Flöte als Aktion spielst, kannst du eine Bonusaktion verwenden, um eine bis drei Ladungen zu verbrauchen. Mit jeder verbrauchten Ladung rufst du einen Rattenschwarm herbei, sofern sich im Abstand von bis zu 800 Metern genug Ratten befinden, die du herbeirufen kannst (dies wird vom SL festgelegt). Wenn nicht genug Ratten für einen Schwarm vorhanden sind, ist die Ladung verloren. Herbeigerufene Schwärme bewegen sich so direkt wie möglich auf die Musik zu, sind jedoch ansonsten nicht unter deiner Kontrolle. Die Flöte erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück.\n\nWenn ein Rattenschwarm, der nicht von einer anderen Kreatur kontrolliert wird, sich dir im Abstand von bis zu neun Metern oder weniger nähert, während du die Flöte spielst, kannst du einen vergleichenden Charismawurf gegen den Weisheitswurf des Schwarms ausführen. Wenn du den Vergleich verlierst, verhält sich der Schwarm normal und kann für die nächsten 24 Stunden nicht von der Musik der Flöte beeinflusst werden. Gewinnst du den Vergleich, wird der Schwarm von der Musik der Flöte beeinflusst. Er verhält sich dir und deinen Verbündeten gegenüber freundlich, solange du die Flöte in jeder Runde als Aktion spielst. Ein freundlicher Schwarm gehorcht deinen Befehlen. Wenn du einem freundlichen Schwarm keine Befehle erteilst, verteidigt er sich, führt aber keine anderen Aktionen aus.\n\nWenn ein freundlicher Schwarm zu Beginn seines Zugs die Flötenmusik nicht hören kann, endet deine Kontrolle über den Schwarm. Er verhält sich dann normal und kann für die nächsten 24 Stunden nicht von der Musik der Flöte beeinflusst werden."
  },
  {
    "id": "2014:floete-des-unheimlichen",
    "slug": "floete-des-unheimlichen",
    "source": "srd51",
    "edition": "2014",
    "name": "Flöte des Unheimlichen",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Unheimliche Melodie",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du musst im Umgang mit Blasinstrumenten geübt sein, um diese Flöte zu verwenden. Sie hat drei Ladungen. Du kannst sie als Aktion spielen und eine Ladung verbrauchen, um eine unheimliche, bezaubernde Melodie zu spielen. Jede Kreatur im Abstand von bis zu neun Metern von dir, die dich spielen hört, muss einen SG-15-Weisheitsrettungswurf bestehen, oder sie ist eine Minute lang von dir verängstigt. Wenn du dies möchtest, bestehen alle Kreaturen in dem Bereich, die dir gegenüber nicht feindlich sind, automatisch den Rettungswurf. Wenn der Rettungswurf einer Kreatur scheitert, kann sie den Rettungswurf am Ende jedes ihrer Züge wiederholen und den Effekt bei einem Erfolg beenden. Wenn der eine Kreatur ihren Rettungswurf besteht, ist sie 24 Stunden lang gegen den Effekt der Flöte immun. Die Flöte erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück."
  },
  {
    "id": "2014:flotte-festung",
    "slug": "flotte-festung",
    "source": "srd51",
    "edition": "2014",
    "name": "Flotte Festung",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst diesen Würfel mit einer Kantenlänge von 2,5 Zentimetern als Aktion auf den Boden legen und sein Befehlswort aussprechen. Der Würfel wächst rasant zu einer Festung heran, die bestehen bleibt, bis du eine Aktion verwendest, um das Befehlswort auszusprechen, das sie verschwinden lässt. Dies funktioniert nur, wenn die Festung leer ist.\n\nDie Festung ist ein Turm mit einer quadratischen Grundfläche von sechs Metern Breite. Sie ist neun Meter hoch, hat Schießscharten in alle Richtungen und einen Zinnenwall auf dem Dach.\n\nIm Inneren ist sie in zwei Ebenen geteilt, die über eine Leiter an einer Wand miteinander verbunden sind. Die Leiter endet an einer Falltür zum Dach.\n\nWenn sie aktiviert wird, hat die Festung eine kleine Tür auf der dir zugewandten Seite. Die Tür öffnet sich nur auf deinen Befehl hin. Du musst eine Bonusaktion verwenden, um den Befehl auszusprechen. Die Tür ist gegen den Zauber Klopfen und ähnliche Magie (beispielsweise die der Glocke des Öffnens) immun.\n\nJede Kreatur, die sich in dem Bereich befindet, in dem die Festung erscheint, muss einen SG-15-Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet sie 10W10 Wuchtschaden, anderenfalls die Hälfte. In beiden Fällen wird die Kreatur an eine freie Stelle außerhalb, aber direkt neben der Festung verschoben. Gegenstände in dem Bereich, die nicht getragen oder gehalten werden, erleiden diesen Schaden automatisch und werden automatisch verschoben.\n\nDer Turm besteht aus Adamant, und seine Magie verhindert, dass er umgestoßen wird. Dach, Tür und Wände haben jeweils 100 Trefferpunkte, sind gegen Schaden von nichtmagischen Waffen außer Belagerungswaffen immun und gegen allen anderen Schaden resistent. Nur der Zauber Wunsch kann die Festung reparieren (diese Verwendung des Zaubers gilt als Replikat eines Zaubers des maximal 8. Grades). Jedes Wirken von Wunsch lässt das Dach, die Tür oder eine Wand 50 Trefferpunkte zurückerhalten."
  },
  {
    "id": "2014:flugbesen",
    "slug": "flugbesen",
    "source": "srd51",
    "edition": "2014",
    "name": "Flugbesen",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "movement",
              "mode": "fly",
              "value": 15
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser hölzerne Besen wiegt 1,5 Kilogramm und ist als normaler Besen verwendbar, bis du dich über den Besenstiel stellst und sein Befehlswort aussprichst. Dann schwebt er unter dir und du kannst mit ihm durch die Luft fliegen. Die Flugbewegungsrate des Besens beträgt 15 Meter. Er kann bis zu 200 Kilogramm tragen. Allerdings sinkt seine Flugbewegungsrate auf neun Meter, wenn er mehr als 100 Kilogramm trägt. Der Besen hört auf zu schweben, wenn du landest.\n\nDu kannst den Besen ohne Passagier zu einem Ziel im Abstand von bis zu 1,6 Kilometern von dir schicken, wenn du sein Befehlswort aussprichst, den Ort nennst und du mit dem Ort vertraut bist. Der Besen kehrt zu dir zurück, wenn du ein anderes Befehlswort aussprichst, sofern er immer noch maximal 1,6 Kilometer von dir entfernt ist."
  },
  {
    "id": "2014:frassbeutel",
    "slug": "frassbeutel",
    "source": "srd51",
    "edition": "2014",
    "name": "Fraßbeutel",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Beutel sieht auf den ersten Blick wie ein Nimmervoller Beutel aus. Stattdessen ist er aber das Maul einer gigantischen extradimensionalen Kreatur. Das Umstülpen des Beutels schließt das Maul.\n\nDie zum Beutel gehörige extradimensionale Kreatur kann wittern, was in den Beutel gelegt wird. Tierisches oder pflanzliches Material, das vollständig in den Beutel gelegt wird, wird verschlungen und ist für immer verloren. Wenn eine lebendige Kreatur teilweise in den Beutel gelangt, etwa, weil jemand in den Beutel greift, wird sie mit 50-prozentiger Wahrscheinlichkeit in den Beutel gezogen. Eine Kreatur im Inneren des Beutels kann als Aktion versuchen, mit einem erfolgreichen SG-15-Stärkewurf zu entkommen. Eine andere Kreatur kann als Aktion in den Beutel greifen und versuchen, eine Kreatur im Inneren herauszuziehen. Dies gelingt mit einem erfolgreichen SG-20-Stärkewurf (und nur, sofern die Kreatur, die in den Beutel greift, nicht vorher in den Beutel gezogen wird). Jede Kreatur, die ihren Zug im Inneren des Beutels beginnt, wird verschlungen und ihr Körper zerstört.\n\nIm Beutel können bis zu 28 Liter unbelebte Gegenstände aufbewahrt werden. Allerdings verschluckt der Beutel einmal am Tag alle Gegenstände in seinem Inneren und spuckt sie in einer anderen Existenzebene wieder aus. Der SL bestimmt den Zeitpunkt und die Ebene.\n\nWenn er durchbohrt oder zerrissen wird, zerstört dies den Beutel, und alles, was sich darin befindet, wird an einen zufälligen Ort auf der Astralebene transportiert."
  },
  {
    "id": "2014:frostbrand",
    "slug": "frostbrand",
    "source": "srd51",
    "edition": "2014",
    "name": "Frostbrand",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "beliebiges Schwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "1W6",
            "damageType": "cold",
            "when": "thisWeapon"
          }
        },
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "fire"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du bei einem Angriff mit diesem magischen Schwert triffst, erleidet das Ziel zusätzlich 1W6 Kälteschaden. Solange du das Schwert hältst, bist du außerdem gegen Feuerschaden resistent.\n\nBei eisigen Temperaturen spendet die Klinge im Radius von drei Metern helles Licht und im Radius von weiteren drei Metern dämmriges Licht.\n\nWenn du diese Waffe ziehst, kannst du alle nichtmagischen Flammen im Abstand von bis zu neun Metern von dir löschen. Diese Eigenschaft kann höchstens einmal pro Stunde verwendet werden."
  },
  {
    "id": "2014:gambe",
    "slug": "gambe",
    "source": "srd51",
    "edition": "2014",
    "name": "Gambe",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 30,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die häufigsten Musikinstrument-Arten sind beispielhaft in der Tabelle angegeben. Wenn du im Umgang mit Musikinstrumenten geübt bist, kannst du deinen Übungsbonus zu Attributswürfen addieren, die du ausführst, um mit dem Instrument Musik zu machen. Ein Barde kann ein Musikinstrument als Zauberfokus verwenden. Jede Art von Musikinstrument erfordert eigene Übung."
  },
  {
    "id": "2014:gefluegelte-stiefel",
    "slug": "gefluegelte-stiefel",
    "source": "srd51",
    "edition": "2014",
    "name": "Geflügelte Stiefel",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "movement",
              "mode": "fly",
              "value": "walking"
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Stiefel trägst, hast du eine Flugbewegungsrate, die deiner Schrittbewegungsrate entspricht. Du kannst die Stiefel verwenden, um bis zu vier Stunden lang zu fliegen. Die Wirkungsdauer kann auf einmal oder in kürzeren Flügen von jeweils mindestens einer Minute verbraucht werden. Wenn du fliegst, wenn die Wirkungsdauer abläuft, sinkst du um neun Meter pro Runde, bis du landest.\n\nDie Stiefel erhalten alle zwölf Stunden, in denen sie nicht verwendet werden, zwei Stunden Flugzeit zurück."
  },
  {
    "id": "2014:gegengift-phiole",
    "slug": "gegengift-phiole",
    "source": "srd51",
    "edition": "2014",
    "name": "Gegengift (Phiole)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
                    "kind": "rollMode",
                    "scope": {
                      "test": "savingThrow",
                      "against": "poison"
                    },
                    "mode": "advantage"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn eine Kreatur die Flüssigkeit aus dieser Phiole trinkt, ist sie eine Stunde lang bei Rettungswürfen gegen Gift im Vorteil. Untote und Konstrukte können diesen Vorteil nicht erhalten."
  },
  {
    "id": "2014:gelehrtenausruestung",
    "slug": "gelehrtenausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Gelehrtenausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 40,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "rucksack",
        "quantity": 1
      },
      {
        "slug": "buch",
        "quantity": 1
      },
      {
        "slug": "tinte-flasche-30-ml",
        "quantity": 1
      },
      {
        "slug": "pergament-ein-blatt",
        "quantity": 10
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Rucksack, ein Buch mit Überlieferungen, eine Flasche mit Tinte, ein Tintenstift, zehn Blätter Pergament, ein kleiner Beutel mit Sand und ein kleines Messer."
  },
  {
    "id": "2014:gepolsterte-ruestung",
    "slug": "gepolsterte-ruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Gepolsterte Rüstung",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 4,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "light",
      "armorClass": 11,
      "strength": null,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Gepolsterte Rüstungen bestehen aus gesteppten Stoff- und Wattelagen."
  },
  {
    "id": "2014:geschosse-1",
    "slug": "geschosse-1",
    "source": "srd51",
    "edition": "2014",
    "name": "Geschosse, +1",
    "category": "weapon",
    "rarity": "uncommon",
    "variant": "beliebige Geschosse",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus auf alle Angriffs- und Schadenswürfe, die du mit diesen magischen Geschossen ausführst. Der Bonus wird von der Seltenheit der Geschosse bestimmt. Sobald sie ein Ziel treffen, sind die Geschosse nicht mehr magisch."
  },
  {
    "id": "2014:geschosse-2",
    "slug": "geschosse-2",
    "source": "srd51",
    "edition": "2014",
    "name": "Geschosse, +2",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebige Geschosse",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus auf alle Angriffs- und Schadenswürfe, die du mit diesen magischen Geschossen ausführst. Der Bonus wird von der Seltenheit der Geschosse bestimmt. Sobald sie ein Ziel treffen, sind die Geschosse nicht mehr magisch."
  },
  {
    "id": "2014:geschosse-3",
    "slug": "geschosse-3",
    "source": "srd51",
    "edition": "2014",
    "name": "Geschosse, +3",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "beliebige Geschosse",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus auf alle Angriffs- und Schadenswürfe, die du mit diesen magischen Geschossen ausführst. Der Bonus wird von der Seltenheit der Geschosse bestimmt. Sobald sie ein Ziel treffen, sind die Geschosse nicht mehr magisch."
  },
  {
    "id": "2014:gewoelbeforscherausruestung",
    "slug": "gewoelbeforscherausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Gewölbeforscherausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 12,
      "coin": "gp"
    },
    "weight": 30.75,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "rucksack",
        "quantity": 1
      },
      {
        "slug": "brechstange",
        "quantity": 1
      },
      {
        "slug": "hammer",
        "quantity": 1
      },
      {
        "slug": "kletterhaken",
        "quantity": 10
      },
      {
        "slug": "fackel",
        "quantity": 10
      },
      {
        "slug": "zunderkaestchen",
        "quantity": 1
      },
      {
        "slug": "rationen-1-tag",
        "quantity": 10
      },
      {
        "slug": "wasserschlauch",
        "quantity": 1
      },
      {
        "slug": "seil-hanf-15-meter",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Rucksack, eine Brechstange, ein Hammer, zehn Kletterhaken, zehn Fackeln, ein Zunderkästchen, zehn Tagesrationen und ein Wasserschlauch. Am Rucksack hängt ein 15 Meter langes Hanfseil."
  },
  {
    "id": "2014:gift-einfach-phiole",
    "slug": "gift-einfach-phiole",
    "source": "srd51",
    "edition": "2014",
    "name": "Gift (einfach, Phiole)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 100,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Auftragen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst das Gift in dieser Phiole verwenden, um eine Hieb- oder Stichwaffe oder bis zu drei einzelne Geschosse zu bestreichen.\n\nDas Auftragen des Gifts erfordert eine Aktion.\n\nEine Kreatur, die von der vergifteten Waffe oder dem vergifteten Geschoss getroffen wird, muss einen SG-10-Konstitutionsrettungswurf bestehen, oder sie erleidet 1W4 Giftschaden. Nach dem Auftragen ist das Gift eine Minute lang wirksam, dann trocknet es ein."
  },
  {
    "id": "2014:giftpaket",
    "slug": "giftpaket",
    "source": "srd51",
    "edition": "2014",
    "name": "Giftpaket",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Das Giftpaket besteht aus Phiolen, Chemikalien und anderen Ausrüstungsgegenständen, die zur Herstellung von Giften benötigt werden.\n\nWenn du im Umgang mit dieser Ausrüstung geübt bist, kannst du deinen Übungsbonus zu allen Attributswürfen addieren, die du zum Herstellen oder Verwenden von Giften ausführst."
  },
  {
    "id": "2014:glasblaeserwerkzeuge",
    "slug": "glasblaeserwerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Glasbläserwerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 30,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:glefe",
    "slug": "glefe",
    "source": "srd51",
    "edition": "2014",
    "name": "Glefe",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 20,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W10",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "reach",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, weitreichend, zweihändig",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Kleine Kreaturen sind bei Angriffswürfen mit schweren Waffen im Nachteil. Der Grund ist, dass die Größe und Masse der Waffen ihren effektiven Einsatz erschweren.\n\n**Weitreichend:** Mit dieser Waffe steigt die normale Angriffsreichweite um zusätzliche 1,5 Meter. Dies gilt auch für Gelegenheitsangriffe.\n\n**Zweihändig:** Diese Waffen müssen mit zwei Händen geführt werden."
  },
  {
    "id": "2014:glocke",
    "slug": "glocke",
    "source": "srd51",
    "edition": "2014",
    "name": "Glocke",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:glocke-des-oeffnens",
    "slug": "glocke-des-oeffnens",
    "source": "srd51",
    "edition": "2014",
    "name": "Glocke des Öffnens",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Öffnen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses hohle Metallrohr ist etwa 30 Zentimeter lang und wiegt 0,5 Kilogramm. Du kannst es als Aktion auf einen Gegenstand im Abstand von bis zu 36 Metern von dir richten, der geöffnet werden kann (zum Beispiel eine Tür, einen Deckel oder ein Schloss), und die Glocke schlagen. Die Glocke erzeugt einen hellen Klang, und das Schloss oder der Riegel des Gegenstands öffnet sich, es sei denn, der Klang kann den Gegenstand nicht erreichen. Wenn keine Schlösser oder Riegel mehr verschlossen sind, öffnet sich der Gegenstand selbst.\n\nDie Glocke kann zehnmal verwendet werden. Nach dem zehnten Mal springt sie und wird unbrauchbar."
  },
  {
    "id": "2014:gluecksklinge",
    "slug": "gluecksklinge",
    "source": "srd51",
    "edition": "2014",
    "name": "Glücksklinge",
    "category": "weapon",
    "rarity": "legendary",
    "variant": "beliebiges Schwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": null,
      "start": {
        "dice": "1W4-1"
      }
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "savingThrow"
            },
            "amount": 1
          }
        }
      ],
      "powers": [
        {
          "name": "Glück",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Wunsch",
          "effect": {
            "kind": "spell",
            "spell": "Wunsch"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Solange du das Schwert bei dir trägst, erhältst du einen Bonus von +1 auf Rettungswürfe.\n\n**Glück:** Wenn du das Schwert bei dir trägst, kannst du sein innewohnendes Glück nutzen (keine Aktion notwendig), um einen unliebsamen Angriffswurf, Attributswurf oder Rettungswurf zu wiederholen. Du musst den zweiten Wurf verwenden. Diese Eigenschaft kann erst im nächsten Morgengrauen wiederverwendet werden.\n\n**Wunsch:** Das Schwert hat 1W4-1 Ladungen.\n\nWenn du es hältst, kannst du als Aktion eine Ladung verbrauchen und den Zauber Wunsch mit ihm wirken. Diese Eigenschaft kann erst im nächsten Morgengrauen wiederverwendet werden. Das Schwert verliert diese Eigenschaft, wenn es keine Ladungen mehr hat."
  },
  {
    "id": "2014:guertel-der-riesenstaerke",
    "slug": "guertel-der-riesenstaerke",
    "source": "srd51",
    "edition": "2014",
    "name": "Gürtel der Riesenstärke",
    "category": "wondrous",
    "rarity": "varies",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Hügel",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "strength",
                "operation": "atLeast",
                "value": 21
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Frost oder Stein",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "strength",
                "operation": "atLeast",
                "value": 23
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Feuer",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "strength",
                "operation": "atLeast",
                "value": 25
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Wolken",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "strength",
                "operation": "atLeast",
                "value": 27
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Sturm",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "strength",
                "operation": "atLeast",
                "value": 29
              }
            }
          ],
          "powers": []
        }
      ]
    },
    "description": "Wenn du diesen Gürtel trägst, ändert sich dein Stärkewert auf einen vom Gürtel bestimmten Wert. Falls deine Stärke bereits dem Wert des Gürtels entspricht oder höher ist, hat der Gegenstand keine Wirkung auf dich.\n\nDieser Gürtel existiert in sechs Varianten, die den sechs Arten wahrer Riesen entsprechen.\n\nDie Seltenheit richtet sich nach der Seltenheit der jeweiligen Riesen. Der Gürtel der Steinriesenstärke und der Gürtel der Frostriesenstärke sehen unterschiedlich aus, haben aber dieselbe Wirkung.\n\n| Typ | Stärke | Seltenheit |\n| --- | --- | --- |\n| Hügelriese | 21 | Selten |\n| Stein-/Frostriese | 23 | Sehr selten |\n| Feuerriese | 25 | Sehr selten |\n| Wolkenriese | 27 | Legendär |\n| Sturmriese | 29 | Legendär |"
  },
  {
    "id": "2014:hackbrett",
    "slug": "hackbrett",
    "source": "srd51",
    "edition": "2014",
    "name": "Hackbrett",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die häufigsten Musikinstrument-Arten sind beispielhaft in der Tabelle angegeben. Wenn du im Umgang mit Musikinstrumenten geübt bist, kannst du deinen Übungsbonus zu Attributswürfen addieren, die du ausführst, um mit dem Instrument Musik zu machen. Ein Barde kann ein Musikinstrument als Zauberfokus verwenden. Jede Art von Musikinstrument erfordert eigene Übung."
  },
  {
    "id": "2014:halskette-der-anpassung",
    "slug": "halskette-der-anpassung",
    "source": "srd51",
    "edition": "2014",
    "name": "Halskette der Anpassung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "gases"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Halskette trägst, kannst du in jeder Umgebung normal atmen und du bist bei Rettungswürfen gegen schädliche Gase und Dämpfe (wie Stinkende Wolke und Todeswolke, inhalierte Gifte und die Odemwaffen mancher Drachen) im Vorteil."
  },
  {
    "id": "2014:halskette-der-feuerbaelle",
    "slug": "halskette-der-feuerbaelle",
    "source": "srd51",
    "edition": "2014",
    "name": "Halskette der Feuerbälle",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 9,
      "recharge": null,
      "start": {
        "dice": "1W6+3"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Feuerball",
          "effect": {
            "kind": "spell",
            "spell": "Feuerball",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 1,
            "perLevelAbove": 1,
            "maxLevel": 9
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "An dieser Kette hängen 1W6+3 Perlen. Du kannst eine Aktion verwenden, um eine Perle abzunehmen und bis zu 18 Meter weit zu werfen. Am Ende ihrer Flugbahn explodiert die Perle wie ein Feuerball-Zauber des 3. Grades (Rettungswurf-SG 15).\n\nDu kannst als eine Aktion mehrere Perlen oder sogar die ganze Kette werfen. In diesem Fall steigt der Grad des Feuerballs für jede Perle über den 1. Grad hinaus um 1."
  },
  {
    "id": "2014:halskette-der-gebetsperlen",
    "slug": "halskette-der-gebetsperlen",
    "source": "srd51",
    "edition": "2014",
    "name": "Halskette der Gebetsperlen",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Druiden, Kleriker oder Paladin",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Verbündeter aus den Ebenen",
          "effect": {
            "kind": "spell",
            "spell": "Verbündeter aus den Ebenen"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Vollständige Genesung",
          "effect": {
            "kind": "spell",
            "spell": "Vollständige Genesung"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Schwache Genesung",
          "effect": {
            "kind": "spell",
            "spell": "Schwache Genesung"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Wunden heilen",
          "effect": {
            "kind": "spell",
            "spell": "Wunden heilen",
            "level": 2
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Brandmarkendes Niederstrecken",
          "effect": {
            "kind": "spell",
            "spell": "Brandmarkendes Niederstrecken"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Segnen",
          "effect": {
            "kind": "spell",
            "spell": "Segnen"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Windwandeln",
          "effect": {
            "kind": "spell",
            "spell": "Windwandeln"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Halskette hat 1W4+2 magische Perlen aus Aquamarin, schwarzen Perlen oder Topas. Außerdem befinden sich auch nichtmagische Perlen aus Bernstein, Blutstein, Citrin, Jade, Koralle, Perle oder Quarz an der Kette. Wenn eine magische Perle von der Halskette entfernt wird, verliert die Perle ihre Magie.\n\nEs gibt sechs verschiedene magische Perlentypen. Der SL wählt die Perlentypen an der Halskette aus oder bestimmt sie zufällig. Eine Halskette kann mehr als eine Perle desselben Typs haben. Um eine der Perlen zu verwenden, musst du die Halskette tragen. Jede Perle enthält einen Zauber, den du als Bonusaktion mit ihr wirken kannst (etwa mit deinem Zauberrettungswurf-SG, wenn ein Rettungswurf nötig ist).\n\nNachdem der Zauber einer magischen Perle gewirkt wurde, kann diese Perle erst im nächsten Morgengrauen wiederverwendet werden.\n\n| W20 | Perlenart | Zauber |\n| --- | --- | --- |\n| 1 | Anrufung | Verbündeter aus den Ebenen |\n| 2–5 | Gefallen | Vollständige Genesung |\n| 6–11 | Heilung | Schwache Genesung oder Wunden heilen (2. Grad) |\n| 12–13 | Niederstrecken | Brandmarkendes Niederstrecken |\n| 14–19 | Segen | Segnen |\n| 20 | Windwandeln | Windwandeln |"
  },
  {
    "id": "2014:hammer",
    "slug": "hammer",
    "source": "srd51",
    "edition": "2014",
    "name": "Hammer",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:hammer-vorschlaghammer",
    "slug": "hammer-vorschlaghammer",
    "source": "srd51",
    "edition": "2014",
    "name": "Hammer (Vorschlaghammer)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:hammer-des-blitzschlags",
    "slug": "hammer-des-blitzschlags",
    "source": "srd51",
    "edition": "2014",
    "name": "Hammer des Blitzschlags",
    "category": "weapon",
    "rarity": "legendary",
    "variant": "Zweihandhammer",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 5,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "2W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, zweihändig",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": {
      "maximum": 5,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W4+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Donnerschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst.\n\n**Verderben der Riesen (erfordert Einstimmung):** Du musst einen Gürtel der Riesenstärke (beliebige Art) und Panzerhandschuhe der Ogerkraft tragen, um dich auf diese Waffe einzustimmen. Die Einstimmung endet, wenn du einen dieser Gegenstände ablegst. Während du auf diese Waffe eingestimmt bist und sie hältst, erhöht sich dein Stärkewert um 4 und kann größer als 20, aber nicht größer als 30 sein. Wenn du bei einem Angriffswurf mit dieser Waffe gegen einen Riesen eine 20 würfelst, muss der Riese einen SG-17-Konstitutionsrettungswurf bestehen, oder er stirbt.\n\nAußerdem hat der Hammer fünf Ladungen. Während du auf ihn eingestimmt bist, kannst du eine Ladung verbrauchen, um einen Fernkampfwaffenangriff mit dem Hammer auszuführen. Du wirfst ihn, als wäre er eine Wurfwaffe mit einer Grundreichweite von sechs Metern und einer Maximalreichweite von 18 Metern. Wenn der Angriff trifft, setzt der Hammer einen Donnerschlag frei, der im Umkreis von 90 Metern zu hören ist. Das Ziel und alle Kreaturen im Abstand von bis zu neun Metern von ihm müssen einen SG-17-Konstitutionsrettungswurf bestehen, oder sie sind bis zum Ende deines nächsten Zugs betäubt. Der Hammer erhält täglich im Morgengrauen 1W4+1 verbrauchte Ladungen zurück."
  },
  {
    "id": "2014:handbuch-der-golems",
    "slug": "handbuch-der-golems",
    "source": "srd51",
    "edition": "2014",
    "name": "Handbuch der Golems",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Erwecken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Eisengolem",
                  "Fleischgolem",
                  "Lehmgolem",
                  "Steingolem"
                ],
                "count": 1,
                "exclusive": false
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Foliant enthält die notwendigen Informationen und Beschwörungsformeln, um einen Golem eines bestimmten Typs zu erschaffen. Der SL wählt die Schadensart aus oder bestimmt sie zufällig. Um das Handbuch entziffern und verwenden zu könnten, musst du ein Zauberwirker mit mindestens zwei Zauberplätzen des 5. Grades sein. Eine Kreatur, die das Handbuch der Golems nicht verwenden kann und es versucht, erleidet 6W6 psychischen Schaden.\n\n| W20 | Golem | Zeit | Kosten |\n| --- | --- | --- | --- |\n| 1 | Eisen | 120 Tage | 100.000 GM |\n| 2–13 | Fleisch | 60 Tage | 50.000 GM |\n| 14–18 | Lehm | 30 Tage | 65.000 GM |\n| 19–20 | Stein | 90 Tage | 80.000 GM |\n\nUm einen Golem zu erschaffen, musst du die in der Tabelle angegebene Zeit verbrauchen. Dabei arbeitest du ohne Unterbrechung genau nach der Anleitung im Handbuch und ruhst dich maximal acht Stunden pro Tag aus. Du musst außerdem die angegebenen Kosten für die Materialien ausgeben.\n\nSobald der Golem fertiggestellt ist, wird das Buch von mystischen Flammen verschlungen. Der Golem erwacht zum Leben, wenn die Asche des Handbuchs auf ihn gestreut wird. Er steht unter deiner Kontrolle, versteht deine gesprochenen Befehle und gehorcht diesen."
  },
  {
    "id": "2014:handbuch-der-koerperlichen-ertuechtigung",
    "slug": "handbuch-der-koerperlichen-ertuechtigung",
    "source": "srd51",
    "edition": "2014",
    "name": "Handbuch der körperlichen Ertüchtigung",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Studieren",
          "effect": {
            "kind": "adjustment",
            "change": {
              "kind": "stat",
              "stat": "strength",
              "operation": "add",
              "value": 2,
              "maximum": 22
            }
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magisch geladene Buch beschreibt Fitnessübungen. Wenn du über einen Zeitraum von maximal sechs Tagen 48 Stunden damit verbringst, den Inhalt des Buchs zu studieren und seine Anleitungen zu befolgen, erhöhen sich dein Stärkewert und dein Maximalwert für Stärke um 2. Das Handbuch verliert dann seine Magie, erhält sie jedoch nach einem Jahrhundert zurück."
  },
  {
    "id": "2014:handbuch-der-koerperlichen-gesundheit",
    "slug": "handbuch-der-koerperlichen-gesundheit",
    "source": "srd51",
    "edition": "2014",
    "name": "Handbuch der körperlichen Gesundheit",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Studieren",
          "effect": {
            "kind": "adjustment",
            "change": {
              "kind": "stat",
              "stat": "constitution",
              "operation": "add",
              "value": 2,
              "maximum": 22
            }
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magisch geladene Buch enthält Gesundheits- und Ernährungstipps. Wenn du über einen Zeitraum von maximal sechs Tagen 48 Stunden damit verbringst, den Inhalt des Buchs zu studieren und seine Anleitungen zu befolgen, erhöhen sich dein Konstitutionswert und dein Maximalwert für Konstitution um 2. Das Handbuch verliert dann seine Magie, erhält sie jedoch nach einem Jahrhundert zurück."
  },
  {
    "id": "2014:handbuch-des-schnellen-handelns",
    "slug": "handbuch-des-schnellen-handelns",
    "source": "srd51",
    "edition": "2014",
    "name": "Handbuch des schnellen Handelns",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Studieren",
          "effect": {
            "kind": "adjustment",
            "change": {
              "kind": "stat",
              "stat": "dexterity",
              "operation": "add",
              "value": 2,
              "maximum": 22
            }
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magisch geladene Buch enthält Koordinations- und Balanceübungen. Wenn du über einen Zeitraum von maximal sechs Tagen 48 Stunden damit verbringst, den Inhalt des Buchs zu studieren und seine Anleitungen zu befolgen, erhöhen sich dein Geschicklichkeitswert und dein Maximalwert für Geschicklichkeit um 2.\n\nDas Handbuch verliert dann seine Magie, erhält sie jedoch nach einem Jahrhundert zurück."
  },
  {
    "id": "2014:handschellen",
    "slug": "handschellen",
    "source": "srd51",
    "edition": "2014",
    "name": "Handschellen",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese metallenen Handschellen können eine kleine oder mittelgroße Kreatur fesseln. Ein erfolgreicher SG-20-Geschicklichkeitswurf ist nötig, um sich von den Handschellen zu befreien.\n\nZum gewaltsamen Aufbrechen ist ein erfolgreicher SG-20-Stärkewurf erforderlich. Zu jedem Paar Handschellen wird ein Schlüssel zur Verfügung gestellt. Eine Kreatur ohne Schlüssel, die im Umgang mit Diebeswerkzeug geübt ist, kann dieses Schloss mit einem erfolgreichen SG-15-Geschicklichkeitswurf knacken. Handschellen haben 15 Trefferpunkte."
  },
  {
    "id": "2014:handschuhe-des-geschossfangens",
    "slug": "handschuhe-des-geschossfangens",
    "source": "srd51",
    "edition": "2014",
    "name": "Handschuhe des Geschossfangens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Handschuhe scheinen fast mit deinen Händen zu verschmelzen, wenn du sie anziehst. Wenn dich ein Fernkampfwaffenangriff trifft, wenn du sie trägst, kannst du deine Reaktion verwenden, um den Schaden um 1W10 + dein Geschicklichkeitsmodifikator zu reduzieren, sofern du eine Hand frei hast. Wenn du den Schaden auf 0 verringerst, fängst du das Geschoss, solange es klein genug ist, dass du es in einer Hand halten kannst."
  },
  {
    "id": "2014:handschuhe-des-schwimmens-und-kletterns",
    "slug": "handschuhe-des-schwimmens-und-kletterns",
    "source": "srd51",
    "edition": "2014",
    "name": "Handschuhe des Schwimmens und Kletterns",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "movement",
            "mode": "climb",
            "value": "walking"
          }
        },
        {
          "change": {
            "kind": "movement",
            "mode": "swim",
            "value": "walking"
          }
        },
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "abilityCheck",
              "ability": "strength",
              "skill": "athletics",
              "against": "climbing"
            },
            "amount": 5
          }
        },
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "abilityCheck",
              "ability": "strength",
              "skill": "athletics",
              "against": "swimming"
            },
            "amount": 5
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Handschuhe trägst, kosten dich Klettern und Schwimmen keine zusätzliche Bewegung, und du erhältst einen Bonus von +5 auf Stärkewürfe (Athletik), um zu klettern oder zu schwimmen."
  },
  {
    "id": "2014:heilerausruestung",
    "slug": "heilerausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Heilerausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Stabilisieren",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Ledertasche enthält Bandagen, Salben und Schienen. Die Ausrüstung kann zehnmal verwendet werden. Du kannst als Aktion die Heilerausrüstung einmal verwenden, um eine Kreatur mit 0 Trefferpunkten zu stabilisieren, ohne einen Weisheitswurf (Heilkunde) auszuführen."
  },
  {
    "id": "2014:heiliger-raecher",
    "slug": "heiliger-raecher",
    "source": "srd51",
    "edition": "2014",
    "name": "Heiliger Rächer",
    "category": "weapon",
    "rarity": "legendary",
    "variant": "beliebiges Schwert",
    "attunement": true,
    "attunementRequirement": "durch einen Paladin",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "2W10",
            "damageType": "radiant",
            "when": "thisWeapon",
            "against": "fiendsAndUndead"
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "magic"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +3 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Wenn du einen Unhold oder Untoten damit triffst, erleidet diese Kreatur zusätzlich 2W10 gleißenden Schaden.\n\nWenn du das gezückte Schwert hältst, erzeugt es im Radius von drei Metern um dich herum eine Aura. Du und alle verbündeten Kreaturen in der Aura seit bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil. Wenn du 17 oder mehr Stufen als Paladin hast, erhöht sich der Radius der Aura auf neun Meter."
  },
  {
    "id": "2014:heiliges-symbol-amulett",
    "slug": "heiliges-symbol-amulett",
    "source": "srd51",
    "edition": "2014",
    "name": "Heiliges Symbol (Amulett)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein heiliges Symbol repräsentiert eine Gottheit oder ein Pantheon. Es kann ein Amulett mit dem Symbol einer Gottheit, ein Schild mit einer kunstvollen Gravur oder einer Intarsie dieses Symbols oder eine Schatulle mit dem Fragment einer heiligen Reliquie sein. Anhang PH-B „Fantasy-historische Pantheons“ enthält eine Liste der Symbole, die häufig mit den vielen Göttern des Multiversums in Verbindung gebracht werden. Kleriker und Paladine können ein heiliges Symbol als Zauberfokus verwenden. Dazu müssen sie es in der Hand halten, sichtbar tragen oder an einem Schild anbringen."
  },
  {
    "id": "2014:heiliges-symbol-emblem",
    "slug": "heiliges-symbol-emblem",
    "source": "srd51",
    "edition": "2014",
    "name": "Heiliges Symbol (Emblem)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein heiliges Symbol repräsentiert eine Gottheit oder ein Pantheon. Es kann ein Amulett mit dem Symbol einer Gottheit, ein Schild mit einer kunstvollen Gravur oder einer Intarsie dieses Symbols oder eine Schatulle mit dem Fragment einer heiligen Reliquie sein. Anhang PH-B „Fantasy-historische Pantheons“ enthält eine Liste der Symbole, die häufig mit den vielen Göttern des Multiversums in Verbindung gebracht werden. Kleriker und Paladine können ein heiliges Symbol als Zauberfokus verwenden. Dazu müssen sie es in der Hand halten, sichtbar tragen oder an einem Schild anbringen."
  },
  {
    "id": "2014:heiliges-symbol-reliquie",
    "slug": "heiliges-symbol-reliquie",
    "source": "srd51",
    "edition": "2014",
    "name": "Heiliges Symbol (Reliquie)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein heiliges Symbol repräsentiert eine Gottheit oder ein Pantheon. Es kann ein Amulett mit dem Symbol einer Gottheit, ein Schild mit einer kunstvollen Gravur oder einer Intarsie dieses Symbols oder eine Schatulle mit dem Fragment einer heiligen Reliquie sein. Anhang PH-B „Fantasy-historische Pantheons“ enthält eine Liste der Symbole, die häufig mit den vielen Göttern des Multiversums in Verbindung gebracht werden. Kleriker und Paladine können ein heiliges Symbol als Zauberfokus verwenden. Dazu müssen sie es in der Hand halten, sichtbar tragen oder an einem Schild anbringen."
  },
  {
    "id": "2014:heiltrank",
    "slug": "heiltrank",
    "source": "srd51",
    "edition": "2014",
    "name": "Heiltrank",
    "category": "potion",
    "rarity": "varies",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "bundle": 1,
    "weight": 0.25,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "heal",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "amount": "entered"
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank trinkst, erhältst du Trefferpunkte zurück. Die Anzahl der wiederhergestellten Trefferpunkte hängt von der Seltenheit des Tranks entsprechend der Tabelle „Heiltränke“ ab. Unabhängig von ihrer Stärke bestehen Heiltränke aus roter Flüssigkeit, die schimmert, wenn sie bewegt wird.\n\n**Heiltränke**\n\n| Trank der ... | Seltenheit | Wiederhergestellte TP |\n| --- | --- | --- |\n| Heilung | Gewöhnlich | 2W4+2 |\n| Mächtigen Heilung | Ungewöhnlich | 4W4+4 |\n| Überlegenen Heilung | Selten | 8W4+8 |\n| Höchsten Heilung | Sehr selten | 10W4+20 |"
  },
  {
    "id": "2014:hellebarde",
    "slug": "hellebarde",
    "source": "srd51",
    "edition": "2014",
    "name": "Hellebarde",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 20,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W10",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "reach",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, weitreichend, zweihändig",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Kleine Kreaturen sind bei Angriffswürfen mit schweren Waffen im Nachteil. Der Grund ist, dass die Größe und Masse der Waffen ihren effektiven Einsatz erschweren.\n\n**Weitreichend:** Mit dieser Waffe steigt die normale Angriffsreichweite um zusätzliche 1,5 Meter. Dies gilt auch für Gelegenheitsangriffe.\n\n**Zweihändig:** Diese Waffen müssen mit zwei Händen geführt werden."
  },
  {
    "id": "2014:helm-der-pracht",
    "slug": "helm-der-pracht",
    "source": "srd51",
    "edition": "2014",
    "name": "Helm der Pracht",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "fire"
          }
        }
      ],
      "powers": [
        {
          "name": "Feuerball",
          "effect": {
            "kind": "spell",
            "spell": "Feuerball",
            "saveDc": 18
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Feuerwand",
          "effect": {
            "kind": "spell",
            "spell": "Feuerwand",
            "saveDc": 18
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Regenbogenspiel",
          "effect": {
            "kind": "spell",
            "spell": "Regenbogenspiel",
            "saveDc": 18
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Tageslicht",
          "effect": {
            "kind": "spell",
            "spell": "Tageslicht",
            "saveDc": 18
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [
        {
          "changes": [
            {
              "kind": "weaponDamageDice",
              "dice": "1W6",
              "damageType": "fire"
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser umwerfende Helm ist mit 1W10 Diamanten, 2W10 Rubinen, 3W10 Feueropalen und 4W10 Opalen besetzt. Wenn ein Edelstein vom Helm gebrochen wird, zerfällt der Edelstein zu Staub. Wenn alle Edelsteine entfernt oder zerstört wurden, verliert der Helm seine Magie.\n\nWenn du ihn trägst, erhältst du die folgenden Vorteile:\n\n- Du kannst als Aktion einen der folgenden Zauber (Rettungswurf-SG 18) wirken. Dies verbraucht den jeweils angegebenen Edelstein auf dem Helm als Komponente: Feuerball (Feueropal), Feuerwand (Rubin), Regenbogenspiel (Diamant) oder Tageslicht (Opal). Der Edelstein wird zerstört, wenn der Zauber gewirkt wird und verschwindet vom Helm.\n- Solange er mindestens einen Diamanten hat, strahlt der Helm in einem Radius von neun Metern dämmriges Licht aus, wenn sich mindestens ein Untoter in diesem Bereich befindet. Untote, die ihren Zug in dem Bereich beginnen, erleiden 1W6 gleißenden Schaden.\n- Solange der Helm mindestens einen Rubin hat, bist du gegen Feuerschaden resistent.\n- Solange der Helm mindestens einen Feueropal hat, kannst du als Aktion ein Befehlswort aussprechen. Daraufhin geht eine Waffe, die du hältst, in Flammen auf. Die Flammen spenden in einem Radius von drei Metern helles Licht und in einem Radius von weiteren drei Metern dämmriges Licht. Die Flammen sind für dich und deine Waffe harmlos. Wenn du bei einem Angriff mit der brennenden Waffe triffst, erleidet das Ziel zusätzlich 1W6 Feuerschaden.\n\nDie Flammen halten an, bis du eine Bonusaktion verwendest, um das Befehlswort nochmals auszusprechen oder bis du die Waffe fallen lässt oder wegsteckst.\n\nWürfle mit einem W20, wenn du den Helm trägst und Feuerschaden erleidest, weil dir ein Rettungswurf gegen einen Zauber misslungen ist. Wenn du eine 1 würfelst, verströmt der Helm Lichtstrahlen von seinen übrigen Edelsteinen.\n\nJede Kreatur im Abstand von bis zu 18 Metern vom Helm außer dir muss einen SG-17-Geschicklichkeitsrettungswurf bestehen, oder sie wird von einem Strahl getroffen und erleidet so viel gleißenden Schaden, wie Edelsteine auf dem Helm übrig sind. Der Helm und seine Edelsteine werden dann zerstört."
  },
  {
    "id": "2014:helm-der-telepathie",
    "slug": "helm-der-telepathie",
    "source": "srd51",
    "edition": "2014",
    "name": "Helm der Telepathie",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Gedanken wahrnehmen",
          "effect": {
            "kind": "spell",
            "spell": "Gedanken wahrnehmen",
            "saveDc": 13
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Einflüsterung",
          "effect": {
            "kind": "spell",
            "spell": "Einflüsterung",
            "saveDc": 13
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Helm trägst, kannst du als Aktion mit dem Helm den Zauber Gedanken wahrnehmen (Rettungswurf-SG 13) wirken. Solange du dich auf den Zauber konzentrierst, kannst du als Bonusaktion eine telepathische Botschaft an eine Kreatur senden, auf die du dich konzentrierst. Sie kann antworten − dies erfordert eine Bonusaktion −, solange du dich auf sie konzentrierst.\n\nWenn du dich mit Gedanken wahrnehmen auf eine Kreatur konzentrierst, kannst du als Aktion mit dem Helm den Zauber Einflüsterung (Rettungswurf-SG 13) auf diese Kreatur wirken. Nachdem die Einflüsterung-Eigenschaft verwendet wurde, kann sie erst im nächsten Morgengrauen wiederverwendet werden."
  },
  {
    "id": "2014:helm-der-teleportation",
    "slug": "helm-der-teleportation",
    "source": "srd51",
    "edition": "2014",
    "name": "Helm der Teleportation",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Teleportieren",
          "effect": {
            "kind": "spell",
            "spell": "Teleportieren"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Helm hat drei Ladungen. Wenn du ihn trägst, kannst du als Aktion eine Ladung verbrauchen, um mit dem Helm den Zauber Teleportieren zu wirken. Der Helm erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück."
  },
  {
    "id": "2014:helm-des-sprachenverstehens",
    "slug": "helm-des-sprachenverstehens",
    "source": "srd51",
    "edition": "2014",
    "name": "Helm des Sprachenverstehens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Sprachen verstehen",
          "effect": {
            "kind": "spell",
            "spell": "Sprachen verstehen"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Helm trägst, kannst du als Aktion mit dem Helm beliebig oft den Zauber Sprachen verstehen wirken."
  },
  {
    "id": "2014:henkersschwert",
    "slug": "henkersschwert",
    "source": "srd51",
    "edition": "2014",
    "name": "Henkersschwert",
    "category": "weapon",
    "rarity": "legendary",
    "variant": "beliebiges Schwert, das Hiebschaden verursacht",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +3 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Außerdem ignoriert die Waffe Resistenz gegen Hiebschaden.\n\nWenn du mit dieser Waffe eine Kreatur angreifst, die mindestens einen Kopf hat und beim Angriffswurf eine 20 würfelst, hackst du der Kreatur einen ihrer Köpfe ab. Die Kreatur stirbt, wenn sie ohne den verlorenen Kopf nicht überleben kann. Kreaturen sind gegen diesen Effekt immun, wenn sie gegen Hiebschaden immun sind, keinen Kopf haben oder brauchen, über legendäre Aktionen verfügen oder der SL beschließt, dass sie zu groß sind, als dass ihr Kopf mit dieser Waffe abgeschlagen werden könnte. In diesem Fall erleiden sie stattdessen zusätzlich 6W8 Hiebschaden durch den Treffer."
  },
  {
    "id": "2014:holzschnitzwerkzeuge",
    "slug": "holzschnitzwerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Holzschnitzwerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:horn",
    "slug": "horn",
    "source": "srd51",
    "edition": "2014",
    "name": "Horn",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 3,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die häufigsten Musikinstrument-Arten sind beispielhaft in der Tabelle angegeben. Wenn du im Umgang mit Musikinstrumenten geübt bist, kannst du deinen Übungsbonus zu Attributswürfen addieren, die du ausführst, um mit dem Instrument Musik zu machen. Ein Barde kann ein Musikinstrument als Zauberfokus verwenden. Jede Art von Musikinstrument erfordert eigene Übung."
  },
  {
    "id": "2014:horn-der-sprengung",
    "slug": "horn-der-sprengung",
    "source": "srd51",
    "edition": "2014",
    "name": "Horn der Sprengung",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst als Aktion das Befehlswort des Horns aussprechen und dann in das Horn blasen.\n\nEs erzeugt in einem Kegel von neun Metern einen donnernden Ton, der 180 Meter weit zu hören ist.\n\nJede Kreatur in dem Kegel muss einen SG-15-Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet die jeweilige Kreatur 5W6 Schallschaden und ist eine Minute lang taub.\n\nAnderenfalls erleidet die jeweilige Kreatur halb so viel Schaden und ist nicht taub. Kreaturen und Gegenstände aus Glas oder Kristall sind bei dem Rettungswurf im Nachteil und erleiden 10W6 statt 5W6 Schallschaden.\n\nJedes Mal, wenn die Magie des Horns verwendet wird, besteht eine Chance von 20 Prozent, dass das Horn explodiert. Die Explosion verursacht beim Hornbläser 10W6 Feuerschaden und zerstört das Horn."
  },
  {
    "id": "2014:horn-von-walhalla",
    "slug": "horn-von-walhalla",
    "source": "srd51",
    "edition": "2014",
    "name": "Horn von Walhalla",
    "category": "wondrous",
    "rarity": "varies",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 1,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Silber",
          "passive": [],
          "powers": [
            {
              "name": "Blasen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Berserker"
                    ],
                    "count": 10,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            }
          ]
        },
        {
          "name": "Messing",
          "passive": [],
          "powers": [
            {
              "name": "Blasen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Berserker"
                    ],
                    "count": 15,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            }
          ]
        },
        {
          "name": "Bronze",
          "passive": [],
          "powers": [
            {
              "name": "Blasen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Berserker"
                    ],
                    "count": 20,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            }
          ]
        },
        {
          "name": "Eisen",
          "passive": [],
          "powers": [
            {
              "name": "Blasen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Berserker"
                    ],
                    "count": 25,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            }
          ]
        }
      ]
    },
    "description": "Du kannst als Aktion in das Horn blasen. Daraufhin erscheinen Kriegergeister aus Walhalla im Abstand von bis zu 18 Metern von dir. Sie haben die Werte eines Berserkers. Nach einer Stunde oder wenn sie auf 0 Trefferpunkte sinken, kehren sie nach Walhalla zurück. Nachdem es verwendet wurde, kann das Horn erst nach sieben Tagen wiederverwendet werden.\n\nEs sind vier Arten des Horns von Walhalla bekannt, die jeweils aus einem anderen Metall gefertigt sind. Die Hornart bestimmt, wie viele Berserker seinen Ruf beantworten und welche Voraussetzung zu seiner Verwendung erfüllt sein muss. Der SL wählt die Hornart aus oder bestimmt sie zufällig.\n\n| W100 | Hornart | Beschworene Berserker | Voraussetzung |\n| --- | --- | --- | --- |\n| 1–40 | Silber | 2W4+2 | Keine |\n| 41–75 | Messing | 3W4+3 | Übung mit allen einfachen Waffen |\n| 76–90 | Bronze | 4W4+4 | Übung mit allen mittelschweren Rüstungen |\n| 91–100 | Eisen | 5W4+5 | Übung mit allen Kriegswaffen |\n\nWenn du in das Horn bläst ohne die Voraussetzung zu erfüllen, greifen die beschworenen Berserker dich an. Wenn du die Voraussetzung erfüllst, sind sie dir und deinen Verbündeten gegenüber freundlich und folgen deinen Befehlen."
  },
  {
    "id": "2014:hufeisen-der-geschwindigkeit",
    "slug": "hufeisen-der-geschwindigkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Hufeisen der Geschwindigkeit",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Beschlagen",
          "effect": {
            "kind": "actions",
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
                    "stat": "speed",
                    "operation": "add",
                    "value": 9
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese eisernen Hufeisen sind in Vierersätzen zu finden. Wenn alle vier Hufeisen an den Hufen eines Pferds oder einer ähnlichen Kreatur befestigt sind, erhöhen sie die Schrittbewegungsrate der Kreatur um neun Meter."
  },
  {
    "id": "2014:hufeisen-des-zephyrs",
    "slug": "hufeisen-des-zephyrs",
    "source": "srd51",
    "edition": "2014",
    "name": "Hufeisen des Zephyrs",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Beschlagen",
          "effect": {
            "kind": "actions",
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
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese eisernen Hufeisen sind in Vierersätzen zu finden. Wenn alle vier Hufeisen an den Hufen eines Pferds oder einer ähnlichen Kreatur befestigt sind, kann sich die Kreatur normal bewegen, wobei sie zehn Zentimeter über dem Boden schwebt. Dieser Effekt erlaubt es der Kreatur, nicht feste oder instabile Oberflächen wie Wasser oder Lava zu überqueren oder auf ihnen zu stehen. Die Kreatur hinterlässt keine Spuren und ignoriert schwieriges Gelände.\n\nAußerdem kann die Kreatur sich bis zu zwölf Stunden lang am Tag mit normaler Bewegungsrate bewegen, ohne durch den Gewaltmarsch Erschöpfung zu erleiden."
  },
  {
    "id": "2014:hut-der-verkleidung",
    "slug": "hut-der-verkleidung",
    "source": "srd51",
    "edition": "2014",
    "name": "Hut der Verkleidung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Selbstverkleidung",
          "effect": {
            "kind": "spell",
            "spell": "Selbstverkleidung"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Hut trägst, kannst du als Aktion den Zauber Selbstverkleidung beliebig oft mit dem Hut wirken. Der Zauber endet, wenn der Hut abgesetzt wird."
  },
  {
    "id": "2014:ifriti-flasche",
    "slug": "ifriti-flasche",
    "source": "srd51",
    "edition": "2014",
    "name": "Ifriti-Flasche",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Öffnen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Ifriti"
                ],
                "count": 1,
                "exclusive": true
              }
            ]
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese bemalte Glasflasche wiegt 0,5 Kilogramm.\n\nDu kannst als Aktion den Stopfen ziehen. Daraufhin wabert ein dicker Rauch aus der Flasche. Am Ende deines Zugs verschwindet der Rauch mit einer harmlosen Stichflamme und ein Ifriti erscheint an einer freien Stelle im Abstand von bis zu neun Metern von dir.\n\nWenn die Flasche zum ersten Mal geöffnet wird, würfelt der SL, um zu bestimmen, was passiert.\n\n| W100 | Effekt |\n| --- | --- |\n| 1–10 | Der Ifriti greift dich an. Nachdem er fünf Runden gekämpft hat, verschwindet der Ifriti und die Flasche verliert ihre Magie. |\n| 11–90 | Der Ifriti dient dir eine Stunde lang. In dieser Zeit gehorcht er deinen Befehlen. Dann kehrt der Ifriti in die Flasche zurück und ein neuer Stopfen verschließt diese. Der Stopfen kann 24 Stunden lang nicht entfernt werden. Wenn die Flasche die nächsten zwei Male geöffnet wird, tritt derselbe Effekt ein. Wenn die Flasche ein viertes Mal geöffnet wird, entflieht der Ifriti und die Flasche verliert ihre Magie. |\n| 91–100 | Der Ifriti kann dreimal den Zauber Wunsch für dich wirken. Er verschwindet, nachdem er den letzten Wunsch gewährt hat oder nach einer Stunde. Die Flasche verliert ihre Magie. |"
  },
  {
    "id": "2014:ionenstein",
    "slug": "ionenstein",
    "source": "srd51",
    "edition": "2014",
    "name": "Ionenstein",
    "category": "wondrous",
    "rarity": "varies",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Absorption",
          "passive": [],
          "powers": []
        },
        {
          "name": "Agilität",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "dexterity",
                "operation": "add",
                "value": 2,
                "maximum": 20
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Erkenntnis",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "wisdom",
                "operation": "add",
                "value": 2,
                "maximum": 20
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Ernährung",
          "passive": [],
          "powers": []
        },
        {
          "name": "Führungskraft",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "charisma",
                "operation": "add",
                "value": 2,
                "maximum": 20
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Höhere Absorption",
          "passive": [],
          "powers": []
        },
        {
          "name": "Meisterschaft",
          "passive": [],
          "powers": []
        },
        {
          "name": "Regeneration",
          "passive": [],
          "powers": [
            {
              "name": "Regenerieren",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "heal",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0,
                      "self": true
                    },
                    "amount": 15
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Reserve",
          "passive": [],
          "powers": []
        },
        {
          "name": "Schutz",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "armorClass",
                "operation": "add",
                "value": 1
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Standhaftigkeit",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "constitution",
                "operation": "add",
                "value": 2,
                "maximum": 20
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Stärke",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "strength",
                "operation": "add",
                "value": 2,
                "maximum": 20
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Verstand",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "intelligence",
                "operation": "add",
                "value": 2,
                "maximum": 20
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Wahrnehmung",
          "passive": [],
          "powers": []
        }
      ]
    },
    "description": "Ionensteine tragen ihren Namen in Anlehnung an die Göttin Ioun, die für Wissen und Prophezeiungen steht und auf manchen Welten verehrt wird. Es gibt viele Arten von Ionensteinen mit einer jeweils eigenen Kombination aus Form und Farbe.\n\nWenn du eine Aktion verwendest, um einen dieser Steine in die Luft zu werfen, umkreist der Stein deinen Kopf im Abstand von 1W3 mal 30 Zentimetern und hat einen positiven Effekt auf dich. Danach muss eine andere Kreatur eine Aktion verwenden, um den Stein zu ergreifen oder abzufangen und so von dir zu trennen. Dafür muss die Kreatur entweder einen Angriffswurf gegen eine RK von 24 oder einen SG-24-Geschicklichkeitswurf (Akrobatik) bestehen. Du kannst den Stein als Aktion ergreifen und wegstecken, wodurch sein Effekt endet.\n\nEin Stein besitzt eine RK von 24, 10 Trefferpunkte und ist gegen alle Schadensarten resistent. Wenn er deinen Kopf umkreist, gilt er als Gegenstand, der getragen wird.\n\n**Absorption (sehr selten):** Wenn dieser blasslilafarbene elliptische Stein deinen Kopf umkreist, kannst du als Reaktion einen Zauber des maximal 4. Grades aufheben, der nur auf dich und von einer Kreatur gewirkt wurde, die du sehen kannst.\n\nWenn der Stein insgesamt 20 Zaubergrade aufgehoben hat, brennt er aus, wird mattgrau und verliert seine Magie. Wenn du das Ziel eines Zaubers bist, dessen Grad höher als die Anzahl der Zaubergrade ist, über die der Stein verfügt, kann der Stein ihn nicht aufheben.\n\n**Agilität (sehr selten):** Wenn dieser tiefrote, kugelrunde Stein deinen Kopf umkreist, steigt dein Geschicklichkeitswert um 2 (auf maximal 20).\n\n**Erkenntnis (sehr selten):** Wenn dieser leuchtend blaue, kugelrunde Stein deinen Kopf umkreist, steigt dein Weisheitswert um 2 (auf maximal 20).\n\n**Ernährung (selten):** Wenn dieser farblose, spindelförmige Stein deinen Kopf umkreist, musst du weder essen noch trinken.\n\n**Führungskraft (sehr selten):** Wenn dieser kugelrunde, rosa und grün marmorierte Stein deinen Kopf umkreist, steigt dein Charismawert um 2 (auf maximal 20).\n\n**Höhere Absorption (legendär):** Wenn dieser elliptische, lilafarben und grün marmorierte Stein deinen Kopf umkreist, kannst du als Reaktion einen Zauber des maximal 8. Grades aufheben, der nur auf dich und von einer Kreatur gewirkt wurde, die du sehen kannst.\n\n**Meisterschaft (legendär):** Wenn dieses hellgrüne Prisma deinen Kopf umkreist, steigt dein Übungsbonus um 1.\n\n**Regeneration (legendär):** Am Ende jeder Stunde, in der dieser perlweiße, spindelförmige Stein deinen Kopf umkreist, erhältst du 15 Trefferpunkte zurück, sofern du mindestens 1 Trefferpunkt hast.\n\n**Reserve (selten):** Dieses leuchtend violette Prisma speichert Zauber, die in es gewirkt werden, sodass du sie später verwenden kannst. Der Stein kann Zauber im Gesamtwert von bis zu drei Zaubergraden aufnehmen. Wenn er gefunden wird, enthält er 1W4-1 Zaubergrade in Form von Zaubern, die der SL bestimmt.\n\nJede Kreatur kann einen Zauber des 1. bis 3. Grades in den Stein wirken, indem sie den Stein berührt, während sie den Zauber wirkt. Der Zauber hat keinen Effekt und wird nur in dem Stein gespeichert. Wenn der Stein den Zauber nicht aufnehmen kann, wird der Zauber wirkungslos verbraucht. Der beim Wirken verwendete Zaubergrad bestimmt, wie viel Platz der Zauber im Stein verbraucht.\n\nWenn dieser Stein deinen Kopf umkreist, kannst du die im Stein gespeicherten Zauber wirken. Der Zauber verwendet den Zaubergrad, den Zauberrettungswurf-SG, den Bonus für Zauberangriffe und das Attribut zum Zauberwirken des ursprünglichen Zauberwirkers, wird aber in jeder anderen Form behandelt, als hättest du den Zauber gewirkt. Der aus dem Stein gewirkte Zauber ist dann nicht mehr im Stein gespeichert und gibt seinen Platz frei.\n\n**Schutz (selten):** Wenn dieses mattrosafarbene Prisma deinen Kopf umkreist, erhältst du einen Bonus von +1 auf deine RK.\n\n**Standhaftigkeit (sehr selten):** Wenn dieser rosa, rautenförmige Stein deinen Kopf umkreist, steigt dein Konstitutionswert um 2 (auf maximal 20).\n\nWenn der Stein insgesamt 50 Zaubergrade aufgehoben hat, brennt er aus, wird mattgrau und verliert seine Magie. Wenn du das Ziel eines Zaubers bist, dessen Grad höher als die Anzahl der Zaubergrade ist, über die der Stein verfügt, kann der Stein ihn nicht aufheben.\n\n**Stärke (sehr selten):** Wenn dieser hellblaue, rautenförmige Stein deinen Kopf umkreist, steigt dein Stärkewert um 2 (auf maximal 20).\n\n**Verstand (sehr selten):** Wenn dieser kugelrunde, scharlachrot und blau marmorierte Stein deinen Kopf umkreist, steigt dein Intelligenzwert um 2 (auf maximal 20).\n\n**Wahrnehmung (selten):** Wenn dieser dunkelblaue, rautenförmige Stein deinen Kopf umkreist, kannst du nicht überrascht werden."
  },
  {
    "id": "2014:jagdfalle",
    "slug": "jagdfalle",
    "source": "srd51",
    "edition": "2014",
    "name": "Jagdfalle",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 12.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du deine Aktion verwendest, um sie aufzustellen, bildet diese Falle einen zahnbewehrten Stahlring, der zuschnappt, wenn eine Kreatur auf eine Druckplatte in der Mitte tritt. Die Falle ist mit einer schweren Kette an einem Fixpunkt wie einem Baum oder einem in den Boden gerammten Pfahl befestigt. Eine Kreatur, die auf die Platte tritt, muss einen SG-13-Geschicklichkeitsrettungswurf bestehen, oder sie erleidet 1W4 Stichschaden und kann sich nicht weiter bewegen. Anschließend ist die Bewegung der Kreatur durch die Länge der Kette (üblicherweise einen Meter) begrenzt, bis sie sich aus der Falle befreien kann. Kreaturen können ihre Aktion verwenden, um einen SG-13-Stärkewurf auszuführen und sich oder eine andere Kreatur in Reichweite bei einem Erfolg zu befreien. Jeder gescheiterte Wurf fügt der Kreatur in der Falle 1 Stichschaden zu."
  },
  {
    "id": "2014:juwelierwerkzeuge",
    "slug": "juwelierwerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Juwelierwerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:kalligrafiewerkzeuge",
    "slug": "kalligrafiewerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Kalligrafiewerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:kampfstab",
    "slug": "kampfstab",
    "source": "srd51",
    "edition": "2014",
    "name": "Kampfstab",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "sp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Diese Waffen können mit einer oder zwei Händen geführt werden. Der zweite Schadenswert in Klammern in der Beschreibung gilt, wenn die Waffe mit zwei Händen für einen Nahkampfangriff verwendet wird."
  },
  {
    "id": "2014:karaffe-des-endlosen-wassers",
    "slug": "karaffe-des-endlosen-wassers",
    "source": "srd51",
    "edition": "2014",
    "name": "Karaffe des endlosen Wassers",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese verkorkte Karaffe klingt, als wäre Wasser darin, wenn du sie schüttelst. Die Karaffe wiegt ein Kilogramm.\n\nDu kannst als Aktion den Stopfen entfernen und eins von drei Befehlswörtern aussprechen. Daraufhin fließt eine bestimmte Menge an Süß- oder Salzwasser aus der Karaffe (du entscheidest). Das Wasser fließt bis zum Beginn deines nächsten Zugs. Wähle eine der folgenden Optionen aus:\n\n- „Bach“ erzeugt 4 Liter Wasser.\n- „Brunnen“ erzeugt 20 Liter Wasser.\n- „Geysir“ produziert 120 Liter Wasser, das in einem neun Meter hohen und 30 Zentimeter breiten Geysir herausschießt. Wenn du die Karaffe hältst, kannst du den Geysir als Bonusaktionen auf eine Kreatur im Abstand von bis zu neun Metern von dir richten, die du sehen kannst. Das Ziel muss einen SG-13-Stärkerettungswurf bestehen, oder es erleidet 1W4 Wuchtschaden und wird umgestoßen. Du kannst statt einer Kreatur auch einen Gegenstand als Ziel wählen, der nicht getragen oder gehalten wird und der nicht mehr als 100 Kilogramm wiegt. Der Gegenstand wird entweder umgestoßen oder bis zu 4,5 Meter von dir weggeschoben."
  },
  {
    "id": "2014:karten-der-illusionen",
    "slug": "karten-der-illusionen",
    "source": "srd51",
    "edition": "2014",
    "name": "Karten der Illusionen",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Schatulle enthält einen Satz Pergamentkarten. Ein vollständiger Satz besteht aus 34 Karten. Wenn die Karten als Teil eines Schatzes gefunden werden, fehlen in der Regel 1W20-1 Karten.\n\nDie Magie der Karten funktioniert nur, wenn die Karten zufällig gezogen werden (du kannst angepasste Spielkarten verwenden). Du kannst als Aktion eine zufällige Karte aus dem Stapel ziehen und sie an einem Punkt im Abstand von bis zu neun Metern von dir auf den Boden werfen.\n\nDie Illusion mindestens einer Kreatur entsteht über der geworfenen Karte und bleibt bestehen, bis sie gebannt wird. Eine illusionäre Kreatur erscheint real, hat die passende Größe und verhält sich, als wäre sie eine reale Kreatur. Sie kann allerdings keinen Schaden zufügen. Wenn du dich im Abstand von bis zu 36 Metern von der Kreatur befindest und sie sehen kannst, kannst du sie als Aktion auf magische Weise an einen anderen Ort im Abstand von bis zu neun Metern von ihrer Karte bewegen. Physische Interaktionen mit der illusionären Kreatur enttarnen sie als Illusion, da Gegenstände sie einfach durchdringen können. Wenn jemand eine Aktion verwendet, um die Kreatur genauer anzuschauen, erkennt er die Illusion mit einem erfolgreichen SG-15-Intelligenzwurf (Nachforschungen). Die Kreatur erscheint dann durchscheinend.\n\nDie Illusion hält an, bis ihre Karte bewegt oder die Illusion gebannt wird. Wenn die Illusion endet, verschwindet das Bild auf der entsprechenden Karte und diese Karte kann nicht mehr verwendet werden.\n\n| Spielkarte | Illusion |\n| --- | --- |\n| Herz-Ass | Roter Drache |\n| Herz-König | Ritter und vier Wachen |\n| Herz-Königin | Sukkubus oder Inkubus |\n| Herz-Bube | Druide |\n| Herz-Zehn | Wolkenriese |\n| Herz-Neun | Ettin |\n| Herz-Acht | Grottenschrat |\n| Herz-Zwei | Goblin |\n| Karo-Ass | Betrachter |\n| Karo-König | Erzmagier und Magierlehrling |\n| Karo-Königin | Nachtvettel |\n| Karo-Bube | Assassine |\n| Karo-Zehn | Feuerriese |\n| Karo-Neun | Ogermagier |\n| Karo-Acht | Gnoll |\n| Karo-Zwei | Kobold |\n| Pik-Ass | Lich |\n| Pik-König | Priester und zwei Akolythen |\n| Pik-Königin | Medusa |\n| Pik-Bube | Veteran |\n| Pik-Zehn | Frostriese |\n| Pik-Neun | Troll |\n| Pik-Acht | Hobgoblin |\n| Pik-Zwei | Goblin |\n| Kreuz-Ass | Eisengolem |\n| Kreuz-König | Banditenhauptmann und drei Banditen |\n| Kreuz-Königin | Erinnye |\n| Kreuz-Bube | Berserker |\n| Kreuz-Zehn | Hügelriese |\n| Kreuz-Neun | Oger |\n| Kreuz-Acht | Ork |\n| Kreuz-Zwei | Kobold |\n| Joker (2) | Du (der Besitzer des Kartenspiels) |"
  },
  {
    "id": "2014:kartografenwerkzeuge",
    "slug": "kartografenwerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Kartografenwerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 15,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:kerze",
    "slug": "kerze",
    "source": "srd51",
    "edition": "2014",
    "name": "Kerze",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "cp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Kerze spendet eine Stunde lang im Radius von 1,5 Metern helles Licht und im Radius von weiteren 1,5 Metern dämmriges Licht."
  },
  {
    "id": "2014:kerze-der-anrufung",
    "slug": "kerze-der-anrufung",
    "source": "srd51",
    "edition": "2014",
    "name": "Kerze der Anrufung",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Anzünden",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 99,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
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
            ]
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Tor",
          "effect": {
            "kind": "spell",
            "spell": "Tor"
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese schlanke Wachskerze ist einer Gottheit geweiht und hat dieselbe Gesinnung. Die Gesinnung der Kerze kann durch den Zauber Gutes und Böses entdecken aufgedeckt werden. Der SL wählt die Gottheit und die entsprechende Gesinnung aus oder bestimmt die Gesinnung zufällig.\n\n| W20 | Gesinnung |\n| --- | --- |\n| 1–2 | Chaotisch böse |\n| 3–4 | Chaotisch neutral |\n| 5–7 | Chaotisch gut |\n| 8–9 | Neutral böse |\n| 10–11 | Neutral |\n| 12–13 | Neutral gut |\n| 14–15 | Rechtschaffen böse |\n| 16–17 | Rechtschaffen neutral |\n| 18–20 | Rechtschaffen gut |\n\nDie Magie der Kerze wird aktiv, wenn die Kerze angezündet wird. Dies erfordert eine Aktion.\n\nNachdem sie vier Stunden gebrannt hat, ist die Kerze zerstört. Du kannst sie vorher ausblasen, um sie später wieder zu verwenden. Ziehe die Brenndauer in Minutenschritten von der Gesamt-Brenndauer der Kerze ab.\n\nWenn sie brennt, spendet die Kerze in einem Radius von neun Metern dämmriges Licht. Kreaturen innerhalb des Lichtradius, deren Gesinnung mit der Gesinnung der Kerze übereinstimmt, sind bei Angriffs-, Rettungs- und Attributswürfen im Vorteil. Außerdem kann ein Kleriker oder Druide, der sich im Lichtradius befindet und dessen Gesinnung mit der Kerze übereinstimmt, vorbereitete Zauber des 1. Grades wirken, ohne dafür Zauberplätze zu verbrauchen. Die Zauber haben dieselbe Wirkung, als wären sie mit einem Zauberplatz des 1. Grades gewirkt worden.\n\nAlternativ kannst du, wenn du die Kerze zum ersten Mal anzündest, den Zauber Tor wirken.\n\nDies zerstört die Kerze."
  },
  {
    "id": "2014:kette-3-meter",
    "slug": "kette-3-meter",
    "source": "srd51",
    "edition": "2014",
    "name": "Kette (3 Meter)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Kette hat 10 Trefferpunkte. Eine Kreatur kann sie mit einem erfolgreichen SG-20-Stärkewurf sprengen."
  },
  {
    "id": "2014:kettenhemd",
    "slug": "kettenhemd",
    "source": "srd51",
    "edition": "2014",
    "name": "Kettenhemd",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 10,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 13,
      "strength": null,
      "stealthDisadvantage": false
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Kettenhemd besteht aus ineinandergreifenden Metallringen und wird zwischen Kleidungs- oder Lederschichten getragen. Diese Rüstung bietet dem Träger einen gewissen Schutz für den Oberkörper, während die äußeren Kleidungsschichten den Klang der aneinanderreibenden Ringe dämpfen."
  },
  {
    "id": "2014:kettenpanzer",
    "slug": "kettenpanzer",
    "source": "srd51",
    "edition": "2014",
    "name": "Kettenpanzer",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 75,
      "coin": "gp"
    },
    "weight": 27.5,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 16,
      "strength": 13,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Kettenpanzer besteht aus ineinandergreifenden Metallringen und einer Schicht gesteppten Stoffes, die unter der Kettenschicht getragen wird, um Scheuerstellen zu verhindern und Schläge und Hiebe abzufedern. Zum Panzer gehören auch Handschuhe."
  },
  {
    "id": "2014:kleidung-fein",
    "slug": "kleidung-fein",
    "source": "srd51",
    "edition": "2014",
    "name": "Kleidung, fein",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 15,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:kleidung-fuer-reise",
    "slug": "kleidung-fuer-reise",
    "source": "srd51",
    "edition": "2014",
    "name": "Kleidung, für Reise",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:kleidung-gewoehnlich",
    "slug": "kleidung-gewoehnlich",
    "source": "srd51",
    "edition": "2014",
    "name": "Kleidung, gewöhnlich",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:kleidung-kostuem",
    "slug": "kleidung-kostuem",
    "source": "srd51",
    "edition": "2014",
    "name": "Kleidung, Kostüm",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:kletterausruestung",
    "slug": "kletterausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Kletterausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 6,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die Kletterausrüstung besteht aus Kletterhaken, Steigeisen, Kletterhandschuhen und einem Klettergurt. Du kannst als Aktion die Kletterausrüstung verwenden, um dich zu verankern. Wenn du das tust, kannst du vom Verankerungspunkt aus nicht mehr als 7,5 Meter fallen und nicht weiter als 7,5 Meter von diesem Punkt weg klettern, ohne den Anker zu lösen."
  },
  {
    "id": "2014:kletterhaken",
    "slug": "kletterhaken",
    "source": "srd51",
    "edition": "2014",
    "name": "Kletterhaken",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "cp"
    },
    "weight": 0.125,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:knueppel",
    "slug": "knueppel",
    "source": "srd51",
    "edition": "2014",
    "name": "Knüppel",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W4",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "light"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Leicht",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Leicht:** Leichte Waffen sind klein und einfach zu handhaben, wodurch sie ideal für den Kampf mit zwei Waffen geeignet sind."
  },
  {
    "id": "2014:koecher",
    "slug": "koecher",
    "source": "srd51",
    "edition": "2014",
    "name": "Köcher",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": null,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "In einen Köcher passen bis zu 20 Pfeile."
  },
  {
    "id": "2014:kochutensilien",
    "slug": "kochutensilien",
    "source": "srd51",
    "edition": "2014",
    "name": "Kochutensilien",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 4,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:kraehenfuesse-beutel-mit-20-stueck",
    "slug": "kraehenfuesse-beutel-mit-20-stueck",
    "source": "srd51",
    "edition": "2014",
    "name": "Krähenfüße (Beutel mit 20 Stück)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst als Aktion einen Beutel Krähenfüße auf einer quadratischen Fläche verstreuen, die eine Kantenlänge von bis zu 1,5 Metern hat.\n\nEine Kreatur, die in diesen Bereich gelangt, muss einen SG-15-Geschicklichkeitsrettungswurf bestehen oder kann sich in diesem Zug nicht mehr bewegen und erleidet 1 Stichschaden. Das Erleiden dieses Schadens verringert die Schrittbewegungsrate der Kreatur um drei Meter, bis die Kreatur mindestens 1 Trefferpunkt wiedererlangt. Wenn sich die Kreatur nur mit halber Bewegungsrate durch den Bereich bewegt, muss sie keinen Rettungswurf ausführen."
  },
  {
    "id": "2014:kraeuterkundeausruestung",
    "slug": "kraeuterkundeausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Kräuterkundeausrüstung",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Ausrüstung enthält eine Pflanzenschere, Mörser und Stößel, Beutel und Phiolen, mit denen Kräuterkundler Arzneien und Tränke herstellen können. Wenn du im Umgang mit dieser Ausrüstung geübt bist, kannst du deinen Übungsbonus zu allen Attributswürfen addieren, die du zum Identifizieren oder Anwenden von Kräutern ausführst. Außerdem musst du Übung mit dieser Ausrüstung haben, um Gegengift und Heiltränke zu mischen."
  },
  {
    "id": "2014:kriegshammer",
    "slug": "kriegshammer",
    "source": "srd51",
    "edition": "2014",
    "name": "Kriegshammer",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 15,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W10",
      "range": null,
      "propertiesText": "Vielseitig (1W10)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Diese Waffen können mit einer oder zwei Händen geführt werden. Der zweite Schadenswert in Klammern in der Beschreibung gilt, wenn die Waffe mit zwei Händen für einen Nahkampfangriff verwendet wird."
  },
  {
    "id": "2014:kriegspicke",
    "slug": "kriegspicke",
    "source": "srd51",
    "edition": "2014",
    "name": "Kriegspicke",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:kristallkugel",
    "slug": "kristallkugel",
    "source": "srd51",
    "edition": "2014",
    "name": "Kristallkugel",
    "category": "wondrous",
    "rarity": "varies",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ausspähung",
          "effect": {
            "kind": "spell",
            "spell": "Ausspähung",
            "saveDc": 17
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Gedankenlesen",
          "passive": [],
          "powers": [
            {
              "name": "Gedanken wahrnehmen",
              "effect": {
                "kind": "spell",
                "spell": "Gedanken wahrnehmen",
                "saveDc": 17
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Telepathie",
          "passive": [],
          "powers": [
            {
              "name": "Einflüsterung",
              "effect": {
                "kind": "spell",
                "spell": "Einflüsterung",
                "saveDc": 17
              },
              "cost": {
                "kind": "free"
              },
              "uses": {
                "count": 1,
                "recharge": "dawn"
              }
            }
          ]
        },
        {
          "name": "Wahrer Blick",
          "passive": [],
          "powers": []
        }
      ]
    },
    "description": "Eine typische Kristallkugel ist ein sehr seltener Gegenstand und hat einen Durchmesser von etwa 15 Zentimetern. Wenn du sie berührst, kannst du den Zauber Ausspähung (Rettungswurf-SG 17) mit ihr wirken.\n\nDie folgenden Kristallkugel-Varianten sind legendäre Gegenstände und haben zusätzliche Eigenschaften.\n\n**Kristallkugel des Gedankenlesens:** Während du mit der Kristallkugel ausspähst, kannst du als Aktion den Zauber Gedanken wahrnehmen (Rettungswurf-SG 17) wirken. Du kannst dabei Kreaturen als Ziel auswählen, die du im Abstand von bis zu neun Metern vom Sensor des Zaubers sehen kannst. Du musst dich nicht auf Gedanken wahrnehmen konzentrieren, um den Zauber während seiner Wirkungsdauer aufrechtzuerhalten. Er endet jedoch, wenn die Ausspähung endet.\n\n**Kristallkugel der Telepathie:** Während du mit der Kristallkugel ausspähst, kannst du telepathisch mit Kreaturen kommunizieren, die du im Abstand von bis zu neun Metern vom Sensor des Zaubers sehen kannst. Du kannst als Aktion auch den Zauber Einflüsterung (Rettungswurf-SG 17) durch den Sensor auf eine dieser Kreaturen wirken. Du musst dich nicht auf Einflüsterung konzentrieren, um den Zauber während seiner Wirkungsdauer aufrechtzuerhalten. Er endet jedoch, wenn die Ausspähung endet. Nachdem sie verwendet wurde, kann die Kristallkugel erst im nächsten Morgengrauen wieder für Einflüsterung verwendet werden.\n\n**Kristallkugel des Wahren Blicks:** Wenn du durch die Kristallkugel ausspähst, hast du in einem Radius von 36 Metern um den Sensor des Zaubers herum Wahrer Blick."
  },
  {
    "id": "2014:krug-oder-karaffe",
    "slug": "krug-oder-karaffe",
    "source": "srd51",
    "edition": "2014",
    "name": "Krug oder Karaffe",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "cp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:krummsaebel",
    "slug": "krummsaebel",
    "source": "srd51",
    "edition": "2014",
    "name": "Krummsäbel",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "light"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Finesse, leicht",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Finesse:** Wenn du mit einer Waffe mit Finesse angreifst, hast du bei Angriffs- und Schadenswürfen die Wahl zwischen deinem Stärke- oder Geschicklichkeitsmodifikator. Du musst allerdings bei beiden Würfen denselben Modifikator verwenden.\n\n**Leicht:** Leichte Waffen sind klein und einfach zu handhaben, wodurch sie ideal für den Kampf mit zwei Waffen geeignet sind."
  },
  {
    "id": "2014:krummsaebel-der-geschwindigkeit",
    "slug": "krummsaebel-der-geschwindigkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Krummsäbel der Geschwindigkeit",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Krummsäbel",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 1.5,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "light"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Finesse, leicht",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +2 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Außerdem kannst du damit in jedem Zug einen Angriff als Bonusaktion ausführen."
  },
  {
    "id": "2014:kugel-der-drachen",
    "slug": "kugel-der-drachen",
    "source": "srd51",
    "edition": "2014",
    "name": "Kugel der Drachen",
    "category": "wondrous",
    "rarity": "artifact",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W4+3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ausspähung",
          "effect": {
            "kind": "spell",
            "spell": "Ausspähung",
            "saveDc": 18
          },
          "cost": {
            "kind": "charges",
            "amount": 3
          }
        },
        {
          "name": "Magie entdecken",
          "effect": {
            "kind": "spell",
            "spell": "Magie entdecken"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Tageslicht",
          "effect": {
            "kind": "spell",
            "spell": "Tageslicht"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Todesschutz",
          "effect": {
            "kind": "spell",
            "spell": "Todesschutz"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Wunden heilen",
          "effect": {
            "kind": "spell",
            "spell": "Wunden heilen",
            "level": 5
          },
          "cost": {
            "kind": "charges",
            "amount": 3
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Vor ewigen Zeiten führten Elfen und Menschen einen furchtbaren Krieg gegen böse Drachen. Als die Welt dem Untergang geweiht schien, versammelten sich mächtige Magier und wirkten ihre stärksten Zauber, um fünf Kugeln der Drachen − oder Drachenkugeln − zu schaffen und so zu helfen, die Drachen zu besiegen. Jeweils eine Kugel wurde zu einem der fünf Magiertürme gebracht. Dort wurden sie verwendet, um den Krieg bald darauf zu einem siegreichen Ende zu führen. Die Magier nutzten die Kugeln, um Drachen zu sich zu locken und sie dann mit mächtiger Magie zu zerstören.\n\nDie Magiertürme zerfielen im Laufe der Zeit zu Ruinen, die Kugeln wurden zerstört oder verblassten zu Legenden. Es wird angenommen, dass nur drei der Kugeln die Zeiten überdauert haben. Im Laufe der Jahrhunderte wandelte sich ihre Magie. Obwohl sie ihren Hauptzweck noch erfüllen und Drachen herbeirufen, ermöglichen sie auch eine gewisse Kontrolle über Drachen.\n\nJede Kugel enthält die Essenz eines bösen Drachen. Diese Präsenz hasst es, dass der Kugel Magie entlockt wird. Schwache Persönlichkeiten können Gefahr laufen, von einer Kugel versklavt zu werden.\n\nEine Kugel ist eine geätzte Kristallkugel mit einem Durchmesser von rund 25 Zentimetern. Wenn sie verwendet wird, wächst ihr Durchmesser auf rund 50 Zentimeter an und in ihrem Inneren beginnt ein Nebel zu wirbeln.\n\nWenn du auf eine Kugel eingestimmt bist, kannst du als Aktion in die Tiefen der Kugel schauen und ihr Befehlswort aussprechen. Führe dann einen SG-15-Charismawurf aus. Bei einem Erfolg kontrollierst du die Kugel, solange du auf sie eingestimmt bist.\n\nAnderenfalls bist du von der Kugel bezaubert, solange du auf sie eingestimmt bist.\n\nWährend du von der Kugel bezaubert bist, kannst du deine Einstimmung auf sie nicht freiwillig beenden, und die Kugel wirkt beliebig oft Einflüsterung (Rettungswurf-SG 18) auf dich, um dich anzustacheln, die Arbeit an ihren bösen Zielen voranzutreiben.\n\nDie Drachenessenz in der Kugel kann viele verschiedene Ziele haben: Sie kann die Vernichtung eines bestimmten Volks wünschen, Freiheit von der Kugel anstreben, Leid auf der Welt verbreiten wollen, die Vermehrung von Tiamats Gefolgschaft im Sinn haben oder ein anderes Ziel verfolgen, das der SL festlegt.\n\n**Zufällige Eigenschaften:** Eine Kugel der Drachen hat die folgenden zufälligen Eigenschaften:\n\n- zwei kleinere vorteilhafte Eigenschaften\n- eine kleinere nachteilige Eigenschaft\n- eine größere nachteilige Eigenschaft\n\n**Zauber:** Die Kugel hat sieben Ladungen und erhält täglich im Morgengrauen 1W4+3 verbrauchte Ladungen zurück. Wenn du die Kugel kontrollierst, kannst du als Aktion eine oder mehrere Ladungen verbrauchen, um einen der folgenden Zauber mit ihr zu wirken (Rettungswurf-SG 18): Ausspähung (drei Ladungen), Tageslicht (eine Ladung), Todesschutz (zwei Ladungen) oder Wunden heilen (5. Grades, drei Ladungen).\n\nDu kannst außerdem eine Aktion verwenden, um mit der Kugel den Zauber Magie entdecken zu wirken, ohne Ladungen zu verbrauchen.\n\n**Drachen herbeirufen:** Während du die Kugel kontrollierst, kannst du als Aktion das Artefakt dazu bringen, einen telepathischen Ruf auszusenden, der sich 64 Kilometer weit in alle Richtungen ausbreitet. Böse Drachen in Reichweite werden veranlasst, so schnell wie möglich und auf direktem Wege zur Kugel zu kommen. Drachengottheiten wie Tiamat werden von diesem Ruf nicht betroffen. Drachen, die von der Kugel angezogen werden, können dir feindlich gesinnt sein, weil du sie gegen ihren Willen gerufen hast. Nachdem du diese Eigenschaft verwendet hast, kann sie erst eine Stunde später erneut verwendet werden.\n\n**Eine Kugel zerstören:** Eine Kugel der Drachen scheint zerbrechlich zu sein, ist aber gegen die meisten Schadensarten immun. Selbst die Odemwaffen von Drachen können ihr nichts anhaben. Der Zauber Auflösung oder ein guter Treffer mit einer magischen Waffe +3 kann eine Kugel jedoch zerstören."
  },
  {
    "id": "2014:kurzbogen",
    "slug": "kurzbogen",
    "source": "srd51",
    "edition": "2014",
    "name": "Kurzbogen",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "ranged",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": {
        "normal": 24,
        "long": 96
      },
      "propertiesText": "Geschosse (Reichweite 24/96), zweihändig",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst eine Waffe mit der Geschosse-Eigenschaft nur für einen Fernkampfangriff verwenden, wenn du über entsprechende Geschosse verfügst, um mit der Waffe zu schießen. Jedes Mal, wenn du mit der Waffe angreifst, verbrauchst du Geschosse. Diese aus dem Köcher, Beutel oder anderem Behälter zu ziehen, ist Teil des Angriffs. Zum Laden einer Einhandwaffe muss die andere Hand frei sein. Am Ende des Kampfes kannst du das Schlachtfeld nach der Hälfte der verbrauchten Geschosse absuchen.\n\nWenn du eine Waffe mit dieser Eigenschaft im Nahkampf verwendest, wird sie wie eine improvisierte Waffe behandelt (siehe „Improvisierte Waffen“ weiter unten in diesem Abschnitt). Eine Schleuder muss geladen sein, damit du im Nahkampf Schaden damit verursachen kannst.\n\n**Zweihändig:** Diese Waffen müssen mit zwei Händen geführt werden."
  },
  {
    "id": "2014:kurzschwert",
    "slug": "kurzschwert",
    "source": "srd51",
    "edition": "2014",
    "name": "Kurzschwert",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "light"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Finesse, leicht",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Finesse:** Wenn du mit einer Waffe mit Finesse angreifst, hast du bei Angriffs- und Schadenswürfen die Wahl zwischen deinem Stärke- oder Geschicklichkeitsmodifikator. Du musst allerdings bei beiden Würfen denselben Modifikator verwenden.\n\n**Leicht:** Leichte Waffen sind klein und einfach zu handhaben, wodurch sie ideal für den Kampf mit zwei Waffen geeignet sind."
  },
  {
    "id": "2014:lampe",
    "slug": "lampe",
    "source": "srd51",
    "edition": "2014",
    "name": "Lampe",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Lampe spendet in einem Radius von 4,5 Metern helles Licht und im Radius von weiteren neun Metern dämmriges Licht. Sie brennt mit einer Flasche Öl (0,5 Liter) sechs Stunden lang."
  },
  {
    "id": "2014:langbogen",
    "slug": "langbogen",
    "source": "srd51",
    "edition": "2014",
    "name": "Langbogen",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "ranged",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "heavy",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": {
        "normal": 45,
        "long": 180
      },
      "propertiesText": "Geschosse (Reichweite 45/180), schwer, zweihändig",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst eine Waffe mit der Geschosse-Eigenschaft nur für einen Fernkampfangriff verwenden, wenn du über entsprechende Geschosse verfügst, um mit der Waffe zu schießen. Jedes Mal, wenn du mit der Waffe angreifst, verbrauchst du Geschosse. Diese aus dem Köcher, Beutel oder anderem Behälter zu ziehen, ist Teil des Angriffs. Zum Laden einer Einhandwaffe muss die andere Hand frei sein. Am Ende des Kampfes kannst du das Schlachtfeld nach der Hälfte der verbrauchten Geschosse absuchen.\n\nWenn du eine Waffe mit dieser Eigenschaft im Nahkampf verwendest, wird sie wie eine improvisierte Waffe behandelt (siehe „Improvisierte Waffen“ weiter unten in diesem Abschnitt). Eine Schleuder muss geladen sein, damit du im Nahkampf Schaden damit verursachen kannst.\n\n**Schwer:** Kleine Kreaturen sind bei Angriffswürfen mit schweren Waffen im Nachteil. Der Grund ist, dass die Größe und Masse der Waffen ihren effektiven Einsatz erschweren.\n\n**Zweihändig:** Diese Waffen müssen mit zwei Händen geführt werden."
  },
  {
    "id": "2014:langschwert",
    "slug": "langschwert",
    "source": "srd51",
    "edition": "2014",
    "name": "Langschwert",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 15,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W10",
      "range": null,
      "propertiesText": "Vielseitig (1W10)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Diese Waffen können mit einer oder zwei Händen geführt werden. Der zweite Schadenswert in Klammern in der Beschreibung gilt, wenn die Waffe mit zwei Händen für einen Nahkampfangriff verwendet wird."
  },
  {
    "id": "2014:lanze",
    "slug": "lanze",
    "source": "srd51",
    "edition": "2014",
    "name": "Lanze",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W12",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "special",
        "reach"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Besonders, weitreichend",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du ein Ziel im Abstand von bis zu 1,5 Metern von dir mit einer Lanze angreifst, bist du im Nachteil. Außerdem muss eine Lanze mit zwei Händen geführt werden, wenn du nicht reitest.\n\n**Besonders:** Für eine Waffe mit der Eigenschaft Besonders gelten besondere Regeln zur Nutzung, die in der Waffenbeschreibung erklärt werden (siehe „Besondere Waffen“ weiter unten in diesem Abschnitt).\n\n**Weitreichend:** Mit dieser Waffe steigt die normale Angriffsreichweite um zusätzliche 1,5 Meter. Dies gilt auch für Gelegenheitsangriffe."
  },
  {
    "id": "2014:laterne-abdeckbar",
    "slug": "laterne-abdeckbar",
    "source": "srd51",
    "edition": "2014",
    "name": "Laterne (abdeckbar)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine abdeckbare Laterne spendet im Radius von neun Metern helles Licht sowie im Radius von weiteren neun Metern dämmriges Licht. Sie brennt mit einer Flasche Öl (0,5 Liter) sechs Stunden lang. Du kannst als Aktion die Haube absenken und so das Licht auf dämmriges Licht in einem Radius von 1,5 Metern reduzieren."
  },
  {
    "id": "2014:laterne-blendlaterne",
    "slug": "laterne-blendlaterne",
    "source": "srd51",
    "edition": "2014",
    "name": "Laterne (Blendlaterne)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Blendlaterne strahlt in einem Kegel von 18 Metern helles Licht und über weitere 18 Meter dämmriges Licht aus. Sie brennt mit einer Flasche Öl (0,5 Liter) sechs Stunden lang."
  },
  {
    "id": "2014:laterne-der-enttarnung",
    "slug": "laterne-der-enttarnung",
    "source": "srd51",
    "edition": "2014",
    "name": "Laterne der Enttarnung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn sie verwendet wird, brennt diese Blendlaterne mit 0,5 Litern Öl sechs Stunden lang und spendet im Radius von neun Metern helles Licht und im Radius von weiteren neun Metern dämmriges Licht. Unsichtbare Kreaturen und Gegenstände sind sichtbar, solange sie sich im hellen Licht der Laterne befinden. Du kannst als Aktion die Haube absenken und so das Licht auf dämmriges Licht in einem Radius von 1,5 Metern reduzieren."
  },
  {
    "id": "2014:laute",
    "slug": "laute",
    "source": "srd51",
    "edition": "2014",
    "name": "Laute",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 35,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die häufigsten Musikinstrument-Arten sind beispielhaft in der Tabelle angegeben. Wenn du im Umgang mit Musikinstrumenten geübt bist, kannst du deinen Übungsbonus zu Attributswürfen addieren, die du ausführst, um mit dem Instrument Musik zu machen. Ein Barde kann ein Musikinstrument als Zauberfokus verwenden. Jede Art von Musikinstrument erfordert eigene Übung."
  },
  {
    "id": "2014:ledererwerkzeuge",
    "slug": "ledererwerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Ledererwerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:lederruestung",
    "slug": "lederruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Lederrüstung",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "light",
      "armorClass": 11,
      "strength": null,
      "stealthDisadvantage": false
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die Brustplatte und Schulterstücke dieser Rüstung sind aus Leder gefertigt, das in Öl gekocht wurde, um es zu härten. Der Rest der Rüstung besteht aus weicheren und flexibleren Materialien."
  },
  {
    "id": "2014:leichter-hammer",
    "slug": "leichter-hammer",
    "source": "srd51",
    "edition": "2014",
    "name": "Leichter Hammer",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W4",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "light",
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Leicht, Wurfwaffe (Reichweite 6/18)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Leicht:** Leichte Waffen sind klein und einfach zu handhaben, wodurch sie ideal für den Kampf mit zwei Waffen geeignet sind.\n\n**Wurfwaffe:** Du kannst Waffen mit dieser Eigenschaft werfen, um einen Fernkampfangriff auszuführen. Wenn die Waffe eine Nahkampfwaffe ist, verwendest du denselben Attributsmodifikator für diesen Angriffs- und Schadenswurf wie für einen Nahkampfangriff mit der Waffe. Wirfst du zum Beispiel ein Beil, verwendest du deine Stärke, und wenn du einen Dolch wirfst, kannst du entweder deine Stärke oder deine Geschicklichkeit verwenden, da der Dolch die Finesse-Eigenschaft hat."
  },
  {
    "id": "2014:leier",
    "slug": "leier",
    "source": "srd51",
    "edition": "2014",
    "name": "Leier",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 30,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die häufigsten Musikinstrument-Arten sind beispielhaft in der Tabelle angegeben. Wenn du im Umgang mit Musikinstrumenten geübt bist, kannst du deinen Übungsbonus zu Attributswürfen addieren, die du ausführst, um mit dem Instrument Musik zu machen. Ein Barde kann ein Musikinstrument als Zauberfokus verwenden. Jede Art von Musikinstrument erfordert eigene Übung."
  },
  {
    "id": "2014:leiter-3-meter",
    "slug": "leiter-3-meter",
    "source": "srd51",
    "edition": "2014",
    "name": "Leiter (3 Meter)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": 12.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:leitfaden-der-fuehrungskraft-und-der-einflussnahme",
    "slug": "leitfaden-der-fuehrungskraft-und-der-einflussnahme",
    "source": "srd51",
    "edition": "2014",
    "name": "Leitfaden der Führungskraft und der Einflussnahme",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Studieren",
          "effect": {
            "kind": "adjustment",
            "change": {
              "kind": "stat",
              "stat": "charisma",
              "operation": "add",
              "value": 2,
              "maximum": 22
            }
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magisch geladene Buch enthält Richtlinien zur Beeinflussung und Bezauberung anderer. Wenn du über einen Zeitraum von maximal sechs Tagen 48 Stunden damit verbringst, den Inhalt des Buchs zu studieren und seine Anleitungen zu befolgen, erhöhen sich dein Charismawert und dein Maximalwert für Charisma um 2. Das Handbuch verliert dann seine Magie, erhält sie jedoch nach einem Jahrhundert zurück."
  },
  {
    "id": "2014:leitfaden-des-klaren-denkens",
    "slug": "leitfaden-des-klaren-denkens",
    "source": "srd51",
    "edition": "2014",
    "name": "Leitfaden des klaren Denkens",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Studieren",
          "effect": {
            "kind": "adjustment",
            "change": {
              "kind": "stat",
              "stat": "intelligence",
              "operation": "add",
              "value": 2,
              "maximum": 22
            }
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magisch geladene Buch enthält Gedächtnis- und Logikübungen. Wenn du über einen Zeitraum von maximal sechs Tagen 48 Stunden damit verbringst, den Inhalt des Buchs zu studieren und seine Anleitungen zu befolgen, erhöhen sich dein Intelligenzwert und dein Maximalwert für Intelligenz um 2. Das Handbuch verliert dann seine Magie, erhält sie jedoch nach einem Jahrhundert zurück."
  },
  {
    "id": "2014:leitfaden-des-verstaendnisses",
    "slug": "leitfaden-des-verstaendnisses",
    "source": "srd51",
    "edition": "2014",
    "name": "Leitfaden des Verständnisses",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Studieren",
          "effect": {
            "kind": "adjustment",
            "change": {
              "kind": "stat",
              "stat": "wisdom",
              "operation": "add",
              "value": 2,
              "maximum": 22
            }
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magisch geladene Buch enthält Intuitions- und Verständnisübungen. Wenn du über einen Zeitraum von maximal sechs Tagen 48 Stunden damit verbringst, den Inhalt des Buchs zu studieren und seine Anleitungen zu befolgen, erhöhen sich dein Weisheitswert und dein Maximalwert für Weisheit um 2. Das Handbuch verliert dann seine Magie, erhält sie jedoch nach einem Jahrhundert zurück."
  },
  {
    "id": "2014:liebestrank",
    "slug": "liebestrank",
    "source": "srd51",
    "edition": "2014",
    "name": "Liebestrank",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
                "changes": [],
                "condition": "charmed"
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du wirst von der nächsten Kreatur eine Stunde lang bezaubert, die du innerhalb von zehn Minuten nach dem Trinken dieses Tranks siehst. Wenn du Spezies und Geschlecht der Kreatur normalerweise attraktiv findest, siehst du sie als deine wahre Liebe an, solange du bezaubert bist. Die rosafarbene, sprudelnde Flüssigkeit des Tranks enthält eine leicht übersehbare Blase in Herzform."
  },
  {
    "id": "2014:lupe",
    "slug": "lupe",
    "source": "srd51",
    "edition": "2014",
    "name": "Lupe",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 100,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "against": "examining"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Vergrößerungsglas ermöglicht es dir, kleine Objekte näher in Augenschein zu nehmen.\n\nEs ist außerdem ein guter Ersatz für Feuerstein und Feuerstahl. Zum Entzünden eines Feuers mit einer Lupe benötigst du eine Lichtquelle, die so hell wie die Sonne ist und sich bündeln lässt, Zunder zum Anzünden und etwa fünf Minuten Zeit. Eine Lupe verleiht bei allen Attributswürfen einen Vorteil, die zum Einschätzen oder Untersuchen eines kleinen oder sehr detailreichen Gegenstandes ausgeführt werden."
  },
  {
    "id": "2014:malereizubehoer",
    "slug": "malereizubehoer",
    "source": "srd51",
    "edition": "2014",
    "name": "Malereizubehör",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:mantel-des-zauberwiderstands",
    "slug": "mantel-des-zauberwiderstands",
    "source": "srd51",
    "edition": "2014",
    "name": "Mantel des Zauberwiderstands",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "spells"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Mantel trägst, bist du bei Rettungswürfen gegen Zauber im Vorteil."
  },
  {
    "id": "2014:materialkomponentenbeutel",
    "slug": "materialkomponentenbeutel",
    "source": "srd51",
    "edition": "2014",
    "name": "Materialkomponentenbeutel",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Materialkomponentenbeutel ist ein kleiner, wasserdichter Ledergürtelbeutel, der alle Materialkomponenten und andere besonderen Gegenstände enthält, die du zum Wirken deiner Zauber benötigst − mit Ausnahme von Komponenten mit spezifischen Kosten (siehe Zauberbeschreibung)."
  },
  {
    "id": "2014:maurerwerkzeuge",
    "slug": "maurerwerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Maurerwerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 4,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:medaillon-der-gedanken",
    "slug": "medaillon-der-gedanken",
    "source": "srd51",
    "edition": "2014",
    "name": "Medaillon der Gedanken",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Gedanken wahrnehmen",
          "effect": {
            "kind": "spell",
            "spell": "Gedanken wahrnehmen",
            "saveDc": 13
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Das Medaillon hat drei Ladungen. Wenn du es trägst, kannst du als Aktion eine Ladung verbrauchen, um den Zauber Gedanken wahrnehmen (Rettungswurf-SG 13) damit zu wirken. Das Medaillon erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück."
  },
  {
    "id": "2014:metallkuegelchen-beutel-mit-1-000-stueck",
    "slug": "metallkuegelchen-beutel-mit-1-000-stueck",
    "source": "srd51",
    "edition": "2014",
    "name": "Metallkügelchen (Beutel mit 1.000 Stück)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst als Aktion diese Metallkügelchen auf einer quadratischen Fläche verschütten, die eine maximale Kantenlänge von drei Metern hat. Wenn sich eine Kreatur durch diesen Bereich bewegt, muss sie einen SG-10-Geschicklichkeitsrettungswurf bestehen, um nicht hinzufallen. Wenn sich die Kreatur nur mit halber Bewegungsrate durch den Bereich bewegt, muss sie keinen Rettungswurf ausführen."
  },
  {
    "id": "2014:mithralruestung",
    "slug": "mithralruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Mithralrüstung",
    "category": "armor",
    "rarity": "uncommon",
    "variant": "mittelschwer oder schwer, nicht Fell",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [],
      "unhinderedArmor": true
    },
    "description": "Mithral ist ein leichtes, flexibles Metall.\n\nMithralkettenhemden oder -brustplatten können unter normalen Kleidungsstücken getragen werden. Wenn die Rüstung normalerweise einen Nachteil bei Geschicklichkeitswürfen (Heimlichkeit) verleiht oder eine Stärkevoraussetzung hat, gilt bei der Mithralrüstung keines von beidem."
  },
  {
    "id": "2014:morgenstern",
    "slug": "morgenstern",
    "source": "srd51",
    "edition": "2014",
    "name": "Morgenstern",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 15,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:nachtbrille",
    "slug": "nachtbrille",
    "source": "srd51",
    "edition": "2014",
    "name": "Nachtbrille",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "sense",
            "sense": "darkvision",
            "value": 18
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese dunkle Brille gibt dir Dunkelsicht auf eine Entfernung von bis zu 18 Metern. Hast du bereits Dunkelsicht, so erhöht diese Brille deine Sichtweite um 18 Meter."
  },
  {
    "id": "2014:navigationswerkzeuge",
    "slug": "navigationswerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Navigationswerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Instrumente werden zur Navigation auf See verwendet. Wenn du im Umgang mit Navigationswerkzeugen geübt bist, kannst du Schiffskurse berechnen und Seekarten nutzen. Außerdem kannst deinen Übungsbonus zu Attributswürfen hinzufügen, wenn du diese Werkzeuge verwendest, um dich auf See nicht zu verirren."
  },
  {
    "id": "2014:netz",
    "slug": "netz",
    "source": "srd51",
    "edition": "2014",
    "name": "Netz",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "ranged",
      "damage": null,
      "extraDamage": [],
      "ability": null,
      "properties": [
        "special",
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 1.5,
        "long": 4.5
      },
      "propertiesText": "Besonders, Wurfwaffe (Reichweite 1,5/4,5)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine höchstens große Kreatur, die mit einem Netz getroffen wird, ist festgesetzt, bis sie sich befreien kann oder befreit wird. Ein Netz hat keinen Einfluss auf formlose Kreaturen oder riesige beziehungsweise größere Kreaturen. Kreaturen können ihre Aktion verwenden, um einen SG-10-Stärkewurf auszuführen und sich oder eine andere Kreatur in Reichweite bei einem Erfolg zu befreien. Werden dem Netz 5 Punkte Hiebschaden (RK 10) zugefügt, wird die Kreatur ebenfalls befreit, ohne sie zu verletzen. Der Effekt endet und das Netz wird zerstört.\n\nWenn du eine Aktion, Bonusaktion oder Reaktion verwendest, um mit einem Netz anzugreifen, kannst du nur einen Angriff ausführen, egal, wie viele Angriffe du normalerweise ausführen könntest.\n\n**Besonders:** Für eine Waffe mit der Eigenschaft Besonders gelten besondere Regeln zur Nutzung, die in der Waffenbeschreibung erklärt werden (siehe „Besondere Waffen“ weiter unten in diesem Abschnitt).\n\n**Wurfwaffe:** Du kannst Waffen mit dieser Eigenschaft werfen, um einen Fernkampfangriff auszuführen. Wenn die Waffe eine Nahkampfwaffe ist, verwendest du denselben Attributsmodifikator für diesen Angriffs- und Schadenswurf wie für einen Nahkampfangriff mit der Waffe. Wirfst du zum Beispiel ein Beil, verwendest du deine Stärke, und wenn du einen Dolch wirfst, kannst du entweder deine Stärke oder deine Geschicklichkeit verwenden, da der Dolch die Finesse-Eigenschaft hat."
  },
  {
    "id": "2014:nimmervoller-beutel",
    "slug": "nimmervoller-beutel",
    "source": "srd51",
    "edition": "2014",
    "name": "Nimmervoller Beutel",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 7.5,
    "weapon": null,
    "armor": null,
    "container": {
      "capacity": 250,
      "weightless": true
    },
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Das Innere dieses Beutels ist wesentlich größer als seine Außenmaße: Seine Öffnung hat einen Durchmesser von etwa 0,6 Metern und er ist 1,2 Meter tief. Der Beutel kann bis zu 250 Kilogramm und maximal 1.792 Liter fassen. Der Beutel wiegt unabhängig von seinem Inhalt 7,5 Kilogramm. Das Herausholen eines Gegenstands aus dem Beutel erfordert eine Aktion.\n\nWenn er überfüllt, durchbohrt oder zerrissen wird, zerreißt und zerstört dies den Beutel, und sein Inhalt wird in der Astralebene zerstreut. Wenn der Beutel umgestülpt wird, fällt sein gesamter Inhalt unbeschädigt heraus. Bevor er wieder genutzt werden kann, muss er jedoch wieder auf rechts gedreht werden. Atmende Kreaturen können bis zu zehn Minuten darin überleben (geteilt durch die Anzahl an Kreaturen im Beutel, mindestens eine Minute), bevor sie beginnen zu ersticken.\n\nWenn ein Nimmervoller Beutel in den extradimensionalen Raum eines Praktischen Rucksacks, eines Tragbaren Lochs oder eines ähnlichen Gegenstands gelangt, zerstört dies sofort beide Gegenstände, und ein Tor in die Astralebene öffnet sich. Das Tor erscheint dort, wo der eine Gegenstand in den anderen gelangt ist. Kreaturen im Abstand von bis zu drei Metern vom Tor werden hineingezogen und an einen zufälligen Ort auf der Astralebene transportiert. Dann schließt sich das Tor. Das Tor funktioniert nur in eine Richtung und kann nicht wieder geöffnet werden."
  },
  {
    "id": "2014:oel-flasche",
    "slug": "oel-flasche",
    "source": "srd51",
    "edition": "2014",
    "name": "Öl (Flasche)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Öl gibt es meist in Lehmflaschen zu je 0,5 Liter. Du kannst als Aktion das Öl aus dieser Flasche auf eine Kreatur im Abstand von bis zu 1,5 Metern von dir spritzen oder die Flasche bis zu sechs Meter weit werfen, wobei sie beim Aufprall zerbricht. Führe einen Fernkampfangriff gegen eine Kreatur oder ein Ziel deiner Wahl aus, wobei du das Öl als improvisierte Waffe einsetzt. Bei einem Treffer ist das Ziel mit Öl bedeckt. Wenn das Ziel Feuerschaden erleidet, bevor das Öl (nach einer Minute) trocknet, bewirkt das brennende Öl zusätzlich fünf Punkte Feuerschaden. Du kannst auch eine Flasche Öl auf den Boden gießen, um eine Fläche von 1,5 Metern mal 1,5 Metern zu bedecken, sofern die Oberfläche eben ist. Wird es angezündet, brennt das Öl zwei Runden lang und fügt jeder Kreatur, die diesen Bereich betritt oder die ihren Zug in diesem Bereich beendet, 5 Punkte Feuerschaden zu. Eine Kreatur kann diesen Schaden nur einmal pro Zug erleiden."
  },
  {
    "id": "2014:oel-der-glaette",
    "slug": "oel-der-glaette",
    "source": "srd51",
    "edition": "2014",
    "name": "Öl der Glätte",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Auftragen",
          "effect": {
            "kind": "actions",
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
            ]
          },
          "cost": {
            "kind": "consume"
          }
        },
        {
          "name": "Ausgießen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese klebrige, schwarze Salbe wirkt im Gefäß sehr dickflüssig und zäh, verteilt sich aber schnell, wenn sie ausgegossen wird. Das Öl kann eine höchstens mittelgroße Kreatur mit all ihrer getragenen und mitgeführten Ausrüstung bedecken (für jede Größenkategorie über mittelgroß wird eine weitere Phiole benötigt). Das Auftragen des Öls dauert zehn Minuten. Die vom Öl bedeckte Kreatur erhält dann für acht Stunden den Effekt des Zaubers Bewegungsfreiheit.\n\nAlternativ kann das Öl als Aktion auf den Boden gegossen werden, wo es einen quadratischen Bereich mit einer Kantenlänge von drei Metern bedeckt.\n\nEs dupliziert in diesem Bereich acht Stunden lang den Effekt des Zaubers Schmieren."
  },
  {
    "id": "2014:oel-der-koerperlosigkeit",
    "slug": "oel-der-koerperlosigkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Öl der Körperlosigkeit",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Auftragen",
          "effect": {
            "kind": "actions",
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
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "An der Außenseite des Behälters bilden sich Tropfen dieses trübgrauen Öls, die schnell verdunsten. Das Öl kann eine höchstens mittelgroße Kreatur mit all ihrer getragenen und mitgeführten Ausrüstung bedecken (für jede Größenkategorie über mittelgroß wird eine weitere Phiole benötigt). Das Auftragen des Öls dauert zehn Minuten. Die vom Öl bedeckte Kreatur erhält eine Stunde lang den Effekt des Zaubers Ätherische Gestalten."
  },
  {
    "id": "2014:oel-der-schaerfe",
    "slug": "oel-der-schaerfe",
    "source": "srd51",
    "edition": "2014",
    "name": "Öl der Schärfe",
    "category": "potion",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Auftragen",
          "effect": {
            "kind": "actions",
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
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "In diesem klaren, gelatineartigen Öl glitzern winzige, extrem dünne Silbersplitter. Das Öl kann eine Hieb- oder Stichwaffe oder bis zu fünf Hieb- oder Stichgeschosse bedecken. Das Auftragen des Öls dauert eine Minute. Der eingeölte Gegenstand ist eine Stunde lang magisch und hat einen Bonus von +3 auf Angriffs- und Schadenswürfe."
  },
  {
    "id": "2014:panfloete",
    "slug": "panfloete",
    "source": "srd51",
    "edition": "2014",
    "name": "Panflöte",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 12,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die häufigsten Musikinstrument-Arten sind beispielhaft in der Tabelle angegeben. Wenn du im Umgang mit Musikinstrumenten geübt bist, kannst du deinen Übungsbonus zu Attributswürfen addieren, die du ausführst, um mit dem Instrument Musik zu machen. Ein Barde kann ein Musikinstrument als Zauberfokus verwenden. Jede Art von Musikinstrument erfordert eigene Übung."
  },
  {
    "id": "2014:panzerhandschuhe-der-ogerkraft",
    "slug": "panzerhandschuhe-der-ogerkraft",
    "source": "srd51",
    "edition": "2014",
    "name": "Panzerhandschuhe der Ogerkraft",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "strength",
            "operation": "atLeast",
            "value": 19
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Panzerhandschuhe trägst, ist dein Stärkewert 19. Sie haben keinen Effekt, wenn er bereits 19 oder höher ist."
  },
  {
    "id": "2014:papier-ein-blatt",
    "slug": "papier-ein-blatt",
    "source": "srd51",
    "edition": "2014",
    "name": "Papier (ein Blatt)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "sp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:parfuem-phiole",
    "slug": "parfuem-phiole",
    "source": "srd51",
    "edition": "2014",
    "name": "Parfüm (Phiole)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:peitsche",
    "slug": "peitsche",
    "source": "srd51",
    "edition": "2014",
    "name": "Peitsche",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W4",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "reach"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Finesse, weitreichend",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Finesse:** Wenn du mit einer Waffe mit Finesse angreifst, hast du bei Angriffs- und Schadenswürfen die Wahl zwischen deinem Stärke- oder Geschicklichkeitsmodifikator. Du musst allerdings bei beiden Würfen denselben Modifikator verwenden.\n\n**Weitreichend:** Mit dieser Waffe steigt die normale Angriffsreichweite um zusätzliche 1,5 Meter. Dies gilt auch für Gelegenheitsangriffe."
  },
  {
    "id": "2014:pergament-ein-blatt",
    "slug": "pergament-ein-blatt",
    "source": "srd51",
    "edition": "2014",
    "name": "Pergament (ein Blatt)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:perle-der-kraft",
    "slug": "perle-der-kraft",
    "source": "srd51",
    "edition": "2014",
    "name": "Perle der Kraft",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 8,
      "recharge": null,
      "start": {
        "dice": "1W4+4"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese kleine schwarze Kugel hat einen Durchmesser von etwa zwei Zentimetern und wiegt rund 30 Gramm. Üblicherweise finden sich 1W4+4 Perlen der Kraft auf einmal.\n\nDu kannst die Perle als Aktion bis zu 18 Meter weit werfen. Die Perle explodiert beim Aufprall und wird zerstört. Jede Kreatur in einem Radius von drei Metern um den Punkt, an dem die Perle aufgetroffen ist, muss einen SG-15-Geschicklichkeitsrettungswurf bestehen, oder sie erleidet 5W4 Energieschaden. Dann umschließt eine Sphäre aus transparenter Energie den Bereich eine Minute lang. Jede Kreatur, deren Rettungswurf scheitert und die sich vollständig im betroffenen Bereich befindet, ist in der Sphäre gefangen. Kreaturen, die ihren Rettungswurf bestehen oder die sich nur teilweise im betroffenen Bereich befinden, werden vom Zentrum der Sphäre weggestoßen, bis sie außerhalb ihres Bereichs sind. Nur Atemluft kann die Wand der Sphäre passieren. Angriffe oder andere Effekte bleiben außen vor.\n\nEine gefangene Kreatur kann sich als Aktion gegen die Wand der Sphäre lehnen und die Sphäre so bis zur halben Schrittbewegungsrate der Kreatur bewegen. Die Sphäre kann aufgehoben werden. Dank ihrer Magie wiegt sie unabhängig vom Gewicht der Kreaturen in ihrem Inneren nur 0,5 Kilogramm."
  },
  {
    "id": "2014:perle-der-macht",
    "slug": "perle-der-macht",
    "source": "srd51",
    "edition": "2014",
    "name": "Perle der Macht",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Zauberplatz zurückerhalten",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Solange du diese Perle bei dir trägst, kannst du als Aktion ihr Befehlswort aussprechen und einen verbrauchten Zauberplatz zurückerhalten. Wenn der verbrauchte Platz ein Platz des 4. oder höheren Grades war, ist der neue Platz ein Zauberplatz des 3. Grades. Nachdem du die Perle verwendet hast, kannst du sie erst im nächsten Morgengrauen erneut verwenden."
  },
  {
    "id": "2014:pfeil-des-toetens",
    "slug": "pfeil-des-toetens",
    "source": "srd51",
    "edition": "2014",
    "name": "Pfeil des Tötens",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Pfeil",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Pfeil des Tötens ist eine magische Waffe, die erschaffen wurde, um eine bestimmte Art Kreatur zu töten. Manche sind spezifischer als andere. Es gibt zum Beispiel Pfeile des Drachentötens und Pfeile des Blauer-Drachen-Tötens. Wenn eine Kreatur, deren Typ, Volk oder Gruppe mit einem Pfeil des Tötens verbunden ist, durch den Pfeil Schaden erleidet, muss die Kreatur einen SG-17-Konstitutionsrettungswurf bestehen. Scheitert der Wurf, erleidet sie zusätzlich 6W10 Stichschaden, anderenfalls die Hälfte.\n\nNachdem ein Pfeil des Tötens einer Kreatur seinen zusätzlichen Schaden zugefügt hat, wird er zu einem nichtmagischen Pfeil.\n\nEs gibt auch andere magische Geschosse dieser Art, zum Beispiel Bolzen des Tötens für Armbrüste. Pfeile sind allerdings am üblichsten."
  },
  {
    "id": "2014:pfeile",
    "slug": "pfeile",
    "source": "srd51",
    "edition": "2014",
    "name": "Pfeile",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.025,
    "bundle": 20,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:pfeilfangender-schild",
    "slug": "pfeilfangender-schild",
    "source": "srd51",
    "edition": "2014",
    "name": "Pfeilfangender Schild",
    "category": "armor",
    "rarity": "rare",
    "variant": "Schild",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild trägst, erhältst du einen Bonus von +2 gegen Fernkampfangriffe auf deine RK. Dieser Bonus des Schildes wirkt zusätzlich zu seinem normalen Bonus auf die RK. Wenn ein Angreifer einen Fernkampfangriff gegen ein Ziel im Abstand von bis zu 1,5 Metern von dir ausführt, kannst du außerdem als Reaktion selbst das Ziel werden."
  },
  {
    "id": "2014:phiole",
    "slug": "phiole",
    "source": "srd51",
    "edition": "2014",
    "name": "Phiole",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:pike",
    "slug": "pike",
    "source": "srd51",
    "edition": "2014",
    "name": "Pike",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 9,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W10",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "reach",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, weitreichend, zweihändig",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Kleine Kreaturen sind bei Angriffswürfen mit schweren Waffen im Nachteil. Der Grund ist, dass die Größe und Masse der Waffen ihren effektiven Einsatz erschweren.\n\n**Weitreichend:** Mit dieser Waffe steigt die normale Angriffsreichweite um zusätzliche 1,5 Meter. Dies gilt auch für Gelegenheitsangriffe.\n\n**Zweihändig:** Diese Waffen müssen mit zwei Händen geführt werden."
  },
  {
    "id": "2014:plattenpanzer",
    "slug": "plattenpanzer",
    "source": "srd51",
    "edition": "2014",
    "name": "Plattenpanzer",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 750,
      "coin": "gp"
    },
    "weight": 20,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 15,
      "strength": null,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Plattenpanzer besteht aus geformten Metallplatten, die den Großteil des Körpers bedecken. Die Beine werden allerdings nur durch einfache Beinschienen geschützt, die mit Lederriemen befestigt sind."
  },
  {
    "id": "2014:praktischer-rucksack",
    "slug": "praktischer-rucksack",
    "source": "srd51",
    "edition": "2014",
    "name": "Praktischer Rucksack",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2.5,
    "weapon": null,
    "armor": null,
    "container": {
      "capacity": 60,
      "weightless": true
    },
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Rucksack hat eine mittlere Tasche und zwei Seitentaschen, die alle einen extradimensionalen Raum enthalten. Jede Seitentasche kann bis zu zehn Kilogramm Material aufnehmen, solange dessen Volumen nicht größer als 56 Liter ist. Die große mittlere Tasche kann bis zu 224 Liter oder 40 Kilogramm Material aufnehmen. Der Rucksack wiegt unabhängig von seinem Inhalt immer 2,5 Kilogramm.\n\nEinen Gegenstand in den Rucksack zu legen folgt den normalen Regeln zur Interaktion mit Gegenständen. Das Herausholen eines Gegenstands aus dem Rucksack erfordert eine Aktion. Wenn du in den Rucksack greifst, um einen bestimmten Gegenstand herauszuholen, ist der entsprechende Gegenstand auf magische Weise obenauf.\n\nFür den Rucksack gelten einige Einschränkungen. Wenn er überlastet, von einem Gegenstand durchbohrt oder zerrissen wird, zerbirst der Rucksack und wird zerstört. Wenn der Rucksack zerstört wird, geht sein Inhalt für immer verloren. Nur Artefakte erscheinen an einem zufälligen Ort wieder. Wenn der Rucksack umgestülpt wird, fällt sein gesamter Inhalt unbeschädigt heraus. Bevor er wieder genutzt werden kann, muss er jedoch wieder auf rechts gedreht werden. Wenn eine atmende Kreatur in den Rucksack gelegt wird, kann die Kreatur bis zu zehn Minuten lang überleben.\n\nDanach beginnt sie zu ersticken.\n\nWenn der Rucksack in den extradimensionalen Raum eines Nimmervollen Beutels, eines Tragbaren Lochs oder eines ähnlichen Gegenstands gelangt, zerstört dies sofort beide Gegenstände, und ein Tor in die Astralebene öffnet sich. Das Tor erscheint dort, wo der eine Gegenstand in den anderen gelangt ist. Kreaturen im Abstand von bis zu drei Metern vom Tor werden hineingezogen und an einen zufälligen Ort auf der Astralebene transportiert. Dann schließt sich das Tor. Das Tor funktioniert nur in eine Richtung und kann nicht wieder geöffnet werden."
  },
  {
    "id": "2014:priesterausruestung",
    "slug": "priesterausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Priesterausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 19,
      "coin": "gp"
    },
    "weight": 9,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "rucksack",
        "quantity": 1
      },
      {
        "slug": "decke",
        "quantity": 1
      },
      {
        "slug": "kerze",
        "quantity": 10
      },
      {
        "slug": "zunderkaestchen",
        "quantity": 1
      },
      {
        "slug": "rationen-1-tag",
        "quantity": 2
      },
      {
        "slug": "wasserschlauch",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Rucksack, eine Decke, zehn Kerzen, ein Zunderkästchen, ein Klingelbeutel, zwei Blöcke Weihrauch, ein Räuchergefäß, ein Gewand, zwei Tagesrationen und ein Wasserschlauch."
  },
  {
    "id": "2014:rammbock-tragbar",
    "slug": "rammbock-tragbar",
    "source": "srd51",
    "edition": "2014",
    "name": "Rammbock (tragbar)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 4,
      "coin": "gp"
    },
    "weight": 17.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "abilityCheck",
              "ability": "strength",
              "against": "breakingDoors"
            },
            "amount": 4
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Mit einem tragbaren Rammbock kannst du Türen aufbrechen. Dabei erhältst du einen Bonus von +4 auf den Stärkewurf. Ein anderer Charakter kann dir helfen, den Rammbock zu verwenden. Dadurch bist du bei diesem Wurf im Vorteil."
  },
  {
    "id": "2014:rapier",
    "slug": "rapier",
    "source": "srd51",
    "edition": "2014",
    "name": "Rapier",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Finesse",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Finesse:** Wenn du mit einer Waffe mit Finesse angreifst, hast du bei Angriffs- und Schadenswürfen die Wahl zwischen deinem Stärke- oder Geschicklichkeitsmodifikator. Du musst allerdings bei beiden Würfen denselben Modifikator verwenden."
  },
  {
    "id": "2014:rationen-1-tag",
    "slug": "rationen-1-tag",
    "source": "srd51",
    "edition": "2014",
    "name": "Rationen (1 Tag)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Rationen bestehen aus getrocknetem Essen, das sich gut für längere Reisen eignet. Sie enthalten beispielsweise getrocknetes Fleisch, Hartzwieback, Nüsse und Trockenobst."
  },
  {
    "id": "2014:rauchfass-der-luftelementar-herrschaft",
    "slug": "rauchfass-der-luftelementar-herrschaft",
    "source": "srd51",
    "edition": "2014",
    "name": "Rauchfass der Luftelementar-Herrschaft",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Beschwören",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Luftelementar"
                ],
                "count": 1,
                "exclusive": true
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn in diesem Räuchergefäß Weihrauch brennt, kannst du als Aktion das Befehlswort für das Rauchfass aussprechen und einen Luftelementar beschwören, als hättest du den Zauber Elementar beschwören gewirkt. Das Rauchfass kann erst im nächsten Morgengrauen wieder auf diese Weise verwendet werden.\n\nDieses 15 Zentimeter breite und 30 Zentimeter hohe Gefäß ähnelt einem Kelch mit einer dekorierten Abdeckung. Es wiegt 0,5 Kilogramm."
  },
  {
    "id": "2014:rauchflasche",
    "slug": "rauchflasche",
    "source": "srd51",
    "edition": "2014",
    "name": "Rauchflasche",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Obwohl sie mit einem Bleistopfen versiegelt ist, dringt aus dieser 0,5 Kilogramm schweren Flasche Rauch. Wenn du eine Aktion verwendest, um den Stopfen herauszuziehen, quillt in einem Radius von 18 Metern um die Flasche eine dichte Rauchwolke hervor. Der Bereich der Wolke ist komplett verschleiert. Mit jeder Minute, die die Flasche geöffnet und innerhalb der Wolke bleibt, vergrößert sich der Radius um 1,5 Meter, bis der Maximalradius von 36 Metern erreicht ist.\n\nDie Wolke bleibt bestehen, solange die Flasche geöffnet ist. Um die Flasche zu schließen, musst du als Aktion ihr Befehlswort aussprechen. Nachdem die Flasche verschlossen wurde, löst sich die Wolke innerhalb von zehn Minuten auf. Mäßiger Wind (17,6 bis 32 Kilometer pro Stunde) kann den Rauch in einer Minute verwehen, und starker Wind (33,6 Kilometer pro Stunde oder mehr) braucht dafür nur eine Runde."
  },
  {
    "id": "2014:reisegeschirr",
    "slug": "reisegeschirr",
    "source": "srd51",
    "edition": "2014",
    "name": "Reisegeschirr",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "sp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Blechdose enthält eine Tasse und einfaches Besteck. Sie besteht aus zwei Hälften, von denen eine als Kochpfanne und die andere als Teller oder flache Schüssel verwendet werden kann."
  },
  {
    "id": "2014:restaurative-salbe",
    "slug": "restaurative-salbe",
    "source": "srd51",
    "edition": "2014",
    "name": "Restaurative Salbe",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 5,
      "recharge": null,
      "start": {
        "dice": "1W4+1"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Einnehmen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "heal",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "amount": "entered",
                "roll": {
                  "dice": "2W8",
                  "bonus": 2
                }
              },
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
              }
            ]
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Glasgefäß hat einen Durchmesser von 7,5 Zentimetern und enthält 1W4+1 Dosen einer zähen Salbe, die leicht nach Aloe riecht. Das Glas und die Salbe wiegen zusammen 250 Gramm.\n\nEine Dosis der Salbe kann als Aktion geschluckt oder auf die Haut aufgetragen werden. Die so behandelte Kreatur erhält 2W8+2 Trefferpunkte zurück, ist nicht mehr vergiftet und von allen Krankheiten geheilt."
  },
  {
    "id": "2014:riesentoeter",
    "slug": "riesentoeter",
    "source": "srd51",
    "edition": "2014",
    "name": "Riesentöter",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebige Axt oder beliebiges Schwert",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "2W6",
            "damageType": null,
            "when": "thisWeapon",
            "against": "giants"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst.\n\nWenn du einen Riesen mit ihr triffst, erleidet er zusätzlich 2W6 Schaden des Waffentyps und muss einen SG-15-Stärkerettungswurf bestehen oder wird umgestoßen. Als Riese zählen dabei alle Kreaturen, die den Typ „Riese“ haben, auch Ettin und Trolle."
  },
  {
    "id": "2014:ring-der-bewegungsfreiheit",
    "slug": "ring-der-bewegungsfreiheit",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring der Bewegungsfreiheit",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kostet dich schwieriges Gelände keine zusätzliche Bewegung. Außerdem kann Magie weder deine Bewegungsrate reduzieren noch dazu führen, dass du gelähmt oder festgesetzt wirst."
  },
  {
    "id": "2014:ring-der-drei-wuensche",
    "slug": "ring-der-drei-wuensche",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring der drei Wünsche",
    "category": "ring",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Wunsch",
          "effect": {
            "kind": "spell",
            "spell": "Wunsch"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst du als Aktion eine seiner drei Ladungen verbrauchen, um mit ihm den Zauber Wunsch zu wirken. Der Ring wird nichtmagisch, nachdem du die letzte Ladung verbraucht hast."
  },
  {
    "id": "2014:ring-der-dschinni-beschwoerung",
    "slug": "ring-der-dschinni-beschwoerung",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring der Dschinni-Beschwörung",
    "category": "ring",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Beschwören",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Dschinni"
                ],
                "count": 1,
                "exclusive": true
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
                  "rounds": null
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst du als Aktion sein Befehlswort aussprechen, um einen bestimmten Dschinni von der Elementarebene der Luft zu beschwören. Der Dschinni erscheint an einer freien Stelle deiner Wahl im Abstand von bis zu 36 Metern von dir. Er bleibt so lange, wie du dich konzentrierst (wie bei einem Zauber), maximal jedoch eine Stunde lang oder bis seine Trefferpunkte auf 0 sinken.\n\nEr kehrt dann auf seine Heimatebene zurück.\n\nWährend er beschworen ist, ist der Dschinni dir und deinen Verbündeten gegenüber freundlich. Er gehorcht deinen Befehlen, unabhängig von der Sprache, in der du sie gibst. Wenn du ihm keine Befehle gibst, verteidigt sich der Dschinni gegen Angreifer, führt aber keine anderen Aktionen aus.\n\nNachdem der Dschinni verschwunden ist, kann er 24 Stunden lang nicht wieder gerufen werden und der Ring wird nichtmagisch, wenn der Dschinni stirbt."
  },
  {
    "id": "2014:ring-der-elementar-herrschaft",
    "slug": "ring-der-elementar-herrschaft",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring der Elementar-Herrschaft",
    "category": "ring",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 5,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W4+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Monster beherrschen",
          "effect": {
            "kind": "spell",
            "spell": "Monster beherrschen",
            "saveDc": 17
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Erde",
          "passive": [],
          "powers": []
        },
        {
          "name": "Feuer",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "fire"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Luft",
          "passive": [],
          "powers": []
        },
        {
          "name": "Wasser",
          "passive": [],
          "powers": []
        },
        {
          "name": "Erde, freigeschaltet",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "acid"
              }
            }
          ],
          "powers": [
            {
              "name": "Stein formen",
              "effect": {
                "kind": "spell",
                "spell": "Stein formen",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 2
              }
            },
            {
              "name": "Steinhaut",
              "effect": {
                "kind": "spell",
                "spell": "Steinhaut",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 3
              }
            },
            {
              "name": "Steinwand",
              "effect": {
                "kind": "spell",
                "spell": "Steinwand",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 3
              }
            }
          ]
        },
        {
          "name": "Feuer, freigeschaltet",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "immunity",
                "damageType": "fire"
              }
            }
          ],
          "powers": [
            {
              "name": "Brennende Hände",
              "effect": {
                "kind": "spell",
                "spell": "Brennende Hände",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            },
            {
              "name": "Feuerball",
              "effect": {
                "kind": "spell",
                "spell": "Feuerball",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 2
              }
            },
            {
              "name": "Feuerwand",
              "effect": {
                "kind": "spell",
                "spell": "Feuerwand",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 3
              }
            }
          ]
        },
        {
          "name": "Luft, freigeschaltet",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "lightning"
              }
            },
            {
              "change": {
                "kind": "movement",
                "mode": "fly",
                "value": "walking"
              }
            }
          ],
          "powers": [
            {
              "name": "Kettenblitz",
              "effect": {
                "kind": "spell",
                "spell": "Kettenblitz",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 3
              }
            },
            {
              "name": "Windstoß",
              "effect": {
                "kind": "spell",
                "spell": "Windstoß",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 2
              }
            },
            {
              "name": "Windwall",
              "effect": {
                "kind": "spell",
                "spell": "Windwall",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            }
          ]
        },
        {
          "name": "Wasser, freigeschaltet",
          "passive": [
            {
              "change": {
                "kind": "movement",
                "mode": "swim",
                "value": "walking"
              }
            }
          ],
          "powers": [
            {
              "name": "Eissturm",
              "effect": {
                "kind": "spell",
                "spell": "Eissturm",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 2
              }
            },
            {
              "name": "Eiswand",
              "effect": {
                "kind": "spell",
                "spell": "Eiswand",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 3
              }
            },
            {
              "name": "Wasser erschaffen oder zerstören",
              "effect": {
                "kind": "spell",
                "spell": "Wasser erschaffen oder zerstören",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            },
            {
              "name": "Wasser kontrollieren",
              "effect": {
                "kind": "spell",
                "spell": "Wasser kontrollieren",
                "saveDc": 17
              },
              "cost": {
                "kind": "charges",
                "amount": 3
              }
            }
          ]
        }
      ]
    },
    "description": "Dieser Ring ist mit einer der vier Elementarebenen verbunden. Der SL wählt die verbundene Ebene aus oder bestimmt sie zufällig.\n\nWährend du diesen Ring trägst, bist du bei Angriffswürfen gegen Elementare von der verbundenen Ebene im Vorteil, und die Elementare sind bei Angriffswürfen gegen dich im Nachteil. Außerdem kannst du je nach verbundener Ebene bestimmte Eigenschaften nutzen.\n\nDer Ring hat fünf Ladungen. Er erhält täglich im Morgengrauen 1W4+1 verbrauchte Ladungen zurück. Mit dem Ring gewirkte Zauber haben einen Rettungswurf-SG von 17.\n\n**Ring der Erdelementar-Herrschaft:** Du kannst zwei Ladungen des Rings verbrauchen, um Monster beherrschen auf einen Erdelementar zu wirken.\n\nAußerdem kannst du dich über schwieriges Gelände aus Geröll, Steinen oder Erde bewegen, als wäre es normales Gelände. Weiterhin sprichst und verstehst du Terral.\n\nWenn du hilfst, einen Erdelementar zu töten, während du auf den Ring eingestimmt bist, erhältst du außerdem die folgenden zusätzlichen Eigenschaften:\n\n- Du bist gegen Säureschaden resistent.\n- Du kannst dich durch feste Erde oder Stein bewegen, als wären diese Umgebungen schwieriges Gelände. Wenn du deinen Zug darin beendest, wirst du an die nächste freie Stelle verschoben, die du zuletzt besetzt hattest.\n- Du kannst die folgenden Zauber mit dem Ring wirken, wobei du jeweils die entsprechende Anzahl an Ladungen verbrauchst: Stein formen (zwei Ladungen), Steinhaut (drei Ladungen) oder Steinwand (drei Ladungen).\n\n**Ring der Feuerelementar-Herrschaft:** Du kannst zwei Ladungen des Rings verbrauchen, um Monster beherrschen auf einen Feuerelementar zu wirken. Außerdem bist du gegen Feuerschaden resistent. Weiterhin sprichst und verstehst du Ignal.\n\nWenn du hilfst, einen Feuerelementar zu töten, während du auf den Ring eingestimmt bist, erhältst du außerdem die folgenden zusätzlichen Eigenschaften:\n\n- Du bist gegen Feuerschaden immun.\n- Du kannst die folgenden Zauber mit dem Ring wirken, wobei du jeweils die entsprechende Anzahl an Ladungen verbrauchst: Brennende Hände (eine Ladung), Feuerball (zwei Ladungen) und Feuerwand (drei Ladungen).\n\n**Ring der Luftelementar-Herrschaft:** Du kannst zwei Ladungen des Rings verbrauchen, um Monster beherrschen auf einen Luftelementar zu wirken.\n\nWenn du fällst, sinkst du außerdem mit einer Geschwindigkeit von 18 Metern pro Runde und erleidest keinen Fallschaden. Weiterhin sprichst und verstehst du Aural.\n\nWenn du hilfst, einen Luftelementar zu töten, während du auf den Ring eingestimmt bist, erhältst du außerdem die folgenden zusätzlichen Eigenschaften:\n\n- Du bist gegen Blitzschaden resistent.\n- Du hast eine Flugbewegungsrate entsprechend deiner Schrittbewegungsrate und kannst schweben.\n- Du kannst die folgenden Zauber mit dem Ring wirken, wobei du jeweils die entsprechende Anzahl an Ladungen verbrauchst: Kettenblitz (drei Ladungen), Windstoß (zwei Ladungen) oder Windwall (eine Ladung).\n\n**Ring der Wasserelementar-Herrschaft:**\n\nDu kannst zwei Ladungen des Rings verbrauchen, um Monster beherrschen auf einen Wasserelementar zu wirken. Außerdem kannst du auf flüssigen Oberflächen stehen und gehen, als wären sie fester Boden. Weiterhin sprichst und verstehst du Aqual.\n\nWenn du hilfst, einen Wasserelementar zu töten, während du auf den Ring eingestimmt bist, erhältst du außerdem die folgenden zusätzlichen Eigenschaften:\n\n- Du kannst unter Wasser atmen und hast eine Schwimmbewegungsrate, die deiner Schrittbewegungsrate entspricht.\n- Du kannst die folgenden Zauber mit dem Ring wirken, wobei du jeweils die entsprechende Anzahl an Ladungen verbrauchst: Eissturm (zwei Ladungen), Eiswand (drei Ladungen), Wasser erschaffen oder zerstören (eine Ladung) oder Wasser kontrollieren (drei Ladungen)."
  },
  {
    "id": "2014:ring-der-gedankenabschirmung",
    "slug": "ring-der-gedankenabschirmung",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring der Gedankenabschirmung",
    "category": "ring",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, bist du gegen Magie immun, die es anderen Kreaturen ermöglicht, deine Gedanken zu lesen, zu erkennen, ob du die Wahrheit sagst oder deine Gesinnung oder deinen Kreaturentyp zu erfahren. Kreaturen können nur telepathisch mit dir kommunizieren, wenn du es erlaubst.\n\nDu kannst den Ring als Aktion unsichtbar werden lassen. Er bleibt unsichtbar, bis du eine weitere Aktion verwendest, um ihn wieder sichtbar werden zu lassen, bis du ihn abnimmst oder bis du stirbst.\n\nWenn du stirbst, während du den Ring trägst, geht deine Seele in den Ring über, sofern sich noch keine Seele darin befindet. Du kannst im Ring bleiben oder ins Jenseits reisen. Solange sich deine Seele im Ring befindet, kannst du telepathisch mit jeder Kreatur kommunizieren, die ihn trägt. Der Träger kann diese telepathische Kommunikation nicht unterdrücken."
  },
  {
    "id": "2014:ring-der-regeneration",
    "slug": "ring-der-regeneration",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring der Regeneration",
    "category": "ring",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Heilung",
          "effect": {
            "kind": "actions",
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
                  "dice": "1W6"
                }
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, erhältst du alle zehn Minuten 1W6 Trefferpunkte zurück, sofern du mindestens 1 Trefferpunkt hast. Wenn du ein Körperteil verlierst, lässt der Ring es nachwachsen, sodass es nach 1W6+1 Tagen wieder voll einsatzfähig ist, sofern du während der gesamten Zeit mindestens 1 Trefferpunkt hast."
  },
  {
    "id": "2014:ring-der-sternschnuppen",
    "slug": "ring-der-sternschnuppen",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring der Sternschnuppen",
    "category": "ring",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "nächtliche Einstimmung unter freiem Himmel",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 6,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Tanzende Lichter",
          "effect": {
            "kind": "spell",
            "spell": "Tanzende Lichter"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Licht",
          "effect": {
            "kind": "spell",
            "spell": "Licht"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Feenfeuer",
          "effect": {
            "kind": "spell",
            "spell": "Feenfeuer"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Kugelblitz",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Sternschnuppen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "chosenCharges",
            "min": 1,
            "max": 3
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring in dämmrigem Licht oder Dunkelheit trägst, kannst du beliebig oft Tanzende Lichter und Licht mit dem Ring wirken. Das Wirken dieser Zauber mithilfe des Rings erfordert eine Aktion.\n\nDer Ring hat sechs Ladungen für die folgenden weiteren Eigenschaften. Der Ring erhält täglich im Morgengrauen 1W6 verbrauchte Ladungen zurück.\n\n**Feenfeuer:** Du kannst als Aktion eine Ladung verbrauchen, um Feenfeuer mit dem Ring zu wirken.\n\n**Kugelblitz:** Du kannst als Aktion zwei Ladungen verbrauchen, um einen bis vier Kugelblitze mit einem Durchmesser von einem Meter mit dem Ring zu wirken. Je mehr Kugelblitze du erzeugst, desto weniger Energie hat jeder einzelne Kugelblitz.\n\nJeder Kugelblitz erscheint an einer freien Stelle im Abstand von bis zu 36 Metern von dir, die du sehen kannst. Die Kugelblitze bleiben bis zu eine Minute lang bestehen, solange du dich konzentrierst (wie bei einem Zauber). Jede Kugel spendet in einem Radius von neun Metern dämmriges Licht.\n\nAls Bonusaktion kannst du jede Kugel um bis zu neun Meter bewegen, sie können sich jedoch nicht weiter als 36 Meter von dir entfernen. Wenn eine Kreatur außer dir selbst sich einer Kugel auf bis zu 1,5 Meter nähert, entlädt sich die Kugel als Blitz auf die Kreatur und verschwindet. Die Kreatur muss einen SG-15-Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur abhängig von der Anzahl der erzeugten Kugeln Blitzschaden.\n\n| Kugeln | Blitzschaden |\n| --- | --- |\n| 4 | 2W4 |\n| 3 | 2W6 |\n| 2 | 5W4 |\n| 1 | 4W12 |\n\n**Sternschnuppen:** Du kannst als Aktion eine bis drei Ladungen verbrauchen. Für jede verbrauchte Ladung verschießt der Ring einen Lichtfunken an einen Punkt im Abstand von bis zu 18 Metern von dir, den du sehen kannst. Auf jede Kreatur innerhalb eines Würfels mit einer Kantenlänge von 4,5 Metern, der von diesem Punkt ausgeht, regnen Funken herab, und die Kreaturen müssen einen SG-15-Geschicklichkeitsrettungswurf bestehen. Scheitert der Wurf, erleidet die jeweilige Kreatur 5W4 Feuerschaden, anderenfalls die Hälfte."
  },
  {
    "id": "2014:ring-der-telekinese",
    "slug": "ring-der-telekinese",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring der Telekinese",
    "category": "ring",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Telekinese",
          "effect": {
            "kind": "spell",
            "spell": "Telekinese"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst du mit ihm den Zauber Telekinese beliebig oft wirken. Allerdings kannst du nur Gegenstände als Ziel auswählen, die nicht getragen oder gehalten werden."
  },
  {
    "id": "2014:ring-der-unsichtbarkeit",
    "slug": "ring-der-unsichtbarkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring der Unsichtbarkeit",
    "category": "ring",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Unsichtbar werden",
          "effect": {
            "kind": "actions",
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
                "changes": [],
                "condition": "invisible"
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst du als Aktion unsichtbar werden. Alles, was du trägst oder mit dir führst, wird mit dir unsichtbar. Du bleibst unsichtbar, bis der Ring entfernt wird, bis du angreifst oder einen Zauber wirkst oder bis du eine Bonusaktion verwendest, um wieder sichtbar zu werden."
  },
  {
    "id": "2014:ring-der-waerme",
    "slug": "ring-der-waerme",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring der Wärme",
    "category": "ring",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "cold"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, bist du gegen Kälteschaden resistent. Außerdem kann alles, was du trägst oder hältst, Temperaturen bis zu −45 °C unbeschadet widerstehen."
  },
  {
    "id": "2014:ring-des-ausweichens",
    "slug": "ring-des-ausweichens",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring des Ausweichens",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Rettungswurf bestehen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Ring hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du bei einem Geschicklichkeitsrettungswurf scheiterst, während du diesen Ring trägst, kannst du deine Reaktion verwenden, um eine seiner Ladungen zu verbrauchen und den Rettungswurf stattdessen zu bestehen."
  },
  {
    "id": "2014:ring-des-federfalls",
    "slug": "ring-des-federfalls",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring des Federfalls",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du fällst, während du diesen Ring trägst, sinkst du mit einer Geschwindigkeit von 18 Metern pro Runde und erleidest keinen Fallschaden."
  },
  {
    "id": "2014:ring-des-roentgenblicks",
    "slug": "ring-des-roentgenblicks",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring des Röntgenblicks",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Röntgenblick",
          "effect": {
            "kind": "actions",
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
                  "rounds": 10
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst als Aktion sein Befehlswort aussprechen. Wenn du das tust, kannst du eine Minute lang in feste Stoffe hinein- und durch sie hindurchsehen. Der Radius des Röntgenblicks beträgt neun Meter. Für dich wirken feste Gegenstände innerhalb dieses Radius durchsichtig, und Licht kann durch sie hindurchdringen. Der Röntgenblick durchdringt 30 Zentimeter Stein, 2,5 Zentimeter gewöhnliches Metall oder einen Meter Holz oder Erde. Dickere Substanzen oder auch eine dünne Bleischicht blockieren die Sicht.\n\nWenn du den Ring erneut verwendest, bevor du eine lange Rast einlegst, musst du einen SG-15-Konstitutionsrettungswurf bestehen. Andernfalls erhältst du eine Erschöpfungsstufe."
  },
  {
    "id": "2014:ring-des-schutzes",
    "slug": "ring-des-schutzes",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring des Schutzes",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "armorClass",
            "operation": "add",
            "value": 1
          }
        },
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "savingThrow"
            },
            "amount": 1
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, erhältst du einen Bonus von +1 auf deine RK und Rettungswürfe."
  },
  {
    "id": "2014:ring-des-schwimmens",
    "slug": "ring-des-schwimmens",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring des Schwimmens",
    "category": "ring",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "movement",
            "mode": "swim",
            "value": 12
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, hast du eine Schwimmbewegungsrate von zwölf Metern."
  },
  {
    "id": "2014:ring-des-springens",
    "slug": "ring-des-springens",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring des Springens",
    "category": "ring",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Springen",
          "effect": {
            "kind": "spell",
            "spell": "Springen"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst du mit ihm den Zauber Springen beliebig oft als Bonusaktion wirken. Allerdings kannst du nur dich als Ziel bestimmen, wenn du das tust."
  },
  {
    "id": "2014:ring-des-tierumgangs",
    "slug": "ring-des-tierumgangs",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring des Tierumgangs",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Furcht",
          "effect": {
            "kind": "spell",
            "spell": "Furcht",
            "saveDc": 13
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Mit Tieren sprechen",
          "effect": {
            "kind": "spell",
            "spell": "Mit Tieren sprechen"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Tierfreundschaft",
          "effect": {
            "kind": "spell",
            "spell": "Tierfreundschaft",
            "saveDc": 13
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Ring hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du diesen Ring trägst, kannst du als Aktion eine seiner Ladungen verbrauchen, um einen der folgenden Zauber zu wirken:\n\n- Furcht (Rettungswurf-SG 13), nur Tiere mit einem Intelligenzwert von maximal 3 können als Ziel bestimmt werden\n- Mit Tieren sprechen\n- Tierfreundschaft (Rettungswurf-SG 13)"
  },
  {
    "id": "2014:ring-des-wasserlaufens",
    "slug": "ring-des-wasserlaufens",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring des Wasserlaufens",
    "category": "ring",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Während du diesen Ring trägst, kannst du auf flüssigen Oberflächen stehen und gehen, als wären sie fester Boden."
  },
  {
    "id": "2014:ring-des-widders",
    "slug": "ring-des-widders",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring des Widders",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Widderkopf",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "chosenCharges",
            "min": 1,
            "max": 3
          }
        },
        {
          "name": "Gegenstand zerstören",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "chosenCharges",
            "min": 1,
            "max": 3
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Ring hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du diesen Ring trägst, kannst du eine Aktion verwenden, um eine bis drei Ladungen zu verbrauchen und eine Kreatur anzugreifen, die du im Abstand von bis zu 18 Metern von dir sehen kannst. Der Ring erzeugt einen geisterhaften Widderkopf, der einen Angriffswurf mit einem Bonus von +7 ausführt. Bei einem Treffer erleidet das Ziel für jede verbrauchte Ladung 2W10 Energieschaden und wird 1,5 Meter von dir weggestoßen.\n\nAlternativ kannst du als Aktion eine bis drei Ladungen des Rings verbrauchen, um zu versuchen, einen Gegenstand im Abstand von bis zu 18 Metern von dir zu zerstören, den du sehen kannst und der weder getragen noch gehalten wird. Der Ring führt für jede Ladung, die du verbrauchst, einen Stärkewurf mit einem Bonus von +5 aus."
  },
  {
    "id": "2014:ring-des-widerstands",
    "slug": "ring-des-widerstands",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring des Widerstands",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Blitz",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "lightning"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Energie",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "force"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Feuer",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "fire"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Gift",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "poison"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Gleißend",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "radiant"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Kälte",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "cold"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Nekrotisch",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "necrotic"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Psychisch",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "psychic"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Säure",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "acid"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Schall",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "thunder"
              }
            }
          ],
          "powers": []
        }
      ]
    },
    "description": "Wenn du diesen Ring trägst, bist du gegen eine Schadensart resistent. Die Schadensart wird vom SL ausgewählt oder zufällig bestimmt und ist durch den Edelstein erkennbar, der den Ring ziert.\n\n| W10 | Schadensart | Edelstein |\n| --- | --- | --- |\n| 1 | Blitz | Citrin |\n| 2 | Energie | Saphir |\n| 3 | Feuer | Granat |\n| 4 | Gift | Amethyst |\n| 5 | Gleißend | Topas |\n| 6 | Kälte | Turmalin |\n| 7 | Nekrotisch | Gagat |\n| 8 | Psychisch | Jade |\n| 9 | Säure | Perle |\n| 10 | Schall | Spinell |"
  },
  {
    "id": "2014:ring-des-zauberspeichers",
    "slug": "ring-des-zauberspeichers",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring des Zauberspeichers",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Ring speichert Zauber, die in ihn gewirkt werden, bis der eingestimmte Träger des Rings sie verwendet. Der Ring kann Zauber von bis zu fünf Zaubergraden aufnehmen. Wenn er gefunden wird, enthält er 1W6−1 Zaubergrade in Form von Zaubern, die der SL bestimmt.\n\nJede Kreatur kann einen Zauber des 1. bis 5. Grades in den Ring wirken, indem sie den Ring berührt, während sie den Zauber wirkt. Der Zauber hat keinen Effekt und wird nur in dem Ring gespeichert. Wenn der Ring den Zauber nicht aufnehmen kann, wird der Zauber wirkungslos verbraucht. Der beim Wirken verwendete Zaubergrad bestimmt, wie viel Platz der Zauber im Stein verbraucht.\n\nWenn du diesen Ring trägst, kannst du als Aktion einen beliebigen darin gespeicherten Zauber wirken. Der Zauber verwendet den Zaubergrad, den Zauberrettungswurf-SG, den Bonus für Zauberangriffe und das Attribut zum Zauberwirken des ursprünglichen Zauberwirkers, wird aber in jeder anderen Form behandelt, als hättest du den Zauber gewirkt. Der aus dem Ring gewirkte Zauber ist dann nicht mehr im Ring gespeichert und gibt seinen Platz frei."
  },
  {
    "id": "2014:ring-des-zauberwendens",
    "slug": "ring-des-zauberwendens",
    "source": "srd51",
    "edition": "2014",
    "name": "Ring des Zauberwendens",
    "category": "ring",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "spells"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Während du diesen Ring trägst, bist du bei Rettungswürfen gegen Zauber, die nur dich (und keinen Wirkungsbereich) zum Ziel haben, im Vorteil. Wenn du außerdem eine 20 für den Rettungswurf würfelst und der Zauber ein Zauber des maximal 7. Grades ist, hat der Zauber keinen Effekt auf dich. Stattdessen zielt der Zauber auf den Zauberwirker und verwendet dabei den Zaubergrad, den Zauberrettungswurf-SG, den Bonus für Zauberangriffe und das Attribut zum Zauberwirken des Zauberwirkers."
  },
  {
    "id": "2014:ringpanzer",
    "slug": "ringpanzer",
    "source": "srd51",
    "edition": "2014",
    "name": "Ringpanzer",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 30,
      "coin": "gp"
    },
    "weight": 20,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 14,
      "strength": null,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Rüstung ist eine Lederrüstung, in die schwere Ringe eingenäht wurden. Die Ringe helfen, die Rüstung gegen Schwert- und Axthiebe zu verstärken. Ringpanzer sind weniger effektiv als Kettenpanzer und werden üblicherweise von jenen getragen, die sich keine bessere Rüstung leisten können."
  },
  {
    "id": "2014:ritterruestung",
    "slug": "ritterruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Ritterrüstung",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1500,
      "coin": "gp"
    },
    "weight": 32.5,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 18,
      "strength": 15,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Ritterrüstung besteht aus geformten, ineinandergreifenden Metallplatten, die den ganzen Körper bedecken. Zur Ritterrüstung gehören Handschuhe, schwere Lederstiefel, ein Helm mit Visier und eine dicke Wattierung unter der Rüstung. Schnallen und Riemen verteilen das Gewicht über den Körper."
  },
  {
    "id": "2014:ritterruestung-der-koerperlosigkeit",
    "slug": "ritterruestung-der-koerperlosigkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Ritterrüstung der Körperlosigkeit",
    "category": "armor",
    "rarity": "legendary",
    "variant": "Ritterrüstung",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 32.5,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 18,
      "strength": 15,
      "stealthDisadvantage": true
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ätherisch werden",
          "effect": {
            "kind": "actions",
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
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieser Rüstung trägst, kannst du als Aktion ihr Befehlswort aussprechen, um den Effekt des Zaubers Körperlosigkeit zu erhalten. Dieser dauert zehn Minuten an oder bis du die Rüstung ablegst oder als Aktion das Befehlswort nochmals sprichst. Diese Eigenschaft der Rüstung kann erst im nächsten Morgengrauen wiederverwendet werden."
  },
  {
    "id": "2014:robe",
    "slug": "robe",
    "source": "srd51",
    "edition": "2014",
    "name": "Robe",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:robe-der-augen",
    "slug": "robe-der-augen",
    "source": "srd51",
    "edition": "2014",
    "name": "Robe der Augen",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "perception",
              "against": "sight"
            },
            "mode": "advantage"
          }
        },
        {
          "change": {
            "kind": "sense",
            "sense": "darkvision",
            "value": 36
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Robe ist mit augenartigen Mustern verziert. Wenn du diese Robe trägst, erhältst du die folgenden Vorteile:\n\n- Der Robe lässt dich in alle Richtungen sehen, sodass du bei Weisheitswürfen (Wahrnehmung), die auf Sicht basieren, im Vorteil bist.\n- Du hast Dunkelsicht mit einer Reichweite von 36 Metern.\n- Du kannst unsichtbare Kreaturen und Gegenstände sowie in die Ätherebene sehen.\n\nDie Reichweite für beides beträgt 36 Meter.\n\nDie Augen auf der Robe können nicht geschlossen oder abgewendet werden. Du kannst zwar deine eigenen Augen schließen oder abwenden, doch wenn du diese Robe trägst, gelten deine Augen nie als geschlossen oder abgewendet.\n\nWenn der Zauber Licht auf die Robe oder der Zauber Tageslicht im Abstand von bis zu 1,5 Metern von der Robe gewirkt wird, bist du eine Minute lang blind. Du kannst am Ende jedes deiner Züge einen Konstitutionsrettungswurf (SG 11 für Licht oder SG 15 für Tageslicht) ausführen und die Blindheit bei einem Erfolg beenden."
  },
  {
    "id": "2014:robe-der-nuetzlichen-dinge",
    "slug": "robe-der-nuetzlichen-dinge",
    "source": "srd51",
    "edition": "2014",
    "name": "Robe der nützlichen Dinge",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Robe ist mit Flicken verschiedener Farben und Formen bedeckt. Wenn du die Robe trägst, kannst du als Aktion einen der Flicken abreißen. Der Flicken wird dann zu dem Gegenstand oder der Kreatur, den oder die er darstellt. Nachdem der letzte Flicken entfernt wurde, ist die Robe ein gewöhnliches Kleidungsstück.\n\nDie Robe hat jeweils zwei der folgenden Flicken:\n\n- Dolch\n- Blendlaterne (gefüllt und angezündet)\n- Stahlspiegel\n- Drei Meter lange Stange\n- Hanfseil (15 Meter, aufgerollt)\n- Sack Außerdem hat die Robe 4W4 andere Flicken.\n\nDer SL wählt die Flicken aus oder bestimmt sie zufällig.\n\n| W100 | Flicken |\n| --- | --- |\n| 1–8 | Beutel mit 100 GM |\n| 9–15 | Silberne Truhe (30 Zentimeter lang, 15 Zentimeter breit und hoch) im Wert von 500 GM |\n| 16–22 | Eisentür (bis zu drei Meter hoch und breit, auf einer Seite deiner Wahl verriegelt), die du in eine Öffnung in Reichweite stellen kannst − sie passt sich von selbst an die Öffnung an und befestigt sich dort |\n| 23–30 | 10 Edelsteine im Wert von jeweils 100 GM |\n| 31–44 | Holzleiter (sieben Meter lang) |\n| 45–51 | Reitpferd mit Satteltaschen |\n| 52–59 | Grube (Würfel mit einer Kantenlänge von drei Metern), die du im Abstand von bis zu drei Metern von dir auf dem Boden platzieren kannst |\n| 60–68 | Vier Heiltränke |\n| 69–75 | Ruderboot (3,6 Meter lang) |\n| 76–83 | Zauberschriftrolle mit einem Zauber des 1. bis 3. Grades |\n| 84–90 | Zwei Doggen |\n| 91–96 | Fenster (0,6 Meter mal 1,2 Meter, bis zu 0,6 Meter dick), das du an einer senkrechen Oberfläche in Reichweite platzieren kannst |\n| 97–100 | Tragbarer Rammbock |"
  },
  {
    "id": "2014:robe-der-schillernden-farben",
    "slug": "robe-der-schillernden-farben",
    "source": "srd51",
    "edition": "2014",
    "name": "Robe der schillernden Farben",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Schillern",
          "effect": {
            "kind": "actions",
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
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Robe hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du sie trägst, kannst du eine Aktion verwenden und eine Ladung verbrauchen. Daraufhin stellt die Robe bis zum Ende deines nächsten Zugs ein wechselndes Muster aus schillernden Farben zur Schau. In diesem Zeitraum spendet die Robe im Radius von neun Metern helles Licht und im Radius von weiteren neun Metern dämmriges Licht. Kreaturen, die dich sehen können, sind bei Angriffswürfen gegen dich im Nachteil. Außerdem muss jede Kreatur im hellen Licht, die dich sehen kann, wenn der Effekt der Robe aktiviert wird, einen SG-15-Weisheitsrettungswurf bestehen. Andernfalls ist die jeweilige Kreatur betäubt, bis der Effekt endet."
  },
  {
    "id": "2014:robe-der-sterne",
    "slug": "robe-der-sterne",
    "source": "srd51",
    "edition": "2014",
    "name": "Robe der Sterne",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 6,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "savingThrow"
            },
            "amount": 1
          }
        }
      ],
      "powers": [
        {
          "name": "Magisches Geschoss",
          "effect": {
            "kind": "spell",
            "spell": "Magisches Geschoss",
            "level": 5
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese schwarze oder dunkelblaue Robe ist mit kleinen weißen oder silbernen Sternen bestickt. Wenn du sie trägst, erhältst du einen Bonus von +1 auf deine Rettungswürfe.\n\nSechs Sterne im oberen Bereich der Vorderseite der Robe sind besonders groß. Wenn du diese Robe trägst, kannst du als Aktion einen der Sterne abreißen und damit den Zauber Magisches Geschoss als Zauber des 5. Grades zu wirken. In der Abenddämmerung erscheinen täglich 1W6 entfernte Sterne erneut auf der Robe.\n\nWenn du die Robe trägst, kannst du als Aktion mit allem, was du trägst oder hältst, die Astralebene betreten. Du bleibst dort, bis du eine Aktion verwendest, um zu deiner Ausgangsebene zurückzukehren.\n\nDu erscheinst wieder an der Stelle, an der du zuletzt warst, oder an der nächstgelegenen freien Stelle, falls dieser Ort besetzt ist."
  },
  {
    "id": "2014:robe-des-erzmagiers",
    "slug": "robe-des-erzmagiers",
    "source": "srd51",
    "edition": "2014",
    "name": "Robe des Erzmagiers",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Hexenmeister, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellSaveDc",
            "operation": "add",
            "value": 2
          }
        },
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "magic"
            },
            "mode": "advantage"
          }
        },
        {
          "change": {
            "kind": "armorClassFormula",
            "formula": {
              "name": "Robe des Erzmagiers",
              "base": 15,
              "abilities": [
                "dexterity"
              ]
            }
          },
          "when": "noArmor"
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese elegante Robe ist aus exquisitem weißen, grauen oder schwarzen Stoff gefertigt und mit silberfarbenen Runen verziert. Die Farbe der Robe entspricht der Gesinnung, für die der Gegenstand erschaffen wurde. Eine weiße Robe ist für gute, eine graue Robe für neutrale und eine schwarze Robe für böse Charaktere. Du kannst dich nicht auf eine Robe des Erzmagiers einstimmen, die nicht deiner Gesinnung entspricht.\n\nWenn du die Robe trägst, erhältst du die folgenden Vorteile:\n\n- Wenn du keine Rüstung trägst, ist deine Basis-Rüstungsklasse 15 + dein Geschicklichkeitsmodifikator.\n- Du bist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.\n- Dein Zauberrettungswurf-SG und Zauberangriffsbonus erhöhen sich jeweils um 2."
  },
  {
    "id": "2014:rucksack",
    "slug": "rucksack",
    "source": "srd51",
    "edition": "2014",
    "name": "Rucksack",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": 15,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:ruestung-der-unverwundbarkeit",
    "slug": "ruestung-der-unverwundbarkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Rüstung der Unverwundbarkeit",
    "category": "armor",
    "rarity": "legendary",
    "variant": "Ritterrüstung",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 32.5,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 18,
      "strength": 15,
      "stealthDisadvantage": true
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "bludgeoning"
          }
        },
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "piercing"
          }
        },
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "slashing"
          }
        }
      ],
      "powers": [
        {
          "name": "Unverwundbar werden",
          "effect": {
            "kind": "actions",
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
                "changes": [
                  {
                    "kind": "damageDefense",
                    "defense": "immunity",
                    "damageType": "bludgeoning"
                  },
                  {
                    "kind": "damageDefense",
                    "defense": "immunity",
                    "damageType": "piercing"
                  },
                  {
                    "kind": "damageDefense",
                    "defense": "immunity",
                    "damageType": "slashing"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, bist du gegen nichtmagischen Schaden resistent. Außerdem kannst du dich als Aktion zehn Minuten lang − oder bis du die Rüstung nicht mehr trägst − gegen nichtmagischen Schaden immun machen. Sobald du diese besondere Aktion verwendet hast, kannst du sie bis zum nächsten Morgengrauen nicht mehr verwenden."
  },
  {
    "id": "2014:ruestung-der-verwundbarkeit",
    "slug": "ruestung-der-verwundbarkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Rüstung der Verwundbarkeit",
    "category": "armor",
    "rarity": "rare",
    "variant": "Ritterrüstung",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 32.5,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 18,
      "strength": 15,
      "stealthDisadvantage": true
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Hieb",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "slashing"
              }
            }
          ],
          "powers": [
            {
              "name": "Fluch",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "vulnerability",
                        "damageType": "piercing"
                      },
                      {
                        "kind": "damageDefense",
                        "defense": "vulnerability",
                        "damageType": "bludgeoning"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Stich",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "piercing"
              }
            }
          ],
          "powers": [
            {
              "name": "Fluch",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "vulnerability",
                        "damageType": "slashing"
                      },
                      {
                        "kind": "damageDefense",
                        "defense": "vulnerability",
                        "damageType": "bludgeoning"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Wucht",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "bludgeoning"
              }
            }
          ],
          "powers": [
            {
              "name": "Fluch",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "vulnerability",
                        "damageType": "slashing"
                      },
                      {
                        "kind": "damageDefense",
                        "defense": "vulnerability",
                        "damageType": "piercing"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        }
      ]
    },
    "description": "Wenn du diese Rüstung trägst, bist du gegen eine der folgenden Schadensarten resistent: Hieb, Stich oder Wucht. Der SL wählt die Schadensart aus oder bestimmt sie zufällig.\n\n**Fluch:** Diese Rüstung ist verflucht. Dies wird erst offenbar, wenn der Zauber Identifizieren auf sie gewirkt wird oder du dich auf sie einstimmst.\n\nDurch Einstimmen auf die Rüstung wirkt der Fluch, bis der Zauber Fluch brechen oder ähnliche Magie auf dich gewirkt wird. Das Ablegen der Rüstung beendet den Fluch nicht. Wenn du verflucht bist, bist du anfällig für zwei der drei Schadensarten, die mit dieser Rüstung verknüpft sind (nicht für diejenige, gegen die sie resistent macht)."
  },
  {
    "id": "2014:ruestung-des-widerstands",
    "slug": "ruestung-des-widerstands",
    "source": "srd51",
    "edition": "2014",
    "name": "Rüstung des Widerstands",
    "category": "armor",
    "rarity": "rare",
    "variant": "leicht, mittelschwer oder schwer",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Blitz",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "lightning"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Energie",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "force"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Feuer",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "fire"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Gift",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "poison"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Gleißend",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "radiant"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Kälte",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "cold"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Nekrotisch",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "necrotic"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Psychisch",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "psychic"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Säure",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "acid"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Schall",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "thunder"
              }
            }
          ],
          "powers": []
        }
      ]
    },
    "description": "Wenn du diese Rüstung trägst, bist du gegen eine Schadensart resistent. Der SL wählt anhand der Optionen unten die Schadensart aus oder bestimmt sie zufällig.\n\n| W10 | Schadensart | W10 | Schadensart |\n| --- | --- | --- | --- |\n| 1 | Blitz | 6 | Kälte |\n| 2 | Energie | 7 | Nekrotisch |\n| 3 | Feuer | 8 | Psychisch |\n| 4 | Gift | 9 | Säure |\n| 5 | Gleißend | 10 | Schall |"
  },
  {
    "id": "2014:ruestung-1",
    "slug": "ruestung-1",
    "source": "srd51",
    "edition": "2014",
    "name": "Rüstung, +1",
    "category": "armor",
    "rarity": "rare",
    "variant": "leicht, mittelschwer oder schwer",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, erhältst du einen Bonus auf deine RK. Der Bonus wird durch ihre Seltenheit bestimmt."
  },
  {
    "id": "2014:ruestung-2",
    "slug": "ruestung-2",
    "source": "srd51",
    "edition": "2014",
    "name": "Rüstung, +2",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "leicht, mittelschwer oder schwer",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, erhältst du einen Bonus auf deine RK. Der Bonus wird durch ihre Seltenheit bestimmt."
  },
  {
    "id": "2014:ruestung-3",
    "slug": "ruestung-3",
    "source": "srd51",
    "edition": "2014",
    "name": "Rüstung, +3",
    "category": "armor",
    "rarity": "legendary",
    "variant": "leicht, mittelschwer oder schwer",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, erhältst du einen Bonus auf deine RK. Der Bonus wird durch ihre Seltenheit bestimmt."
  },
  {
    "id": "2014:sack",
    "slug": "sack",
    "source": "srd51",
    "edition": "2014",
    "name": "Sack",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "cp"
    },
    "weight": 0.25,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": 15,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:sanduhr",
    "slug": "sanduhr",
    "source": "srd51",
    "edition": "2014",
    "name": "Sanduhr",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:satz-spielkarten",
    "slug": "satz-spielkarten",
    "source": "srd51",
    "edition": "2014",
    "name": "Satz Spielkarten",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu einem Spiel gehören verschiede Spielekomponenten wie Würfel und Spielkarten, etwa für Drei-Drachen-Ante. Gängige Beispiele zeigt die Tabelle „Werkzeuge“, es gibt aber noch viele weitere Spiele. Wenn du in einem Spiel geübt bist, kannst du deinen Übungsbonus zum Ergebnis von entsprechenden Attributswürfen addieren. Jedes Spiel erfordert eigene Übung."
  },
  {
    "id": "2014:satz-wuerfel",
    "slug": "satz-wuerfel",
    "source": "srd51",
    "edition": "2014",
    "name": "Satz Würfel",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu einem Spiel gehören verschiede Spielekomponenten wie Würfel und Spielkarten, etwa für Drei-Drachen-Ante. Gängige Beispiele zeigt die Tabelle „Werkzeuge“, es gibt aber noch viele weitere Spiele. Wenn du in einem Spiel geübt bist, kannst du deinen Übungsbonus zum Ergebnis von entsprechenden Attributswürfen addieren. Jedes Spiel erfordert eigene Übung."
  },
  {
    "id": "2014:saeure-phiole",
    "slug": "saeure-phiole",
    "source": "srd51",
    "edition": "2014",
    "name": "Säure (Phiole)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst als Aktion den Inhalt dieser Phiole auf eine Kreatur im Abstand von bis zu 1,5 Metern von dir spritzen oder die Phiole bis zu sechs Meter weit werfen, wobei sie beim Aufprall zerbricht. Führe in beiden Fällen einen Fernkampfangriff gegen eine Kreatur oder einen Gegenstand deiner Wahl aus, wobei du die Säure als improvisierte Waffe einsetzt. Bei einem Treffer erleidet das Ziel 2W6 Säureschaden."
  },
  {
    "id": "2014:schale-der-wasserelementar-herrschaft",
    "slug": "schale-der-wasserelementar-herrschaft",
    "source": "srd51",
    "edition": "2014",
    "name": "Schale der Wasserelementar-Herrschaft",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Beschwören",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Wasserelementar"
                ],
                "count": 1,
                "exclusive": true
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn diese Schale mit Wasser gefüllt ist, kannst du als Aktion das Befehlswort für die Schale aussprechen und einen Wasserelementar beschwören, als hättest du den Zauber Elementar beschwören gewirkt.\n\nDie Schale kann erst im nächsten Morgengrauen wieder auf diese Weise verwendet werden.\n\nDie Schale misst ungefähr 30 Zentimeter im Durchmesser und ist halb so tief. Sie wiegt 1,5 Kilogramm und fasst etwa 12 Liter."
  },
  {
    "id": "2014:schalmei",
    "slug": "schalmei",
    "source": "srd51",
    "edition": "2014",
    "name": "Schalmei",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die häufigsten Musikinstrument-Arten sind beispielhaft in der Tabelle angegeben. Wenn du im Umgang mit Musikinstrumenten geübt bist, kannst du deinen Übungsbonus zu Attributswürfen addieren, die du ausführst, um mit dem Instrument Musik zu machen. Ein Barde kann ein Musikinstrument als Zauberfokus verwenden. Jede Art von Musikinstrument erfordert eigene Übung."
  },
  {
    "id": "2014:schaufel",
    "slug": "schaufel",
    "source": "srd51",
    "edition": "2014",
    "name": "Schaufel",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:schicksalskarten",
    "slug": "schicksalskarten",
    "source": "srd51",
    "edition": "2014",
    "name": "Schicksalskarten",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Satz Karten ist meist in einer Schatulle oder einem Beutel zu finden. Die Karten sind aus Elfenbein oder Pergament gefertigt. Meistens − in 75 Prozent der Fälle − enthalten diese Sätze nur 13 Karten. In allen anderen Fällen sind es 22 Karten.\n\nBevor du eine Karte ziehst, musst du ansagen, wie viele Karten du ziehen möchtest und sie dann zufällig ziehen (du kannst angepasste Spielkarten verwenden). Karten, die über die angesagte Anzahl hinaus gezogen werden, haben keinen Effekt.\n\nAnderenfalls wirkt ihre Magie, sobald eine Karte gezogen wurde. Zwischen dem Ziehen jeder Karte darf nicht mehr als eine Stunde Zeit vergehen.\n\nWenn du nicht die angesagte Anzahl an Karten ziehst, fliegen die übrigen Karten von selbst aus dem Stapel und entfalten ihre Effekte auf einmal.\n\nSobald eine Karte gezogen wurde, hört sie auf zu existieren. Sofern es sich nicht um den Narren oder den Hofnarren handelt, erscheint die Karte wieder im Ziehstapel, sodass dieselbe Karte zweimal gezogen werden kann.\n\n| Spielkarte | Karte |\n| --- | --- |\n| Karo-Ass | Wesir* |\n| Karo-König | Sonne |\n| Karo-Königin | Mond |\n| Karo-Bube | Stern |\n| Karo-Zwei | Komet* |\n| Herz-Ass | Die Schicksale* |\n| Herz-König | Thron |\n| Herz-Königin | Schlüssel |\n| Herz-Bube | Ritter |\n| Herz-Zwei | Edelstein* |\n| Kreuz-Ass | Klauen* |\n| Kreuz-König | Die Leere |\n| Kreuz-Königin | Flammen |\n| Kreuz-Bube | Totenschädel |\n| Kreuz-Zwei | Idiot* |\n| Pik-Ass | Turm* |\n| Pik-König | Ruin |\n| Pik-Königin | Euryale |\n| Pik-Bube | Schurke |\n| Pik-Zwei | Balance* |\n| Joker (mit TM) | Narr* |\n| Joker (ohne TM) | Hofnarr |\n\n*Nur in Versionen mit 22 Karten\n\n**Balance:** Dein Geist erfährt einen qualvollen Wandel, der deine Gesinnung ändert. Rechtschaffen wird chaotisch, gut wird böse und umgekehrt. Wenn du vollständig neutral oder gesinnungslos bist, hat diese Karte keinen Effekt.\n\n**Die Leere:** Diese schwarze Karte bedeutet ein furchtbares Unheil. Deine Seele wird deinem Körper entrissen, in einen Gegenstand gesperrt und an einem Ort verborgen, den der SL bestimmt. Mindestens ein mächtiges Wesen bewacht den Ort. Während deine Seele auf diese Weise gefangen ist, ist dein Körper kampfunfähig. Der Zauber Wunsch kann deine Seele zwar nicht zurückholen, enthüllt aber den Ort, an dem der Gegenstand mit deiner Seele sich befindet.\n\nDu ziehst keine Karten mehr.\n\n**Die Schicksale:** Die Realität gerät aus den Fugen und wird neu zusammengesetzt. Du kannst ein Ereignis vermeiden oder löschen, als wäre es niemals passiert. Du kannst die Magie der Karte sofort nach dem Ziehen nutzen oder zu jedem anderen Zeitpunkt, bevor du stirbst.\n\n**Edelstein:** 25 Schmuckstücke im Wert von jeweils 2.000 GM oder 50 Edelsteine im Wert von jeweils 1.000 GM erscheinen zu deinen Füßen.\n\n**Euryale:** Das medusenähnliche Antlitz auf dieser Karte verflucht dich. Du erhältst einen Malus von -2 auf Rettungswürfe, während du auf diese Weise verflucht bist. Nur ein Gott oder die Magie der Karte „Die Schicksale“ kann diesen Fluch aufheben.\n\n**Flammen:** Ein mächtiger Teufel wird dein Feind. Der Teufel trachtet nach deinem Untergang und sucht dich heim. Er genießt dein Leiden, bevor er schließlich versucht, dich zu töten. Diese Feindschaft dauert an, bis du stirbst oder der Teufel tot ist.\n\n**Hofnarr:** Du erhältst 10.000 EP dazu, oder du kannst über deine angesagten Züge hinaus zwei weitere Karte ziehen.\n\n**Idiot:** Dein Intelligenzwert wird permanent um 1W4+1 (auf einen Mindestwert von 1) reduziert.\n\nDu kannst über deine angesagten Züge hinaus eine weitere Karte ziehen.\n\n**Komet:** Wenn du das nächste feindlich gesinnte Monster oder die nächste feindlich gesinnte Monstergruppe allein besiegst, erhältst du genug Erfahrungspunkte, um eine Stufe aufzusteigen.\n\nAnderenfalls hat diese Karte keinen Effekt.\n\n**Krallen:** Jeder magische Gegenstand, den du trägst oder mitführst, zerfällt. Artefakte in deinem Besitz werden nicht zerstört, aber verschwinden.\n\n**Mond:** Du kannst 1W3-mal den Zauber Wunsch wirken.\n\n**Narr:** Du verlierst 10.000 EP, wirfst diese Karte ab und ziehst erneut vom Stapel. Beide Ziehereignisse zählen zusammen als einer deiner angesagten Züge. Wenn der Verlust von so vielen EP dazu führen würde, dass du eine Stufe absteigst, verlierst du stattdessen so viele EP, dass du gerade so deine Stufe behältst.\n\n**Ritter:** Ein Kämpfer der 4. Stufe erscheint in einem von dir bestimmten Bereich im Abstand von bis zu neun Metern von dir und steht dir zu Diensten.\n\nDer Kämpfer gehört demselben Volk an wie du und dient dir treu bis zu seinem Tod, da er oder sie glaubt, dass das Schicksal euch zusammengeführt hat. Du kontrollierst diesen Charakter.\n\n**Ruin:** Mit Ausnahme von magischen Gegenständen verlierst du alle Reichtümer, die du bei dir trägst oder besitzt. Bewegliches Eigentum verschwindet. Geschäfte, Gebäude und Grundstücke, die du besitzt, gehen auf eine Weise verloren, die die Realität am wenigsten verändert. Dokumente, die beweisen, dass du etwas besitzen solltest, das du durch diese Karte verloren hast, verschwinden ebenfalls.\n\n**Schlüssel:** Eine seltene oder seltenere magische Waffe, im Umgang mit welcher du geübt bist, erscheint in deinen Händen. Der SL wählt die Waffe aus.\n\n**Schurke:** Ein Nichtspielercharakter, den der SL bestimmt, ist dir gegenüber ab sofort feindlich gesinnt. Du weißt nicht, wer dein neuer Gegner ist, bis der NSC oder jemand anderes es enthüllt. Abgesehen vom Zauber Wunsch oder einer Göttlichen Intervention kann nichts die Feindseligkeit des NSCs gegen dich aufheben.\n\n**Sonne:** Du erhältst 50.000 EP und ein wundersamer Gegenstand, den der SL zufällig bestimmt, erscheint in deinen Händen.\n\n**Stern:** Erhöhe einen deiner Attributswerte um 2. Der Wert kann größer als 20, aber nicht größer als 24 sein.\n\n**Thron:** Du bist in der Fertigkeit Überzeugen geübt und verdoppelst deinen Übungsbonus bei Würfen, die diese Fertigkeit verwenden. Außerdem erhältst du die Besitzrechte an einem kleinen Bergfried irgendwo auf der Welt. Allerdings ist der Bergfried momentan in Monsterhand. Du musst ihn von den Monstern befreien, bevor du deinen Anspruch geltend machen kannst.\n\n**Totenschädel:** Du beschwörst einen Avatar des Todes − ein gespenstisches humanoides Skelett in einem zerfetzten schwarzen Gewand, das eine geisterhafte Sense schwingt. Er erscheint im Abstand von bis zu drei Metern von dir an einer Stelle, die der SL bestimmt und greift dich an. Dabei warnt er dich und alle anderen, dass du diesen Kampf allein gewinnen musst. Der Avatar kämpft, bis du stirbst oder seine Trefferpunkte auf 0 sinken, woraufhin er verschwindet. Wenn jemand versucht, dir zu helfen, beschwört der Helfer seinen eigenen Avatar des Todes. Eine Kreatur, die von einem Avatar des Todes getötet wurde, kann nicht wiederbelebt werden.\n\n**Avatar des Todes**\n\nMittelgroßer Untoter, neutral böse\n\nRüstungsklasse 20 Trefferpunkte Halbes Trefferpunktemaximum seines Beschwörers Bewegungsrate 18 m, Fliegen 18 m (Schweben)\n\nSTR GES KON INT WEI CHA 16 (+3) 16 (+3) 16 (+3) 16 (+3) 16 (+3) 16 (+3)\n\nSchadensimmunitäten Gift, Nekrotisch Zustandsimmunitäten Bewusstlos, Bezaubert, Gelähmt, Verängstigt, Vergiftet, Versteinert Sinne Dunkelsicht 18 m, Wahrer Blick 18 m, Passive Wahrnehmung 13 Sprachen Alle Sprachen seines Beschwörers Herausforderungsgrad − (0 EP)\n\n**Immun gegen Vertreiben:** Der Avatar ist gegen Merkmale immun, die Untote vertreiben.\n\n**Körperlose Bewegung:** Der Avatar kann sich durch andere Kreaturen und Gegenstände bewegen, als wären sie schwieriges Gelände. Er erleidet 5 (1W10) Energieschaden, wenn er seinen Zug in einem Gegenstand beendet.\n\n**Aktionen**\n\n**Sense schwingen:** Der Avatar schwingt seine geisterhafte Sense durch eine Kreatur im Abstand von bis zu 1,5 Metern von ihm und verursacht dabei 7 (1W8+3) Hiebschaden und 4 (1W8) nekrotischen Schaden.\n\n---\n\n**Turm:** Du verschwindest und wirst in einem scheintoten Zustand in einer extradimensionalen Sphäre eingekerkert. Alles, was du getragen oder mitgeführt hast, bleibt dort zurück, wo du verschwunden bist. Du bleibst gefangen, bis du gefunden und aus der Sphäre befreit wirst.\n\nErkenntnismagie kann dich nicht aufspüren.\n\nNur der Zauber Wunsch kann den Ort deines Gefängnisses offenbaren. Du ziehst keine Karten mehr.\n\n**Wesir:** Du kannst zu einem beliebigen Zeitpunkt innerhalb eines Jahres nach dem Ziehen dieser Karte meditieren und dabei eine Frage stellen. Eine innere Stimme gibt dir eine wahrheitsgemäße Antwort auf diese Frage. Zusätzlich zum Informationsgehalt der Antwort hilft sie dir auch, ein kompliziertes Problem oder eine schwierige Situation zu lösen. Anders gesagt wird dir nicht nur reines Wissen vermittelt, sondern auch die Weisheit, dieses Wissen richtig anzuwenden."
  },
  {
    "id": "2014:schienenpanzer",
    "slug": "schienenpanzer",
    "source": "srd51",
    "edition": "2014",
    "name": "Schienenpanzer",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 200,
      "coin": "gp"
    },
    "weight": 30,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 17,
      "strength": 15,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Rüstung besteht aus schmalen, länglichen Metallstreifen, die auf eine Lederschicht genietet sind und über einer wattierten Kleidungsschicht getragen werden. Ein flexibler Kettenpanzer schützt die Gelenke."
  },
  {
    "id": "2014:schild",
    "slug": "schild",
    "source": "srd51",
    "edition": "2014",
    "name": "Schild",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Schilde werden aus Holz oder Metall gefertigt und in einer Hand getragen. Wenn du einen Schild trägst, steigt deine Rüstungsklasse um 2. Du kannst nur von jeweils einem Schild profitieren."
  },
  {
    "id": "2014:schild-der-geschossanziehung",
    "slug": "schild-der-geschossanziehung",
    "source": "srd51",
    "edition": "2014",
    "name": "Schild der Geschossanziehung",
    "category": "armor",
    "rarity": "rare",
    "variant": "Schild",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, bist du gegen Schaden durch Fernkampfwaffenangriffe resistent.\n\n**Fluch:** Dieser Schild ist verflucht. Durch Einstimmen wirkt der Fluch, bis der Zauber Fluch brechen oder ähnliche Magie gewirkt wird.\n\nDas Ablegen des Schilds beendet den Fluch nicht.\n\nWenn ein Fernkampfwaffenangriff gegen ein Ziel im Abstand von bis zu drei Metern von dir ausgeführt wird, macht der Fluch stattdessen dich zum Ziel."
  },
  {
    "id": "2014:schild-1",
    "slug": "schild-1",
    "source": "srd51",
    "edition": "2014",
    "name": "Schild, +1",
    "category": "armor",
    "rarity": "uncommon",
    "variant": "Schild",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, erhältst du einen Bonus auf deine RK, der von der Seltenheit des Schilds bestimmt wird. Dieser Bonus des Schildes wirkt zusätzlich zu seinem normalen Bonus auf die RK."
  },
  {
    "id": "2014:schild-2",
    "slug": "schild-2",
    "source": "srd51",
    "edition": "2014",
    "name": "Schild, +2",
    "category": "armor",
    "rarity": "rare",
    "variant": "Schild",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, erhältst du einen Bonus auf deine RK, der von der Seltenheit des Schilds bestimmt wird. Dieser Bonus des Schildes wirkt zusätzlich zu seinem normalen Bonus auf die RK."
  },
  {
    "id": "2014:schild-3",
    "slug": "schild-3",
    "source": "srd51",
    "edition": "2014",
    "name": "Schild, +3",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "Schild",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, erhältst du einen Bonus auf deine RK, der von der Seltenheit des Schilds bestimmt wird. Dieser Bonus des Schildes wirkt zusätzlich zu seinem normalen Bonus auf die RK."
  },
  {
    "id": "2014:schlafsack",
    "slug": "schlafsack",
    "source": "srd51",
    "edition": "2014",
    "name": "Schlafsack",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 3.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:schleuder",
    "slug": "schleuder",
    "source": "srd51",
    "edition": "2014",
    "name": "Schleuder",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "ranged",
      "damage": {
        "dice": "1W4",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition"
      ],
      "versatileDice": null,
      "range": {
        "normal": 9,
        "long": 36
      },
      "propertiesText": "Geschosse (Reichweite 9/36)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst eine Waffe mit der Geschosse-Eigenschaft nur für einen Fernkampfangriff verwenden, wenn du über entsprechende Geschosse verfügst, um mit der Waffe zu schießen. Jedes Mal, wenn du mit der Waffe angreifst, verbrauchst du Geschosse. Diese aus dem Köcher, Beutel oder anderem Behälter zu ziehen, ist Teil des Angriffs. Zum Laden einer Einhandwaffe muss die andere Hand frei sein. Am Ende des Kampfes kannst du das Schlachtfeld nach der Hälfte der verbrauchten Geschosse absuchen.\n\nWenn du eine Waffe mit dieser Eigenschaft im Nahkampf verwendest, wird sie wie eine improvisierte Waffe behandelt (siehe „Improvisierte Waffen“ weiter unten in diesem Abschnitt). Eine Schleuder muss geladen sein, damit du im Nahkampf Schaden damit verursachen kannst."
  },
  {
    "id": "2014:schleuderkugeln",
    "slug": "schleuderkugeln",
    "source": "srd51",
    "edition": "2014",
    "name": "Schleuderkugeln",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 4,
      "coin": "cp"
    },
    "weight": 0.0375,
    "bundle": 20,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:schloss",
    "slug": "schloss",
    "source": "srd51",
    "edition": "2014",
    "name": "Schloss",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst zu diesem Schloss auch einen Schlüssel. Eine Kreatur, die im Umgang mit Diebeswerkzeug geübt ist, kann dieses Schloss mit einem erfolgreichen SG-15-Geschicklichkeitswurf knacken. Dein SL kann entscheiden, dass bessere Schlösser zu höheren Preisen verfügbar sind."
  },
  {
    "id": "2014:schmiedewerkzeuge",
    "slug": "schmiedewerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Schmiedewerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 20,
      "coin": "gp"
    },
    "weight": 4,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:schreibfeder",
    "slug": "schreibfeder",
    "source": "srd51",
    "edition": "2014",
    "name": "Schreibfeder",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "cp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:schreinerwerkzeuge",
    "slug": "schreinerwerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Schreinerwerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 8,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:schuhe-des-spinnenkletterns",
    "slug": "schuhe-des-spinnenkletterns",
    "source": "srd51",
    "edition": "2014",
    "name": "Schuhe des Spinnenkletterns",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "movement",
            "mode": "climb",
            "value": "walking"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese leichten Schuhe trägst, kannst du dich an vertikalen Oberflächen sowie kopfüber an Decken frei bewegen, wobei du die Hände frei hast. Deine Kletterbewegungsrate entspricht deiner Schrittbewegungsrate. Allerdings erlauben die Schuhe es dir nicht, dich normal auf rutschigen Oberflächen zu bewegen, die zum Beispiel mit Eis oder Öl bedeckt sind."
  },
  {
    "id": "2014:schuppenpanzer",
    "slug": "schuppenpanzer",
    "source": "srd51",
    "edition": "2014",
    "name": "Schuppenpanzer",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 22.5,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 14,
      "strength": null,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Rüstung besteht aus einem Mantel und Beinlingen (sowie eventuell aus einem zusätzlichen Rock) aus Leder, die mit überlappenden Metallplatten im Schuppenmuster bedeckt sind. Zum Panzer gehören auch Handschuhe."
  },
  {
    "id": "2014:schusterwerkzeuge",
    "slug": "schusterwerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Schusterwerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:schwert-der-schaerfe",
    "slug": "schwert-der-schaerfe",
    "source": "srd51",
    "edition": "2014",
    "name": "Schwert der Schärfe",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "beliebiges Schwert, das Hiebschaden verursacht",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "4W6",
            "damageType": "slashing",
            "when": "thisWeapon",
            "onNatural20": true
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du einen Gegenstand mit diesem magischen Schwert angreifst und triffst, verursachst du den durch die Schadenswürfel der Waffe maximal möglichen Schaden beim Ziel.\n\nWenn du eine Kreatur mit dieser Waffe angreifst und beim Angriffswurf eine 20 würfelst, erleidet dieses Ziel zusätzlich 4W6 Hiebschaden. Würfle dann erneut mit einem W20. Wenn du eine 20 würfelst, trennst du eine Gliedmaße des Ziels ab. Der SL bestimmt, welchen Effekt der Verlust dieser Gliedmaße hat. Wenn die Kreatur keine Gliedmaßen hat, die abgetrennt werden könnten, schneidest du stattdessen ein Stück von ihrem Körper ab.\n\nAußerdem kannst du das Befehlswort des Schwerts aussprechen. Daraufhin spendet die Klinge im Radius von drei Metern helles Licht und im Radius von weiteren drei Metern dämmriges Licht. Wenn das Befehlswort erneut ausgesprochen oder das Schwert eingesteckt wird, erlischt das Licht."
  },
  {
    "id": "2014:schwert-der-verwundung",
    "slug": "schwert-der-verwundung",
    "source": "srd51",
    "edition": "2014",
    "name": "Schwert der Verwundung",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebiges Schwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Durch den Schaden dieser Waffe verlorene Trefferpunkte können nur durch eine kurze oder lange Rast und nicht durch Regeneration, Magie oder andere Methoden zurückerhalten werden.\n\nWenn du eine Kreatur mit einem Angriff mit dieser magischen Waffe triffst, kannst du das Ziel einmal pro Zug verwunden. Zu Beginn jedes Zugs der verwundeten Kreatur erleidet diese 1W4 nekrotischen Schaden für jedes einzelne Wunde, die du ihr zugefügt hast. Dann kann sie einen SG-15-Konstitutionsrettungswurf ausführen. Bei einem Erfolg endet der Effekt aller auf diese Weise zugefügten Wunden. Alternativ kann die verwundete Kreatur oder eine Kreatur im Abstand von bis zu 1,5 Metern von ihr als Aktion einen SG-15-Weisheitswurf (Heilkunde) ausführen und den Effekt solcher Wunden bei einem Erfolg beenden."
  },
  {
    "id": "2014:schwert-des-lebensentzugs",
    "slug": "schwert-des-lebensentzugs",
    "source": "srd51",
    "edition": "2014",
    "name": "Schwert des Lebensentzugs",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebiges Schwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "3W6",
            "damageType": "necrotic",
            "when": "thisWeapon",
            "onNatural20": true
          }
        }
      ],
      "powers": [
        {
          "name": "Entziehen",
          "effect": {
            "kind": "actions",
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
                  "dice": "3W6"
                }
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du eine Kreatur mit dieser magischen Waffe angreifst und beim Angriffswurf eine 20 würfelst, erleidet dieses Ziel zusätzlich 3W6 nekrotischen Schaden, sofern das Ziel kein Konstrukt oder Untoter ist. Du erhältst temporäre Trefferpunkte in Höhe des zusätzlich verursachten Schadens."
  },
  {
    "id": "2014:schwurbogen",
    "slug": "schwurbogen",
    "source": "srd51",
    "edition": "2014",
    "name": "Schwurbogen",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Langbogen",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 1,
    "weapon": {
      "category": "martial",
      "kind": "ranged",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "heavy",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": {
        "normal": 45,
        "long": 180
      },
      "propertiesText": "Geschosse (Reichweite 45/180), schwer, zweihändig",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du einen Pfeil in diesen Bogen einlegst, flüstert es „Meinen Gegnern einen raschen Tod!“ auf Elfisch. Wenn du einen Fernkampfangriff mit dieser Waffe ausführst, kannst du die folgende Befehlswendung aussprechen: „Möge dein Tod rasch sein, Übeltäter!“ Das Ziel deines Angriffs wird dein Erzfeind, bis es stirbt oder bis zum Morgengrauen sieben Tage später.\n\nDu kannst nur einen solchen Erzfeind gleichzeitig haben. Wenn dein Erzfeind stirbt, kannst du erst nach dem nächsten Morgengrauen einen neuen wählen.\n\nWenn du mit dieser Waffe einen Fernkampfangriff gegen deinen Erzfeind ausführst, bist du bei dem Wurf im Vorteil. Außerdem kann dein Ziel von keiner Form von Deckung außer vollständiger Deckung profitieren, und du bist aus der Maximalreichweite nicht im Nachteil. Wenn der Angriff trifft, erleidet dein Erzfeind zusätzlich 3W6 Stichschaden.\n\nSolange dein Erzfeind lebt, bist du bei Angriffswürfen mit allen anderen Waffen im Nachteil."
  },
  {
    "id": "2014:seelenspiegel",
    "slug": "seelenspiegel",
    "source": "srd51",
    "edition": "2014",
    "name": "Seelenspiegel",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn man diesen 1,2 Meter hohen Spiegel indirekt betrachtet, sind blasse Abbilder von Kreaturen darin zu erkennen. Der Spiegel wiegt 25 Kilogramm, besitzt eine RK von 11, 10 Trefferpunkte und ist anfällig für Wuchtschaden. Er zersplittert und ist zerstört, wenn seine Trefferpunkte auf 0 sinken.\n\nWenn der Spiegel an einer senkrechten Fläche hängt und du dich im Abstand von bis zu 1,5 Metern von ihm befindest, kannst du als Aktion sein Befehlswort aussprechen und ihn aktivieren. Er bleibt aktiviert, bis du eine Aktion verwendest, um das Befehlswort wieder auszusprechen.\n\nJede Kreatur außer dir, die sich im Abstand von bis zu neun Metern vom aktivierten Spiegel befindet und ihr Spiegelbild darin sieht, muss einen SG-15-Charismarettungswurf bestehen. Scheitert der Rettungswurf, wird sie mit allem, was sie trägt oder mitführt in einer der zwölf extradimensionalen Zellen des Spiegels gefangen. Bei diesem Rettungswurf ist die Kreatur im Vorteil, wenn sie das Wesen des Spiegels kennt. Konstrukte bestehen den Rettungswurf automatisch.\n\nEine extradimensionale Zelle ist eine unendliche Weite, die mit dichtem Nebel gefüllt ist. Dieser reduziert die Sichtweite auf drei Meter. In den Zellen des Spiegels gefangene Kreaturen altern nicht und müssen nicht essen, trinken oder schlafen. Eine in einer Zelle gefangene Kreatur kann mithilfe von Magie entkommen, die Ebenenreisen erlaubt. Anderenfalls ist die Kreatur in der Zelle gefangen, bis sie befreit wird.\n\nWenn der Spiegel eine Kreatur einfängt, während seine zwölf Zellen bereits besetzt sind, befreit der Spiegel eine zufällige gefangene Kreatur, um den neuen Gefangenen aufzunehmen. Eine befreite Kreatur erscheint an einer freien Stelle in Sichtweite des Spiegels, ist jedoch von ihm abgewandt. Wenn der Spiegel zerstört wird, werden alle Kreaturen daraus befreit und erscheinen an freien Stellen in seiner Nähe.\n\nWenn du dich im Abstand von bis zu 1,5 Meter vom Spiegel befindest, kannst du als Aktion den Namen einer darin gefangenen Kreatur aussprechen oder eine bestimmte Zellnummer nennen. Die benannte oder in der angegebenen Zelle enthaltene Kreatur erscheint als Abbild auf der Oberfläche des Spiegels. Du kannst normal mit der Kreatur kommunizieren.\n\nEbenso kannst du als Aktion ein zweites Befehlswort aussprechen und eine im Spiegel gefangene Kreatur befreien. Die befreite Kreatur erscheint mit all ihren Eigentümern an der dem Spiegel nächsten freien Stelle und ist vom Spiegel abgewandt."
  },
  {
    "id": "2014:seife",
    "slug": "seife",
    "source": "srd51",
    "edition": "2014",
    "name": "Seife",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "cp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:seil-hanf-15-meter",
    "slug": "seil-hanf-15-meter",
    "source": "srd51",
    "edition": "2014",
    "name": "Seil (Hanf, 15 Meter)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Seile aus Hanf oder Seide haben 2 Trefferpunkte und können mit einem erfolgreichen SG-17-Stärkewurf zerrissen werden."
  },
  {
    "id": "2014:seil-seide-15-meter",
    "slug": "seil-seide-15-meter",
    "source": "srd51",
    "edition": "2014",
    "name": "Seil (Seide, 15 Meter)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Seile aus Hanf oder Seide haben 2 Trefferpunkte und können mit einem erfolgreichen SG-17-Stärkewurf zerrissen werden."
  },
  {
    "id": "2014:seil-des-kletterns",
    "slug": "seil-des-kletterns",
    "source": "srd51",
    "edition": "2014",
    "name": "Seil des Kletterns",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses 18 Meter lange Seidenseil wiegt 1,5 Kilogramm und kann bis zu 1.500 Kilogramm Last halten.\n\nWenn du ein Ende des Seils festhältst und als Aktion das Befehlswort aussprichst, erwacht das Seil zum Leben. Du kannst dem anderen Ende als Bonusaktion befehlen, sich auf ein Ziel deiner Wahl zuzubewegen. Wenn du ihm in deinem Zug den Befehl gibst, bewegt sich jenes Seilende drei Meter weit. Dann bewegt es sich in jedem deiner nächsten Züge jeweils weitere drei Meter weit, bis es sein Ziel erreicht, die ganze Seillänge aufgebraucht ist oder du ihm befiehlst, anzuhalten. Du kannst dem Seil auch befehlen, sich sicher an einem Gegenstand zu befestigen oder wieder zu lösen, sich zu ver- oder entknoten oder sich aufzurollen, damit du es tragen kannst.\n\nWenn du dem Seil befiehlst, sich zu verknoten, erscheinen alle 30 Zentimeter große Knoten am Seil. Wenn es verknotet ist, ist das Seil nur 15 Meter lang und verleiht dir bei Würfen, die du ausführst, um an ihm hochzuklettern, einen Vorteil.\n\nDas Seil besitzt eine RK von 20 und 20 Trefferpunkte. Es erhält alle fünf Minuten 1 Trefferpunkt zurück, solange es noch mindestens 1 Trefferpunkt hat.\n\nWenn die Trefferpunkte des Seils auf 0 sinken, ist das Seil zerstört."
  },
  {
    "id": "2014:sichel",
    "slug": "sichel",
    "source": "srd51",
    "edition": "2014",
    "name": "Sichel",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W4",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "light"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Leicht",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Leicht:** Leichte Waffen sind klein und einfach zu handhaben, wodurch sie ideal für den Kampf mit zwei Waffen geeignet sind."
  },
  {
    "id": "2014:siegelring",
    "slug": "siegelring",
    "source": "srd51",
    "edition": "2014",
    "name": "Siegelring",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:siegelwachs",
    "slug": "siegelwachs",
    "source": "srd51",
    "edition": "2014",
    "name": "Siegelwachs",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:signalpfeife",
    "slug": "signalpfeife",
    "source": "srd51",
    "edition": "2014",
    "name": "Signalpfeife",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "cp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:skarabaeus-des-schutzes",
    "slug": "skarabaeus-des-schutzes",
    "source": "srd51",
    "edition": "2014",
    "name": "Skarabäus des Schutzes",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 12,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "spells"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [
        {
          "name": "Erhaltung",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses käferförmige Medaillon eine Runde lang in deiner Hand hältst, erscheint eine Inschrift auf seiner Oberfläche, die seine magische Natur enthüllt. Solange du es bei dir trägst, verleiht es dir zwei Vorteile:\n\n- Du bist bei Rettungswürfen gegen Zauber im Vorteil.\n- Der Skarabäus hat zwölf Ladungen. Wenn du bei einem Rettungswurf gegen einen Nekromantiezauber oder einen schädlichen Effekt von einer untoten Kreatur scheiterst, kannst du deine Reaktion verwenden, um eine Ladung zu verbrauchen und den gescheiterten Rettungswurf in einen Erfolg umzuwandeln. Der Skarabäus wird zerstört und zerfällt zu Staub, wenn seine letzte Ladung verbraucht wurde."
  },
  {
    "id": "2014:sonnenklinge",
    "slug": "sonnenklinge",
    "source": "srd51",
    "edition": "2014",
    "name": "Sonnenklinge",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Langschwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 1.5,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "radiant"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "versatile"
      ],
      "versatileDice": "1W10",
      "range": null,
      "propertiesText": "Finesse, Vielseitig (1W10)",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "1W8",
            "damageType": "radiant",
            "when": "thisWeapon",
            "against": "undead"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Gegenstand sieht aus wie der Griff eines Langschwerts. Wenn du den Griff hältst, kannst du eine Bonusaktion verwenden, um eine Klinge aus purem Licht erscheinen oder wieder verschwinden zu lassen. Während die Klinge existiert, hat dieses magische Langschwert die Eigenschaft Finesse.\n\nWenn du im Umgang mit Kurzschwertern oder Langschwertern geübt bist, bist du auch im Umgang mit der Sonnenklinge geübt.\n\nDu erhältst einen Bonus von +2 auf Angriffs- und Schadenswürfe mit dieser Waffe, die gleißenden statt Hiebschaden verursacht. Wenn du einen Untoten damit triffst, erleidet diese Kreatur zusätzlich 1W8 gleißenden Schaden.\n\nDie leuchtende Klinge spendet in einem Radius von 4,5 Metern helles Licht und in einem Radius von weiteren 4,5 Metern dämmriges Licht. Das Licht ist Sonnenlicht. Solange die Klinge existiert, kannst du als Aktion den Radius des hellen und dämmrigen Lichts um jeweils 1,5 Meter erweitern oder reduzieren. Der maximale und der minimale Radius betragen jeweils neun Meter."
  },
  {
    "id": "2014:speer",
    "slug": "speer",
    "source": "srd51",
    "edition": "2014",
    "name": "Speer",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile",
        "thrown"
      ],
      "versatileDice": "1W8",
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Vielseitig (1W8), Wurfwaffe (Reichweite 6/18)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Diese Waffen können mit einer oder zwei Händen geführt werden. Der zweite Schadenswert in Klammern in der Beschreibung gilt, wenn die Waffe mit zwei Händen für einen Nahkampfangriff verwendet wird.\n\n**Wurfwaffe:** Du kannst Waffen mit dieser Eigenschaft werfen, um einen Fernkampfangriff auszuführen. Wenn die Waffe eine Nahkampfwaffe ist, verwendest du denselben Attributsmodifikator für diesen Angriffs- und Schadenswurf wie für einen Nahkampfangriff mit der Waffe. Wirfst du zum Beispiel ein Beil, verwendest du deine Stärke, und wenn du einen Dolch wirfst, kannst du entweder deine Stärke oder deine Geschicklichkeit verwenden, da der Dolch die Finesse-Eigenschaft hat."
  },
  {
    "id": "2014:sphaere-des-nichts",
    "slug": "sphaere-des-nichts",
    "source": "srd51",
    "edition": "2014",
    "name": "Sphäre des Nichts",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese schwarze Kugel hat einen Durchmesser von 0,6 Metern. Sie ist ein Loch im Multiversum, das im Raum schwebt und durch ein umgebendes magisches Feld stabilisiert wird.\n\nDie Kugel löscht alle Materie aus, die sie durchdringt oder die von ihr durchdrungen wird. Die einzige Ausnahme sind Artefakte. Sofern sie nicht anfällig für Schaden durch eine Sphäre des Nichts sind, durchdringen sie die Sphäre unbeschädigt. Alles andere, was die Kugel berührt, aber nicht vollständig von ihr umhüllt und ausgelöscht wird, erleidet 4W10 Energieschaden.\n\nDie Sphäre bewegt sich nicht, bis sie jemand kontrolliert. Wenn sich eine von niemandem kontrollierte Sphäre im Abstand von bis zu 18 Metern von dir befindet, kannst du als Aktion einen SG-25-Intelligenzwurf (Arkane Kunde) ausführen. Bei einem Erfolg schwebt die Kugel in eine Richtung deiner Wahl. Die maximale Distanz in Metern entspricht dabei dem 1,5-fachen deines Intelligenzmodifikators (mindestens 1,5 Meter).\n\nAnderenfalls bewegt sich die Kugel drei Meter auf dich zu. Wenn die Sphäre in den Bereich einer Kreatur gelangt, muss die Kreatur einen SG-13-Geschicklichkeitsrettungswurf bestehen, oder sie wird von der Sphäre berührt und erleidet 4W10 Energieschaden.\n\nWenn du versuchst, eine Sphäre zu kontrollieren, die bereits von einer anderen Kreatur kontrolliert wird, führst du einen vergleichenden Intelligenzwurf (Arkane Kunde) gegen den Intelligenzwurf (Arkane Kunde) der anderen Kreatur aus. Der Gewinner des Vergleichs kontrolliert die Sphäre und kann sie normal schweben lassen.\n\nWenn die Sphäre ein Ebenenportal (wie das durch den Zauber Tor erschaffene) oder einen extradimensionalen Raum (wie den in einem Tragbaren Loch) berührt, entscheidet der SL mithilfe der folgenden Tabelle, was passiert.\n\n| W100 | Ergebnis |\n| --- | --- |\n| 1–50 | Die Sphäre wird zerstört. |\n| 51–85 | Die Sphäre bewegt sich durch das Portal oder in den extradimensionalen Raum. |\n| 86–100 | Ein Riss im Raum transportiert jede Kreatur und jeden Gegenstand im Abstand von bis zu 54 Metern von der Sphäre auf eine zufällige Existenzebene. |"
  },
  {
    "id": "2014:spiegel-stahl",
    "slug": "spiegel-stahl",
    "source": "srd51",
    "edition": "2014",
    "name": "Spiegel (Stahl)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 0.25,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:spitzhacke",
    "slug": "spitzhacke",
    "source": "srd51",
    "edition": "2014",
    "name": "Spitzhacke",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:stab-der-bezauberung",
    "slug": "stab-der-bezauberung",
    "source": "srd51",
    "edition": "2014",
    "name": "Stab der Bezauberung",
    "category": "staff",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Barden, Druiden, Hexenmeister, Kleriker, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W8+2"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Befehl",
          "effect": {
            "kind": "spell",
            "spell": "Befehl"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Person bezaubern",
          "effect": {
            "kind": "spell",
            "spell": "Person bezaubern"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Sprachen verstehen",
          "effect": {
            "kind": "spell",
            "spell": "Sprachen verstehen"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Verzauberung widerstehen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Verzauberung reflektieren",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Stab hältst, kannst du als Aktion eine seiner zehn Ladungen verbrauchen, um mit ihm Befehl, Person bezaubern oder Sprachen verstehen zu wirken. Verwende dafür deinen Zauberrettungswurf-SG. Der Stab kann auch als magischer Kampfstab verwendet werden.\n\nWenn du den Stab hältst und bei einem Rettungswurf gegen Verzauberungsmagie scheiterst, die nur dich zum Ziel hat, kannst du deinen gescheiterten Rettungswurf in einen Erfolg umwandeln. Diese Eigenschaft des Stabs kann erst im nächsten Morgengrauen wiederverwendet werden. Wenn du einen Rettungswurf gegen Verzauberungsmagie, die nur dich als Ziel hat, mit oder ohne die Hilfe des Stabs bestehst, kannst du als Reaktion eine Ladung des Stabs verbrauchen, um den Zauber umzukehren und gegen seinen Zauberwirker zu verwenden, als hättest du den Zauber gewirkt.\n\nDer Stab erhält täglich im Morgengrauen 1W8+2 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit einem W20.\n\nBei einer 1 wird der Stab zu einem nichtmagischen Kampfstab."
  },
  {
    "id": "2014:stab-der-heilung",
    "slug": "stab-der-heilung",
    "source": "srd51",
    "edition": "2014",
    "name": "Stab der Heilung",
    "category": "staff",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Barden, Druiden oder Kleriker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Wunden heilen",
          "effect": {
            "kind": "spell",
            "spell": "Wunden heilen"
          },
          "cost": {
            "kind": "charges",
            "amount": 1,
            "perLevelAbove": 1,
            "maxLevel": 4
          }
        },
        {
          "name": "Schwache Genesung",
          "effect": {
            "kind": "spell",
            "spell": "Schwache Genesung"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Massen-Wunden heilen",
          "effect": {
            "kind": "spell",
            "spell": "Massen-Wunden heilen"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab hat zehn Ladungen. Wenn du ihn hältst, kannst du als Aktion eine oder mehrere Ladungen verbrauchen, um einen der folgenden Zauber mit ihm zu wirken, wobei du deinen Zauberrettungswurf-SG und Zauberwirken-Attributsmodifikator verwendest: Massen-Wunden heilen (fünf Ladungen) Schwache Genesung (zwei Ladungen) oder Wunden heilen (eine Ladung pro Zaubergrad, bis höchstens dem 4. Grad).\n\nDer Stab erhält täglich im Morgengrauen 1W6+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit einem W20.\n\nBei einer 1 verschwindet der Stab mit einem Lichtblitz und ist für immer verloren."
  },
  {
    "id": "2014:stab-der-insektenschwaerme",
    "slug": "stab-der-insektenschwaerme",
    "source": "srd51",
    "edition": "2014",
    "name": "Stab der Insektenschwärme",
    "category": "staff",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Barden, Druiden, Hexenmeister, Kleriker, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Insektenplage",
          "effect": {
            "kind": "spell",
            "spell": "Insektenplage"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Rieseninsekt",
          "effect": {
            "kind": "spell",
            "spell": "Rieseninsekt"
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        },
        {
          "name": "Freisetzen",
          "effect": {
            "kind": "actions",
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
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab hat zehn Ladungen und erhält täglich im Morgengrauen 1W6+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit einem W20. Bei einer 1 frisst ein Insektenschwarm den Stab auf und verschwindet dann.\n\n**Zauber:** Wenn du den Stab hältst, kannst du als Aktion einige seiner Ladungen verbrauchen, um einen der folgenden Zauber mit ihm zu wirken, wobei du deinen Zauberrettungswurf-SG verwendest: Insektenplage (fünf Ladungen) oder Rieseninsekt (vier Ladungen).\n\n**Insektenschwarm:** Wenn du den Stab hältst, kannst du eine Aktion verwenden und eine Ladung verbrauchen, um einen Schwarm harmloser fliegender Insekten erscheinen zu lassen, die sich im Radius von neun Metern um dich herum ausbreiten. Die Insekten verweilen zehn Minuten lang und bewirken, dass der Bereich für andere Kreaturen als dich komplett verschleiert ist. Der Schwarm bewegt sich mit dir, mit dir als seinem Mittelpunkt. Wind mit einer Geschwindigkeit von mindestens 16 Kilometern pro Stunde vertreibt den Schwarm und beendet den Effekt."
  },
  {
    "id": "2014:stab-der-macht",
    "slug": "stab-der-macht",
    "source": "srd51",
    "edition": "2014",
    "name": "Stab der Macht",
    "category": "staff",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Hexenmeister, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": {
      "maximum": 20,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "2W8+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "armorClass",
            "operation": "add",
            "value": 2
          }
        },
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "savingThrow"
            },
            "amount": 2
          }
        },
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        }
      ],
      "powers": [
        {
          "name": "Kraftschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Blitz",
          "effect": {
            "kind": "spell",
            "spell": "Blitz",
            "level": 5
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Energiewand",
          "effect": {
            "kind": "spell",
            "spell": "Energiewand"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Feuerball",
          "effect": {
            "kind": "spell",
            "spell": "Feuerball",
            "level": 5
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Kältekegel",
          "effect": {
            "kind": "spell",
            "spell": "Kältekegel"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Kugel der Unverwundbarkeit",
          "effect": {
            "kind": "spell",
            "spell": "Kugel der Unverwundbarkeit"
          },
          "cost": {
            "kind": "charges",
            "amount": 6
          }
        },
        {
          "name": "Magisches Geschoss",
          "effect": {
            "kind": "spell",
            "spell": "Magisches Geschoss"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Monster festhalten",
          "effect": {
            "kind": "spell",
            "spell": "Monster festhalten"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Schwächestrahl",
          "effect": {
            "kind": "spell",
            "spell": "Schwächestrahl"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Schweben",
          "effect": {
            "kind": "spell",
            "spell": "Schweben"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Vergeltungsschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "allCharges"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab kann als magischer Kampfstab geführt werden, der einen Bonus von +2 auf Angriffs- und Schadenswürfe verleiht, die du mit ihm ausführst. Wenn du ihn hältst, erhältst du einen Bonus von +2 auf deine Rüstungsklasse, Rettungswürfe und Zauberangriffswürfe.\n\nDer Stab hat 20 Ladungen und die folgenden Eigenschaften. Der Stab erhält täglich im Morgengrauen 2W8+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit einem W20. Bei einer 1 behält der Stab seinen Bonus von +2 auf Angriffs- und Schadenswürfe, verliert jedoch all seine anderen Eigenschaften. Bei einer 20 erhält er 1W8+2 Ladungen zurück.\n\n**Kraftschlag:** Wenn du mit dem Stab einen erfolgreichen Nahkampfangriff ausführst, kannst du eine Ladung verbrauchen, um dem Ziel zusätzlich 1W6 Energieschaden zuzufügen.\n\n**Zauber:** Wenn du diesen Stab hältst, kannst du als Aktion eine oder mehrere Ladungen verbrauchen, um einen der folgenden Zauber zu wirken, wobei du deinen Zauberrettungswurf-SG und Zauberangriffsbonus verwendest: Blitz (5. Grad, fünf Ladungen), Energiewand (fünf Ladungen), Feuerball (5. Grad, fünf Ladungen), Kältekegel (fünf Ladungen), Kugel der Unverwundbarkeit (sechs Ladungen), Magisches Geschoss (eine Ladung), Monster festhalten (fünf Ladungen), Schwächestrahl (eine Ladung) oder Schweben (zwei Ladungen).\n\n**Vergeltungsschlag:** Du kannst den Stab als Aktion über deinem Knie oder an einer harten Oberfläche zerbrechen und einen Vergeltungsschlag ausführen. Der Stab wird zerstört und entlädt seine übrige Magie als Explosion, die sich als Kugel mit einem Radius von neun Metern um den Stab herum ausbreitet.\n\nDu hast eine Chance von 50 Prozent, sofort auf eine zufällige Existenzebene transportiert zu werden und der Explosion zu entkommen. Bei einem Fehlschlag entkommst du dem Effekt nicht und erleidest Energieschaden in Höhe des 16-fachen der Ladungen im Stab. Jede andere Kreatur im Bereich muss einen SG-17-Geschicklichkeitsrettungswurf bestehen.\n\nScheitert der Wurf, erleidet eine Kreatur Schaden abhängig von ihrer Entfernung vom Ursprung, wie die folgende Tabelle zeigt. Anderenfalls erleidet eine Kreatur halb so viel Schaden.\n\n| Entfernung vom Ursprung | Schaden |\n| --- | --- |\n| 3 m entfernt oder näher | 8-fache der Ladungen im Stab |\n| 3,3 m bis 6 m entfernt | 6-fache der Ladungen im Stab |\n| 6,3 m bis 9 m entfernt | 4-fache der Ladungen im Stab |"
  },
  {
    "id": "2014:stab-der-python",
    "slug": "stab-der-python",
    "source": "srd51",
    "edition": "2014",
    "name": "Stab der Python",
    "category": "staff",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Druiden, Hexenmeister oder Kleriker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Riesenwürgeschlange"
                ],
                "count": 1,
                "exclusive": true
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst als Aktion das Befehlswort dieses Stabs aussprechen und ihn im Abstand von bis zu drei Metern von dir auf den Boden werfen. Der Stab wird zu einer Riesenwürgeschlange unter deiner Kontrolle, die ihre eigene Initiative würfelt. Wenn du eine Bonusaktion verwendest, um das Befehlswort erneut auszusprechen, verwandelst du den Stab wieder in seine normale Gestalt zurück. Er erscheint in dem Bereich, den vorher die Schlange besetzt hatte.\n\nDu kannst der Schlange in deinem Zug mentale Befehle erteilen, wenn sie sich im Abstand von bis zu 18 Metern von dir befindet und du nicht kampfunfähig bist. Du entscheidest über die Aktion der Schlange und ihre Bewegung in ihrem nächsten Zug. Alternativ kannst du einen allgemeinen Befehl erteilen und sie beispielsweise deine Feinde angreifen oder einen Ort bewachen lassen.\n\nWenn die Trefferpunkte der Schlange auf 0 sinken, stirbt sie und verwandelt sich wieder in ihre Stabgestalt. Der Stab zerbricht dann und wird zerstört. Wenn die Schlange wieder zu einem Stab wird, bevor sie all ihre Trefferpunkte verliert, erhält sie alle Trefferpunkte zurück."
  },
  {
    "id": "2014:stab-der-verkuemmerung",
    "slug": "stab-der-verkuemmerung",
    "source": "srd51",
    "edition": "2014",
    "name": "Stab der Verkümmerung",
    "category": "staff",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Druiden, Hexenmeister oder Kleriker",
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Verkümmerung",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück.\n\nDer Stab kann als magischer Kampfstab verwendet werden. Bei einem Treffer verursacht er Schaden wie ein normaler Kampfstab, und du kannst eine Ladung verbrauchen, um dem Ziel zusätzlich 2W10 nekrotischen Schaden zuzufügen. Außerdem muss das Ziel einen SG-15-Konstitutionsrettungswurf bestehen, oder es ist eine Stunde lang bei allen Attributs- oder Rettungswürfen, die Stärke oder Konstitution verwenden, im Nachteil."
  },
  {
    "id": "2014:stab-der-waldlande",
    "slug": "stab-der-waldlande",
    "source": "srd51",
    "edition": "2014",
    "name": "Stab der Waldlande",
    "category": "staff",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Druiden",
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        }
      ],
      "powers": [
        {
          "name": "Dornenwand",
          "effect": {
            "kind": "spell",
            "spell": "Dornenwand"
          },
          "cost": {
            "kind": "charges",
            "amount": 6
          }
        },
        {
          "name": "Erwecken",
          "effect": {
            "kind": "spell",
            "spell": "Erwecken"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Mit Pflanzen sprechen",
          "effect": {
            "kind": "spell",
            "spell": "Mit Pflanzen sprechen"
          },
          "cost": {
            "kind": "charges",
            "amount": 3
          }
        },
        {
          "name": "Mit Tieren sprechen",
          "effect": {
            "kind": "spell",
            "spell": "Mit Tieren sprechen"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Rindenhaut",
          "effect": {
            "kind": "spell",
            "spell": "Rindenhaut"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Tiere oder Pflanzen aufspüren",
          "effect": {
            "kind": "spell",
            "spell": "Tiere oder Pflanzen aufspüren"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Tierfreundschaft",
          "effect": {
            "kind": "spell",
            "spell": "Tierfreundschaft"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Spurloses Gehen",
          "effect": {
            "kind": "spell",
            "spell": "Spurloses Gehen"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Baumgestalt",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab kann als magischer Kampfstab geführt werden, der einen Bonus von +2 auf Angriffs- und Schadenswürfe verleiht, die du mit ihm ausführst. Wenn du ihn hältst, erhältst du einen Bonus von +2 auf Zauberangriffswürfe.\n\nDer Stab hat zehn Ladungen und die folgenden Eigenschaften. Er erhält täglich im Morgengrauen 1W6+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit einem W20. Bei einer 1 verliert der Stab seine Eigenschaften und wird zu einem nichtmagischen Kampfstab.\n\n**Zauber:** Du kannst als Aktion eine oder mehrere Ladungen des Stabs verbrauchen, um einen der folgenden Zauber mit ihm zu wirken, wobei du deinen Zauberrettungswurf-SG verwendest: Dornenwand (sechs Ladungen), Erwecken (fünf Ladungen), Mit Pflanzen sprechen (drei Ladungen), Mit Tieren sprechen (eine Ladung), Rindenhaut (zwei Ladungen), Tiere oder Pflanzen aufspüren (zwei Ladungen) oder Tierfreundschaft (eine Ladung).\n\nDu kannst außerdem eine Aktion verwenden, um den Zauber Spurloses Gehen mit dem Stab zu wirken, ohne Ladungen zu verbrauchen.\n\n**Baumgestalt:** Du kannst als Aktion ein Ende des Stabs in fruchtbare Erde einpflanzen und eine Ladung verbrauchen, um den Stab in einen gesunden Baum zu verwandeln. Der Baum ist 18 Meter hoch. Sein Stamm hat einen Durchmesser von 1,5 Metern, und die Krone erreicht einen Durchmesser von sechs Metern. Der Baum sieht normal aus, verströmt jedoch eine schwache Aura der Verwandlungsmagie, wenn er das Ziel von Magie entdecken wird. Wenn du den Baum berührst und eine weitere Aktion verwendest, um sein Befehlswort auszusprechen, verwandelst du den Stab wieder in seine normale Gestalt. Kreaturen auf dem Baum fallen herunter, wenn der Baum wieder zu einem Stab wird."
  },
  {
    "id": "2014:stab-des-blitzes-und-donners",
    "slug": "stab-des-blitzes-und-donners",
    "source": "srd51",
    "edition": "2014",
    "name": "Stab des Blitzes und Donners",
    "category": "staff",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Blitz",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Schall",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Blitzschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Donnerschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Blitz und Donner",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab kann als magischer Kampfstab geführt werden, der einen Bonus von +2 auf Angriffs- und Schadenswürfe verleiht, die du mit ihm ausführst.\n\nAußerdem hat er die folgenden zusätzlichen Eigenschaften. Wenn eine dieser Eigenschaften verwendet wird, kann sie erst im nächsten Morgengrauen wiederverwendet werden.\n\n**Blitz:** Wenn du mit dem Stab einen erfolgreichen Nahkampfangriff ausführst, kannst du dem Ziel zusätzlich 2W6 Blitzschaden zufügen.\n\n**Schall:** Wenn du mit dem Stab einen erfolgreichen Nahkampfangriff ausführst, kannst du den Stab einen lauten Donnerknall ausstoßen lassen, der 90 Meter weit zu hören ist. Das getroffene Ziel muss einen SG-17-Konstitutionsrettungswurf bestehen, oder es ist bis zum Ende deines nächsten Zugs betäubt.\n\n**Blitzschlag:** Du kannst als Aktion einen Blitzschlag auslösen, der sich von der Spitze des Stabs in einer 1,5 Meter breiten und 36 Meter langen Linie ausbreitet. Jede Kreatur in dieser Linie muss einen SG-17-Geschicklichkeitsrettungswurf ausführen. Scheitert der Wurf, erleidet sie 9W6 Blitzschaden, anderenfalls die Hälfte.\n\n**Donnerschlag:** Du kannst den Stab als Aktion einen betäubenden Donnerschlag ausstoßen lassen, der 180 Meter weit zu hören ist. Jede Kreatur (außer dir) im Abstand von bis zu 18 Metern von dir muss einen SG-17-Konstitutionsrettungswurf ausführen. Scheitert der Wurf, erleidet die Kreatur 2W6 Schallschaden und ist eine Minute lang taub. Bei einem erfolgreichen Rettungswurf erleidet die jeweilige Kreatur die Hälfte des Schadens und ist nicht taub.\n\n**Blitz und Donner:** Du kannst eine Aktion verwenden, um die Eigenschaften Blitz und Donnerschlag gleichzeitig zu verwenden. Dabei verbrauchst du nicht die tägliche Verwendung dieser Eigenschaften, sondern nur die Verwendung dieser Eigenschaft."
  },
  {
    "id": "2014:stab-des-feuers",
    "slug": "stab-des-feuers",
    "source": "srd51",
    "edition": "2014",
    "name": "Stab des Feuers",
    "category": "staff",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Druiden, Hexenmeister, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "fire"
          }
        }
      ],
      "powers": [
        {
          "name": "Brennende Hände",
          "effect": {
            "kind": "spell",
            "spell": "Brennende Hände"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Feuerball",
          "effect": {
            "kind": "spell",
            "spell": "Feuerball"
          },
          "cost": {
            "kind": "charges",
            "amount": 3
          }
        },
        {
          "name": "Feuerwand",
          "effect": {
            "kind": "spell",
            "spell": "Feuerwand"
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Stab hältst, bist du gegen Feuerschaden resistent.\n\nDer Stab hat zehn Ladungen. Wenn du ihn hältst, kannst du als Aktion eine oder mehrere Ladungen verbrauchen, um einen der folgenden Zauber mit ihm zu wirken, wobei du deinen Zauberrettungswurf-SG verwendest: Brennende Hände (eine Ladung), Feuerball (drei Ladungen) oder Feuerwand (vier Ladungen).\n\nDer Stab erhält täglich im Morgengrauen 1W6+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit einem W20.\n\nBei einer 1 wird der Stab schwarz, zerfällt zu Asche und ist damit zerstört."
  },
  {
    "id": "2014:stab-des-frosts",
    "slug": "stab-des-frosts",
    "source": "srd51",
    "edition": "2014",
    "name": "Stab des Frosts",
    "category": "staff",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Druiden, Hexenmeister, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "cold"
          }
        }
      ],
      "powers": [
        {
          "name": "Eissturm",
          "effect": {
            "kind": "spell",
            "spell": "Eissturm"
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        },
        {
          "name": "Eiswand",
          "effect": {
            "kind": "spell",
            "spell": "Eiswand"
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        },
        {
          "name": "Kältekegel",
          "effect": {
            "kind": "spell",
            "spell": "Kältekegel"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Nebelwolke",
          "effect": {
            "kind": "spell",
            "spell": "Nebelwolke"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Stab hältst, bist du gegen Kälteschaden resistent.\n\nDer Stab hat zehn Ladungen. Wenn du ihn hältst, kannst du als Aktion eine oder mehrere Ladungen verbrauchen, um einen der folgenden Zauber mit ihm zu wirken, wobei du deinen Zauberrettungswurf-SG verwendest: Eissturm (vier Ladungen), Eiswand (vier Ladungen), Kältekegel (fünf Ladungen) oder Nebelwolke (eine Ladung).\n\nDer Stab erhält täglich im Morgengrauen 1W6+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit einem W20.\n\nBei einer 1 verwandelt sich der Stab in Wasser und ist damit zerstört."
  },
  {
    "id": "2014:stab-des-magus",
    "slug": "stab-des-magus",
    "source": "srd51",
    "edition": "2014",
    "name": "Stab des Magus",
    "category": "staff",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Hexenmeister, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": {
      "maximum": 50,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "4W6+2"
        }
      },
      "start": "full",
      "gainEntered": true
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "spells"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [
        {
          "name": "Blitz",
          "effect": {
            "kind": "spell",
            "spell": "Blitz",
            "level": 7
          },
          "cost": {
            "kind": "charges",
            "amount": 7
          }
        },
        {
          "name": "Ebenenwechsel",
          "effect": {
            "kind": "spell",
            "spell": "Ebenenwechsel"
          },
          "cost": {
            "kind": "charges",
            "amount": 7
          }
        },
        {
          "name": "Eissturm",
          "effect": {
            "kind": "spell",
            "spell": "Eissturm"
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        },
        {
          "name": "Elementar beschwören",
          "effect": {
            "kind": "spell",
            "spell": "Elementar beschwören"
          },
          "cost": {
            "kind": "charges",
            "amount": 7
          }
        },
        {
          "name": "Feuerball",
          "effect": {
            "kind": "spell",
            "spell": "Feuerball",
            "level": 7
          },
          "cost": {
            "kind": "charges",
            "amount": 7
          }
        },
        {
          "name": "Feuerwand",
          "effect": {
            "kind": "spell",
            "spell": "Feuerwand"
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        },
        {
          "name": "Flammenkugel",
          "effect": {
            "kind": "spell",
            "spell": "Flammenkugel"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Klopfen",
          "effect": {
            "kind": "spell",
            "spell": "Klopfen"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Magie bannen",
          "effect": {
            "kind": "spell",
            "spell": "Magie bannen"
          },
          "cost": {
            "kind": "charges",
            "amount": 3
          }
        },
        {
          "name": "Netz",
          "effect": {
            "kind": "spell",
            "spell": "Netz"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Telekinese",
          "effect": {
            "kind": "spell",
            "spell": "Telekinese"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Unsichtbarkeit",
          "effect": {
            "kind": "spell",
            "spell": "Unsichtbarkeit"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Wände passieren",
          "effect": {
            "kind": "spell",
            "spell": "Wände passieren"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Arkanes Schloss",
          "effect": {
            "kind": "spell",
            "spell": "Arkanes Schloss"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Licht",
          "effect": {
            "kind": "spell",
            "spell": "Licht"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Magie entdecken",
          "effect": {
            "kind": "spell",
            "spell": "Magie entdecken"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Magierhand",
          "effect": {
            "kind": "spell",
            "spell": "Magierhand"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Schutz vor Gut und Böse",
          "effect": {
            "kind": "spell",
            "spell": "Schutz vor Gut und Böse"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Vergrößern/Verkleinern",
          "effect": {
            "kind": "spell",
            "spell": "Vergrößern/Verkleinern"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Vergeltungsschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "allCharges"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab kann als magischer Kampfstab geführt werden, der einen Bonus von +2 auf Angriffs- und Schadenswürfe verleiht, die du mit ihm ausführst. Wenn du ihn hältst, erhältst du einen Bonus von +2 auf Zauberangriffswürfe.\n\nDer Stab hat 50 Ladungen und die folgenden Eigenschaften. Er erhält täglich im Morgengrauen 4W6+2 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit einem W20. Bei einer 20 erhält er 1W12+1 Ladungen zurück.\n\n**Zauberabsorption:** Wenn du den Stab hältst, bist du bei Rettungswürfen gegen Zauber im Vorteil. Außerdem kannst du deine Reaktion verwenden, wenn eine andere Kreatur einen Zauber wirkt, der nur dich als Ziel hat. Wenn du dies tust, absorbiert der Stab die Magie des Zaubers. Der Zauber hat keinen Effekt und der Stab erhält Ladungen in Höhe des Zaubergrades hinzu. Wenn jedoch die Gesamtanzahl der Ladungen des Stabs dadurch auf mehr als 50 steigt, explodiert der Stab, als hättest du seinen Vergeltungsschlag (siehe unten) aktiviert.\n\n**Zauber:** Wenn du den Stab hältst, kannst du als Aktion einige Ladungen verbrauchen, um einen der folgenden Zauber zu wirken, wobei du deinen Zauberrettungswurf-SG und dein Attribut zum Zauberwirken verwendest: Blitz (7. Grad, sieben Ladungen), Ebenenwechsel (sieben Ladungen), Eissturm (vier Ladungen), Elementar beschwören (sieben Ladungen), Feuerball (7. Grad, sieben Ladungen), Feuerwand (vier Ladungen), Flammenkugel (zwei Ladungen), Klopfen (zwei Ladungen), Magie bannen (drei Ladungen), Netz (zwei Ladungen), Telekinese (fünf Ladungen), Unsichtbarkeit (zwei Ladungen) oder Wände passieren (fünf Ladungen).\n\nDu kannst außerdem eine Aktion verwenden, um einen der folgenden Zauber mit dem Stab zu wirken, ohne Ladungen zu verbrauchen: Arkanes Schloss, Licht, Magie entdecken, Magierhand, Schutz vor Gut und Böse oder Vergrößern/Verkleinern.\n\n**Vergeltungsschlag:** Du kannst den Stab als Aktion über deinem Knie oder an einer harten Oberfläche zerbrechen und einen Vergeltungsschlag ausführen. Der Stab wird zerstört und entlädt seine übrige Magie als Explosion, die sich als Kugel mit einem Radius von neun Metern um den Stab herum ausbreitet.\n\nDu hast eine Chance von 50 Prozent, sofort auf eine zufällige Existenzebene transportiert zu werden und der Explosion zu entkommen. Bei einem Fehlschlag entkommst du dem Effekt nicht und erleidest Energieschaden in Höhe des 16-fachen der Ladungen im Stab. Jede andere Kreatur im Bereich muss einen SG-17-Geschicklichkeitsrettungswurf bestehen.\n\nScheitert der Wurf, erleidet eine Kreatur Schaden abhängig von ihrer Entfernung vom Ursprung, wie die folgende Tabelle zeigt. Anderenfalls erleidet eine Kreatur halb so viel Schaden.\n\n| Entfernung vom Ursprung | Schaden |\n| --- | --- |\n| 3 m entfernt oder näher | 8-fache der Ladungen im Stab |\n| 3,3 m bis 6 m entfernt | 6-fache der Ladungen im Stab |\n| 6,3 m bis 9 m entfernt | 4-fache der Ladungen im Stab |"
  },
  {
    "id": "2014:stab-des-schlagens",
    "slug": "stab-des-schlagens",
    "source": "srd51",
    "edition": "2014",
    "name": "Stab des Schlagens",
    "category": "staff",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Kraftschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "chosenCharges",
            "min": 1,
            "max": 3
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab kann als magischer Kampfstab geführt werden, der einen Bonus von +3 auf Angriffs- und Schadenswürfe verleiht, die du mit ihm ausführst.\n\nDer Stab hat zehn Ladungen. Wenn du mit ihm einen erfolgreichen Nahkampfangriff ausführst, kannst du bis zu drei seiner Ladungen verbrauchen. Das Ziel erleidet für jede verbrauchte Ladung zusätzlich 1W6 Energieschaden. Der Stab erhält täglich im Morgengrauen 1W6+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit einem W20. Bei einer 1 wird der Stab zu einem nichtmagischen Kampfstab."
  },
  {
    "id": "2014:stange-3-meter",
    "slug": "stange-3-meter",
    "source": "srd51",
    "edition": "2014",
    "name": "Stange (3 Meter)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "cp"
    },
    "weight": 3.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:staub-der-trockenheit",
    "slug": "staub-der-trockenheit",
    "source": "srd51",
    "edition": "2014",
    "name": "Staub der Trockenheit",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": null,
      "start": {
        "dice": "1W6+4"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Streuen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses kleine Paket enthält 1W6+4 Prisen Staub.\n\nDu kannst als Aktion eine Prise davon auf Wasser streuen. Der Staub verwandelt einen Würfel Wasser mit einer Kantenlänge von 4,5 Metern in ein murmelgroßes Kügelchen, das in der Nähe der Stelle treibt oder zum Liegen kommt, wo der Staub verstreut wurde. Das Gewicht des Kügelchens ist vernachlässigbar.\n\nWenn jemand eine Aktion verwendet, um das Kügelchen kraftvoll gegen eine harte Oberfläche zu werfen, zerspringt es und setzt das absorbierte Wasser wieder frei. Dies erschöpft die Magie dieses Kügelchens.\n\nWenn ein hauptsächlich aus Wasser bestehender Elementar mit einer Prise des Staubes in Berührung kommt, muss er einen SG-13-Konstitutionsrettungswurf bestehen. Scheitert der Wurf, erleidet der Elementar 10W6 nekrotischen Schaden, anderenfalls die Hälfte."
  },
  {
    "id": "2014:staub-des-niesens-und-erstickens",
    "slug": "staub-des-niesens-und-erstickens",
    "source": "srd51",
    "edition": "2014",
    "name": "Staub des Niesens und Erstickens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Pulver wird in einem kleinen Behälter aufbewahrt und ähnelt feinem Sand. Es ähnelt dem Staub des Verschwindens, und der Zauber Identifizieren enthüllt das Pulver als solchen.\n\nDer Behälter enthält ausreichend Pulver für einen Einsatz.\n\nDu kannst als Aktion eine Handvoll des Pulvers in die Luft werfen. Du und jede atmende Kreatur im Abstand von bis zu neun Metern von dir müsst einen SG-15-Konstitutionsrettungswurf bestehen.\n\nAnderenfalls kann die betroffene Kreatur beziehungsweise der betroffene Charakter nicht atmen und niest unkontrollierbar. Auf diese Weise betroffene Kreaturen sind kampfunfähig und beginnen zu ersticken. Solange sie bei Bewusstsein ist, kann eine Kreatur den Rettungswurf am Ende jedes ihrer Züge wiederholen. Bei einem Erfolg endet der Effekt. Der Zauber Schwache Genesung kann den Effekt ebenfalls beenden."
  },
  {
    "id": "2014:staub-des-verschwindens",
    "slug": "staub-des-verschwindens",
    "source": "srd51",
    "edition": "2014",
    "name": "Staub des Verschwindens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 99,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [],
                "condition": "invisible"
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Pulver wird in einem kleinen Paket aufbewahrt und ähnelt feinem Sand. Das Paket enthält ausreichend Pulver für einen Einsatz. Du kannst eine Aktion verwenden und den Staub in die Luft werfen, um dich sowie jede Kreatur und jedes Objekt im Abstand von bis zu drei Metern von dir 2W4 Minuten lang unsichtbar werden zu lassen. Die Dauer gilt für alle Wesen und Objekte gleichermaßen. Der Staub wird verbraucht, wenn seine Magie wirkt. Wenn eine durch den Staub unsichtbare Kreatur angreift oder einen Zauber wirkt, endet ihre Unsichtbarkeit."
  },
  {
    "id": "2014:stein-der-erdelementar-herrschaft",
    "slug": "stein-der-erdelementar-herrschaft",
    "source": "srd51",
    "edition": "2014",
    "name": "Stein der Erdelementar-Herrschaft",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Herbeirufen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Erdelementar"
                ],
                "count": 1,
                "exclusive": false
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
                  "rounds": null
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn dieser Stein den Boden berührt, kannst du als Aktion sein Befehlswort aussprechen und einen Erdelementar beschwören, als hättest du den Zauber Elementar beschwören gewirkt. Der Stein kann erst im nächsten Morgengrauen wieder auf diese Weise verwendet werden. Der Stein wiegt 2,5 Kilogramm."
  },
  {
    "id": "2014:stein-des-gluecks-gluecksstein",
    "slug": "stein-des-gluecks-gluecksstein",
    "source": "srd51",
    "edition": "2014",
    "name": "Stein des Glücks (Glücksstein)",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "abilityCheck"
            },
            "amount": 1
          }
        },
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "savingThrow"
            },
            "amount": 1
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Solange du diesen polierten Achat bei dir trägst, erhältst du einen Bonus von +1 auf Attributs- und Rettungswürfe."
  },
  {
    "id": "2014:stiefel-der-elfen",
    "slug": "stiefel-der-elfen",
    "source": "srd51",
    "edition": "2014",
    "name": "Stiefel der Elfen",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "stealth",
              "against": "silentMovement"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Stiefel trägst, sind deine Schritte unabhängig vom Untergrund geräuschlos.\n\nAußerdem bist du bei Geschicklichkeitswürfen (Heimlichkeit), die geräuschlose Bewegung voraussetzen, im Vorteil."
  },
  {
    "id": "2014:stiefel-der-geschwindigkeit",
    "slug": "stiefel-der-geschwindigkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Stiefel der Geschwindigkeit",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "stat",
              "stat": "speed",
              "operation": "multiply",
              "value": 2
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Stiefel trägst, kannst du deren Absätze als Bonusaktion zusammenschlagen.\n\nWenn du das tust, verdoppeln die Stiefel deine Schrittbewegungsrate, und jede Kreatur, die einen Gelegenheitsangriff gegen dich ausführt, ist beim Angriffswurf im Nachteil. Wenn du deine Fersen wieder zusammenschlägst, beendest du den Effekt.\n\nWenn die Eigenschaft der Stiefel für insgesamt zehn Minuten verwendet wurde, steht dir die Magie erst nach einer langen Rast wieder zur Verfügung."
  },
  {
    "id": "2014:stiefel-der-winterlande",
    "slug": "stiefel-der-winterlande",
    "source": "srd51",
    "edition": "2014",
    "name": "Stiefel der Winterlande",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "cold"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese bequemen Pelzstiefel fühlen sich ziemlich warm an. Wenn du sie trägst, erhältst du die folgenden Vorteile:\n\n- Du bist gegen Kälteschaden resistent.\n- Du ignorierst durch Eis oder Schnee verursachtes schwieriges Gelände.\n- Du kannst ohne zusätzliche Schutzausrüstung Temperaturen bis zu −45 °C widerstehen. Wenn du warme Kleidung trägst, kann du Temperaturen bis zu −73 °C widerstehen."
  },
  {
    "id": "2014:stiefel-des-schreitens-und-springens",
    "slug": "stiefel-des-schreitens-und-springens",
    "source": "srd51",
    "edition": "2014",
    "name": "Stiefel des Schreitens und Springens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "speed",
            "operation": "atLeast",
            "value": 9
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Stiefel trägst, beträgt deine Schrittbewegungsrate neun Meter, es sei denn, sie ist normalerweise höher. Außerdem verringert sich deine Bewegungsrate nicht, wenn du belastet bist oder schwere Rüstung trägst. Außerdem verdreifacht sich deine Sprungdistanz, wobei du jedoch nicht weiter springen kannst, als deine verbleibende Bewegung erlauben würde."
  },
  {
    "id": "2014:stiefel-des-schwebens",
    "slug": "stiefel-des-schwebens",
    "source": "srd51",
    "edition": "2014",
    "name": "Stiefel des Schwebens",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Schweben",
          "effect": {
            "kind": "spell",
            "spell": "Schweben"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Stiefel trägst, kannst du den Zauber Schweben als Aktion beliebig oft auf dich selbst wirken."
  },
  {
    "id": "2014:stirnband-der-intelligenz",
    "slug": "stirnband-der-intelligenz",
    "source": "srd51",
    "edition": "2014",
    "name": "Stirnband der Intelligenz",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "intelligence",
            "operation": "atLeast",
            "value": 19
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese dieses Stirnband trägst, ist dein Intelligenzwert 19. Es hat keinen Effekt, wenn er bereits 19 oder höher ist."
  },
  {
    "id": "2014:streitaxt",
    "slug": "streitaxt",
    "source": "srd51",
    "edition": "2014",
    "name": "Streitaxt",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W10",
      "range": null,
      "propertiesText": "Vielseitig (1W10)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Diese Waffen können mit einer oder zwei Händen geführt werden. Der zweite Schadenswert in Klammern in der Beschreibung gilt, wenn die Waffe mit zwei Händen für einen Nahkampfangriff verwendet wird."
  },
  {
    "id": "2014:streitkolben",
    "slug": "streitkolben",
    "source": "srd51",
    "edition": "2014",
    "name": "Streitkolben",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:streitkolben-des-niederstreckens",
    "slug": "streitkolben-des-niederstreckens",
    "source": "srd51",
    "edition": "2014",
    "name": "Streitkolben des Niederstreckens",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Streitkolben",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "2W6",
            "damageType": "bludgeoning",
            "when": "thisWeapon",
            "onNatural20": true
          }
        },
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "2W6",
            "damageType": "bludgeoning",
            "when": "thisWeapon",
            "onNatural20": true,
            "against": "constructs"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Der Bonus erhöht sich auf +3, wenn du ein Konstrukt mit dem Streitkolben angreifst.\n\nWenn du bei einem Angriffswurf mit dieser Waffe eine 20 würfelst, erleidet das Ziel zusätzlich 2W6 Wuchtschaden. Wenn das Ziel ein Konstrukt ist, erleidet es 4W6 Wuchtschaden. Wenn ein Konstrukt nach Erleiden des Schadens nur noch höchstens 25 Trefferpunkte hat, wird es zerstört."
  },
  {
    "id": "2014:streitkolben-des-terrors",
    "slug": "streitkolben-des-terrors",
    "source": "srd51",
    "edition": "2014",
    "name": "Streitkolben des Terrors",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Streitkolben",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Woge des Terrors",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese magische Waffe hat drei Ladungen. Wenn du ihn trägst, kannst du als Aktion eine Ladung verbrauchen, um eine Welle des Terrors zu entfesseln. Jede Kreatur deiner Wahl im Radius von neun Metern von dir muss einen SG-15-Weisheitsrettungswurf bestehen, oder sie ist eine Minute lang von dir verängstigt. Eine auf diese Weise verängstigte Kreatur muss ihre Züge dafür verwenden, sich so weit wie möglich von dir zu entfernen, und darf dir nicht absichtlich näher als neun Meter kommen. Außerdem kann sie nicht reagieren. Als Aktion kann sie nur die Spurt-Aktion ausführen oder versuchen, sich von einem Effekt zu befreien, der sie in ihrer Bewegung einschränkt. Kann die Kreatur sich nirgendwohin bewegen, kann sie trotzdem eine Ausweichaktion verwenden. Am Ende jedes ihrer Züge kann eine Kreatur den Rettungswurf wiederholen und den Effekt bei einem Erfolg beenden.\n\nDer Streitkolben erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück."
  },
  {
    "id": "2014:streitkolben-des-zusammenbruchs",
    "slug": "streitkolben-des-zusammenbruchs",
    "source": "srd51",
    "edition": "2014",
    "name": "Streitkolben des Zusammenbruchs",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Streitkolben",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "2W6",
            "damageType": "radiant",
            "when": "thisWeapon",
            "against": "fiendsAndUndead"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du einen Unhold oder Untoten mit dieser magischen Waffe triffst, erleidet diese Kreatur zusätzlich 2W6 gleißenden Schaden. Wenn das Ziel nach Erleiden des Schadens noch höchstens 25 Trefferpunkte hat, muss es einen SG-15-Weisheitsrettungswurf bestehen, oder es wird zerstört. Bei einem erfolgreichen Rettungswurf ist die Kreatur bis zum Ende deines nächsten Zugs von dir verängstigt.\n\nWenn du diese Waffe hältst, spendet sie im Radius von sechs Metern helles Licht und im Radius von weiteren sechs Metern dämmriges Licht."
  },
  {
    "id": "2014:talisman-des-absolut-boesen",
    "slug": "talisman-des-absolut-boesen",
    "source": "srd51",
    "edition": "2014",
    "name": "Talisman des absolut Bösen",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch eine Kreatur böser Gesinnung",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 6,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        }
      ],
      "powers": [
        {
          "name": "Spalt öffnen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Gegenstand ist das Symbol des reuelosen Bösen. Eine Kreatur, deren Gesinnung weder gut noch böse ist, erleidet 6W6 nekrotischen Schaden, wenn sie den Talisman berührt. Eine gute Kreatur erleidet 8W6 nekrotischen Schaden, wenn sie den Talisman berührt. Beide Arten von Kreaturen erleiden den Schaden jedes Mal erneut, wenn sie ihren Zug beenden und den Talisman halten oder tragen.\n\nWenn du ein böser Kleriker oder Paladin bist, kannst du den Talisman als heiliges Symbol verwenden, und du erhältst einen Bonus von +2 auf Zauberangriffswürfe, wenn du ihn trägst oder hältst.\n\nDer Talisman hat sechs Ladungen. Wenn du ihn trägst oder hältst, kannst du als Aktion eine Ladung verbrauchen und eine Kreatur am Boden auswählen, die du im Abstand von bis zu 36 Metern von dir sehen kannst. Wenn die Gesinnung des Ziels gut ist, öffnet sich ein brennender Spalt unter ihr. Das Ziel muss einen SG-20-Geschicklichkeitsrettungswurf bestehen, oder es fällt in den Spalt und wird zerstört, ohne sterbliche Überreste zu hinterlassen. Der Spalt schließt sich dann spurlos. Wenn du die letzte Ladung verbrauchst, löst sich der Talisman in eklig riechenden Schleim auf und wird zerstört."
  },
  {
    "id": "2014:talisman-des-nichts",
    "slug": "talisman-des-nichts",
    "source": "srd51",
    "edition": "2014",
    "name": "Talisman des Nichts",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du einen Intelligenzwurf (Arkane Kunde) ausführst, um eine Sphäre des Nichts zu kontrollieren, während du diesen Talisman hältst, verdoppelst du deinen Übungsbonus für den Wurf. Außerdem kannst du, wenn du zu Beginn deines Zugs eine Sphäre des Nichts kontrollierst, eine Aktion verwenden, um sie drei Meter plus weitere drei Meter mal deinem Intelligenzmodifikator hoch schweben zu lassen."
  },
  {
    "id": "2014:talisman-des-reinen-guten",
    "slug": "talisman-des-reinen-guten",
    "source": "srd51",
    "edition": "2014",
    "name": "Talisman des reinen Guten",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch eine Kreatur guter Gesinnung",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        }
      ],
      "powers": [
        {
          "name": "Spalt öffnen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Talisman ist ein mächtiges Symbol des Guten. Eine Kreatur, deren Gesinnung weder gut noch böse ist, erleidet 6W6 gleißenden Schaden, wenn sie den Talisman berührt. Eine böse Kreatur erleidet 8W6 gleißenden Schaden, wenn sie den Talisman berührt. Beide Arten von Kreaturen erleiden den Schaden jedes Mal erneut, wenn sie ihren Zug beenden und den Talisman halten oder tragen.\n\nWenn du ein guter Kleriker oder Paladin bist, kannst du den Talisman als heiliges Symbol verwenden, und du erhältst einen Bonus von +2 auf Zauberangriffswürfe, wenn du ihn trägst oder hältst.\n\nDer Talisman hat sieben Ladungen. Wenn du ihn trägst oder hältst, kannst du als Aktion eine Ladung verbrauchen und eine Kreatur am Boden auswählen, die du im Abstand von bis zu 36 Metern von dir sehen kannst. Wenn die Gesinnung des Ziels böse ist, öffnet sich ein brennender Spalt unter ihr. Das Ziel muss einen SG-20-Geschicklichkeitsrettungswurf bestehen, oder es fällt in den Spalt und wird zerstört, ohne sterbliche Überreste zu hinterlassen. Der Spalt schließt sich dann spurlos. Wenn du die letzte Ladung verbrauchst, löst sich der Talisman in goldene Lichtfunken auf und wird zerstört."
  },
  {
    "id": "2014:tanzendes-schwert",
    "slug": "tanzendes-schwert",
    "source": "srd51",
    "edition": "2014",
    "name": "Tanzendes Schwert",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "beliebiges Schwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst dieses magische Schwert als Bonusaktion in die Luft werfen und sein Befehlswort aussprechen. Wenn du das tust, beginnt das Schwert zu schweben, fliegt neun Meter hoch und greift eine Kreatur deiner Wahl im Abstand von bis zu 1,5 Metern vom Schwert an. Das Schwert verwendet deinen Angriffswurf und deinen Attributsmodifikator für Schadenswürfe.\n\nWenn das Schwert schwebt, kannst du es als Bonusaktion bis zu neun Meter an einen anderen Ort im Abstand von bis zu neun Metern von dir fliegen lassen. Innerhalb derselben Bonusaktion kannst du das Schwert eine Kreatur im Abstand von bis zu 1,5 Metern von ihm angreifen lassen.\n\nNachdem das schwebende Schwert seinen vierten Angriff ausgeführt hat, fliegt es bis zu neun Meter weit, um in deine Hand zurückzukehren. Wenn du keine Hand frei hast, fällt es zu deinen Füßen auf den Boden. Wenn das Schwert keinen freien Weg zu dir finden kann, bewegt es sich so weit wie möglich in deine Richtung und fällt dann zu Boden. Es hört auch auf zu schweben, wenn du es in die Hand nimmst oder dich weiter als neun Meter von ihm wegbewegst."
  },
  {
    "id": "2014:tinte-flasche-30-ml",
    "slug": "tinte-flasche-30-ml",
    "source": "srd51",
    "edition": "2014",
    "name": "Tinte (Flasche, 30 ml)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:topf-eisen",
    "slug": "topf-eisen",
    "source": "srd51",
    "edition": "2014",
    "name": "Topf (Eisen)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:toepferwerkzeuge",
    "slug": "toepferwerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Töpferwerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:tragbares-loch",
    "slug": "tragbares-loch",
    "source": "srd51",
    "edition": "2014",
    "name": "Tragbares Loch",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": {
      "capacity": null,
      "weightless": true
    },
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses feine, schwarze Tuch ist seidenweich und auf die Größe eines Taschentuchs zusammengefaltet. Ausgebreitet ist es ein kreisrundes Tuch mit einem Durchmesser von 1,8 Metern.\n\nDu kannst ein Tragbares Loch als Aktion ausbreiten und auf oder gegen eine feste Oberfläche legen.\n\nDaraufhin erzeugt das Tragbare Loch ein drei Meter tiefes extradimensionales Loch. Der zylindrische Raum im Inneren des Lochs befindet sich auf einer anderen Ebene, sodass das Loch nicht verwendet werden kann, um Durchgänge zu öffnen. Eine Kreatur innerhalb eines offenen Tragbaren Lochs kann aus dem Loch hinausklettern.\n\nDu kannst ein Tragbares Loch als Aktion schließen, indem du den Rand des Tuchs greifst und es zusammenfaltest. Durch das Falten des Stoffs schließt sich das Loch und Kreaturen oder Gegenstände in seinem Inneren bleiben im extradimensionalen Raum. Das Loch wiegt unabhängig von seinem Inhalt fast nichts.\n\nWenn das Loch zusammengefaltet ist, kann eine Kreatur im Inneren des extradimensionalen Raums als Aktion einen SG-10-Stärkewurf ausführen.\n\nBei einem Erfolg gelangt die Kreatur aus dem Loch und erscheint im Abstand von bis zu 1,5 Metern vom Tragbaren Loch oder von der Kreatur, die es trägt. Eine atmende Kreatur in einem geschlossenen Tragbaren Loch kann bis zu zehn Minuten lang überleben. Danach beginnt sie zu ersticken.\n\nWenn ein Tragbares Loch in den extradimensionalen Raum eines Nimmervollen Beutels, eines Praktischen Rucksacks oder eines ähnlichen Gegenstands gelangt, zerstört dies sofort beide Gegenstände, und ein Tor in die Astralebene öffnet sich. Das Tor erscheint dort, wo der eine Gegenstand in den anderen gelangt ist. Kreaturen im Abstand von bis zu drei Metern vom Tor werden hineingezogen und an einen zufälligen Ort auf der Astralebene transportiert. Dann schließt sich das Tor. Das Tor funktioniert nur in eine Richtung und kann nicht wieder geöffnet werden."
  },
  {
    "id": "2014:trank-der-gasfoermigen-gestalt",
    "slug": "trank-der-gasfoermigen-gestalt",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank der gasförmigen Gestalt",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank trinkst, erhältst du eine Stunde lang − oder bis du den Effekt als Bonusaktion beendest − den Effekt des Zaubers Gasförmige Gestalt (keine Konzentration notwendig). Der Behälter dieses Tranks scheint mit einem Nebel gefüllt zu sein, der sich wie Wasser ausgießen lässt."
  },
  {
    "id": "2014:trank-der-geschwindigkeit",
    "slug": "trank-der-geschwindigkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank der Geschwindigkeit",
    "category": "potion",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank trinkst, erhältst du eine Minute lang den Effekt des Zaubers Hast (keine Konzentration notwendig). In der gelben Flüssigkeit des Tranks wirbeln schwarze Streifen umher."
  },
  {
    "id": "2014:trank-der-riesenstaerke",
    "slug": "trank-der-riesenstaerke",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank der Riesenstärke",
    "category": "potion",
    "rarity": "varies",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Hügelriese",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "stat": "strength",
                        "operation": "atLeast",
                        "value": 21
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Frost-/Steinriese",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "stat": "strength",
                        "operation": "atLeast",
                        "value": 23
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Feuerriese",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "stat": "strength",
                        "operation": "atLeast",
                        "value": 25
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Wolkenriese",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "stat": "strength",
                        "operation": "atLeast",
                        "value": 27
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Sturmriese",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "stat": "strength",
                        "operation": "atLeast",
                        "value": 29
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        }
      ]
    },
    "description": "Wenn du diesen Trank trinkst, verändert sich eine Stunde lang dein Stärkewert. Der Wert hängt von der Riesenart ab (siehe Tabelle unten). Der Trank hat keinen Effekt, wenn deine Stärke bereits gleich oder größer als dieser Wert ist.\n\nIn der klaren Flüssigkeit dieses Tranks schwimmt ein kleines Stück eines Fingernagels der jeweiligen Riesenart. Der Trank der Frostriesenstärke und der Trank der Steinriesenstärke haben dieselbe Wirkung.\n\n| Riesenart | Stärke | Seltenheit |\n| --- | --- | --- |\n| Hügelriese | 21 | Ungewöhnlich |\n| Frost-/Steinriese | 23 | Selten |\n| Feuerriese | 25 | Selten |\n| Wolkenriese | 27 | Sehr selten |\n| Sturmriese | 29 | Legendär |"
  },
  {
    "id": "2014:trank-der-tierfreundschaft",
    "slug": "trank-der-tierfreundschaft",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank der Tierfreundschaft",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank trinkst, kannst du den Zauber Tierfreundschaft (Rettungswurf-SG 13) eine Stunde lang beliebig oft wirken. Wird diese schlammfarbene Flüssigkeit geschüttelt, werden kleine Stücke sichtbar: eine Fischschuppe, die Zunge eines Kolibris, eine Katzenkralle oder ein Eichhörnchenhaar."
  },
  {
    "id": "2014:trank-der-unsichtbarkeit",
    "slug": "trank-der-unsichtbarkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank der Unsichtbarkeit",
    "category": "potion",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
                "changes": [],
                "condition": "invisible"
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Der Behälter für diesen Trank sieht leer aus, fühlt sich aber an, als wäre Flüssigkeit darin. Wenn du ihn trinkst, wirst du eine Stunde lang unsichtbar. Alles, was du trägst oder mit dir führst, wird mit dir unsichtbar. Der Effekt endet vorzeitig, wenn du angreifst oder einen Zauber wirkst."
  },
  {
    "id": "2014:trank-der-verkleinerung",
    "slug": "trank-der-verkleinerung",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank der Verkleinerung",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank trinkst, erhältst du 1W4 Stunden lang den Verkleinern-Effekt des Zaubers Vergrößern/Verkleinern (keine Konzentration erforderlich). Das rote Zentrum dieses Tranks zieht sich ständig zu einem winzigen Kern zusammen und dehnt sich dann wieder aus, sodass die gesamte sonst klare Flüssigkeit rot wird. Das Pulsieren wird auch durch das Schütteln der Flasche nicht unterbrochen."
  },
  {
    "id": "2014:trank-der-wasseratmung",
    "slug": "trank-der-wasseratmung",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank der Wasseratmung",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank trinkst, kannst du eine Stunde lang unter Wasser atmen. Die grüne wolkige Flüssigkeit riecht nach Meer, und es treibt eine kleine quallenartige Blase darin."
  },
  {
    "id": "2014:trank-des-fliegens",
    "slug": "trank-des-fliegens",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank des Fliegens",
    "category": "potion",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
                    "kind": "movement",
                    "mode": "fly",
                    "value": "walking"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank trinkst, erhältst du eine Stunde lang eine Flugbewegungsrate, die deiner Schrittbewegungsrate entspricht und kannst schweben. Wenn du in der Luft bist, wenn die Wirkung des Tranks endet, fällst du zu Boden, sofern du keine anderen Möglichkeiten hast, weiter zu fliegen oder zu schweben. Die klare Flüssigkeit dieses Tranks schwebt im oberen Teil seines Gefäßes. Trübweiße Unreinheiten treiben darin."
  },
  {
    "id": "2014:trank-des-gedankenlesens",
    "slug": "trank-des-gedankenlesens",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank des Gedankenlesens",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank trinkst, erhältst du den Effekt des Zaubers Gedanken wahrnehmen (Rettungswurf-SG 13). In der dickflüssigen, violetten Flüssigkeit des Tranks treibt eine ovale, rosafarbene Wolke."
  },
  {
    "id": "2014:trank-des-gifts",
    "slug": "trank-des-gifts",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank des Gifts",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Gebräu riecht, schmeckt und sieht aus wie ein Heiltrank oder ein anderer vorteilhafter Trank. Allerdings ist dieser Trank ein Gift, das durch Illusionsmagie maskiert wurde. Der Zauber Identifizieren enthüllt seine wahre Natur.\n\nWenn du ihn trinkst, erleidest du 3W6 Giftschaden und musst einen SG-13-Konstitutionsrettungswurf bestehen, oder du bist vergiftet. Solange du auf diese Weise vergiftet bist, erleidest du zu Beginn jedes deiner Züge 3W6 Giftschaden. Du kannst den Rettungswurf am Ende jedes deiner Züge wiederholen. Bei einem erfolgreichen Rettungswurf verringert sich der Giftschaden, den du in deinen weiteren Zügen erleidest, um 1W6. Das Gift verliert seine Wirkung, wenn der Schaden auf 0 reduziert wurde."
  },
  {
    "id": "2014:trank-des-heldenmuts",
    "slug": "trank-des-heldenmuts",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank des Heldenmuts",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "temporaryHitPoints",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "amount": {
                  "perLevel": 0,
                  "ability": null,
                  "base": 10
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
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst nach dem Trinken eine Stunde lang 10 temporäre Trefferpunkte. Während dieser Zeit profitierst du vom Effekt des Zaubers Segnen (keine Konzentration erforderlich). Dieser blaue Trank blubbert und dampft, als würde er kochen."
  },
  {
    "id": "2014:trank-des-hellsehens",
    "slug": "trank-des-hellsehens",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank des Hellsehens",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank trinkst, erhältst du den Effekt des Zaubers Hellsehen. In der gelblichen Flüssigkeit schwimmt ein Augapfel, der verschwindet, sobald der Trank geöffnet wird."
  },
  {
    "id": "2014:trank-des-kletterns",
    "slug": "trank-des-kletterns",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank des Kletterns",
    "category": "potion",
    "rarity": "common",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
                    "kind": "movement",
                    "mode": "climb",
                    "value": "walking"
                  },
                  {
                    "kind": "rollMode",
                    "scope": {
                      "test": "abilityCheck",
                      "skill": "athletics",
                      "against": "climbing"
                    },
                    "mode": "advantage"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank trinkst, erhältst du eine Stunde lang eine Kletterbewegungsrate, die deiner Schrittbewegungsrate entspricht. Während dieser Zeit bist du bei Stärkewürfen (Athletik) im Vorteil, die du zum Klettern ausführst. Der Trank ist in braune, silberne und graue Schichten getrennt, die wie die Maserung von Steinen aussehen. Durch das Schütteln der Flasche vermischen sich die Schichten nicht."
  },
  {
    "id": "2014:trank-des-wachstums",
    "slug": "trank-des-wachstums",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank des Wachstums",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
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
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank trinkst, erhältst du 1W4 Stunden lang den Vergrößern-Effekt des Zaubers Vergrößern/Verkleinern (keine Konzentration erforderlich). Das winzige rote Zentrum dieses Tranks expandiert ständig, sodass die gesamte sonst klare Flüssigkeit rot wird und zieht sich dann wieder zusammen. Das Pulsieren wird auch durch das Schütteln der Flasche nicht unterbrochen."
  },
  {
    "id": "2014:trank-des-widerstands",
    "slug": "trank-des-widerstands",
    "source": "srd51",
    "edition": "2014",
    "name": "Trank des Widerstands",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Blitz",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "lightning"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Energie",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "force"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Feuer",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "fire"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Gift",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "poison"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Gleißend",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "radiant"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Kälte",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "cold"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Nekrotisch",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "necrotic"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Psychisch",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "psychic"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Säure",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "acid"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Schall",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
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
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "thunder"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        }
      ]
    },
    "description": "Wenn du diesen Trank trinkst, bist du eine Stunde lang gegen eine Schadensart resistent. Der SL wählt anhand der Optionen unten die Schadensart aus oder bestimmt sie zufällig.\n\n| W10 | Schadensart | W10 | Schadensart |\n| --- | --- | --- | --- |\n| 1 | Blitz | 6 | Kälte |\n| 2 | Energie | 7 | Nekrotisch |\n| 3 | Feuer | 8 | Psychisch |\n| 4 | Gift | 9 | Säure |\n| 5 | Gleißend | 10 | Schall |"
  },
  {
    "id": "2014:trickbeutel",
    "slug": "trickbeutel",
    "source": "srd51",
    "edition": "2014",
    "name": "Trickbeutel",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Grau",
          "passive": [],
          "powers": [
            {
              "name": "Herausziehen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Wiesel",
                      "Riesenratte",
                      "Dachs",
                      "Eber",
                      "Panther",
                      "Riesendachs",
                      "Schreckenswolf",
                      "Riesenelch"
                    ],
                    "count": 1,
                    "exclusive": false
                  }
                ]
              },
              "cost": {
                "kind": "free"
              },
              "uses": {
                "count": 3,
                "recharge": "dawn"
              }
            }
          ]
        },
        {
          "name": "Rostfarben",
          "passive": [],
          "powers": [
            {
              "name": "Herausziehen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Ratte",
                      "Eule",
                      "Dogge",
                      "Ziege",
                      "Riesenziege",
                      "Rieseneber",
                      "Löwe",
                      "Braunbär"
                    ],
                    "count": 1,
                    "exclusive": false
                  }
                ]
              },
              "cost": {
                "kind": "free"
              },
              "uses": {
                "count": 3,
                "recharge": "dawn"
              }
            }
          ]
        },
        {
          "name": "Beige",
          "passive": [],
          "powers": [
            {
              "name": "Herausziehen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Schakal",
                      "Menschenaffe",
                      "Pavian",
                      "Axtschnabel",
                      "Schwarzbär",
                      "Riesenwiesel",
                      "Riesenhyäne",
                      "Tiger"
                    ],
                    "count": 1,
                    "exclusive": false
                  }
                ]
              },
              "cost": {
                "kind": "free"
              },
              "uses": {
                "count": 3,
                "recharge": "dawn"
              }
            }
          ]
        }
      ]
    },
    "description": "Dieser gewöhnliche Beutel aus beigefarbenem, grauem oder rostfarbenem Stoff scheint leer zu sein. Ein Griff in den Beutel offenbart jedoch einen kleinen, flauschigen Gegenstand. Der Beutel wiegt 0,25 Kilogramm.\n\nDu kannst den flauschigen Gegenstand als Aktion aus dem Beutel ziehen und sechs Meter in die Luft werfen. Wenn der Gegenstand landet, verwandelt er sich in eine Kreatur, die du bestimmst, indem du mit einem W8 würfelst und in der Tabelle nachschaust, die der Farbe des Beutels entspricht. Die Kreatur verschwindet im nächsten Morgengrauen oder wenn ihre Trefferpunkte auf 0 sinken.\n\nDie Kreatur ist dir und deinen Verbündeten gegenüber freundlich und handelt in deinem Zug. Du kannst eine Bonusaktion verwenden, um der Kreatur Anweisungen zu geben, wohin sie sich bewegen und welche Aktion sie in ihrem nächsten Zug ausführen soll. Du kannst ihr auch allgemeinere Befehle wie „greife deine Gegner an“ geben. Wenn sie keine Befehle erhält, handelt die Kreatur, wie es ihrer Natur entspricht.\n\nNachdem drei flauschige Gegenstände aus dem Beutel gezogen wurden, kann der Beutel bis zum nächsten Morgengrauen nicht mehr verwendet werden.\n\n**Grauer Trickbeutel**\n\n| W8 | Kreatur |\n| --- | --- |\n| 1 | Wiesel |\n| 2 | Riesenratte |\n| 3 | Dachs |\n| 4 | Eber |\n| 5 | Panther |\n| 6 | Riesendachs |\n| 7 | Schreckenswolf |\n| 8 | Riesenelch |\n\n**Rostfarbener Trickbeutel**\n\n| W8 | Kreatur |\n| --- | --- |\n| 1 | Ratte |\n| 2 | Eule |\n| 3 | Dogge |\n| 4 | Ziege |\n| 5 | Riesenziege |\n| 6 | Rieseneber |\n| 7 | Löwe |\n| 8 | Braunbär |\n\n**Beigefarbener Trickbeutel**\n\n| W8 | Kreatur |\n| --- | --- |\n| 1 | Schakal |\n| 2 | Menschenaffe |\n| 3 | Pavian |\n| 4 | Axtschnabel |\n| 5 | Schwarzbär |\n| 6 | Riesenwiesel |\n| 7 | Riesenhyäne |\n| 8 | Tiger |"
  },
  {
    "id": "2014:trommel",
    "slug": "trommel",
    "source": "srd51",
    "edition": "2014",
    "name": "Trommel",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 6,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die häufigsten Musikinstrument-Arten sind beispielhaft in der Tabelle angegeben. Wenn du im Umgang mit Musikinstrumenten geübt bist, kannst du deinen Übungsbonus zu Attributswürfen addieren, die du ausführst, um mit dem Instrument Musik zu machen. Ein Barde kann ein Musikinstrument als Zauberfokus verwenden. Jede Art von Musikinstrument erfordert eigene Übung."
  },
  {
    "id": "2014:truhe",
    "slug": "truhe",
    "source": "srd51",
    "edition": "2014",
    "name": "Truhe",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 12.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": 150,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:tueftlerwerkzeuge",
    "slug": "tueftlerwerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Tüftlerwerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:umhang-der-fledermaus",
    "slug": "umhang-der-fledermaus",
    "source": "srd51",
    "edition": "2014",
    "name": "Umhang der Fledermaus",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "stealth"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [
        {
          "name": "Verwandlung",
          "effect": {
            "kind": "spell",
            "spell": "Verwandlung"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [
        {
          "changes": [
            {
              "kind": "movement",
              "mode": "fly",
              "value": 12
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Umhang trägst, bist du bei Geschicklichkeitswürfen (Heimlichkeit) im Vorteil. In Bereichen mit dämmrigem Licht oder Dunkelheit kannst du die Ränder des Umhangs mit beiden Händen greifen und den Umhang verwenden, um mit einer Bewegungsrate von zwölf Metern zu fliegen. Falls dir die Enden des Umhangs aus den Fingern gleiten, während du auf diese Weise fliegst, oder wenn du nicht mehr in dämmrigem Licht oder in Dunkelheit bist, verlierst du die Flugbewegungsrate.\n\nWenn du den Umhang in einem Bereich mit dämmrigem Licht oder Dunkelheit trägst, kannst du deine Aktion verwenden, um Verwandlung auf dich selbst zu wirken und dich in eine Fledermaus zu verwandeln. Du behältst deine Intelligenz-, Weisheits- und Charismawerte, während du eine Fledermaus bist. Der Umhang kann erst im nächsten Morgengrauen wieder auf diese Weise verwendet werden."
  },
  {
    "id": "2014:umhang-der-spinnentiere",
    "slug": "umhang-der-spinnentiere",
    "source": "srd51",
    "edition": "2014",
    "name": "Umhang der Spinnentiere",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "poison"
          }
        },
        {
          "change": {
            "kind": "movement",
            "mode": "climb",
            "value": "walking"
          }
        }
      ],
      "powers": [
        {
          "name": "Netz",
          "effect": {
            "kind": "spell",
            "spell": "Netz",
            "saveDc": 13
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser feine Umhang ist aus schwarzer Seide gewoben und mit zarten, silbrig glänzenden Fäden durchwirkt. Wenn du ihn trägst, erhältst du die folgenden Vorteile:\n\n- Du bist gegen Giftschaden resistent.\n- Deine Kletterbewegungsrate entspricht deiner Schrittbewegungsrate.\n- Du kannst dich an vertikalen Oberflächen sowie kopfüber an Decken frei bewegen, wobei du die Hände frei hast.\n- Du kannst in keinerlei Netzen gefangen werden und kannst dich durch Netze bewegen, als wären sie schwieriges Gelände.\n- Du kannst als Aktion den Zauber Netz wirken (Rettungswurf-SG 13). Das durch den Zauber erzeugte Netz füllt einen Bereich, der doppelt so groß wie der übliche ist. Nachdem diese Eigenschaft des Umhangs verwendet wurde, kann sie erst im nächsten Morgengrauen wiederverwendet werden."
  },
  {
    "id": "2014:umhang-der-verlagerung",
    "slug": "umhang-der-verlagerung",
    "source": "srd51",
    "edition": "2014",
    "name": "Umhang der Verlagerung",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Umhang trägst, projiziert er eine Illusion, die dich dicht neben deinem eigentlichen Standort erscheinen lässt. Dadurch sind Kreaturen bei Angriffswürfen gegen dich im Nachteil. Wenn du Schaden erleidest, kannst du diese Eigenschaft erst zu Beginn deines nächsten Zugs erneut verwenden. Diese Eigenschaft ist nicht aktiv, wenn du kampfunfähig, festgesetzt oder auf andere Art nicht in der Lage bist, dich zu bewegen."
  },
  {
    "id": "2014:umhang-des-mantarochens",
    "slug": "umhang-des-mantarochens",
    "source": "srd51",
    "edition": "2014",
    "name": "Umhang des Mantarochens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "movement",
              "mode": "swim",
              "value": 18
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Umhang mit aufgesetzter Kapuze trägst, kannst du unter Wasser atmen und du hast eine Schwimmbewegungsrate von 18 Metern. Das Auf- oder Absetzen der Kapuze erfordert eine Aktion."
  },
  {
    "id": "2014:umhang-des-scharlatans",
    "slug": "umhang-des-scharlatans",
    "source": "srd51",
    "edition": "2014",
    "name": "Umhang des Scharlatans",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Dimensionstür",
          "effect": {
            "kind": "spell",
            "spell": "Dimensionstür"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Umhang riecht leicht nach Schwefel. Wenn du ihn trägst, kannst du als Aktion den Zauber Dimensionstür mit ihn wirken. Diese Eigenschaft des Umhangs kann erst im nächsten Morgengrauen wiederverwendet werden.\n\nWenn du verschwindest, hinterlässt du am Ausgangsort eine Rauchwolke und erscheinst am Zielort in einer ähnlichen Rauchwolke. Der Rauch verschleiert den Ausgangs- und Zielbereich leicht. Er verzieht sich am Ende deines nächsten Zugs.\n\nEin starker Wind verweht den Rauch."
  },
  {
    "id": "2014:umhang-des-schutzes",
    "slug": "umhang-des-schutzes",
    "source": "srd51",
    "edition": "2014",
    "name": "Umhang des Schutzes",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "armorClass",
            "operation": "add",
            "value": 1
          }
        },
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "savingThrow"
            },
            "amount": 1
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Umhang trägst, erhältst du einen Bonus von +1 auf deine RK und deine Rettungswürfe."
  },
  {
    "id": "2014:unbewegliches-zepter",
    "slug": "unbewegliches-zepter",
    "source": "srd51",
    "edition": "2014",
    "name": "Unbewegliches Zepter",
    "category": "rod",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses flache eiserne Zepter hat an einem Ende einen Knopf. Du kannst eine Aktion verwenden, um diesen Knopf zu drücken, damit das Zepter magisch fixiert wird. Bis eine weitere Aktion verwendet und der Knopf erneut gedrückt wird, bewegt sich das Zepter nicht, selbst wenn es dabei der Schwerkraft trotzt. Das Zepter kann bis zu 4.000 Kilogramm Gewicht tragen. Bei noch mehr Gewicht wird das Zepter deaktiviert und fällt zu Boden. Eine Kreatur kann als Aktion einen SG-30-Stärkewurf ausführen.\n\nBei einem Erfolg bewegt sie das fixierte Zepter um bis zu drei Meter."
  },
  {
    "id": "2014:universelles-loesungsmittel",
    "slug": "universelles-loesungsmittel",
    "source": "srd51",
    "edition": "2014",
    "name": "Universelles Lösungsmittel",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ausgießen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Fläschchen enthält eine milchige Flüssigkeit mit starkem Alkoholgeruch. Du kannst eine Aktion verwenden, um den Inhalt des Fläschchens auf eine Oberfläche in Reichweite zu gießen. Die Flüssigkeit löst sofort eine quadratische Fläche mit einer Kantenlänge von bis zu 30 Zentimetern auf, wenn sie damit in Berührung kommt. Sie funktioniert auch bei Ewigem Leim."
  },
  {
    "id": "2014:unterhaltungskuenstler-ausruestung",
    "slug": "unterhaltungskuenstler-ausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Unterhaltungskünstler-Ausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 40,
      "coin": "gp"
    },
    "weight": 19,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "rucksack",
        "quantity": 1
      },
      {
        "slug": "schlafsack",
        "quantity": 1
      },
      {
        "slug": "kleidung-kostuem",
        "quantity": 2
      },
      {
        "slug": "kerze",
        "quantity": 5
      },
      {
        "slug": "rationen-1-tag",
        "quantity": 5
      },
      {
        "slug": "wasserschlauch",
        "quantity": 1
      },
      {
        "slug": "verkleidungsausruestung",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Rucksack, ein Schlafsack, zwei Verkleidungsausrüstungen, fünf Kerzen, fünf Tagesrationen, ein Wasserschlauch und eine Verkleidungsausrüstung.\n\nWerkzeuge ermöglichen es dir, ansonsten unmögliche Aufgaben zu erledigen. Beispielsweise kannst du mit ihnen Gegenstände reparieren, ein Dokument fälschen oder ein Schloss knacken.\n\nJe nach Volk, Klasse, Hintergrund und Talenten bist du im Umgang mit bestimmten Werkzeugen geübt. Wenn du im Umgang mit einem Werkzeug geübt bist, kannst du deinen Übungsbonus zu Attributswürfen mit diesem Werkzeug hinzufügen. Übung mit einem Werkzeug bedeutet, dass ein Charakter allgemeine Kenntnisse im Umgang mit dem Werkzeug hat.\n\nDaher ist die Verwendung von Werkzeugen nicht an bestimmte Attribute gebunden. Der SL kann beispielsweise einen Geschicklichkeitswurf verlangen, wenn du mit deinen Holzschnitzwerkzeugen feine Details gestalten möchtest, und einen Stärkewurf, wenn du etwas aus besonders hartem Holz schnitzen möchtest."
  },
  {
    "id": "2014:verkleidungsausruestung",
    "slug": "verkleidungsausruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Verkleidungsausrüstung",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Beutel enthält Schminke, Haarfärbemittel und kleine Requisiten, mit denen du dein Aussehen verändern kannst.\n\nWenn du im Umgang mit dieser Ausrüstung geübt bist, kannst du deinen Übungsbonus zu allen Attributswürfen addieren, die du zum Verkleiden ausführst."
  },
  {
    "id": "2014:verteidiger",
    "slug": "verteidiger",
    "source": "srd51",
    "edition": "2014",
    "name": "Verteidiger",
    "category": "weapon",
    "rarity": "legendary",
    "variant": "beliebiges Schwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "stat",
              "stat": "armorClass",
              "operation": "add",
              "value": 1
            },
            {
              "kind": "weaponBonus",
              "attack": -1,
              "damage": -1,
              "when": "thisWeapon"
            }
          ]
        },
        {
          "changes": [
            {
              "kind": "stat",
              "stat": "armorClass",
              "operation": "add",
              "value": 2
            },
            {
              "kind": "weaponBonus",
              "attack": -2,
              "damage": -2,
              "when": "thisWeapon"
            }
          ]
        },
        {
          "changes": [
            {
              "kind": "stat",
              "stat": "armorClass",
              "operation": "add",
              "value": 3
            },
            {
              "kind": "weaponBonus",
              "attack": -3,
              "damage": -3,
              "when": "thisWeapon"
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +3 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst.\n\nWenn in jedem deiner Züge du das erste Mal mit dem Schwert angreifst, kannst du einen Teil oder den gesamten Bonus des Schwerts auf deine Rüstungsklasse übertragen, statt ihn in dem Zug für Angriffe zu verwenden. Du kannst zum Beispiel den Bonus für deine Angriffs- und Schadenswürfe auf +1 reduzieren und einen Bonus von +2 auf deine RK erhalten. Die angepassten Boni bleiben bis zum Beginn deines nächsten Zugs bestehen. Du musst das Schwert allerdings halten, um einen Bonus auf deine RK zu erhalten."
  },
  {
    "id": "2014:verzaubertes-beschlagenes-leder",
    "slug": "verzaubertes-beschlagenes-leder",
    "source": "srd51",
    "edition": "2014",
    "name": "Verzaubertes beschlagenes Leder",
    "category": "armor",
    "rarity": "rare",
    "variant": "beschlagenes Leder",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 6.5,
    "weapon": null,
    "armor": {
      "type": "light",
      "armorClass": 12,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, erhältst du einen Bonus von +1 auf deine RK. Du kannst außerdem als Bonusaktion das Befehlswort der Rüstung aussprechen. Daraufhin nimmt die Rüstung das Aussehen normaler Kleidung oder einer anderen Rüstung an. Du entscheidest, wie sie aussieht − einschließlich Farbe, Stil und Zubehör −, aber die Rüstung behält ihre normale Masse und ihr Gewicht. Die illusionäre Erscheinung hält an, bis du diese Eigenschaft wieder verwendest oder die Rüstung ablegst."
  },
  {
    "id": "2014:waage-kaufmannswaage",
    "slug": "waage-kaufmannswaage",
    "source": "srd51",
    "edition": "2014",
    "name": "Waage (Kaufmannswaage)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu einer Waage gehören ein kleiner Waagebalken, Waagschalen und ein Satz Gewichte bis zu einem Kilogramm. Damit kannst du das genaue Gewicht kleiner Gegenstände − etwa von Edelmetall-Rohlingen oder Handelsgütern − bestimmen und ihren Wert besser einschätzen."
  },
  {
    "id": "2014:waffe-1",
    "slug": "waffe-1",
    "source": "srd51",
    "edition": "2014",
    "name": "Waffe, +1",
    "category": "weapon",
    "rarity": "uncommon",
    "variant": "beliebig",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus auf alle Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Der Bonus wird durch die Seltenheit der Waffe bestimmt."
  },
  {
    "id": "2014:waffe-2",
    "slug": "waffe-2",
    "source": "srd51",
    "edition": "2014",
    "name": "Waffe, +2",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebig",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus auf alle Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Der Bonus wird durch die Seltenheit der Waffe bestimmt."
  },
  {
    "id": "2014:waffe-3",
    "slug": "waffe-3",
    "source": "srd51",
    "edition": "2014",
    "name": "Waffe, +3",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "beliebig",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus auf alle Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Der Bonus wird durch die Seltenheit der Waffe bestimmt."
  },
  {
    "id": "2014:wasserschlauch",
    "slug": "wasserschlauch",
    "source": "srd51",
    "edition": "2014",
    "name": "Wasserschlauch",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "sp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:weberwerkzeuge",
    "slug": "weberwerkzeuge",
    "source": "srd51",
    "edition": "2014",
    "name": "Weberwerkzeuge",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu diesen Spezialwerkzeugen gehören Gegenstände, die zum Ausüben eines Handwerks benötigt werden. Die Tabelle zeigt beispielhaft die häufigsten Werkzeuge für bestimmte Handwerke. Wenn du im Umgang mit Handwerkszeug geübt bist, kannst du bei einem entsprechenden Attributswurf deinen Übungsbonus zum Ergebnis addieren. Jede Art von Handwerkszeug erfordert eigene Übung."
  },
  {
    "id": "2014:weihwasser-flasche",
    "slug": "weihwasser-flasche",
    "source": "srd51",
    "edition": "2014",
    "name": "Weihwasser (Flasche)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst als Aktion den Inhalt dieser Flasche auf eine Kreatur im Abstand von bis zu 1,5 Metern von dir spritzen oder diese Flasche bis zu sechs Meter weit werfen, wobei sie beim Aufprall zerbricht. Führe dazu einen Fernkampfangriff gegen die Zielkreatur aus, wobei das Weihwasser als improvisierte Waffe gilt. Wenn das Ziel ein Unhold oder Untoter ist, erleidet es 2W6 gleißenden Schaden.\n\nKleriker und Paladine können Weihwasser herstellen, indem sie ein spezielles Ritual vollziehen. Das dauert eine Stunde, erfordert den Einsatz von Silberpulver im Wert von 25 GM und verbraucht einen Zauberplatz des 1. Grades."
  },
  {
    "id": "2014:wetzstein",
    "slug": "wetzstein",
    "source": "srd51",
    "edition": "2014",
    "name": "Wetzstein",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "cp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2014:windfaecher",
    "slug": "windfaecher",
    "source": "srd51",
    "edition": "2014",
    "name": "Windfächer",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Windstoß",
          "effect": {
            "kind": "spell",
            "spell": "Windstoß",
            "saveDc": 13
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Fächer hältst, kannst du als Aktion den Zauber Windstoß (Rettungswurf-SG 13) mit ihm wirken. Nachdem er verwendet wurde, kann der Fächer erst im nächsten Morgengrauen wiederverwendet werden. Jedes Mal, wenn er vor diesem Zeitpunkt wiederverwendet wird, besteht eine kumulative Chance von 20 Prozent, dass er nicht funktioniert und in nutzlose, nichtmagische Fetzen zerfällt."
  },
  {
    "id": "2014:wunderfarben",
    "slug": "wunderfarben",
    "source": "srd51",
    "edition": "2014",
    "name": "Wunderfarben",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Pigmente sind meist in 1W4 Töpfen in einer edlen Holzkiste mit Pinsel zu finden (alles zusammen wiegt 0,5 Kilogramm). Du kannst mit ihnen dreidimensionale Gegenstände erschaffen, indem du sie zweidimensional malst. Die Farbe fließt vom Pinsel und formt den gewünschten Gegenstand, wenn du ihn visualisierst.\n\nJeder Farbtopf enthält genug Farbe, um 92 Quadratmeter Fläche zu bedecken.\n\nDu kannst damit unbelebte Gegenstände oder Geländebestandteile mit einem Volumen von maximal 283 Kubikmetern erschaffen − zum Beispiel eine Tür, eine Grube, Blumen, Zellen, Räume oder Waffen. Es dauert zehn Minuten, eine Fläche von neun Quadratmetern zu bemalen.\n\nWenn du das Bild fertigstellst, wird der dargestellte Gegenstand oder Geländebestandteil ein echter, nichtmagischer Gegenstand. Wenn du eine Tür an eine Wand malst, erschaffst du also eine echte Tür, die geöffnet werden kann und in den Bereich auf der anderen Seite der Wand führt. Wenn du eine Grube auf den Boden malst, wird sie zu einer echten Grube, und ihre Tiefe wird zur Gesamtfläche deiner gemalten Gegenstände hinzugerechnet.\n\nMit den Pigmenten erschaffene Dinge können maximal 25 GM wert sein. Wenn du einen Gegenstand malst, der mehr wert ist, beispielsweise einen Diamanten oder einen Haufen Gold, sieht der Gegenstand echt aus. Bei näherer Betrachtung wird jedoch offensichtlich, dass er aus Glas, Knochen oder einem anderen wertlosen Material besteht.\n\nWenn du eine Energieform wie Feuer oder Blitze malst, wird die Energie kurz real. Allerdings verflüchtigt sie sich sofort nach der Fertigstellung des Bildes, ohne Schaden anzurichten."
  },
  {
    "id": "2014:wuerfel-der-ebenen",
    "slug": "wuerfel-der-ebenen",
    "source": "srd51",
    "edition": "2014",
    "name": "Würfel der Ebenen",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Tor",
          "effect": {
            "kind": "spell",
            "spell": "Tor"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Ebenenwechsel",
          "effect": {
            "kind": "spell",
            "spell": "Ebenenwechsel",
            "saveDc": 17
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Würfel hat eine Kantenlänge von 7,5 Zentimetern und strahlt spürbare magische Energie aus. Die sechs Seiten des Würfels sind jeweils mit einer bestimmten Existenzebene verbunden. Eine davon ist die materielle Ebene. Die anderen Seiten sind mit Ebenen verbunden, die der SL bestimmt.\n\nDu kannst als Aktion eine Seite des Würfels drücken und den Zauber Tor mit dem Würfel wirken. Dadurch öffnet sich ein Portal zu der zur jeweiligen Würfelseite gehörigen Ebene. Wenn du allerdings eine Aktion verwendest, um eine Seite des Würfels zweimal zu drücken, wirkst du den Zauber Ebenenwechsel (Zauberrettungswurf-SG 17) mit dem Würfel und transportierst die Ziele zu der zur jeweiligen Würfelseite gehörigen Ebene.\n\nDer Würfel hat drei Ladungen. Jede Verwendung des Würfels verbraucht eine Ladung. Der Würfel erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück."
  },
  {
    "id": "2014:wuerfel-der-kraft",
    "slug": "wuerfel-der-kraft",
    "source": "srd51",
    "edition": "2014",
    "name": "Würfel der Kraft",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 36,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W20"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Seite drücken",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "chosenCharges",
            "min": 1,
            "max": 5
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Würfel hat eine Kantenlänge von etwa 2,5 Zentimetern. Jede Seite hat ein deutliches Zeichen, das gedrückt werden kann. Der Würfel beginnt mit 36 Ladungen und erhält täglich im Morgengrauen 1W20 verbrauchte Ladungen zurück.\n\nDu kannst als Aktion eine der Würfelseiten drücken. Du verbrauchst so viele Ladungen, wie die gewählte Seite anzeigt. Die Zeichen auf jeder Seite sind in der Tabelle „Seiten des Würfels der Kraft“ angegeben. Jede Seite hat einen anderen Effekt. Wenn der Würfel nicht mehr genügend Ladungen hat, passiert nichts. Anderenfalls wird eine würfelförmige Barriere aus unsichtbarer Energie mit 4,5 Metern Kantenlänge erzeugt. Du bildest den Mittelpunkt der Barriere.\n\nSie bewegt sich mit dir und existiert eine Minute lang, bis du eine Aktion verwendest, um die sechste Seite des Würfels zu drücken, oder bis der Würfel keine Ladungen mehr hat. Du kannst den Effekt der Barriere ändern, indem du eine andere Seite des Würfels drückst und die entsprechende Anzahl an Ladungen verbrauchst. Dabei wird die Wirkungsdauer zurückgesetzt.\n\nWenn die Barriere durch deine Bewegung mit einem festen Gegenstand in Kontakt kommst, der den Würfel nicht durchdringen kann, kannst du nicht näher an den Gegenstand gelangen, bis die Barriere aufhört zu existieren.\n\n**Seiten des Würfels der Kraft**\n\n| Seite | Ladungen | Effekt |\n| --- | --- | --- |\n| 1 | 1 | Gase, Wind und Nebel können die Barriere nicht durchdringen. |\n| 2 | 2 | Tote Materie kann die Barriere nicht durchdringen. Wände, Böden und Decken können sie nach deinem Ermessen durchdringen. |\n| 3 | 3 | Lebende Materie kann die Barriere nicht durchdringen. |\n| 4 | 4 | Zaubereffekte können die Barriere nicht durchdringen. |\n| 5 | 5 | Nichts kann die Barriere durchdringen. Wände, Böden und Decken können sie nach deinem Ermessen durchdringen. |\n| 6 | 0 | Die Barriere verschwindet. |\n\nDer Würfel verliert Ladungen, wenn die Barriere das Ziel bestimmter Zauber ist oder mit bestimmten Effekten von Zaubern oder magischen Gegenständen in Kontakt kommt. Diese sind in der folgenden Tabelle angegeben.\n\n| Zauber oder Gegenstand | Verlorene Ladungen |\n| --- | --- |\n| Auflösung | 1W12 |\n| Feuerwand | 1W10 |\n| Horn der Sprengung | 1W6 |\n| Regenbogenspiel | 1W20 |\n| Wände passieren | 1W4 |"
  },
  {
    "id": "2014:wurfpfeil",
    "slug": "wurfpfeil",
    "source": "srd51",
    "edition": "2014",
    "name": "Wurfpfeil",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "cp"
    },
    "weight": 0.125,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "ranged",
      "damage": {
        "dice": "1W4",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Finesse, Wurfwaffe (Reichweite 6/18)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Finesse:** Wenn du mit einer Waffe mit Finesse angreifst, hast du bei Angriffs- und Schadenswürfen die Wahl zwischen deinem Stärke- oder Geschicklichkeitsmodifikator. Du musst allerdings bei beiden Würfen denselben Modifikator verwenden.\n\n**Wurfwaffe:** Du kannst Waffen mit dieser Eigenschaft werfen, um einen Fernkampfangriff auszuführen. Wenn die Waffe eine Nahkampfwaffe ist, verwendest du denselben Attributsmodifikator für diesen Angriffs- und Schadenswurf wie für einen Nahkampfangriff mit der Waffe. Wirfst du zum Beispiel ein Beil, verwendest du deine Stärke, und wenn du einen Dolch wirfst, kannst du entweder deine Stärke oder deine Geschicklichkeit verwenden, da der Dolch die Finesse-Eigenschaft hat."
  },
  {
    "id": "2014:wurfspeer",
    "slug": "wurfspeer",
    "source": "srd51",
    "edition": "2014",
    "name": "Wurfspeer",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 9,
        "long": 36
      },
      "propertiesText": "Wurfwaffe (Reichweite 9/36)",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Wurfwaffe:** Du kannst Waffen mit dieser Eigenschaft werfen, um einen Fernkampfangriff auszuführen. Wenn die Waffe eine Nahkampfwaffe ist, verwendest du denselben Attributsmodifikator für diesen Angriffs- und Schadenswurf wie für einen Nahkampfangriff mit der Waffe. Wirfst du zum Beispiel ein Beil, verwendest du deine Stärke, und wenn du einen Dolch wirfst, kannst du entweder deine Stärke oder deine Geschicklichkeit verwenden, da der Dolch die Finesse-Eigenschaft hat."
  },
  {
    "id": "2014:wurfspeer-des-blitzes",
    "slug": "wurfspeer-des-blitzes",
    "source": "srd51",
    "edition": "2014",
    "name": "Wurfspeer des Blitzes",
    "category": "weapon",
    "rarity": "uncommon",
    "variant": "Wurfspeer",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 9,
        "long": 36
      },
      "propertiesText": "Wurfwaffe (Reichweite 9/36)",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Blitz",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Wurfspeer ist eine magische Waffe. Wenn du ihn wirfst und dabei sein Befehlswort aussprichst, verwandelt er sich in einen 1,5 Meter breiten Blitz in Form einer Linie, die sich von dir bis zu einem Ziel im Abstand von bis zu 36 Metern erstreckt.\n\nJede Kreatur im Bereich der Linie außer dir und dem Ziel muss einen SG-13-Geschicklichkeitsrettungswurf bestehen. Scheitert der Wurf, erleidet die Kreatur 4W6 Blitzschaden, anderenfalls die Hälfte. Der Blitz wird wieder zu einem Wurfspeer, wenn er das Ziel erreicht. Führe einen Fernkampfwaffenangriff gegen das Ziel aus. Bei einem Treffer erleidet das Ziel Schaden durch den Wurfspeer und 4W6 Blitzschaden.\n\nDie Eigenschaft des Wurfspeers kann erst im nächsten Morgengrauen wiederverwendet werden. In der Zwischenzeit kann der Wurfspeer jedoch weiter als magische Waffe verwendet werden."
  },
  {
    "id": "2014:zauberabwehrschild",
    "slug": "zauberabwehrschild",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberabwehrschild",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "Schild",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "magic"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, bist du bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil und Zauberangriffe gegen dich sind im Nachteil."
  },
  {
    "id": "2014:zauberbuch",
    "slug": "zauberbuch",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberbuch",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Zauberbuch ist ein ledergebundener Foliant mit 100 leeren Pergamentseiten für Zauber. Ein unerlässlicher Ausrüstungsgegenstand für Magier."
  },
  {
    "id": "2014:zauberfluegel",
    "slug": "zauberfluegel",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberflügel",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "movement",
              "mode": "fly",
              "value": 18
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Umhang trägst, kannst du als Aktion sein Befehlswort aussprechen. Dadurch wird der Umhang eine Stunde lang − oder bis du als Aktion das Befehlswort erneut aussprichst − zu einem Paar Fledermaus- oder Vogelflügeln auf deinem Rücken. Die Flügel geben dir eine Flugbewegungsrate von 18 Metern. Wenn sie verschwinden, kannst du die Flügel erst nach 1W12 Stunden erneut verwenden."
  },
  {
    "id": "2014:zauberschriftrolle",
    "slug": "zauberschriftrolle",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberschriftrolle",
    "category": "scroll",
    "rarity": "varies",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [],
      "spellScroll": true
    },
    "description": "Eine Zauberschriftrolle trägt die Worte eines einzigen Zaubers in mystischen Zeichen. Wenn sich der Zauber in der Liste deiner Klasse befindet, kannst du die Schriftrolle lesen und den Zauber wirken, ohne Materialkomponenten zu benötigen. Anderenfalls ist die Schriftrolle für dich unleserlich. Wird der Zauber gewirkt, indem die Schriftrolle verlesen wird, so ist der normale Zeitaufwand zum Wirken erforderlich. Ist der Zauber gewirkt, verblassen die Zeichen auf der Schriftrolle, und diese zerfällt zu Staub. Wird das Wirken des Zaubers unterbrochen, bleibt die Schriftrolle erhalten.\n\nWenn sich der Zauber in der Zauberliste deiner Klasse befindet, jedoch einen höheren Grad aufweist, als du normalerweise wirken kannst, musst du einen Attributswurf mit deinem Attribut zum Zauberwirken bestehen, um den Zauber erfolgreich zu wirken. Der SG ist gleich 10 + der Grad des Zaubers. Anderenfalls verschwindet er ohne weiteren Effekt von der Schriftrolle.\n\nDer Grad des Zaubers in der Schriftrolle bestimmt den Rettungswurf-SG und Angriffsbonus des Zaubers sowie die Seltenheit der Schriftrolle entsprechend der Tabelle „Zauberschriftrolle“.\n\n**Zauberschriftrolle**\n\n| Zauber | Seltenheit | Rettungswurf-SG | Angriffsbonus |\n| --- | --- | --- | --- |\n| Zaubertrick | Gewöhnlich | 13 | +5 |\n| 1. Grades | Gewöhnlich | 13 | +5 |\n| 2. Grades | Ungewöhnlich | 13 | +5 |\n| 3. Grades | Ungewöhnlich | 15 | +7 |\n| 4. Grades | Selten | 15 | +7 |\n| 5. Grades | Selten | 17 | +9 |\n| 6. Grades | Sehr selten | 17 | +9 |\n| 7. Grades | Sehr selten | 18 | +10 |\n| 8. Grades | Sehr selten | 18 | +10 |\n| 9. Grades | Legendär | 19 | +11 |\n\nEin Magierzauber in einer Zauberschriftrolle kann wie Zauber aus Zauberbüchern kopiert werden. Wenn ein Zauber aus einer Zauberschriftrolle kopiert wird, muss der kopierende Charakter einen Intelligenzwurf (Arkane Kunde) bestehen, wobei der SG gleich 10 + der Zaubergrad ist. Bei einem Erfolg wird der Zauber erfolgreich kopiert. Unabhängig davon, ob der Wurf erfolgreich ist oder scheitert, wird die Zauberschriftrolle zerstört."
  },
  {
    "id": "2014:zauberstab-der-angst",
    "slug": "zauberstab-der-angst",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab der Angst",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Befehl",
          "effect": {
            "kind": "spell",
            "spell": "Befehl",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Angstkegel",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen für die folgenden Eigenschaften. Er erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbrauchst, würfle mit einem W20. Bei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört.\n\n**Befehl:** Wenn du den Zauberstab hältst, kannst du als Aktion eine Ladung verbrauchen und einer anderen Kreatur befehlen, zu fliehen oder auf die Knie zu gehen, als hättest du den Zauber Befehl (Rettungswurf-SG 15) gewirkt.\n\n**Angstkegel:** Wenn du den Zauberstab hältst, kannst du als Aktion zwei Ladungen verbrauchen. Daraufhin verströmt die Spitze des Zauberstabs in einem Kegel von 18 Metern bernsteinfarbenes Licht. Jede Kreatur innerhalb des Kegels muss einen SG-15-Weisheitsrettungswurf bestehen, oder sie ist eine Minute lang von dir verängstigt. Eine auf diese Weise verängstigte Kreatur muss ihre Züge dafür verwenden, sich so weit wie möglich von dir zu entfernen, und darf dir nicht absichtlich näher als neun Meter kommen. Außerdem kann sie nicht reagieren. Als Aktion kann sie nur die Spurt-Aktion ausführen oder versuchen, sich von einem Effekt zu befreien, der sie in ihrer Bewegung einschränkt. Kann die Kreatur sich nirgendwohin bewegen, kann sie trotzdem eine Ausweichaktion verwenden. Am Ende jedes ihrer Züge kann eine Kreatur den Rettungswurf wiederholen und den Effekt bei einem Erfolg beenden."
  },
  {
    "id": "2014:zauberstab-der-bindung",
    "slug": "zauberstab-der-bindung",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab der Bindung",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Fluchthilfe",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Monster festhalten",
          "effect": {
            "kind": "spell",
            "spell": "Monster festhalten",
            "saveDc": 17
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Person festhalten",
          "effect": {
            "kind": "spell",
            "spell": "Person festhalten",
            "saveDc": 17
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen für die folgenden Eigenschaften. Er erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbrauchst, würfle mit einem W20. Bei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört.\n\n**Fluchthilfe:** Während du den Zauberstab hältst, kannst du als Reaktion eine Ladung verbrauchen, um entweder bei einem Rettungswurf, den du ausführst, um nicht gelähmt oder festgesetzt zu werden, im Vorteil zu sein, oder um bei einem beliebigen Wurf, den du ausführst, um einem Haltegriff zu entkommen, im Vorteil zu sein.\n\n**Zauber:** Wenn du diesen Zauberstab hältst, kannst du als Aktion einige seiner Ladungen verbrauchen, um einen der folgenden Zauber mit ihm zu wirken (Rettungswurf-SG 17): Monster festhalten (fünf Ladungen) oder Person festhalten (zwei Ladungen)."
  },
  {
    "id": "2014:zauberstab-der-blitzschlaege",
    "slug": "zauberstab-der-blitzschlaege",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab der Blitzschläge",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Blitz",
          "effect": {
            "kind": "spell",
            "spell": "Blitz",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 1,
            "perLevelAbove": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du als Aktion eine oder mehrere seiner Ladungen verbrauchen, um den Zauber Blitz (Rettungswurf-SG 15) mit ihm zu wirken.\n\nFür eine Ladung wirkst du den Zauber des 3. Grades. Du kannst den Zauberplatz-Grad für jede weitere Ladung, die du verbrauchst, um einen Grad erhöhen.\n\nDer Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbrauchst, würfle mit einem W20. Bei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2014:zauberstab-der-feindeslokalisierung",
    "slug": "zauberstab-der-feindeslokalisierung",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab der Feindeslokalisierung",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Feinde aufspüren",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du als Aktion eine Ladung verbrauchen, um sein Befehlswort auszusprechen. In der nächsten Minute weißt du, in welcher Richtung sich die nächste feindliche Kreatur im Abstand von bis zu 18 Metern befindet, aber nicht ihren Abstand von dir. Der Zauberstab kann die Anwesenheit von ätherischen, unsichtbaren, verkleideten oder versteckten feindlichen Kreaturen genauso erkennen wie die von offen sichtbaren. Der Effekt endet, wenn du den Zauberstab nicht mehr hältst.\n\nDer Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbrauchst, würfle mit einem W20. Bei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2014:zauberstab-der-feuerbaelle",
    "slug": "zauberstab-der-feuerbaelle",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab der Feuerbälle",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Feuerball",
          "effect": {
            "kind": "spell",
            "spell": "Feuerball",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 1,
            "perLevelAbove": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du als Aktion eine oder mehrere seiner Ladungen verbrauchen, um den Zauber Feuerball (Rettungswurf-SG 15) mit ihm zu wirken. Für eine Ladung wirkst du den Zauber des 3. Grades. Du kannst den Zauberplatz-Grad für jede weitere Ladung, die du verbrauchst, um einen Grad erhöhen.\n\nDer Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbrauchst, würfle mit einem W20. Bei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2014:zauberstab-der-geheimnisse",
    "slug": "zauberstab-der-geheimnisse",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab der Geheimnisse",
    "category": "wand",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Geheimnisse aufspüren",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat drei Ladungen. Während du ihn hältst, kannst du eine Aktion verwenden, um eine seiner Ladungen zu verbrauchen. Falls sich eine Geheimtür oder Falle im Abstand von bis zu neun Metern von dir befindet, pulsiert der Zauberstab und zeigt auf die, die dir am nächsten ist. Der Zauberstab erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück."
  },
  {
    "id": "2014:zauberstab-der-magieerkennung",
    "slug": "zauberstab-der-magieerkennung",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab der Magieerkennung",
    "category": "wand",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Magie entdecken",
          "effect": {
            "kind": "spell",
            "spell": "Magie entdecken"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat drei Ladungen. Wenn du ihn hältst, kannst du als Aktion eine Ladung verbrauchen, um den Zauber Magie entdecken mit ihm zu wirken. Der Zauberstab erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück."
  },
  {
    "id": "2014:zauberstab-der-magischen-geschosse",
    "slug": "zauberstab-der-magischen-geschosse",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab der magischen Geschosse",
    "category": "wand",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Magisches Geschoss",
          "effect": {
            "kind": "spell",
            "spell": "Magisches Geschoss"
          },
          "cost": {
            "kind": "charges",
            "amount": 1,
            "perLevelAbove": 1,
            "maxLevel": 7
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du als Aktion eine oder mehrere seiner Ladungen verbrauchen, um den Zauber Magisches Geschoss mit ihm zu wirken. Für eine Ladung wirkst du den Zauber des 1. Grades. Du kannst den Zauberplatz-Grad für jede weitere Ladung, die du verbrauchst, um einen Grad erhöhen.\n\nDer Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbrauchst, würfle mit einem W20. Bei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2014:zauberstab-der-paralyse",
    "slug": "zauberstab-der-paralyse",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab der Paralyse",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Paralysestrahl",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du eine Aktion verwenden, um eine Ladung zu verbrauchen und einen blauen Strahl von seiner Spitze auf eine Kreatur im Abstand von bis zu 18 Metern von dir abzufeuern, die du sehen kannst. Das Ziel muss einen SG-15-Konstitutionsrettungswurf bestehen, oder es ist eine Minute lang gelähmt. Am Ende jedes seiner Züge kann das Ziel den Rettungswurf wiederholen und den Effekt bei einem Erfolg beenden.\n\nDer Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbrauchst, würfle mit einem W20. Bei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2014:zauberstab-der-verwandlung",
    "slug": "zauberstab-der-verwandlung",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab der Verwandlung",
    "category": "wand",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Verwandlung",
          "effect": {
            "kind": "spell",
            "spell": "Verwandlung",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du als Aktion eine seiner Ladungen verbrauchen, um den Zauber Verwandlung (Rettungswurf-SG 15) mit ihm zu wirken.\n\nDer Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbrauchst, würfle mit einem W20. Bei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2014:zauberstab-des-kriegsmagiers-1",
    "slug": "zauberstab-des-kriegsmagiers-1",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab des Kriegsmagiers, +1",
    "category": "wand",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 1
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Während du diesen Zauberstab hältst, erhältst du abhängig von der Seltenheit des Zauberstabs einen Bonus auf Zauberangriffswürfe. Außerdem ignorierst du Teildeckung, wenn du einen Zauberangriff ausführst."
  },
  {
    "id": "2014:zauberstab-des-kriegsmagiers-2",
    "slug": "zauberstab-des-kriegsmagiers-2",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab des Kriegsmagiers, +2",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Während du diesen Zauberstab hältst, erhältst du abhängig von der Seltenheit des Zauberstabs einen Bonus auf Zauberangriffswürfe. Außerdem ignorierst du Teildeckung, wenn du einen Zauberangriff ausführst."
  },
  {
    "id": "2014:zauberstab-des-kriegsmagiers-3",
    "slug": "zauberstab-des-kriegsmagiers-3",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab des Kriegsmagiers, +3",
    "category": "wand",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 3
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Während du diesen Zauberstab hältst, erhältst du abhängig von der Seltenheit des Zauberstabs einen Bonus auf Zauberangriffswürfe. Außerdem ignorierst du Teildeckung, wenn du einen Zauberangriff ausführst."
  },
  {
    "id": "2014:zauberstab-des-netzes",
    "slug": "zauberstab-des-netzes",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab des Netzes",
    "category": "wand",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Netz",
          "effect": {
            "kind": "spell",
            "spell": "Netz",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du als Aktion eine seiner Ladungen verbrauchen, um den Zauber Spinnennetz (Rettungswurf-SG 15) mit ihm zu wirken.\n\nDer Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbrauchst, würfle mit einem W20. Bei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2014:zauberstab-des-wunders",
    "slug": "zauberstab-des-wunders",
    "source": "srd51",
    "edition": "2014",
    "name": "Zauberstab des Wunders",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Wunder",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du als Aktion eine Ladung verbrauchen und ein Ziel im Abstand von bis zu 36 Metern von dir bestimmen. Das Ziel kann eine Kreatur, ein Gegenstand oder ein Punkt im Raum sein. Würfle mit einem W100 und ziehe die folgende Tabelle zurate, um herauszufinden, was passiert.\n\nWenn der Effekt dir erlaubt, einen Zauber mit dem Zauberstab zu wirken, ist der Rettungswurf-SG des Zaubers 15. Wenn der Zauber normalerweise eine in Metern ausgedrückte Reichweite hat, die nicht 36 Meter beträgt, wird seine Reichweite zu 36 Metern.\n\nWenn ein Effekt einen Bereich betrifft, muss das Ziel sich im Mittelpunkt des Zaubers befinden und vom Zauber betroffen sein. Wenn ein Effekt mehrere mögliche Ziele hat, bestimmt der SL zufällig, welche betroffen sind.\n\nDer Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbrauchst, würfle mit einem W20. Bei einer 1 zerfällt der Zauberstab zu Staub und ist damit zerstört.\n\n| W100 | Effekt |\n| --- | --- |\n| 1–5 | Du wirkst Verlangsamen. |\n| 6–10 | Du wirkst Feenfeuer. |\n| 11–15 | Du bist bis zum Beginn deines nächsten Zugs betäubt, weil du glaubst, dass gerade etwas Fantastisches passiert ist. |\n| 16–20 | Du wirkst Windstoß. |\n| 21–25 | Du wirkst Gedanken wahrnehmen auf das gewählte Ziel. Wenn du keine Kreatur als Ziel gewählt hast, erleidest du stattdessen 1W6 psychischen Schaden. |\n| 26–30 | Du wirkst Stinkende Wolke. |\n| 31–33 | Starker Regen fällt im Radius von 18 Metern um das Ziel. Der Bereich wird dadurch leicht verschleiert. Der Regen fällt bis zum Beginn deines nächsten Zugs. |\n| 34–36 | Ein Tier erscheint an einer freien Stelle, die dem Ziel am nächsten ist. Das Tier wird nicht von dir kontrolliert und verhält sich so, wie es seiner Natur entspricht. Würfle mit einem W100, um zu bestimmen, welches Tier erscheint. Bei einer 1 bis 25 erscheint ein Nashorn, bei einer 26 bis 50 erscheint ein Elefant und bei einer 51 bis 100 erscheint eine Ratte. |\n| 37–46 | Du wirkst Blitz. |\n| 47–49 | Eine Wolke aus 600 übergroßen Schmetterlingen füllt einen Radius von neun Metern um das Ziel. Der Bereich wird dadurch komplett verschleiert. Die Schmetterlinge verweilen zehn Minuten lang. |\n| 50–53 | Du vergrößerst das Ziel, als hättest du Vergrößern/Verkleinern gewirkt. Wenn das Ziel nicht von diesem Zauber beeinflusst werden kann oder du keine Kreatur als Ziel gewählt hast, wirst du das Ziel. |\n| 54–58 | Du wirkst Dunkelheit. |\n| 59–62 | Gras wächst auf dem Boden im Radius von 18 Metern um das Ziel. Wenn dort bereits Gras wächst, wächst es zur zehnfachen Größe heran und bleibt eine Minute lang so groß. |\n| 63–65 | Ein Gegenstand, den der SL auswählt, verschwindet in die Ätherebene. Der Gegenstand darf weder getragen noch gehalten werden, muss sich im Abstand von bis zu 36 Metern vom Ziel befinden und darf in keiner Dimension größer als drei Meter sein. |\n| 66–69 | Du verkleinerst dich selbst, als hättest du Vergrößern/Verkleinern auf dich gewirkt. |\n| 70–79 | Du wirkst Feuerball. |\n| 80–84 | Du wirkst Unsichtbarkeit auf dich selbst. |\n| 85–87 | Aus dem Ziel sprießen Blätter. Wenn du einen Punkt im Raum als Ziel gewählt hattest, sprießen Blätter aus der Kreatur, die dem Punkt am nächsten ist. Wenn sie nicht abgepflückt werden, werden die Blätter nach 24 Stunden braun und fallen ab. |\n| 88–90 | Ein Strom aus 1W4×10 Edelsteinen im Wert von jeweils 1 GM schießt in einer 1,5 Meter breiten und neun Meter langen Linie aus der Spitze des Zauberstabs hervor. Jeder Edelstein verursacht 1 Wuchtschaden, und der Gesamtschaden der Edelsteine wird gleichmäßig auf alle Kreaturen in der Linie verteilt. |\n| 91–95 | Ein Puls aus bunt schimmerndem Licht breitet sich in einem Radius von neun Metern um dich herum aus. Jede Kreatur in dem Bereich (dich eingeschlossen) muss einen SG-15-Konstitutionsrettungswurf bestehen, oder sie ist eine Minute lang blind. Eine Kreatur kann den Rettungswurf am Ende jedes ihrer Züge wiederholen und den Effekt bei einem Erfolg beenden. |\n| 96–97 | Die Haut des Ziels wird für 1W10 Tage hellblau. Wenn du einen Punkt im Raum als Ziel gewählt hattest, wird die Haut der Kreatur blau, die dem Punkt am nächsten ist. |\n| 98–100 | Wenn du eine Kreatur als Ziel gewählt hattest, muss sie einen SG-15-Konstitutionsrettungswurf bestehen. Wenn du keine Kreatur als Ziel gewählt hattest, wirst du das Ziel und musst den Rettungswurf bestehen. Wenn der Rettungswurf um mindestens 5 Punkte scheitert, wird das Ziel sofort versteinert. Scheitert der Rettungswurf anderweitig, beginnt die Kreatur zu versteinern und ist festgesetzt. Währen es auf diese Weise festgesetzt ist, muss das Ziel den Rettungswurf am Ende seines nächsten Zugs wiederholen. Anderenfalls wird sie versteinert. Bei einem Erfolg endet der Effekt. Die Versteinerung bleibt bestehen, bis das Ziel durch den Zauber Vollständige Genesung oder ähnliche Magie befreit wird. |"
  },
  {
    "id": "2014:zelt-2-personen",
    "slug": "zelt-2-personen",
    "source": "srd51",
    "edition": "2014",
    "name": "Zelt (2 Personen)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 10,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese einfache Unterkunft aus Leinentuch kann zwei Abenteurer beherbergen."
  },
  {
    "id": "2014:zepter-der-absorption",
    "slug": "zepter-der-absorption",
    "source": "srd51",
    "edition": "2014",
    "name": "Zepter der Absorption",
    "category": "rod",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 50,
      "recharge": null,
      "start": {
        "dice": "1W10"
      },
      "gainEntered": true
    },
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Zepter hältst, kannst du als Reaktion einen Zauber absorbieren, der nur dich als Ziel und keinen Wirkungsbereich hat. Der Effekt des absorbierten Zaubers wird aufgehoben und die Energie des Zaubers − nicht aber der Zauber selbst − wird im Zepter gespeichert. Die Energie entspricht dem Grad des Zaubers, als er gewirkt wurde.\n\nDas Zepter kann insgesamt bis zu 50 Zauberenergiegrade in sich aufnehmen. Nachdem das Zepter 50 Zauberenergiegrade aufgenommen hat, kann es keine Energie mehr aufnehmen. Wenn du das Ziel eines Zaubers bist, den das Zepter nicht speichern kann, hat das Zepter keinen Effekt auf diesen Zauber.\n\nWenn du dich auf das Zepter eingestimmt hast, weißt du, wie viele Zauberenergiegrade das Zepter seit seiner Erschaffung absorbiert hat und wie viele aktuell in ihm gespeichert sind.\n\nWenn du ein Zauberwirker bist und das Zepter hältst, kannst du die im Zepter gespeicherte Energie in Zauberplätze umwandeln, um Zauber zu wirken, die du vorbereitet hast oder kennst. Du kannst nur Zauberplätze bis zur Gradzahl deiner eigenen Zauberplätze oder niedriger erzeugen, maximal jedoch Zauberplätze des 5. Grades. Du verwendest die gespeicherten Grade anstelle deiner Zauberplätze. Ansonsten wirkst du die Zauber wie gewohnt.\n\nDu kannst zum Beispiel drei im Zepter gespeicherte Zauberenergiegrade als einen Zauberplatz des 3. Grades verwenden.\n\nWenn es gefunden wird, sind in einem Zepter bereits 1W10 Zauberenergiegrade gespeichert. Ein Zepter, das keine weitere Zauberenergie aufnehmen kann und keine Energie mehr in sich gespeichert hat, wird nichtmagisch."
  },
  {
    "id": "2014:zepter-der-herrschaft",
    "slug": "zepter-der-herrschaft",
    "source": "srd51",
    "edition": "2014",
    "name": "Zepter der Herrschaft",
    "category": "rod",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Gehorsam verlangen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst als Aktion das Zepter präsentieren und von jeder Kreatur deiner Wahl, die du im Abstand von bis zu 36 Metern von dir sehen kannst, Gehorsam verlangen. Jedes Ziel muss einen SG-15-Weisheitsrettungswurf bestehen, oder es ist für acht Stunden von dir bezaubert. Auf diese Art bezauberte Kreaturen betrachten dich als vertrauenswürdigen Anführer. Wenn ihnen von dir oder deinen Verbündeten Schaden zugefügt wird oder sie einen Befehl erhalten, der ihrer Natur widerspricht, endet die Bezauberung für die entsprechenden Ziele. Das Zepter kann erst im nächsten Morgengrauen wiederverwendet werden."
  },
  {
    "id": "2014:zepter-der-herrschaftlichen-macht",
    "slug": "zepter-der-herrschaftlichen-macht",
    "source": "srd51",
    "edition": "2014",
    "name": "Zepter der herrschaftlichen Macht",
    "category": "rod",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Lähmen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Leben entziehen",
          "effect": {
            "kind": "actions",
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
                  "dice": "4W6",
                  "half": true
                }
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Terrorisieren",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [
        {
          "changes": [
            {
              "kind": "weaponDamageDice",
              "dice": "2W6",
              "damageType": "fire",
              "when": "thisWeapon"
            }
          ]
        },
        {
          "changes": [
            {
              "kind": "d20Bonus",
              "scope": {
                "test": "abilityCheck",
                "ability": "strength",
                "against": "breakingDoors"
              },
              "amount": 10
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Zepter hat einen angeflanschten Kopf und ist als magischer Streitkolben verwendbar, der einem Bonus von +3 auf Angriffs- und Schadenswürfe verleiht, die du mit ihm ausführst. Ins Heft des Zepters sind sechs verschiede Knöpfe eingelassen, die dem Zepter verschiedene Eigenschaften verleihen. Es hat außerdem drei weitere Eigenschaften, die unten aufgeführt sind.\n\n**Sechs Knöpfe:** Du kannst als Bonusaktion einen der sechs Knöpfe des Zepters drücken. Der Effekt eines Knopfs hält an, bis du einen anderen Knopf drückst oder bis du denselben Knopf nochmals drückst, wodurch das Zepter wieder seine normale Gestalt annimmt.\n\nWenn du Knopf 1 drückst, schießt eine feurige Klinge aus dem unteren Ende des Zepters hervor und das Zepter wird eine Flammenzunge.\n\nWenn du Knopf 2 drückst, wird der Kopf des Zepters flacher und zwei halbmondförmige Klingen erscheinen. Das Zepter verwandelt sich in eine magische Streitaxt mit einem Bonus von +3 auf Angriffs- und Schadenswürfe, die du mit ihr ausführst.\n\nWenn du Knopf 3 drückst, wird der Kopf des Zepters eingeklappt, eine Speerspitze erscheint an seinem oberen Ende und der Griff verlängert sich zu einem 1,8 Meter langen Heft. Das Zepter verwandelt sich in einen magischen Speer mit einem Bonus von +3 auf Angriffs- und Schadenswürfe, die du mit ihm ausführst.\n\nWenn du Knopf 4 drückst, verwandelt sich das Zepter in eine Kletterstange mit einer von dir bestimmten Länge von bis zu 15 Metern.\n\nAuf Oberflächen, die so hart wie Granit sind, wird die Stange mithilfe eines Stachels am unteren Ende und dreier Haken am oberen Ende verankert. Alle 30 Zentimeter erscheinen 7,5 Zentimeter breite waagerechte Sprossen, sodass eine Leiter entsteht. Die Stange kann bis zu 2.000 Kilogramm Last tragen. Wird sie mit mehr Gewicht belastet oder kann sie sich nicht verankern, verwandelt sich die Stange wieder zum ursprünglichen Zepter zurück.\n\nWenn du Knopf 5 drückst, verwandelt sich das Zepter in einen tragbaren Rammbock. Dieser gewährt seinem Benutzer einen Bonus von +10 auf Stärkewürfe, die ausgeführt werden, um Türen, Barrikaden und andere Barrieren zu durchbrechen.\n\nWenn du Knopf 6 drückst, verwandelt sich das Zepter in seine normale Gestalt zurück oder bleibt ein Zepter und zeigt den magnetischen Norden an. (Wenn diese Funktion des Zepters an einem Ort verwendet wird, der keinen magnetischen Norden hat, passiert nichts.) Das Zepter vermittelt dir außerdem ein Gefühl für deine ungefähre Tiefe unter oder Höhe über der Erde.\n\n**Lähmen:** Wenn du eine Kreatur mit einem Nahkampfangriff mit diesem Zepter triffst, kannst du das Ziel zu einem SG-17-Stärkerettungswurf zwingen. Anderenfalls ist das Ziel eine Minute lang gelähmt. Das Ziel kann den Rettungswurf am Ende jedes seiner Züge wiederholen und den Effekt bei einem Erfolg beenden. Diese Eigenschaft kann erst im nächsten Morgengrauen wiederverwendet werden.\n\n**Leben entziehen:** Wenn du eine Kreatur mit einem Nahkampfangriff mit diesem Zepter triffst, kannst du das Ziel zu einem SG-17-Konstitutionsrettungswurf zwingen. Anderenfalls erleidet das Ziel zusätzlich 4W6 nekrotischen Schaden und du erhältst Trefferpunkte in Höhe der Hälfte des nekrotischen Schadens zurück. Diese Eigenschaft kann erst im nächsten Morgengrauen wiederverwendet werden.\n\n**Terrorisieren:** Wenn du das Zepter hältst, kannst du eine Aktion verwenden, um jede Kreatur im Abstand von bis zu neun Metern von dir zu zwingen, einen SG-17-Weisheitsrettungswurf auszuführen.\n\nAnderenfalls ist das jeweilige Ziel eine Minute lang von dir verängstigt. Ein verängstigtes Ziel kann den Rettungswurf am Ende jedes seiner Züge wiederholen und den Effekt bei einem Erfolg beenden. Diese Eigenschaft kann erst im nächsten Morgengrauen wiederverwendet werden."
  },
  {
    "id": "2014:zepter-der-sicherheit",
    "slug": "zepter-der-sicherheit",
    "source": "srd51",
    "edition": "2014",
    "name": "Zepter der Sicherheit",
    "category": "rod",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Zepter hältst, kannst du es als Aktion aktivieren. Das Zepter transportiert dann dich und bis zu 199 bereitwillige Kreaturen, die du sehen kannst, sofort in ein Paradies in einem extraplanaren Bereich. Du bestimmst, welche Gestalt das Paradies annimmt. Vielleicht ist es ein friedlicher Garten, eine wunderschöne Lichtung, eine heitere Taverne, ein gigantischer Palast, eine tropische Insel, ein fantastischer Jahrmarkt − oder was auch immer du dir vorstellen kannst. Das Paradies enthält unabhängig von seinem Aussehen genug Wasser und Nahrung, um seine Besucher zu versorgen.\n\nAnsonsten kann alles, womit in dem extraplanaren Bereich interagiert werden kann, nur dort existieren. Wenn zum Beispiel jemand eine Blume aus einem Garten im Paradies pflückt, verschwindet sie, wenn sie aus dem extraplanaren Bereich gebracht wird.\n\nFür jede im Paradies verbrachte Stunde erhält ein Besucher so viele Trefferpunkte zurück, wie er durch einen Trefferwürfel zurückerhalten hätte.\n\nWeiterhin altern Kreaturen nicht, solange sie sich im Paradies befinden, auch wenn die Zeit normal vergeht. Besucher können für bis zu 200 Tage geteilt durch die Anzahl der Kreaturen im Paradies bleiben (abgerundet).\n\nWenn die Zeit abläuft oder du eine Aktion verwendest, um das Paradies zu verlassen, erscheinen alle Besucher an derselben Stelle, die sie besetzt hatten, als du das Zepter aktiviert hast, oder an der nächsten freien Stelle. Das Zepter kannst erst nach zehn Tagen wiederverwendet werden."
  },
  {
    "id": "2014:zepter-der-wachsamkeit",
    "slug": "zepter-der-wachsamkeit",
    "source": "srd51",
    "edition": "2014",
    "name": "Zepter der Wachsamkeit",
    "category": "rod",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "perception"
            },
            "mode": "advantage"
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "initiative"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [
        {
          "name": "Gift und Krankheit entdecken",
          "effect": {
            "kind": "spell",
            "spell": "Gift und Krankheit entdecken"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Gutes und Böses entdecken",
          "effect": {
            "kind": "spell",
            "spell": "Gutes und Böses entdecken"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Magie entdecken",
          "effect": {
            "kind": "spell",
            "spell": "Magie entdecken"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Unsichtbares sehen",
          "effect": {
            "kind": "spell",
            "spell": "Unsichtbares sehen"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Schützende Aura",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 99,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": 100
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
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Zepter hat einen angeflanschten Kopf und die folgenden Eigenschaften.\n\n**Wachsamkeit:** Wenn du das Zepter hältst, bist du bei Weisheitswürfen (Wahrnehmung) und Initiativwürfen im Vorteil.\n\n**Zauber:** Wenn du das Zepter hältst, kannst du als Aktion einen der folgenden Zauber mit ihm wirken: Gift und Krankheit entdecken, Gutes und Böses entdecken, Magie entdecken oder Unsichtbares sehen.\n\n**Schützende Aura:** Du kannst das Heft des Zepters als Aktion in den Boden rammen, woraufhin der Kopf des Zepters in einem Radius von 18 Metern helles Licht und in einem Radius von weiteren 18 Metern dämmriges Licht spendet. Wenn du und dir freundlich gesinnte Kreaturen vom Licht des Zepters erhellt werdet, erhaltet ihr einen Bonus von +1 auf eure RK und auf Rettungswürfe, und ihr könnt die Position von unsichtbaren feindlich gesinnten Kreaturen spüren, die sich ebenfalls in diesem hellen Licht befinden.\n\nDer Kopf des Zepters hört auf zu leuchten und der Effekt endet entweder nach zehn Minuten oder wenn eine Kreatur eine Aktion verwendet, um das Zepter aus dem Boden zu ziehen. Diese Eigenschaft kann erst im nächsten Morgengrauen wiederverwendet werden."
  },
  {
    "id": "2014:zunderkaestchen",
    "slug": "zunderkaestchen",
    "source": "srd51",
    "edition": "2014",
    "name": "Zunderkästchen",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Kästchen enthält Feuerstein, Feuerstahl und Zunder (üblicherweise ein ölgetränktes Stoffstück), um ein Feuer zu entzünden. Um damit eine Fackel oder etwas anderes mit ausreichend Brennstoff anzuzünden, ist eine Aktion nötig. Das Entzünden jedes anderen Feuers dauert eine Minute."
  },
  {
    "id": "2014:zweihandaxt",
    "slug": "zweihandaxt",
    "source": "srd51",
    "edition": "2014",
    "name": "Zweihandaxt",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 30,
      "coin": "gp"
    },
    "weight": 3.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W12",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, zweihändig",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Kleine Kreaturen sind bei Angriffswürfen mit schweren Waffen im Nachteil. Der Grund ist, dass die Größe und Masse der Waffen ihren effektiven Einsatz erschweren.\n\n**Zweihändig:** Diese Waffen müssen mit zwei Händen geführt werden."
  },
  {
    "id": "2014:zweihandhammer",
    "slug": "zweihandhammer",
    "source": "srd51",
    "edition": "2014",
    "name": "Zweihandhammer",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "2W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, zweihändig",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Kleine Kreaturen sind bei Angriffswürfen mit schweren Waffen im Nachteil. Der Grund ist, dass die Größe und Masse der Waffen ihren effektiven Einsatz erschweren.\n\n**Zweihändig:** Diese Waffen müssen mit zwei Händen geführt werden."
  },
  {
    "id": "2014:zweihandknueppel",
    "slug": "zweihandknueppel",
    "source": "srd51",
    "edition": "2014",
    "name": "Zweihandknüppel",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "sp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Zweihändig",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Zweihändig:** Diese Waffen müssen mit zwei Händen geführt werden."
  },
  {
    "id": "2014:zweihandschwert",
    "slug": "zweihandschwert",
    "source": "srd51",
    "edition": "2014",
    "name": "Zweihandschwert",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "2W6",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, zweihändig",
      "mastery": null
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Kleine Kreaturen sind bei Angriffswürfen mit schweren Waffen im Nachteil. Der Grund ist, dass die Größe und Masse der Waffen ihren effektiven Einsatz erschweren.\n\n**Zweihändig:** Diese Waffen müssen mit zwei Händen geführt werden."
  },
  {
    "id": "2014:zwergenguertel",
    "slug": "zwergenguertel",
    "source": "srd51",
    "edition": "2014",
    "name": "Zwergengürtel",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "constitution",
            "operation": "add",
            "value": 2,
            "maximum": 20
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "ability": "charisma",
              "skill": "persuasion",
              "against": "dwarves"
            },
            "mode": "advantage"
          }
        },
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "poison"
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "poison"
            },
            "mode": "advantage"
          }
        },
        {
          "change": {
            "kind": "sense",
            "sense": "darkvision",
            "value": 18
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Gürtel trägst, erhältst du die folgenden Vorteile:\n\n- Dein Konstitutionswert steigt dauerhaft um 2 (auf maximal 20).\n- Du bist bei Charismawürfen (Überzeugen), die erfolgen, um mit Zwergen zu interagieren, im Vorteil.\n\nWenn du auf den Gürtel eingestimmt bist, hast du außerdem jeden Tag im Morgengrauen eine Chance von 50 Prozent, dass dir ein Vollbart wächst, sofern du dazu in der Lage bist, oder dass dein Bart wesentlich dichter wird, falls du schon einen hast.\n\nFalls du kein Zwerg bist, erhältst du die folgenden zusätzlichen Vorteile, wenn du diesen Gürtel trägst:\n\n- Du bist bei Rettungswürfen gegen Vergiftet im Vorteil und gegen Giftschaden resistent.\n- Du hast Dunkelsicht mit einer Reichweite von 18 Metern.\n- Du kannst Zwergisch sprechen, lesen und schreiben."
  },
  {
    "id": "2014:zwergische-ritterruestung",
    "slug": "zwergische-ritterruestung",
    "source": "srd51",
    "edition": "2014",
    "name": "Zwergische Ritterrüstung",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "Ritterrüstung",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 32.5,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 18,
      "strength": 15,
      "stealthDisadvantage": true
    },
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, erhältst du einen Bonus von +2 auf deine RK. Wenn ein Effekt dich gegen deinen Willen über den Boden bewegt, kannst du außerdem die Entfernung dieser Bewegung als Reaktion um bis zu drei Meter reduzieren."
  },
  {
    "id": "2014:zwergischer-wurfhammer",
    "slug": "zwergischer-wurfhammer",
    "source": "srd51",
    "edition": "2014",
    "name": "Zwergischer Wurfhammer",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Kriegshammer",
    "attunement": true,
    "attunementRequirement": "durch einen Zwerg",
    "cost": null,
    "bundle": 1,
    "weight": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile",
        "thrown"
      ],
      "versatileDice": "1W10",
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Vielseitig (1W10), Wurfwaffe (Reichweite 6/18)",
      "mastery": null
    },
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "1W8",
            "damageType": null,
            "when": "thrownAttack"
          }
        },
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "1W8",
            "damageType": null,
            "when": "thrownAttack",
            "against": "giants"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +3 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Sie ist eine Wurfwaffe mit einer Grundreichweite von sechs Metern und einer Maximalreichweite von 18 Metern. Wenn ein Fernkampfangriff mit dieser Waffe trifft, verursacht sie zusätzlich 1W8 Schaden oder, wenn das Ziel ein Riese ist, 2W8 Schaden. Unmittelbar nach dem Angriff fliegt die Waffe zurück in deine Hand."
  }
];
