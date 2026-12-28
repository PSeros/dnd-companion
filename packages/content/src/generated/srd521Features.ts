// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.
import type { Feature } from '@dnd/domain';

export const SRD521_FEATURES: readonly Feature[] = [
  {
    "id": "2024:barbar-kampfrausch",
    "slug": "barbar-kampfrausch",
    "source": "srd521",
    "edition": "2024",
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
          ],
          "scaled": [
            {
              "change": {
                "kind": "weaponBonus",
                "attack": 0,
                "damage": 0,
                "when": "strengthMeleeWeapon"
              },
              "value": {
                "kind": "steps",
                "steps": [
                  [
                    1,
                    2
                  ],
                  [
                    9,
                    3
                  ],
                  [
                    16,
                    4
                  ]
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
      },
      "cost": {
        "pool": "barbarian.rage",
        "amount": 1
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Kampfrausch",
    "description": "Eine Urmacht namens Kampfrausch gewährt dir außergewöhnliche Macht und Zähigkeit. Du kannst dich als Bonusaktion in Kampfrausch versetzen, sofern du keine schwere Rüstung trägst.\n\nWie oft du dies tun kannst, ist in der Spalte „Kampfrausch“ der Tabelle „Barbarenmerkmale“ nach Barbarenstufe aufgeführt. Nach einer kurzen Rast erhältst du eine verbrauchte Anwendung zurück. Nach einer langen Rast erhältst du alle verbrauchten Anwendungen zurück.\n\nSolange dein Kampfrausch aktiv ist, gelten für ihn folgende Regeln:\n\n**Schadensresistenz:** Du bist gegen Hieb-, Stich- und Wuchtschaden resistent.\n\n**Kampfrausch-Schaden:** Wenn du einen Angriff ausführst, der Stärke erfordert – entweder mit einer Waffe oder als waffenlosen Angriff –, und dem Ziel Schaden zufügst, erhältst du einen Bonus auf den Schaden, der sich erhöht, wenn du Barbarenstufen hinzugewinnst. Dies ist in der Spalte „Kampfrausch-Schaden“ der Tabelle „Barbarenmerkmale“ aufgeführt.\n\n**Stärkevorteil:** Du bist bei Stärkewürfen und Stärkerettungswürfen im Vorteil.\n\n**Keine Konzentration und keine Zauber:**\n\nDu kannst keine Konzentration aufrechterhalten und keine Zauber wirken.\n\n**Wirkungsdauer:** Der Kampfrausch währt bis zum Ende deines nächsten Zugs und endet vorzeitig, wenn du schwere Rüstung anlegst oder kampfunfähig wirst. Wenn dein Kampfrausch in deinem nächsten Zug noch aktiv ist, kannst du ihn um eine weitere Runde verlängern, indem du eine der folgenden Handlungen ausführst:\n\n- Führe einen Angriffswurf gegen einen Gegner aus.\n- Zwinge einen Gegner, einen Rettungswurf auszuführen.\n- Führe eine Bonusaktion aus, um deinen Kampfrausch zu verlängern.\n\nWann immer der Kampfrausch verlängert wird, währt er bis zum Ende deines nächsten Zugs. Du kannst einen Kampfrausch bis zu zehn Minuten lang aufrechterhalten."
  },
  {
    "id": "2024:barbar-ungeruestete-verteidigung",
    "slug": "barbar-ungeruestete-verteidigung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "armorClassFormula",
          "formula": {
            "name": "Ungerüstete Verteidigung",
            "base": 10,
            "abilities": [
              "dexterity",
              "constitution"
            ]
          }
        },
        "when": "noArmor",
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Ungerüstete Verteidigung",
    "description": "Wenn du keine Rüstung trägst, entspricht deine Basis-Rüstungsklasse 10 plus deinem Geschicklichkeitsmodifikator plus deinem Konstitutionsmodifikator. Von diesem Vorzug profitierst du auch, wenn du einen Schild verwendest."
  },
  {
    "id": "2024:barbar-waffenbeherrschung",
    "slug": "barbar-waffenbeherrschung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Waffenbeherrschung",
    "description": "Deine Vertrautheit mit Waffen gestattet dir, die Meisterschaftseigenschaften zweier Arten von einfachen Nahkampfwaffen oder Nahkampf-Kriegswaffen deiner Wahl wie Zweihandäxten und Beilen zu verwenden. Wann immer du eine lange Rast beendest, kannst du Waffenübungen ausführen und eine dieser Waffenentscheidungen ändern.\n\nWenn du bestimmte Barbarenstufen erreichst, erhältst du das Attribut zum Verwenden der Meisterschaftseigenschaften von mehr Waffenarten, wie in der Spalte „Waffenbeherrschung“ der Tabelle „Barbarenmerkmale“ dargestellt."
  },
  {
    "id": "2024:barbar-gefahrengespuer",
    "slug": "barbar-gefahrengespuer",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "savingThrow",
            "ability": "dexterity"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Gefahrengespür",
    "description": "Du bekommst du einen untrüglichen Sinn dafür, ob die Dinge so sind, wie sie sein sollten, sodass du Gefahren besser ausweichen kannst. Du bist bei Geschicklichkeitsrettungswürfen im Vorteil, sofern du nicht kampfunfähig bist."
  },
  {
    "id": "2024:barbar-ruecksichtsloser-angriff",
    "slug": "barbar-ruecksichtsloser-angriff",
    "source": "srd521",
    "edition": "2024",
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
              "kind": "rollMode",
              "scope": {
                "test": "attackRoll",
                "ability": "strength"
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
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Rücksichtsloser Angriff",
    "description": "Du kannst deine Verteidigung völlig außer Acht lassen und mit noch mehr Wildheit angreifen. Bei deinem ersten Angriffswurf in deinem Zug kannst du beschließen, einen Rücksichtslosen Angriff auszuführen. Damit sind deine Angriffswürfe, die Stärke erfordern, bis zum Beginn deines nächsten Zugs im Vorteil, doch Angriffswürfe gegen dich sind in dieser Zeit ebenfalls im Vorteil."
  },
  {
    "id": "2024:barbar-barbaren-unterklasse",
    "slug": "barbar-barbaren-unterklasse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Barbaren-Unterklasse",
    "description": "Du erhältst eine Barbaren-Unterklasse deiner Wahl. Die Unterklasse Pfad des Berserkers wird nach der Beschreibung dieser Klasse erläutert. Unterklassen sind Spezialisierungen, die dir auf bestimmten Barbarenstufen Merkmale gewähren. Du erhältst für den Rest deiner Laufbahn alle Merkmale deiner Unterklasse, die zu deiner aktuellen Barbarenstufe oder den niedrigeren Stufen gehören."
  },
  {
    "id": "2024:barbar-urwissen",
    "slug": "barbar-urwissen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "skills",
        "from": [
          "animalHandling",
          "athletics",
          "intimidation",
          "nature",
          "perception",
          "survival"
        ]
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Urwissen",
    "description": "Du erhältst Übung in einer weiteren Fertigkeit deiner Wahl aus der Liste von Fertigkeiten, die für Barbaren auf der 1. Stufe verfügbar sind.\n\nAußerdem kannst du während deines Kampfrauschs Urmacht kanalisieren, wenn du bestimmte Aufgaben auszuführen versuchst. Wann immer du einen Attributswurf unter Verwendung einer der folgenden Fertigkeiten ausführst, kannst du ihn auch dann als Stärkewurf ausführen, wenn er sonst ein anderes Attribut erfordert: Akrobatik, Einschüchtern, Heimlichkeit, Überlebenskunst oder Wahrnehmung. Wenn du dieses Attribut verwendest, repräsentiert deine Stärke die Urmacht, die in dir kreist, um deine Beweglichkeit, deine Haltung und deine Sinne zu optimieren."
  },
  {
    "id": "2024:barbar-attributswerterhoehung",
    "slug": "barbar-attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Attributswerterhöhung",
    "description": "Du erhältst das Talent Attributswerterhöhung (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Du erhältst dieses Merkmal auf der 8., 12. und 16. Barbarenstufe erneut."
  },
  {
    "id": "2024:barbar-schnelle-bewegung",
    "slug": "barbar-schnelle-bewegung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "stat",
          "stat": "speed",
          "operation": "add",
          "value": 3
        },
        "when": "noHeavyArmor",
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Schnelle Bewegung",
    "description": "Deine Bewegungsrate erhöht sich um drei Meter, sofern du keine schwere Rüstung trägst."
  },
  {
    "id": "2024:barbar-zusaetzlicher-angriff",
    "slug": "barbar-zusaetzlicher-angriff",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Zusätzlicher Angriff",
    "description": "Du kannst jetzt zweimal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst."
  },
  {
    "id": "2024:barbar-instinktiver-sprung",
    "slug": "barbar-instinktiver-sprung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Instinktiver Sprung",
    "description": "Als Teil der Bonusaktion, mit der du dich in Kampfrausch versetzt, kannst du bis zur Hälfte deiner Bewegungsrate zurücklegen."
  },
  {
    "id": "2024:barbar-wilder-instinkt",
    "slug": "barbar-wilder-instinkt",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "initiative"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Wilder Instinkt",
    "description": "Deine Instinkte sind derart geschärft, dass du bei Initiativewürfen im Vorteil bist."
  },
  {
    "id": "2024:barbar-brutaler-hieb",
    "slug": "barbar-brutaler-hieb",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 9,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Brutaler Hieb",
    "description": "Wenn du Rücksichtsloser Angriff einsetzt, kannst du in deinem Zug bei einem stärkebasierten Angriffswurf deiner Wahl auf den Vorteil verzichten. Der ausgewählte Angriffswurf darf nicht im Nachteil sein. Wenn der ausgewählte Angriffswurf trifft, erleidet das Ziel zusätzlich 1W10 Schaden des Typs, den auch die Waffe oder der waffenlose Angriff bewirkt, und du kannst einen Effekt des Brutalen Hiebs deiner Wahl bewirken. Folgende Effekte stehen zur Auswahl:\n\n**Kraftvoller Hieb:** Das Ziel wird in gerader Linie 4,5 Meter weit von dir weggestoßen. Du kannst dich dann um bis zur Hälfte deiner Bewegungsrate in gerader Linie auf das Ziel zubewegen, ohne Gelegenheitsangriffe zu provozieren.\n\n**Schenkelhieb:** Die Bewegungsrate des Ziels ist bis zum Beginn deines nächsten Zugs um 4,5 Meter verringert. Es kann immer nur ein Schenkelhieb wirken – jeweils der letzte."
  },
  {
    "id": "2024:barbar-unerbittlicher-kampfrausch",
    "slug": "barbar-unerbittlicher-kampfrausch",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 11,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Unerbittlicher Kampfrausch",
    "description": "Dein Kampfrausch versetzt dich in die Lage, trotz schwerer Verletzungen weiterzukämpfen. Wenn deine Trefferpunkte auf 0 sinken, während du im Kampfrausch bist, stirbst du nicht sofort, sondern führst einen SG-10-Konstitutionsrettungswurf aus. Bei einem Erfolg erhältst du Trefferpunkte in doppelter Höhe deiner Barbarenstufe.\n\nJedes Mal, wenn du dieses Merkmal nutzt, erhöht sich der SG um 5. Nach einer kurzen oder langen Rast sinkt der SG wieder auf 10."
  },
  {
    "id": "2024:barbar-verbesserter-brutaler-hieb",
    "slug": "barbar-verbesserter-brutaler-hieb",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 13,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Verbesserter Brutaler Hieb",
    "description": "Du hast neue wilde Angriffsmethoden verfeinert. Nun stehen folgende Effekte des Brutalen Hiebs zur Auswahl:\n\n**Wankendmachender Hieb:** Das Ziel ist bei seinem nächsten Rettungswurf im Nachteil und kann bis zum Beginn deines nächsten Zugs keine Gelegenheitsangriffe ausführen.\n\n**Entzweiender Hieb:** Vor Beginn deines nächsten Zugs erhält der nächste Angriffswurf, den eine andere Kreatur gegen das Ziel ausführt, einen Bonus von +5. Ein Angriffswurf kann nur jeweils einen Bonus durch Entzweiender Hieb erhalten."
  },
  {
    "id": "2024:barbar-anhaltender-kampfrausch",
    "slug": "barbar-anhaltender-kampfrausch",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 15,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Anhaltender Kampfrausch",
    "description": "Wenn du die Initiative auswürfelst, kannst du alle verbrauchten Anwendungen von Kampfrausch zurückerhalten. Gelingt dies, so ist es erst nach einer langen Rast erneut möglich.\n\nAußerdem ist dein Kampfrausch so wild, dass er nun zehn Minuten lang erhalten bleibt, ohne dass du ihn zwischen den Runden verlängern musst. Deine Kampfrausch endet vorzeitig, wenn du bewusstlos (nicht nur kampfunfähig) wirst oder schwere Rüstung anlegst."
  },
  {
    "id": "2024:barbar-verbesserter-brutaler-hieb-stufe-17",
    "slug": "barbar-verbesserter-brutaler-hieb-stufe-17",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 17,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Verbesserter Brutaler Hieb",
    "description": "Der zusätzliche Schaden deines Brutalen Hiebs wird auf 2W10 erhöht. Außerdem kannst du zwei verschiedene Effekte von Brutaler Hieb verwenden, wann immer du dieses Merkmal einsetzt."
  },
  {
    "id": "2024:barbar-unbaendige-staerke",
    "slug": "barbar-unbaendige-staerke",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 18,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Unbändige Stärke",
    "description": "Wenn das Gesamtergebnis deines Stärkewurfs oder Stärkerettungswurfs unter deinem Stärkewert liegt, kannst du diesen statt des Gesamtergebnisses verwenden."
  },
  {
    "id": "2024:barbar-epische-gabe",
    "slug": "barbar-epische-gabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 19,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Epische Gabe",
    "description": "Du erhältst ein Epische-Gabe-Talent (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Gabe des Unwiderstehlichen Angriffs wird empfohlen."
  },
  {
    "id": "2024:barbar-meister-der-wildnis",
    "slug": "barbar-meister-der-wildnis",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "stat",
          "stat": "strength",
          "operation": "add",
          "value": 4
        },
        "when": null,
        "per": null
      },
      {
        "target": "sheet",
        "change": {
          "kind": "stat",
          "stat": "constitution",
          "operation": "add",
          "value": 4
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barbar",
    "name": "Meister der Wildnis",
    "description": "Du verkörperst Urmacht. Deine Werte für Stärke und Konstitution werden um 4 erhöht (auf höchstens 25)."
  },
  {
    "id": "2024:pfad-des-berserkers-raserei",
    "slug": "pfad-des-berserkers-raserei",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Pfad des Berserkers",
    "name": "Raserei",
    "description": "Wenn du im Kampfrausch deinen Rücksichtslosen Angriff einsetzt, fügst du dem ersten Ziel, das du in deinem Zug mit einem stärkebasierten Angriff triffst, zusätzlichen Schaden zu. Ermittle den zusätzlichen Schaden, indem du mit einer Anzahl von W6 in Höhe deines Kampfrausch-Schadensbonus würfelst und ihre Summe hinzufügst. Der Schaden ist vom selben Typ wie jener der Waffe oder des waffenlosen Angriffs, die für den Angriff verwendet wurden."
  },
  {
    "id": "2024:pfad-des-berserkers-geistloser-kampfrausch",
    "slug": "pfad-des-berserkers-geistloser-kampfrausch",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "conditionImmunity",
              "condition": "charmed"
            },
            {
              "kind": "conditionImmunity",
              "condition": "frightened"
            }
          ]
        }
      ],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Pfad des Berserkers",
    "name": "Geistloser Kampfrausch",
    "description": "Im Kampfrausch bist du gegen die Zustände Bezaubert und Verängstigt immun. Wenn du zu Beginn des Kampfrauschs bezaubert oder verängstigt bist, endet der Zustand."
  },
  {
    "id": "2024:pfad-des-berserkers-vergeltung",
    "slug": "pfad-des-berserkers-vergeltung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 10,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Pfad des Berserkers",
    "name": "Vergeltung",
    "description": "Wenn du Schaden durch eine Kreatur erleidest, die sich im Abstand von bis zu 1,5 Metern von dir befindet, kannst du als Reaktion einen Nahkampfangriff gegen diese Kreatur ausführen und dazu eine Waffe oder einen waffenlosen Angriff verwenden."
  },
  {
    "id": "2024:pfad-des-berserkers-einschuechternde-praesenz",
    "slug": "pfad-des-berserkers-einschuechternde-praesenz",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "barbarian",
    "species": null,
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "kind": "subclassFeature",
    "origin": "Pfad des Berserkers",
    "name": "Einschüchternde Präsenz",
    "description": "Als Bonusaktion kannst du andere mit deiner bedrohlichen Präsenz und deiner Urmacht in Panik versetzen. In diesem Fall muss jede Kreatur deiner Wahl in einer Ausströmung von neun Metern, die von dir ausgeht, einen Weisheitsrettungswurf (SG 8 plus dein Stärkemodifikator plus dein Übungsbonus) ausführen. Misslingt der Wurf, so ist die Kreatur eine Minute lang verängstigt. Die verängstigte Kreatur wiederholt den Rettungswurf am Ende jedes ihrer Züge. Bei einem Erfolg endet der Effekt.\n\nWenn du dieses Merkmal verwendet hast, kannst du dies erst nach einer langen Rast erneut tun, sofern du nicht eine Anwendung deines Kampfrauschs zum Wiederherstellen verbrauchst (keine Aktion erforderlich)."
  },
  {
    "id": "2024:barde-bardische-inspiration",
    "slug": "barde-bardische-inspiration",
    "source": "srd521",
    "edition": "2024",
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
          "changes": [],
          "scaled": [
            {
              "change": {
                "kind": "d20Dice",
                "scope": {},
                "dice": "1W6"
              },
              "value": {
                "kind": "steps",
                "steps": [
                  [
                    1,
                    "1W6"
                  ],
                  [
                    5,
                    "1W8"
                  ],
                  [
                    10,
                    "1W10"
                  ],
                  [
                    15,
                    "1W12"
                  ]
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
      },
      "cost": {
        "pool": "bard.inspiration",
        "amount": 1
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barde",
    "name": "Bardische Inspiration",
    "description": "Du kannst andere durch Worte, Musik oder Tänze übernatürlich stark inspirieren. Diese Inspiration wird durch einen Bardische-Inspiration-Würfel (W6) repräsentiert.\n\n**Bardische Inspiration verwenden:** Du kannst als Bonusaktion eine andere Kreatur im Abstand von bis zu 18 Metern von dir inspirieren, die dich hören\n\n**Bardenmerkmale**\n\noder sehen kann. Diese Kreatur erhält einen deiner Bardische-Inspiration-Würfel. Eine Kreatur darf immer nur über einen Bardische-Inspiration-Würfel verfügen.\n\nEinmal innerhalb der nächsten Stunde gilt:\n\nWenn die Kreatur bei einer W20-Prüfung scheitert, kann sie mit dem Bardische-Inspiration-Würfel würfeln, das Ergebnis der Prüfung hinzufügen und so aus dem Misserfolg möglicherweise einen Erfolg machen. Ein Bardische-Inspiration-Würfel wird verbraucht, wenn mit ihm gewürfelt wird.\n\n**Anzahl der Anwendungen:** Die Anzahl der möglichen Anwendungen deines Bardische-Inspiration-Würfels entspricht deinem Charismamodifikator (mindestens einmal). Du erhältst alle verbrauchten Anwendungen nach einer langen Rast zurück.\n\n**Auf höheren Stufen:** Dein Bardische-Inspiration-Würfel verändert sich, wenn du bestimmte Bardenstufen erreichst, wie in der Spalte „Bardenwürfel“ der Tabelle „Bardenmerkmale“ dargestellt.\n\nDer Würfel wird auf der 5. Stufe zu W8, auf der 10. Stufe zu W10 und auf der 15. Stufe zu W12."
  },
  {
    "id": "2024:barde-zauberwirken",
    "slug": "barde-zauberwirken",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barde",
    "name": "Zauberwirken",
    "description": "Du hast gelernt, durch deine bardischen Künste Zauber zu wirken. Die Regeln zum Zauberwirken findest du unter „Zauber“. Folgende Informationen erklären, wie du diese Regeln mit den Bardenzaubern verwendest, die in der Zauberliste des Barden weiter hinten in dieser Klassenbeschreibung aufgeführt sind.\n\n**Zaubertricks:** Du beherrschst zwei Zaubertricks deiner Wahl aus der Zauberliste des Barden.\n\nGehässiger Spott und Tanzende Lichter werden empfohlen.\n\nWann immer du eine Bardenstufe erhältst, kannst du einen deiner Zaubertricks mit einem anderen Zaubertrick deiner Wahl aus der Zauberliste des Barden ersetzen.\n\nWenn du die 4. und 10. Bardenstufe erreichst, erlernst du einen weiteren Zaubertrick deiner Wahl aus der Zauberliste des Barden, wie in der Spalte „Zaubertricks“ der Tabelle „Bardenmerkmale“ dargestellt.\n\n**Zauberplätze:** Die Tabelle „Bardenmerkmale“ zeigt, wie viele Zauberplätze dir zum Wirken deiner Zauber ab dem 1. Grad zur Verfügung stehen.\n\nDu erhältst alle verbrauchten Zauberplätze nach einer langen Rast zurück.\n\n**Vorbereitete Zauber ab dem 1. Grad:** Du bereitest die Liste der Zauber ab dem 1. Grad vor, die dir mit diesem Merkmal zur Verfügung stehen. Wähle zu Beginn vier Zauber des 1. Grades aus der Zauberliste des Barden aus. Dissonantes Flüstern, Heilendes Wort, Person bezaubern und Sprühende Farben werden empfohlen.\n\nDie Anzahl der Zauber auf deiner Liste erhöht sich, wenn du weitere Bardenstufen erhältst, wie in der Spalte „Vorbereitete Zauber“ der Tabelle „Bardenmerkmale“ dargestellt. Wann immer sich diese Anzahl erhöht, wählst du zusätzliche Zauber aus der Zauberliste des Barden aus, bis die Anzahl von Zaubern auf deiner Liste der Anzahl entspricht, die in der Tabelle aufgeführt ist. Der Grad der ausgewählten Zauber muss dem der verfügbaren Zauberplätze entsprechen. Beispiel: Wenn du ein Barde der 3. Stufe bist, kann deine Liste vorbereiteter Zauber sechs Zauber des 1. und 2.\n\nGrades in beliebiger Kombination enthalten.\n\nWenn ein anderes Bardenmerkmal dir Zauber gibt, die du stets vorbereitet hast, zählen diese Zauber nicht bei der Anzahl von Zaubern, die du mit diesem Merkmal vorbereiten kannst. Ansonsten zählen diese Zauber jedoch als Bardenzauber für dich.\n\n**Deine vorbereiteten Zauber ändern:** Wann immer du eine Bardenstufe erhältst, kannst du einen der Zauber auf deiner Liste mit einem anderen Bardenzauber ersetzen, für den du Zauberplätze hast.\n\n**Attribut zum Zauberwirken:** Dein Attribut zum Wirken der Bardenzauber ist Charisma.\n\n**Zauberfokus:** Du kannst ein Musikinstrument als Zauberfokus für deine Bardenzauber verwenden."
  },
  {
    "id": "2024:barde-alleskoenner",
    "slug": "barde-alleskoenner",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "halfProficiency",
          "scope": {
            "test": "abilityCheck"
          },
          "rounding": "down"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barde",
    "name": "Alleskönner",
    "description": "Du kannst die Hälfte deines Übungsbonus (abgerundet) jedem Attributswurf hinzufügen, der eine Fertigkeit verwendet, in der du nicht geübt bist, und der folglich sonst nicht deinen Übungsbonus nutzen würde.\n\nBeispiel: Wenn du einen Stärkewurf (Athletik) ausführst und in Athletik nicht geübt bist, kannst du dem Ergebnis die Hälfte deines Übungsbonus hinzufügen."
  },
  {
    "id": "2024:barde-expertise",
    "slug": "barde-expertise",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "expertise"
      },
      "count": {
        "kind": "steps",
        "steps": [
          [
            2,
            2
          ],
          [
            9,
            4
          ]
        ]
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barde",
    "name": "Expertise",
    "description": "Du erhältst Expertise (siehe „Regelglossar“) in zwei Fertigkeiten deiner Wahl, in denen du geübt bist. Auftreten und Überzeugen werden empfohlen, wenn du in ihnen geübt bist.\n\nAuf der 9. Stufe erhältst du Expertise in zwei weiteren Fertigkeiten deiner Wahl, in denen du geübt bist."
  },
  {
    "id": "2024:barde-barden-unterklasse",
    "slug": "barde-barden-unterklasse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barde",
    "name": "Barden-Unterklasse",
    "description": "Du erhältst eine Barden-Unterklasse deiner Wahl. Die Unterklasse Schule des Wissens wird nach der Beschreibung dieser Klasse erläutert. Unterklassen sind Spezialisierungen, die dir auf bestimmten Bardenstufen Merkmale gewähren. Du erhältst für den Rest deiner Laufbahn alle Merkmale deiner Unterklasse, die zu deiner aktuellen Bardenstufe oder den niedrigeren Stufen gehören."
  },
  {
    "id": "2024:barde-attributswerterhoehung",
    "slug": "barde-attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barde",
    "name": "Attributswerterhöhung",
    "description": "Du erhältst das Talent Attributswerterhöhung (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Du erhältst dieses Merkmal auf der 8., 12. und 16. Bardenstufe erneut."
  },
  {
    "id": "2024:barde-quelle-der-inspiration",
    "slug": "barde-quelle-der-inspiration",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barde",
    "name": "Quelle der Inspiration",
    "description": "Du erhältst alle verbrauchten Anwendungen der Bardischen Inspiration nach einer kurzen oder langen Rast zurück.\n\nAußerdem kannst du einen Zauberplatz verbrauchen (keine Aktion erforderlich), um eine verbrauchte Anwendung von Bardische Inspiration zurückzuerhalten."
  },
  {
    "id": "2024:barde-bannlied",
    "slug": "barde-bannlied",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barde",
    "name": "Bannlied",
    "description": "Du kannst Musiknoten oder Worte der Macht verwenden, um Effekte zu unterbrechen, die den Verstand beeinflussen. Wenn du oder eine Kreatur im Abstand von bis zu neun Metern von dir bei einem Rettungswurf gegen einen Effekt scheitert, der die Zustände Bezaubert oder Verängstigt bewirkt, kannst du eine Reaktion ausführen, um den Rettungswurf erneut auszuführen.\n\nBei diesem neuen Rettungswurf bist du im Vorteil."
  },
  {
    "id": "2024:barde-magische-geheimnisse",
    "slug": "barde-magische-geheimnisse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 10,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barde",
    "name": "Magische Geheimnisse",
    "description": "Du hast die Geheimnisse verschiedener magischer Traditionen erfahren. Wann immer du eine Bardenstufe (einschließlich dieser Stufe) erreichst und sich die Anzahl vorbereiteter Zauber in der Tabelle „Bardenmerkmale“ erhöht, kannst du beliebige deiner vorbereiteten Zauber von den Zauberlisten des Barden, des Druiden, des Klerikers und des Magiers auswählen. Die ausgewählten Zauber zählen bei dir als Bardenzauber (die Zauberlisten findest du in den Abschnitten der Klassen).\n\nWann immer du außerdem einen für diese Klasse vorbereiteten Zauber ersetzt, kannst du ihn mit einem Zauber von diesen Listen ersetzen."
  },
  {
    "id": "2024:barde-ueberlegene-inspiration",
    "slug": "barde-ueberlegene-inspiration",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 18,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barde",
    "name": "Überlegene Inspiration",
    "description": "Wenn du die Initiative auswürfelst, erhältst du verbrauchte Anwendungen Bardischer Inspiration zurück, bis du zwei Anwendungen hast (sofern du weniger als zwei hast)."
  },
  {
    "id": "2024:barde-epische-gabe",
    "slug": "barde-epische-gabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 19,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barde",
    "name": "Epische Gabe",
    "description": "Du erhältst ein Epische-Gabe-Talent (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Gabe der Zaubererinnerung wird empfohlen."
  },
  {
    "id": "2024:barde-worte-der-schoepfung",
    "slug": "barde-worte-der-schoepfung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 20,
            "names": [
              "Wort der Macht: Heilung",
              "Wort der Macht: Tod"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Barde",
    "name": "Worte der Schöpfung",
    "description": "Du hast zwei der Worte der Schöpfung gemeistert: die Worte von Leben und Tod. Daher hast du die Zauber Wort der Macht: Heilung und Wort der Macht: Tod stets vorbereitet. Wenn du einen der Zauber wirkst, kannst du damit auf eine zweite Kreatur zielen, wenn diese sich im Abstand von bis zu drei Metern vom ersten Ziel befindet."
  },
  {
    "id": "2024:schule-des-wissens-schneidende-worte",
    "slug": "schule-des-wissens-schneidende-worte",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Schule des Wissens",
    "name": "Schneidende Worte",
    "description": "Du lernst, mit Verstand und Schlagfertigkeit für übernatürliche Ablenkung und Verwirrung zu sorgen oder auf anderen Wegen Einfluss und Selbstsicherheit anderer zu schwächen. Wenn eine Kreatur im Abstand von bis zu 18 Metern von dir, die du sehen kannst, einen Schadenswurf ausführt oder einen Attributs- oder Angriffswurf besteht, kannst du eine Reaktion ausführen, um eine Anwendung deiner Bardischen Inspiration zu verbrauchen. Würfle mit deinem Bardische-Inspiration-Würfel und ziehe das Ergebnis von dem der Kreatur ab, um Schaden zu verringern oder den Erfolg möglicherweise in einen Misserfolg zu verwandeln."
  },
  {
    "id": "2024:schule-des-wissens-zusaetzliches-wissen",
    "slug": "schule-des-wissens-zusaetzliches-wissen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "skills",
        "from": null
      },
      "count": {
        "kind": "fixed",
        "count": 3
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Schule des Wissens",
    "name": "Zusätzliches Wissen",
    "description": "Du erhältst Übung im Umgang mit drei Fertigkeiten deiner Wahl."
  },
  {
    "id": "2024:schule-des-wissens-magische-entdeckungen",
    "slug": "schule-des-wissens-magische-entdeckungen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Schule des Wissens",
    "name": "Magische Entdeckungen",
    "description": "Du erlernst zwei Zauber deiner Wahl. Diese Zauber dürfen aus der Zauberliste des Druiden, des Klerikers und des Magiers oder einer Kombination daraus stammen (die Zauberlisten findest du in den Abschnitten der Klassen). Die ausgewählten Zauber müssen Zaubertricks oder Zauber sein, für die du Zauberplätze hast, wie in der Tabelle „Bardenmerkmale“ dargestellt.\n\nDu hast die ausgewählten Zauber stets vorbereitet. Wann immer du eine Bardenstufe erhältst, kannst du einen der Zauber mit einem anderen Zauber ersetzen, der diese Voraussetzungen erfüllt."
  },
  {
    "id": "2024:schule-des-wissens-grenzenlose-begabung",
    "slug": "schule-des-wissens-grenzenlose-begabung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "bard",
    "species": null,
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Schule des Wissens",
    "name": "Grenzenlose Begabung",
    "description": "Wenn du bei einem Attributs- oder Angriffswurf scheiterst, kannst du eine Anwendung von Bardische Inspiration verbrauchen, mit dem Bardische-Inspiration-Würfel würfeln, das Ergebnis dem W20 hinzufügen und so aus dem Misserfolg möglicherweise einen Erfolg machen. Misslingt der Wurf, so wird die Bardische Inspiration nicht verbraucht."
  },
  {
    "id": "2024:kleriker-zauberwirken",
    "slug": "kleriker-zauberwirken",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kleriker",
    "name": "Zauberwirken",
    "description": "Du hast gelernt, durch Gebete und Meditation Zauber zu wirken. Die Regeln zum Zauberwirken findest du unter „Zauber“. Folgende Informationen erklären, wie du diese Regeln mit den Klerikerzaubern verwendest, die in der Zauberliste des Klerikers weiter hinten in dieser Klassenbeschreibung aufgeführt sind.\n\n**Zaubertricks:** Du beherrschst drei Zaubertricks deiner Wahl aus der Zauberliste des Klerikers.\n\nGöttliche Führung, Heilige Flamme und Thaumaturgie werden empfohlen.\n\nWann immer du eine Klerikerstufe erhältst, kannst du einen deiner Zaubertricks mit einem anderen Zaubertrick deiner Wahl aus der Zauberliste des Klerikers ersetzen.\n\nWenn du die 4. und 10. Klerikerstufe erreichst, erlernst du einen weiteren Zaubertrick deiner Wahl aus der Zauberliste des Klerikers, wie in der Spalte „Zaubertricks“ der Tabelle „Klerikermerkmale“ dargestellt.\n\n**Zauberplätze:** Die Tabelle „Klerikermerkmale“ zeigt, wie viele Zauberplätze dir zum Wirken deiner Zauber ab dem 1. Grad zur Verfügung stehen.\n\nDu erhältst alle verbrauchten Zauberplätze nach einer langen Rast zurück.\n\n**Vorbereitete Zauber ab dem 1. Grad:** Du bereitest die Liste der Zauber ab dem 1. Grad vor, die dir mit diesem Merkmal zur Verfügung stehen. Wähle zu Beginn vier Zauber des 1. Grades aus der Zauberliste des Klerikers aus. Lenkendes Geschoss, Schild des Glaubens, Segnen und Wunden heilen werden empfohlen.\n\nDie Anzahl der Zauber auf deiner Liste erhöht sich, wenn du weitere Klerikerstufen erhältst, wie in der Spalte „Vorbereitete Zauber“ der Tabelle „Klerikermerkmale“ dargestellt. Wann immer sich diese Anzahl erhöht, wählst du zusätzliche Zauber aus der Zauberliste des Klerikers aus, bis die Anzahl von Zaubern auf deiner Liste der Anzahl entspricht, die in der Tabelle aufgeführt ist. Der Grad der ausgewählten Zauber muss dem der verfügbaren Zauberplätze entsprechen. Beispiel: Wenn du ein Kleriker der 3. Stufe bist, kann deine Liste vorbereiteter Zauber sechs Zauber des 1. und 2. Grades in beliebiger Kombination enthalten.\n\nWenn ein anderes Klerikermerkmal dir Zauber gibt, die du stets vorbereitet hast, zählen diese Zauber nicht bei der Anzahl von Zaubern, die du mit diesem Merkmal vorbereiten kannst. Ansonsten zählen diese Zauber jedoch als Klerikerzauber für dich.\n\n**Deine vorbereiteten Zauber ändern:** Wann immer du eine lange Rast beendest, kannst du deine Liste vorbereiteter Zauber ändern und beliebige Zauber von der Liste mit anderen Klerikerzaubern ersetzen, für die du Zauberplätze hast.\n\n**Attribut zum Zauberwirken:** Dein Attribut zum Wirken der Klerikerzauber ist Weisheit.\n\n**Zauberfokus:** Du kannst ein heiliges Symbol als Zauberfokus für deine Klerikerzauber verwenden."
  },
  {
    "id": "2024:kleriker-goettliche-ordnung",
    "slug": "kleriker-goettliche-ordnung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Göttliche Ordnung",
        "names": null
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kleriker",
    "name": "Göttliche Ordnung",
    "description": "Du hast dich nach deiner Wahl einer der folgenden heiligen Rollen verschrieben.\n\n**Beschützer:** Du wurdest für den Kampf ausgebildet, daher hast du Übung im Umgang mit Kriegswaffen und Vertrautheit mit schwerer Rüstung.\n\n**Thaumaturg:** Du kennst einen zusätzlichen Zaubertrick aus der Zauberliste des Klerikers.\n\nAußerdem gibt dir deine mystische Verbindung mit dem Göttlichen einen Bonus auf deine Intelligenzwürfe (Arkane Kunde oder Religion). Dieser Bonus entspricht deinem Weisheitsmodifikator (mindestens +1)."
  },
  {
    "id": "2024:kleriker-goettliche-macht-fokussieren",
    "slug": "kleriker-goettliche-macht-fokussieren",
    "source": "srd521",
    "edition": "2024",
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
            "diceByLevel": [
              [
                1,
                "1W8"
              ],
              [
                7,
                "2W8"
              ],
              [
                13,
                "3W8"
              ],
              [
                18,
                "4W8"
              ]
            ],
            "ability": "wisdom"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      },
      "cost": {
        "pool": "cleric.channelDivinity",
        "amount": 1
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kleriker",
    "name": "Göttliche Macht fokussieren",
    "description": "Du kannst göttliche Energie direkt von den Äußeren Ebenen kanalisieren, um magische Effekte zu wirken. Du beginnst mit zwei solchen Effekten: Göttlicher Funke und Untote vertreiben (beide unten beschrieben). Wann immer du Göttliche Macht fokussieren dieser Klasse einsetzt, wählst du aus, welchen Effekt von Göttliche Macht fokussieren dieser Klasse du bewirkst. Auf höheren Klerikerstufen erhältst du zusätzliche Optionen für Effekte.\n\nDu kannst Göttliche Macht fokussieren dieser Klasse zweimal anwenden. Wenn du eine kurze Rast beendest, erhältst du eine verbrauchte Anwendung zurück. Du erhältst alle verbrauchten Anwendungen nach einer langen Rast zurück. Wenn du bestimmte Klerikerstufen erreichst, erhältst du zusätzliche Anwendungen, wie in der Spalte „Göttliche Macht fokussieren“ der Tabelle „Klerikermerkmale“ dargestellt.\n\nWenn ein Effekt von Göttliche Macht fokussieren einen Rettungswurf erfordert, entspricht der SG dem Zauberrettungswurf-SG des Merkmals Zauberwirken dieser Klasse.\n\n**Göttlicher Funke:** Als magische Aktion richtest du dein heiliges Symbol auf eine andere Kreatur im Abstand von bis zu neun Metern von dir, die du sehen kannst, und fokussierst göttliche Energie auf sie. Würfle mit 1W8 und füge deinen Weisheitsmodifikator hinzu. Nach deiner Wahl stellt die Kreatur entweder Trefferpunkte in Höhe des Gesamtergebnisses wieder her, oder sie ist zu einem Konstitutionsrettungswurf gezwungen. Misslingt der Wurf, so erleidet die Kreatur gleißenden oder nekrotischen Schaden (nach deiner Wahl) in Höhe des Gesamtergebnisses. Bei einem erfolgreichen Rettungswurf erleidet die Kreatur halb so viel Schaden (abgerundet).\n\nDu würfelst mit jeweils einem zusätzlichen W8, wenn du die 7. (2W8), die 13. (3W8) und die 18.\n\n(4W8) Klerikerstufe erreicht hast.\n\n**Untote vertreiben:** Als magische Aktion präsentierst du dein heiliges Symbol und rügst untote Kreaturen. Jeder Untote deiner Wahl im Abstand von bis zu neun Metern von dir muss einen Weisheitsrettungswurf ausführen. Misslingt der Wurf, so ist die Kreatur eine Minute lang verängstigt und kampfunfähig. Während dieser Dauer versucht sie in ihren Zügen, sich so weit wie möglich von dir zu entfernen. Dieser Effekt endet vorzeitig, wenn die Kreatur Schaden erleidet, wenn du kampfunfähig wirst oder wenn du stirbst."
  },
  {
    "id": "2024:kleriker-kleriker-unterklasse",
    "slug": "kleriker-kleriker-unterklasse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kleriker",
    "name": "Kleriker-Unterklasse",
    "description": "Du erhältst eine Kleriker-Unterklasse deiner Wahl. Die Unterklasse Domäne des Lebens wird nach der Beschreibung dieser Klasse erläutert. Unterklassen sind Spezialisierungen, die dir auf bestimmten Klerikerstufen Merkmale gewähren. Du erhältst für den Rest deiner Laufbahn alle Merkmale deiner Unterklasse, die zu deiner aktuellen Klerikerstufe oder den niedrigeren Stufen gehören."
  },
  {
    "id": "2024:kleriker-attributswerterhoehung",
    "slug": "kleriker-attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kleriker",
    "name": "Attributswerterhöhung",
    "description": "Du erhältst das Talent Attributswerterhöhung (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Du erhältst dieses Merkmal auf der 8., 12. und 16. Klerikerstufe erneut."
  },
  {
    "id": "2024:kleriker-untote-versengen",
    "slug": "kleriker-untote-versengen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kleriker",
    "name": "Untote versengen",
    "description": "Wann immer du Untote vertreiben einsetzt, kannst du mit einer Anzahl von W8 in Höhe deines Weisheitsmodifikators (mindestens 1W8) würfeln. Jeder Untote, dessen Rettungswurf gegen diesen Einsatz von Untote vertreiben misslingt, erleidet gleißenden Schaden in Höhe des Gesamtergebnisses. Dieser Schaden beendet nicht den Effekt von Untote vertreiben."
  },
  {
    "id": "2024:kleriker-gesegnete-schlaege",
    "slug": "kleriker-gesegnete-schlaege",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kleriker",
    "name": "Gesegnete Schläge",
    "description": "Göttliche Macht erfüllt dich im Kampf. Du erhältst eine der folgenden Optionen nach deiner Wahl (wenn du eine der Optionen von einer Kleriker-Unterklasse aus einem älteren Buch erhältst, verwende nur die Option, die du für dieses Merkmal auswählst).\n\n**Göttlicher Schlag:** Einmal in jedem deiner Züge kannst du, wenn du eine Kreatur bei einem Angriffswurf mit einer Waffe triffst, dem Ziel zusätzlich 1W8 gleißenden oder nekrotischen Schaden (nach deiner Wahl) zufügen.\n\n**Verstärkte Zaubertricks:** Füge dem Schaden, den du mit Klerikerzaubertricks bewirkst, deinen Weisheitsmodifikator hinzu."
  },
  {
    "id": "2024:kleriker-goettliche-intervention",
    "slug": "kleriker-goettliche-intervention",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 10,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kleriker",
    "name": "Göttliche Intervention",
    "description": "Du kannst deine Gottheit oder dein Pantheon anrufen, damit sie beziehungsweise es in deinem Sinne eingreift. Wähle als magische Aktion einen beliebigen Klerikerzauber des höchstens 5. Grades aus, den zu wirken keine Reaktion erfordert.\n\nAls Teil derselben Aktion wirkst du diesen Zauber, ohne einen Zauberplatz zu verbrauchen oder Materialkomponenten zu benötigen. Du kannst dieses Merkmal erst nach einer langen Rast erneut verwenden."
  },
  {
    "id": "2024:kleriker-verbesserte-gesegnete-schlaege",
    "slug": "kleriker-verbesserte-gesegnete-schlaege",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kleriker",
    "name": "Verbesserte Gesegnete Schläge",
    "description": "Die Option, die du für Gesegnete Schläge ausgewählt hast, wird mächtiger.\n\n**Göttlicher Schlag:** Der zusätzliche Schaden deines Göttlichen Schlags ist auf 2W8 erhöht.\n\n**Verstärkte Zaubertricks:** Wenn du einen Klerikerzaubertrick wirkst und einer Kreatur damit Schaden zufügst, kannst du dir selbst oder einer anderen Kreatur im Abstand von bis zu 18 Metern von dir Lebenskraft geben, die eine Anzahl von temporären Trefferpunkten in doppelter Höhe deines Weisheitsmodifikators gewährt."
  },
  {
    "id": "2024:kleriker-epische-gabe",
    "slug": "kleriker-epische-gabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 19,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kleriker",
    "name": "Epische Gabe",
    "description": "Du erhältst ein Epische-Gabe-Talent (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Gabe des Schicksals wird empfohlen."
  },
  {
    "id": "2024:kleriker-maechtige-goettliche-intervention",
    "slug": "kleriker-maechtige-goettliche-intervention",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kleriker",
    "name": "Mächtige Göttliche Intervention",
    "description": "Du kannst um noch mächtigere göttliche Intervention bitten. Wenn du dein Merkmal Göttliche Intervention einsetzt, kannst du den Zauber Wunsch auswählen. In diesem Fall kannst du Göttliche Intervention erst nach 2W4 langen Rasten erneut einsetzen."
  },
  {
    "id": "2024:domaene-des-lebens-domaenenzauber-des-lebens",
    "slug": "domaene-des-lebens-domaenenzauber-des-lebens",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 3,
            "names": [
              "Beistand",
              "Schwache Genesung",
              "Segnen",
              "Wunden heilen"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Massen-Heilendes Wort",
              "Wiederbeleben"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Aura des Lebens",
              "Todesschutz"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Massen-Wunden heilen",
              "Vollständige Genesung"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Domäne des Lebens",
    "name": "Domänenzauber des Lebens",
    "description": "Deine Verbindung mit dieser göttlichen Domäne sorgt dafür, dass du bestimmte Zauber stets bereithalten kannst. Wenn du eine Klerikerstufe erreichst, die in der Tabelle „Domänenzauber des Lebens“ aufgeführt ist, hast du die aufgeführten Zauber fortan stets vorbereitet.\n\n**Domänenzauber des Lebens**\n\n|  | Klerikerstufe Vorbereitete Zauber |\n| --- | --- |\n| 3 | Beistand, Schwache Genesung, Segnen, Wunden heilen |\n| 5 | Massen-Heilendes Wort, Wiederbeleben |\n| 7 | Aura des Lebens, Todesschutz |\n| 9 | Massen-Wunden heilen, Vollständige Genesung |"
  },
  {
    "id": "2024:domaene-des-lebens-juenger-des-lebens",
    "slug": "domaene-des-lebens-juenger-des-lebens",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "healingBonus",
          "bonus": {
            "base": 2,
            "perSpellLevel": 1,
            "slotOnly": true
          }
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Domäne des Lebens",
    "name": "Jünger des Lebens",
    "description": "Wenn ein Zauber, den du mit einem Zauberplatz wirkst, Trefferpunkte bei einer Kreatur wiederherstellt, erhält diese Kreatur in dem Zug, in dem du den Zauber wirkst, zusätzliche Trefferpunkte zurück. Die zusätzlichen Trefferpunkte betragen 2 plus Zauberplatzgrad."
  },
  {
    "id": "2024:domaene-des-lebens-leben-erhalten",
    "slug": "domaene-des-lebens-leben-erhalten",
    "source": "srd521",
    "edition": "2024",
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
            "total": 0,
            "perLevel": 5
          },
          "upToHalf": true
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      },
      "cost": {
        "pool": "cleric.channelDivinity",
        "amount": 1
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Domäne des Lebens",
    "name": "Leben erhalten",
    "description": "Als magische Aktion zeigst du dein heiliges Symbol und verbrauchst eine Anwendung von Göttliche Macht fokussieren, um heilende Energie zu beschwören, mit der sich eine Anzahl von Trefferpunkten in Höhe des Fünffachen deiner Klerikerstufe wiederherstellen lässt. Wähle Kreaturen im Abstand von bis zu neun Metern von dir aus, die blutig sind (auch du selbst kannst ein Ziel sein), und teile diese Trefferpunkte unter ihnen auf. Dieses Merkmal kann keine Trefferpunkte über die Hälfte des Trefferpunktemaximums hinaus wiederherstellen."
  },
  {
    "id": "2024:domaene-des-lebens-gesegneter-heiler",
    "slug": "domaene-des-lebens-gesegneter-heiler",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Domäne des Lebens",
    "name": "Gesegneter Heiler",
    "description": "Die Heilzauber, die du auf andere wirkst, wirken auch auf dich. Sofort, nachdem du einen Zauber mit einem Zauberplatz gewirkt hast, der Trefferpunkte bei mindestens einer Kreatur außer dir selbst wiederherstellt, erhältst du Trefferpunkte in Höhe von 2 plus Zauberplatzgrad zurück."
  },
  {
    "id": "2024:domaene-des-lebens-hoechste-heilung",
    "slug": "domaene-des-lebens-hoechste-heilung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 17,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "maximumHealing"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Domäne des Lebens",
    "name": "Höchste Heilung",
    "description": "Wenn du normalerweise mit mindestens einen Würfel würfeln würdest, um mit einem Zauber oder Göttliche Macht fokussieren Trefferpunkte einer Kreatur wiederherzustellen, so verwendest du stattdessen die höchstmöglichen Ergebnisse der Würfel. Anstatt beispielsweise mit einem Zauber 2W6 Trefferpunkte bei einer Kreatur wiederherzustellen, stellst du 12 Trefferpunkte wieder her."
  },
  {
    "id": "2024:druide-zauberwirken",
    "slug": "druide-zauberwirken",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Druide",
    "name": "Zauberwirken",
    "description": "Du hast gelernt, Zauber zu wirken, indem du die mystischen Kräfte der Natur studiert hast.\n\nDie Regeln zum Zauberwirken findest du unter „Zauber“. Folgende Informationen erklären, wie du diese Regeln mit den Druidenzaubern verwendest, die in der Zauberliste des Druiden weiter hinten in dieser Klassenbeschreibung aufgeführt sind.\n\n**Zaubertricks:** Du beherrschst zwei Zaubertricks deiner Wahl aus der Zauberliste des Druiden. Druidenkunst und Flammen erzeugen werden empfohlen.\n\nWann immer du eine Druidenstufe erhältst, kannst du einen deiner Zaubertricks mit einem anderen Zaubertrick deiner Wahl aus der Zauberliste des Druiden ersetzen.\n\nWenn du die 4. und 10. Druidenstufe erreichst, erlernst du einen weiteren Zaubertrick deiner Wahl aus der Zauberliste des Druiden, wie in der Spalte „Zaubertricks“ der Tabelle „Druidenmerkmale“ dargestellt.\n\n**Zauberplätze:** Die Tabelle „Druidenmerkmale“ zeigt, wie viele Zauberplätze dir zum Wirken deiner Zauber ab dem 1. Grad zur Verfügung stehen.\n\nDu erhältst alle verbrauchten Zauberplätze nach einer langen Rast zurück.\n\n**Vorbereitete Zauber ab dem 1. Grad:**\n\nDu bereitest die Liste der Zauber ab dem 1. Grad vor, die dir mit diesem Merkmal zur Verfügung stehen. Wähle zu Beginn vier Zauber des 1. Grades aus der Zauberliste des Druiden aus. Donnerwoge, Feenfeuer, Tierfreundschaft und Wunden heilen werden empfohlen.\n\nDie Anzahl der Zauber auf deiner Liste erhöht sich, wenn du weitere Druidenstufen erhältst, wie in der Spalte „Vorbereitete Zauber“ der Tabelle „Druidenmerkmale“ dargestellt. Wann immer sich diese Anzahl erhöht, wählst du zusätzliche Zauber aus der Zauberliste des Druiden aus, bis die Anzahl von Zaubern auf deiner Liste der Anzahl entspricht, die in der Tabelle aufgeführt ist. Der Grad der ausgewählten Zauber muss dem der verfügbaren Zauberplätze entsprechen. Beispiel: Wenn du ein Druide der 3. Stufe bist, kann deine Liste vorbereiteter Zauber sechs Zauber des 1. und 2.\n\nGrades in beliebiger Kombination enthalten.\n\nWenn ein anderes Druidenmerkmal dir Zauber gibt, die du stets vorbereitet hast, zählen diese Zauber nicht bei der Anzahl von Zaubern, die du mit diesem Merkmal vorbereiten kannst. Ansonsten zählen diese Zauber jedoch als Druidenzauber für dich.\n\n**Deine vorbereiteten Zauber ändern:** Wann immer du eine lange Rast beendest, kannst du deine Liste vorbereiteter Zauber ändern und beliebige Zauber von der Liste mit anderen Druidenzaubern ersetzen, für die du Zauberplätze hast.\n\n**Attribut zum Zauberwirken:** Dein Attribut zum Wirken der Druidenzauber ist Weisheit.\n\n**Zauberfokus:** Du kannst einen Druidischen Fokus als Zauberfokus für deine Druidenzauber verwenden."
  },
  {
    "id": "2024:druide-druidisch",
    "slug": "druide-druidisch",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 1,
            "names": [
              "Mit Tieren sprechen"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Druide",
    "name": "Druidisch",
    "description": "Du beherrschst Druidisch, die Geheimsprache der Druiden. Beim Erlernen dieser uralten Sprache hast du auch die Magie erlangt, mit Tieren zu kommunizieren. Daher hast du den Zauber Mit Tieren sprechen stets vorbereitet.\n\nDu kannst Druidisch verwenden, um verborgene Botschaften zu hinterlassen. Jeder, der dieser Sprache mächtig ist, findet eine solche Botschaft automatisch. Andere erkennen sie nur, wenn sie einen SG-15-Intelligenzwurf (Nachforschungen) bestehen, und können den Inhalt nicht ohne magische Hilfe entschlüsseln."
  },
  {
    "id": "2024:druide-urtuemliche-ordnung",
    "slug": "druide-urtuemliche-ordnung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Urtümliche Ordnung",
        "names": null
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Druide",
    "name": "Urtümliche Ordnung",
    "description": "Du hast dich nach deiner Wahl einer der folgenden heiligen Rollen verschrieben.\n\n**Magier:** Du kennst einen zusätzlichen Zaubertrick aus der Zauberliste des Druiden. Außerdem gibt dir deine mystische Verbindung mit der Natur einen Bonus auf deine Intelligenzwürfe (Arkane Kunde oder Naturkunde). Dieser Bonus entspricht deinem Weisheitsmodifikator (mindestens +1).\n\n**Wächter:** Du wurdest für den Kampf ausgebildet, daher hast du Übung im Umgang mit Kriegswaffen und Vertrautheit mit mittelschwerer Rüstung."
  },
  {
    "id": "2024:druide-tiergestalt",
    "slug": "druide-tiergestalt",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Druide",
    "name": "Tiergestalt",
    "description": "Die Mächte der Natur erlauben dir, die Gestalt eines Tieres anzunehmen. Als Bonusaktion nimmst du eine Tiergestalt an, die du für dieses Merkmal erlernt hast (siehe „Bekannte Gestalten“ unten).\n\nDu bleibst für eine Anzahl von Stunden in Höhe der Hälfte deiner Druidenstufe in dieser Gestalt, oder bis du Tiergestalt erneut wirkst, kampfunfähig wirst oder stirbst. Du kannst die Gestalt auch als Bonusaktion vorzeitig aufgeben.\n\n**Anzahl der Anwendungen:** Du kannst Tiergestalt zweimal einsetzen. Nach einer kurzen Rast erhältst du eine verbrauchte Anwendung zurück. Nach einer langen Rast erhältst du alle verbrauchten Anwendungen zurück.\n\nDu erhältst zusätzliche Anwendungen, wenn du bestimmte Druidenstufen erreichst, wie in der Spalte „Tiergestalt“ der Tabelle „Druidenmerkmale“ dargestellt.\n\n**Bekannte Gestalten:** Du kennst vier Tiergestalten für dieses Merkmal, ausgewählt aus Tieren, die höchstens einen Herausforderungsgrad von 1/4 und keine Flugbewegungsrate haben (Optionen siehe Wertekästen unter „Tiere“ unter „Monster“). Ratte, Reitpferd, Spinne und Wolf werden empfohlen.\n\nWann immer du eine lange Rast beendest, kannst du eine deiner bekannten Gestalten durch eine andere Gestalt ersetzen, welche die Bedingungen erfüllt. Wenn du bestimmte Druidenstufen erreichst, werden die Anzahl deiner bekannten Gestalten sowie der maximale Herausforderungsgrad dieser Gestalten erhöht, wie in der Tabelle „Tiergestalten“ dargestellt. Außerdem kannst du ab 8. Stufe Gestalten mit Flugbewegungsrate annehmen.\n\nBeim Auswählen deiner bekannten Gestalten kannst du in anderen Quellen nach Tieren suchen, die in Frage kommen, wenn der Spielleiter dir dies gestattet.\n\n**Tiergestalten**\n\n| Druidenstufe | Bekannte Gestalten | Max. HG | Flugbewegungsrate |\n| --- | --- | --- | --- |\n| 2 | 4 | 1/4 | Nein |\n| 4 | 6 | 1/2 | Nein |\n| 8 | 8 | 1 | Ja |\n\n**Regeln bei verwandelter Gestalt:** In verwandelter Gestalt behältst du deine Persönlichkeit, deine Erinnerungen und deine Sprechfähigkeit bei, und es gelten folgende Regeln:\n\n**Temporäre Trefferpunkte:** Wenn du Tiergestalt annimmst, erhältst du eine Anzahl von temporären Trefferpunkten in Höhe deiner Druidenstufe.\n\n**Spielwerte:** Deine Spielwerte werden durch den Wertekasten des Tieres ersetzt, aber du behältst deinen Kreaturentyp, deine Trefferpunkte, deine Trefferpunktewürfel, deine Werte für Intelligenz, Weisheit und Charisma, deine Klassenmerkmale, deine Sprachen und deine Talente bei. Außerdem behältst du Übung in Fertigkeiten und Rettungswürfen bei und wendest deinen entsprechenden Übungsbonus an. Übung der Kreatur kommen noch dazu. Wenn ein Fertigkeits- oder Rettungswurfmodifikator im Wertekasten des Tieres höher als deiner ist, verwendest du den im Wertekasten.\n\n**Kein Zauberwirken:** Du kannst keine Zauber wirken, aber der Gestaltwandel unterbricht nicht deine Konzentration oder beeinträchtigt auf andere Weise einen Zauber, den du bereits gewirkt hast.\n\n**Gegenstände:** Deine Fähigkeit, mit Gegenständen zu interagieren, wird von den Gliedmaßen der Tiergestalt bestimmt statt von deinen. Außerdem entscheidest du, ob deine Ausrüstung an Ort und Stelle zu Boden fällt, mit deiner neuen Gestalt verschmilzt oder von ihr getragen wird. Getragene Ausrüstung funktioniert wie gewohnt, aber der SL entscheidet je nach Größe und Gestalt der Kreatur, ob die Ausrüstung ihr etwas nutzt.\n\nDeine Ausrüstung verändert weder Größe noch\n\nForm, um sich an die neue Gestalt anzupassen.\n\nJede Ausrüstung, die in der neuen Gestalt nicht\n\ngetragen werden kann, muss entweder zu Boden\n\nfallen oder mit der Gestalt verschmelzen.\n\nAusrüstung, die mit der Gestalt verschmilzt, hat\n\nkeinen Effekt, solange du diese Gestalt beibehältst."
  },
  {
    "id": "2024:druide-wilder-gefaehrte",
    "slug": "druide-wilder-gefaehrte",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Vertrauten finden",
            "uses": {
              "resource": "druid.wildShape"
            },
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Druide",
    "name": "Wilder Gefährte",
    "description": "Du kannst einen Naturgeist herbeirufen, der eine Tiergestalt annimmt und dich unterstützt.\n\nAls magische Aktion kannst du einen Zauberplatz oder eine Anwendung von Tiergestalt verbrauchen, um den Zauber Vertrauten finden ohne Materialkomponenten zu wirken.\n\nWenn du den Zauber auf diese Art wirkst, ist der Vertraute ein Feenwesen und verschwindet nach einer langen Rast."
  },
  {
    "id": "2024:druide-druiden-unterklasse",
    "slug": "druide-druiden-unterklasse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Druide",
    "name": "Druiden-Unterklasse",
    "description": "Du erhältst eine Druiden-Unterklasse deiner Wahl. Die Unterklasse Zirkel des Landes wird nach der Beschreibung dieser Klasse erläutert. Unterklassen sind Spezialisierungen, die dir auf bestimmten Druidenstufen Merkmale gewähren. Du erhältst für den Rest deiner Laufbahn alle Merkmale deiner Unterklasse, die zu deiner aktuellen Druidenstufe oder den niedrigeren Stufen gehören."
  },
  {
    "id": "2024:druide-attributswerterhoehung",
    "slug": "druide-attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Druide",
    "name": "Attributswerterhöhung",
    "description": "Du erhältst das Talent Attributswerterhöhung (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Du erhältst dieses Merkmal auf der 8., 12. und 16. Druidenstufe erneut."
  },
  {
    "id": "2024:druide-wilde-wiederkehr",
    "slug": "druide-wilde-wiederkehr",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "kind": "classFeature",
    "origin": "Druide",
    "name": "Wilde Wiederkehr",
    "description": "Einmal in jedem deiner Züge kannst du, wenn keine Anwendungen von Tiergestalt mehr übrig sind, eine Anwendung wiederherstellen, indem du einen Zauberplatz verbrauchst (keine Aktion erforderlich).\n\nAußerdem kannst du eine Anwendung von Tiergestalt verbrauchen (keine Aktion erforderlich) um dir einen Zauberplatz des 1. Grades zu geben. Dies kannst du erst nach einer langen Rast wiederholen."
  },
  {
    "id": "2024:druide-elementare-wut",
    "slug": "druide-elementare-wut",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Elementare Wut",
        "names": null
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Druide",
    "name": "Elementare Wut",
    "description": "Die Macht der Elemente durchfließt dich. Du erhältst eine der folgenden Optionen nach deiner Wahl.\n\n**Verstärkte Zaubertricks:** Füge dem Schaden, den du mit Druidenzaubertricks bewirkst, deinen Weisheitsmodifikator hinzu.\n\n**Urschlag:** Einmal in jedem deiner Züge kannst du, wenn du eine Kreatur mit einem Angriffswurf triffst, den du mit einer Waffe oder in Tiergestalt mit dem Angriff des Tieres ausführst, dem Ziel zusätzlich 1W8 Blitz-, Feuer-, Kälte- oder Schallschaden (nach deiner Wahl) zufügen."
  },
  {
    "id": "2024:druide-verbesserte-elementare-wut",
    "slug": "druide-verbesserte-elementare-wut",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 15,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Druide",
    "name": "Verbesserte Elementare Wut",
    "description": "Die für Elementare Wut ausgewählte Option wird mächtiger, wie unten beschrieben.\n\n**Verstärkte Zaubertricks:** Wenn du einen Druidenzaubertrick mit eine Reichweite von mindestens drei Metern wirkst, ist die Reichweite des Zaubers um 90 Meter erhöht.\n\n**Urschlag:** Der zusätzliche Schaden deines Urschlags erhöht sich auf 2W8."
  },
  {
    "id": "2024:druide-in-tiergestalt-zaubern",
    "slug": "druide-in-tiergestalt-zaubern",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 18,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Druide",
    "name": "In Tiergestalt zaubern",
    "description": "Wenn du Tiergestalt verwendest, kannst du in Tiergestalt Zauber wirken, sofern diese weder Materialkomponenten mit angegebenen Kosten erfordern noch Materialkomponenten verbrauchen."
  },
  {
    "id": "2024:druide-epische-gabe",
    "slug": "druide-epische-gabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 19,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Druide",
    "name": "Epische Gabe",
    "description": "Du erhältst ein Epische-Gabe-Talent (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Gabe des Dimensionsreisens wird empfohlen."
  },
  {
    "id": "2024:druide-erzdruide",
    "slug": "druide-erzdruide",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Druide",
    "name": "Erzdruide",
    "description": "Die Lebenskraft der Natur gedeiht in dir und gewährt dir folgende Vorzüge:\n\n**Ausdauernde Tiergestalt:** Wann immer du die Initiative auswürfelst und keine Anwendungen von Tiergestalt übrig hast, erhältst du eine verbrauchte Anwendung zurück.\n\n**Naturmagier:** Du kannst Anwendungen von Tiergestalt in einen Zauberplatz umwandeln (keine Aktion erforderlich). Wähle eine Anzahl von unverbrauchten Anwendungen von Tiergestalt aus und wandle sie in einen einzigen Zauberplatz um, wobei jede Anwendung zwei Zauberplatzgrade beiträgt. Beispiel: Wenn du zwei Anwendungen von Tiergestalt umwandelst, erhältst du einen Zauberplatz des 4. Grades. Du kannst diesen Vorzug erst nach einer langen Rast erneut verwenden.\n\n**Langlebigkeit:** Die Urmagie, die du wirkst, lässt dich langsamer altern. Wenn zehn Jahre vergehen, altert dein Körper nur um ein Jahr."
  },
  {
    "id": "2024:zirkel-des-landes-zirkelzauber-des-landes",
    "slug": "zirkel-des-landes-zirkelzauber-des-landes",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Zirkelzauber des Landes",
        "names": null
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": true
    },
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Zirkel des Landes",
    "name": "Zirkelzauber des Landes",
    "description": "Wann immer du eine lange Rast beendest, wähle ein Art des Landes aus: gemäßigt, polar, trocken oder tropisch. Konsultiere die Tabelle des ausgewählten Typs unten. Die Zauber, die für deine Druidenstufe und darunter aufgeführt sind, hast du vorbereitet.\n\n**Gemäßigtes Land**\n\n|  | Druidenstufe Zauber des Zirkels |\n| --- | --- |\n| 3 | Nebelschritt, Schlaf, Schockgriff |\n| 5 | Blitz |\n| 7 | Bewegungsfreiheit |\n| 9 | Baumwandeln |\n\n**Polares Land**\n\n|  | Druidenstufe Zauber des Zirkels |\n| --- | --- |\n| 3 | Kältestrahl, Nebelwolke, Person festhalten |\n| 5 | Schneesturm |\n| 7 | Eissturm |\n| 9 | Kältekegel |\n\n**Trockenes Land**\n\n|  | Druidenstufe Zauber des Zirkels |\n| --- | --- |\n| 3 | Brennende Hände, Feuerpfeil, Verschwimmen |\n| 5 | Feuerball |\n| 7 | Dürre |\n| 9 | Steinwand |\n\n**Tropisches Land**\n\n|  | Druidenstufe Zauber des Zirkels |\n| --- | --- |\n| 3 | Netz, Säurespritzer, Strahl der Übelkeit |\n| 5 | Stinkende Wolke |\n| 7 | Verwandlung |\n| 9 | Insektenplage |"
  },
  {
    "id": "2024:zirkel-des-landes-beistand-des-landes",
    "slug": "zirkel-des-landes-beistand-des-landes",
    "source": "srd521",
    "edition": "2024",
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
            "diceByLevel": [
              [
                1,
                "2W6"
              ],
              [
                10,
                "3W6"
              ],
              [
                14,
                "4W6"
              ]
            ]
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      },
      "cost": {
        "pool": "druid.wildShape",
        "amount": 1
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Zirkel des Landes",
    "name": "Beistand des Landes",
    "description": "Als magische Aktion kannst du eine Anwendung von Tiergestalt verbrauchen und einen Punkt im Abstand von bis zu 18 Metern von dir auswählen. Um diesen Punkt erscheinen in einer Kugel mit einem Radius von drei Metern für kurze Zeit Blumen, die Lebenskraft spenden, sowie Dornen, die Lebenskraft entziehen. Jede Kreatur deiner Wahl in der Kugel muss einen Konstitutionsrettungswurf gegen deinen Zauberrettungswurf-SG ausführen. Misslingt der Wurf, so erleidet die Kreatur 2W6 nekrotischen Schaden, anderenfalls die Hälfte. Eine Kreatur deiner Wahl in diesem Bereich erhält 2W6 Trefferpunkte zurück.\n\nSchaden und Heilung werden um jeweils 1W6 erhöht, wenn du die 10. (3W6) und die 14. (4W6)\n\nDruidenstufe erreichst."
  },
  {
    "id": "2024:zirkel-des-landes-natuerliche-erholung",
    "slug": "zirkel-des-landes-natuerliche-erholung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "kind": "subclassFeature",
    "origin": "Zirkel des Landes",
    "name": "Natürliche Erholung",
    "description": "Du kannst einen deiner vorbereiteten Zauber ab dem 1. Grad deines Merkmals Zauber des Zirkels wirken, ohne einen Zauberplatz zu verbrauchen.\n\nDu musst eine lange Rast beenden, bevor du dies erneut tun kannst.\n\nAußerdem kannst du dir nach einer kurzen Rast verbrauchte Zauberplätze aussuchen, die du zurückerhältst. Die Zauberplätze dürfen zusammen nur eine Gradzahl besitzen, die höchstens der Hälfte deiner Druidenstufe entspricht (aufgerundet), und keiner von ihnen darf den 6. Grad oder höher aufweisen. Beispiel: Wenn du ein Druide der 6.\n\nStufe bist, kannst du Zauberplätze zurückerhalten, deren Grade sich auf bis zu 3 addieren. Du kannst also entweder einen Zauberplatz des 3. Grades, zwei Zauberplätze des 1. und einen Zauberplatz des 2. Grades oder drei Zauberplätze des 1. Grades zurückerhalten. Du kannst dieses Merkmal erst nach einer langen Rast erneut verwenden."
  },
  {
    "id": "2024:zirkel-des-landes-schutz-der-natur",
    "slug": "zirkel-des-landes-schutz-der-natur",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 10,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "conditionImmunity",
          "condition": "poisoned"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Zirkel des Landes",
    "name": "Schutz der Natur",
    "description": "Du bist gegen den Zustand Vergiftet immun und bist gegen eine Schadensart resistent, die mit deiner aktuellen Land-Entscheidung beim Merkmal Zauber des Zirkels assoziiert ist, wie in der Tabelle „Schutz der Natur“ dargestellt.\n\n**Schutz der Natur**\n\n| Land-Typ | Resistenz | Land-Typ | Resistenz |\n| --- | --- | --- | --- |\n| Gemäßigt | Blitz | Trocken | Feuer |\n| Polar | Kälte | Tropisch | Gift |"
  },
  {
    "id": "2024:zirkel-des-landes-heiligtum-der-natur",
    "slug": "zirkel-des-landes-heiligtum-der-natur",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [
        {
          "kind": "effect",
          "targets": {
            "allies": 99,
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
      },
      "cost": {
        "pool": "druid.wildShape",
        "amount": 1
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Zirkel des Landes",
    "name": "Heiligtum der Natur",
    "description": "Als magische Aktion kannst du eine Anwendung von Tiergestalt verbrauchen und in einem Würfel mit 4,5 Metern Kantenlänge auf dem Boden im Abstand von bis zu 36 Metern von dir geisterhafte Bäume und Ranken erscheinen lassen. Sie bleiben eine Minute lang bestehen, oder bis du kampfunfähig wirst oder stirbst. Du und deine Verbündete habt in diesem Bereich Teildeckung, und deine Verbündeten erhalten die aktuelle Resistenz deines Schutzes der Natur, während sie sich dort befinden.\n\nAls Bonusaktion kannst du den Würfel um bis zu 18 Meter an einen Punkt auf dem Boden im Abstand von bis zu 36 Metern von dir verschieben."
  },
  {
    "id": "2024:kaempfer-durchschnaufen",
    "slug": "kaempfer-durchschnaufen",
    "source": "srd521",
    "edition": "2024",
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
            "dice": "1W10",
            "perLevel": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      },
      "cost": {
        "pool": "fighter.secondWind",
        "amount": 1
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Durchschnaufen",
    "description": "Du hast einen gewissen Vorrat an körperlicher und geistiger Ausdauer zur Verfügung. Als Bonusaktion kannst du Trefferpunkte in Höhe von 1W10 plus deiner Kämpferstufe zurückerhalten.\n\nDu kannst dieses Merkmal zweimal anwenden. Nach einer kurzen Rast erhältst du eine verbrauchte Anwendung zurück. Nach einer langen Rast erhältst du alle verbrauchten Anwendungen zurück.\n\nWenn du bestimmte Kämpferstufen erreichst, erhältst du mehr Anwendungen dieses Merkmals, wie in der Spalte „Durchschnaufen“ der Tabelle „Kämpfermerkmale“ dargestellt."
  },
  {
    "id": "2024:kaempfer-kampfstil",
    "slug": "kaempfer-kampfstil",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "feats",
        "category": "fightingStyle"
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Kampfstil",
    "description": "Du hast deine Kampfkünste verfeinert und erhältst ein Kampfstil-Talent deiner Wahl (siehe „Talente“). Verteidigung wird empfohlen.\n\nWann immer du eine Kämpferstufe erhältst, kannst du das ausgewählte Talent durch ein anderes Kampfstil-Talent ersetzen."
  },
  {
    "id": "2024:kaempfer-waffenbeherrschung",
    "slug": "kaempfer-waffenbeherrschung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Waffenbeherrschung",
    "description": "Deine Vertrautheit mit Waffen gestattet dir, die Meisterschaftseigenschaften dreier Arten von einfachen Waffen oder Kriegswaffen deiner Wahl zu verwenden. Wann immer du eine lange Rast beendest, kannst du Waffenübungen ausführen und eine dieser Waffenentscheidungen ändern.\n\nWenn du bestimmte Kämpferstufen erreichst, erhältst du das Attribut zum Verwenden der Meisterschaftseigenschaften von mehr Waffenarten, wie in der Spalte „Waffenbeherrschung“ der Tabelle „Kämpfermerkmale“ dargestellt."
  },
  {
    "id": "2024:kaempfer-taktisches-verstaendnis",
    "slug": "kaempfer-taktisches-verstaendnis",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Taktisches Verständnis",
    "description": "Du hast auf dem Schlachtfeld sowie anderswo einen ausgeprägten Sinn für Taktik. Wenn du bei einem Attributswurf scheiterst, kannst du eine Anwendung von Durchschnaufen verbrauchen, um einen Erfolg anzustreben. Anstatt Trefferpunkte zurückzuerhalten, würfelst du mit 1W10, fügst das Ergebnis dem Attributswurf hinzu und machst so aus dem Misserfolg möglicherweise einen Erfolg. Misslingt der Wurf dennoch, so wird diese Anwendung von Durchschnaufen nicht verbraucht."
  },
  {
    "id": "2024:kaempfer-tatendrang",
    "slug": "kaempfer-tatendrang",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Tatendrang",
    "description": "Du kannst kurzzeitig deine normalen Grenzen überwinden. In deinem Zug kannst du eine zusätzliche Aktion (außer der magischen Aktion) ausführen.\n\nDu kannst dieses Merkmal erst nach einer kurzen oder langen Rast erneut verwenden. Ab 17. Stufe kannst du Tatendrang zweimal vor einer Rast, jedoch nur einmal pro Zug einsetzen."
  },
  {
    "id": "2024:kaempfer-kaempfer-unterklasse",
    "slug": "kaempfer-kaempfer-unterklasse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Kämpfer-Unterklasse",
    "description": "Du erhältst eine Kämpfer-Unterklasse deiner Wahl. Die Unterklasse Champion wird nach der Beschreibung dieser Klasse erläutert. Unterklassen sind Spezialisierungen, die dir auf bestimmten Kämpferstufen Merkmale gewähren. Du erhältst für den Rest deiner Laufbahn alle Merkmale deiner Unterklasse, die zu deiner aktuellen Kämpferstufe oder den niedrigeren Stufen gehören."
  },
  {
    "id": "2024:kaempfer-attributswerterhoehung",
    "slug": "kaempfer-attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Attributswerterhöhung",
    "description": "Du erhältst das Talent Attributswerterhöhung (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Du erhältst dieses Merkmal auf der 6., 8., 12., 14. und 16. Kämpferstufe erneut."
  },
  {
    "id": "2024:kaempfer-taktikwechsel",
    "slug": "kaempfer-taktikwechsel",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Taktikwechsel",
    "description": "Wann immer du Durchschnaufen mit einer Bonusaktion aktivierst, kannst du bis zur Hälfte deiner Bewegungsrate nutzen, ohne Gelegenheitsangriffe zu provozieren."
  },
  {
    "id": "2024:kaempfer-zusaetzlicher-angriff",
    "slug": "kaempfer-zusaetzlicher-angriff",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Zusätzlicher Angriff",
    "description": "Du kannst jetzt zweimal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst."
  },
  {
    "id": "2024:kaempfer-taktischer-meister",
    "slug": "kaempfer-taktischer-meister",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 9,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Taktischer Meister",
    "description": "Wenn du mit einer Waffe angreifst, deren Meisterschaftseigenschaft du nutzen kannst, so kannst du die Eigenschaft bei diesem Angriff durch eine der Eigenschaften Auslaugen, Stoßen oder Verlangsamen ersetzen."
  },
  {
    "id": "2024:kaempfer-unbeugsamkeit",
    "slug": "kaempfer-unbeugsamkeit",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 9,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Unbeugsamkeit",
    "description": "Wenn du bei einem Rettungswurf scheiterst, kannst du ihn mit einem Bonus in Höhe deiner Kämpferstufe erneut ausführen. In diesem Fall musst du das neue Ergebnis verwenden und kannst das Merkmal erst nach einer langen Rast erneut verwenden.\n\nDu kannst dieses Merkmal ab der 13. Stufe zweimal vor einer langen Rast und ab der 17. Stufe dreimal vor einer langen Rast anwenden."
  },
  {
    "id": "2024:kaempfer-zwei-zusaetzliche-angriffe",
    "slug": "kaempfer-zwei-zusaetzliche-angriffe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 11,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Zwei zusätzliche Angriffe",
    "description": "Du kannst jetzt dreimal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst."
  },
  {
    "id": "2024:kaempfer-angriffsstudien",
    "slug": "kaempfer-angriffsstudien",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 13,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Angriffsstudien",
    "description": "Du studierst deine Gegner und lernst aus jedem Angriff, den du ausführst. Wenn du bei einem Angriffswurf gegen eine Kreatur scheiterst, bist du bei deinem nächsten Angriffswurf gegen diese Kreatur vor Ende deines nächsten Zugs im Vorteil."
  },
  {
    "id": "2024:kaempfer-epische-gabe",
    "slug": "kaempfer-epische-gabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 19,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Epische Gabe",
    "description": "Du erhältst ein Epische-Gabe-Talent (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Gabe der Kampffertigkeit wird empfohlen."
  },
  {
    "id": "2024:kaempfer-drei-zusaetzliche-angriffe",
    "slug": "kaempfer-drei-zusaetzliche-angriffe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Kämpfer",
    "name": "Drei zusätzliche Angriffe",
    "description": "Du kannst jetzt viermal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst."
  },
  {
    "id": "2024:champion-bemerkenswerter-athlet",
    "slug": "champion-bemerkenswerter-athlet",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "initiative"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      },
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "abilityCheck",
            "ability": "strength",
            "skill": "athletics"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Champion",
    "name": "Bemerkenswerter Athlet",
    "description": "Dank deiner hervorragenden Konstitution bist du bei Initiative- und Stärkewürfen (Athletik) im Vorteil.\n\nAußerdem kannst du sofort nach Erzielen eines kritischen Treffers bis zur Hälfte deiner Bewegungsrate zurücklegen, ohne Gelegenheitsangriffe zu provozieren."
  },
  {
    "id": "2024:champion-verbesserter-kritischer-treffer",
    "slug": "champion-verbesserter-kritischer-treffer",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "criticalRange",
          "minimum": 19
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Champion",
    "name": "Verbesserter kritischer Treffer",
    "description": "Deine Angriffswürfe mit Waffen und deine waffenlosen Angriffe bewirken kritische Treffer, wenn du mit dem W20 eine 19 oder eine 20 würfelst."
  },
  {
    "id": "2024:champion-weiterer-kampfstil",
    "slug": "champion-weiterer-kampfstil",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "feats",
        "category": "fightingStyle"
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Champion",
    "name": "Weiterer Kampfstil",
    "description": "Du erhältst ein weiteres Kampfstil-Talent deiner Wahl."
  },
  {
    "id": "2024:champion-heldenhafter-krieger",
    "slug": "champion-heldenhafter-krieger",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 10,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Champion",
    "name": "Heldenhafter Krieger",
    "description": "Der Nervenkitzel der Schlacht treibt dich zum Sieg. Im Kampf kannst du dir selbst Heldische Inspiration geben, wann immer du deinen Zug ohne diese beginnst."
  },
  {
    "id": "2024:champion-ueberlegener-kritischer-treffer",
    "slug": "champion-ueberlegener-kritischer-treffer",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 15,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "criticalRange",
          "minimum": 18
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Champion",
    "name": "Überlegener kritischer Treffer",
    "description": "Deine Angriffswürfe mit Waffen und deine waffenlosen Angriffe bewirken ab sofort kritische Treffer, wenn du mit dem W20 ein Ergebnis von 18–20 würfelst."
  },
  {
    "id": "2024:champion-der-ueberlebende",
    "slug": "champion-der-ueberlebende",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "fighter",
    "species": null,
    "level": 18,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Champion",
    "name": "Der Überlebende",
    "description": "Du erreichst den Gipfel der Zähigkeit im Kampf und erhältst folgende Vorzüge:\n\n**Dem Tode trotzen:** Du bist bei Todesrettungswürfen im Vorteil. Außerdem erhältst du, wenn du bei einem Todesrettungswurf ein Ergebnis von 18–20 würfelst, den Vorzug wie bei einem Ergebnis von 20.\n\n**Heldischer Schlachtruf:** Zu Beginn jedes deiner Züge erhältst du Trefferpunkte in Höhe von 5 plus deinem Konstitutionsmodifikator zurück, wenn du blutig bist und mindestens 1 Trefferpunkt hast."
  },
  {
    "id": "2024:moench-kampfkuenste",
    "slug": "moench-kampfkuenste",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Kampfkünste",
    "description": "Deine Vertrautheit mit Kampfkünsten lässt dich folgende Kampfstile mit waffenlosen Angriffen sowie mit Mönchswaffen beherrschen:\n\n- Einfache Nahkampfwaffen\n- Nahkampf-Kriegswaffen mit der Eigenschaft Leicht\n\nDu erhältst folgende Vorzüge, wenn du unbewaffnet bist oder nur Mönchswaffen verwendest und weder Rüstung noch Schild trägst:\n\n**Waffenloser Bonusangriff:** Du kannst als Bonusaktion einen waffenlosen Angriff ausführen.\n\n**Kampfkünste-Würfel:** Bei waffenlosen Angriffen oder im Kampf mit Mönchswaffen kannst du mit 1W6 statt mit dem normalen Schadenswürfel würfeln. Dieser Würfel verändert sich auf höheren Mönchsstufen, wie in der Spalte „Kampfkünste“ der Tabelle „Mönchsmerkmale“ aufgeführt.\n\n**Geschickte Angriffe:** Du kannst für deine Angriffs- und Schadenswürfe mit waffenlosen Angriffen oder Mönchswaffen deinen Geschicklichkeitsmodifikator statt des Stärkemodifikators verwenden.\n\nAußerdem kannst du, wenn du die Packen- oder die Stoßen-Option deines waffenlosen Angriffs verwendest, deinen Geschicklichkeitsmodifikator statt des Stärkemodifikators verwenden, um den Rettungswurf-SG zu bestimmen."
  },
  {
    "id": "2024:moench-ungeruestete-verteidigung",
    "slug": "moench-ungeruestete-verteidigung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "armorClassFormula",
          "formula": {
            "name": "Ungerüstete Verteidigung",
            "base": 10,
            "abilities": [
              "dexterity",
              "wisdom"
            ]
          }
        },
        "when": "noArmorNoShield",
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Ungerüstete Verteidigung",
    "description": "Solange du weder Rüstung noch Schild trägst, entspricht deine Basis-Rüstungsklasse 10 plus deinem Geschicklichkeitsmodifikator plus deinem Weisheitsmodifikator."
  },
  {
    "id": "2024:moench-moenchsfokus",
    "slug": "moench-moenchsfokus",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Mönchsfokus",
    "description": "Dein Fokus und deine Vertrautheit mit Kampfkünsten gestatten dir, eine Quelle außergewöhnlicher Energie in dir selbst zu nutzen. Diese Energie wird durch Fokuspunkte repräsentiert. Deine Mönchsstufe bestimmt die Anzahl deiner Punkte, die in der Spalte „Fokuspunkte“ der Tabelle „Mönchsmerkmale“ aufgeführt sind.\n\nDu kannst diese Punkte verbrauchen, um bestimmte Mönchsmerkmale einzusetzen oder zu verstärken. Zu Beginn kennst du drei solche Merkmale: Geduldige Verteidigung, Schlaghagel und Windschritt (jeweils unten beschrieben).\n\nWenn du einen Fokuspunkt verbrauchst, ist er nicht mehr verfügbar. Du erhältst verbrauchte Fokuspunkte nach einer kurzen oder langen Rast zurück.\n\nManche Merkmale, die Fokuspunkte verwenden, erfordern, dass das Ziel einen Rettungswurf ausführt. Der Rettungswurf-SG entspricht 8 plus deinem Weisheitsmodifikator plus deinem Übungsbonus.\n\n**Schlaghagel:** Du kannst 1 Fokuspunkt verbrauchen, um zwei waffenlose Angriffe als Bonusaktion auszuführen.\n\n**Geduldige Verteidigung:** Du kannst die Rückzug-Aktion als Bonusaktion ausführen. Alternativ kannst du 1 Fokuspunkt verbrauchen, um sowohl die Rückzug- als auch die Ausweichaktion als Bonusaktion auszuführen.\n\n**Windschritt:** Du kannst die Spurt-Aktion als Bonusaktion ausführen. Alternativ kannst du 1 Fokuspunkt verbrauchen, um sowohl die Rückzug- als auch die Spurt-Aktion als Bonusaktion auszuführen, und deine Sprungdistanz ist in diesem Zug verdoppelt."
  },
  {
    "id": "2024:moench-ungeruestete-bewegung",
    "slug": "moench-ungeruestete-bewegung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "stat",
          "stat": "speed",
          "operation": "add",
          "value": 0
        },
        "when": "noArmorNoShield",
        "per": null,
        "scale": {
          "kind": "steps",
          "steps": [
            [
              2,
              3
            ],
            [
              6,
              4.5
            ],
            [
              10,
              6
            ],
            [
              14,
              7.5
            ],
            [
              18,
              9
            ]
          ]
        }
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Ungerüstete Bewegung",
    "description": "Deine Bewegungsrate erhöht sich um drei Meter, sofern du weder Rüstung noch Schild trägst. Dieser Bonus erhöht sich, wenn du bestimmte Mönchsstufen erreichst, wie in der Tabelle „Mönchsmerkmale“ angegeben."
  },
  {
    "id": "2024:moench-unglaublicher-stoffwechsel",
    "slug": "moench-unglaublicher-stoffwechsel",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Unglaublicher Stoffwechsel",
    "description": "Wenn du die Initiative auswürfelst, kannst du alle verbrauchten Fokuspunkte zurückerhalten. Würfle dazu mit deinem Kampfkünste-Würfel. Du erhältst eine Anzahl von Trefferpunkten in Höhe deiner Mönchsstufe plus des Ergebnisses zurück.\n\nDu kannst dieses Merkmal erst nach einer langen Rast erneut verwenden."
  },
  {
    "id": "2024:moench-angriffe-umleiten",
    "slug": "moench-angriffe-umleiten",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Angriffe umleiten",
    "description": "Wenn ein Angriffswurf dich trifft und dir Hieb-, Stich- oder Wuchtschaden zufügt, kannst du eine Reaktion ausführen, um den Gesamtschaden des Angriffs zu verringern. Die Verringerung entspricht 1W10 plus deinem Geschicklichkeitsmodifikator plus deiner Mönchsstufe.\n\nWird der Schaden auf 0 verringert, so kannst du 1 Fokuspunkt verbrauchen, um einen Teil der Angriffsenergie umzuleiten. Wenn der Angriff ein Nahkampfangriff war, wähle dazu eine Kreatur im Abstand von bis zu 1,5 Metern von dir aus, die du sehen kannst. Wenn der Angriff ein Fernkampfangriff war, wähle eine Kreatur im Abstand von bis zu 18 Metern von dir aus, die du sehen kannst und die nicht über vollständige Deckung verfügt. Diese Kreatur muss einen Geschicklichkeitsrettungswurf bestehen, oder sie erleidet Schaden in Höhe von zwei Würfen mit deinem Kampfkünste-Würfel plus deinem Geschicklichkeitsmodifikator. Die Schadensart entspricht der des Angriffs."
  },
  {
    "id": "2024:moench-moench-unterklasse",
    "slug": "moench-moench-unterklasse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Mönch-Unterklasse",
    "description": "Du erhältst eine Mönch-Unterklasse deiner Wahl. Die Unterklasse Krieger der Offenen Hand wird nach der Beschreibung dieser Klasse erläutert.\n\nUnterklassen sind Spezialisierungen, die dir auf bestimmten Mönchsstufen Merkmale gewähren. Du erhältst für den Rest deiner Laufbahn alle Merkmale deiner Unterklasse, die zu deiner aktuellen Mönchsstufe oder den niedrigeren Stufen gehören."
  },
  {
    "id": "2024:moench-attributswerterhoehung",
    "slug": "moench-attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Attributswerterhöhung",
    "description": "Du erhältst das Talent Attributswerterhöhung (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Du erhältst dieses Merkmal auf der 8., 12. und 16. Mönchsstufe erneut."
  },
  {
    "id": "2024:moench-sturz-abfedern",
    "slug": "moench-sturz-abfedern",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Sturz abfedern",
    "description": "Wenn du stürzt, kannst du eine Reaktion ausführen, um den Sturzschaden um einen Betrag in Höhe des Fünffachen deiner Mönchsstufe zu verringern."
  },
  {
    "id": "2024:moench-betaeubender-schlag",
    "slug": "moench-betaeubender-schlag",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Betäubender Schlag",
    "description": "Einmal pro Zug kannst du, wenn du eine Kreatur mit einer Mönchswaffe oder einem waffenlosen Angriff triffst, 1 Fokuspunkt verbrauchen, um einen Betäubenden Schlag zu versuchen. Das Ziel muss einen Konstitutionsrettungswurf ausführen. Misslingt der Wurf, so ist das Ziel bis zum Beginn deines nächsten Zugs betäubt. Bei einem erfolgreichen Rettungswurf ist die Bewegungsrate des Ziels bis zum Beginn deines nächsten Zugs halbiert, und der nächste Angriffswurf gegen das Ziel während dieser Dauer ist im Vorteil."
  },
  {
    "id": "2024:moench-zusaetzlicher-angriff",
    "slug": "moench-zusaetzlicher-angriff",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Zusätzlicher Angriff",
    "description": "Du kannst jetzt zweimal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst."
  },
  {
    "id": "2024:moench-maechtige-schlaege",
    "slug": "moench-maechtige-schlaege",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Mächtige Schläge",
    "description": "Wann immer du mit deinem waffenlosen Angriff Schaden bewirkst, kannst du damit auch Energieschaden oder die normale Schadensart (nach deiner Wahl) bewirken."
  },
  {
    "id": "2024:moench-entrinnen",
    "slug": "moench-entrinnen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Entrinnen",
    "description": "Bist du einem Effekt ausgesetzt, der dir einen Geschicklichkeitsrettungswurf erlaubt, um den Schaden zu halbieren, so erleidest du stattdessen bei einem Erfolg gar keinen und bei einem Misserfolg den halben Schaden.\n\nDu erhältst den Vorzug dieses Merkmals nicht, wenn du kampfunfähig bist."
  },
  {
    "id": "2024:moench-akrobatische-bewegung",
    "slug": "moench-akrobatische-bewegung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 9,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Akrobatische Bewegung",
    "description": "Sofern du weder Rüstung noch Schild trägst, erhältst du die Fähigkeit, dich in deinem Zug an vertikalen Oberflächen oder auf Flüssigkeiten zu bewegen, ohne zu stürzen."
  },
  {
    "id": "2024:moench-erhoehter-fokus",
    "slug": "moench-erhoehter-fokus",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 10,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Erhöhter Fokus",
    "description": "Geduldige Verteidigung, Schlaghagel und Windschritt erhalten folgende Vorzüge.\n\n**Schlaghagel:** Du kannst 1 Fokuspunkt verbrauchen, um Schlaghagel einzusetzen und damit drei waffenlose Angriffe statt zwei auszuführen.\n\n**Geduldige Verteidigung:** Wenn du einen Fokuspunkt verbrauchst, um Geduldige Verteidigung einzusetzen, erhältst du eine Anzahl von temporären Trefferpunkten in Höhe von zwei Würfen mit deinem Kampfkünste-Würfel.\n\n**Windschritt:** Wenn du einen Fokuspunkt verbrauchst, um Windschritt einzusetzen, kannst du eine bereitwillige Kreatur im Abstand von bis zu 1,5 Metern von dir und von höchstens großer Größe auswählen. Diese Kreatur bewegt sich bis zum Ende deines Zugs mit dir. Die Bewegung der Kreatur provoziert keine Gelegenheitsangriffe."
  },
  {
    "id": "2024:moench-selbstwiederherstellung",
    "slug": "moench-selbstwiederherstellung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [
        {
          "kind": "removeConditions",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "conditions": [
            "charmed",
            "frightened",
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
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 10,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Selbstwiederherstellung",
    "description": "Durch schiere Willenskraft kannst du am Ende jedes deiner Züge einen der folgenden Zustände von dir selbst entfernen: Bezaubert, Verängstigt oder Vergiftet.\n\nAußerdem erhältst du keine Erschöpfungsstufen, wenn du keine Nahrung und keine Flüssigkeit zu dir nimmst."
  },
  {
    "id": "2024:moench-energie-umleiten",
    "slug": "moench-energie-umleiten",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 13,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Energie umleiten",
    "description": "Du kannst jetzt dein Merkmal Angriffe umleiten auch gegen Angriffe einsetzen, die eine beliebige andere Schadensart als Hieb-, Stich- oder Wuchtschaden bewirken."
  },
  {
    "id": "2024:moench-der-disziplinierte-ueberlebende",
    "slug": "moench-der-disziplinierte-ueberlebende",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [
          "strength",
          "dexterity",
          "constitution",
          "intelligence",
          "wisdom",
          "charisma"
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Der disziplinierte Überlebende",
    "description": "Deine körperliche und mentale Disziplin gibt dir Übung in allen Rettungswürfen.\n\nAußerdem kannst du, wann immer du bei einem Rettungswurf scheiterst, 1 Fokuspunkt verbrauchen, um erneut zu würfeln. In diesem Fall musst du das neue Ergebnis verwenden."
  },
  {
    "id": "2024:moench-perfekter-fokus",
    "slug": "moench-perfekter-fokus",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 15,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Perfekter Fokus",
    "description": "Wenn du die Initiative auswürfelst und nicht Unglaublicher Stoffwechsel verwendest, erhältst du verbrauchte Fokuspunkte zurück, bis du 4 davon hast, sofern du höchstens 3 Punkte hast."
  },
  {
    "id": "2024:moench-ueberlegene-verteidigung",
    "slug": "moench-ueberlegene-verteidigung",
    "source": "srd521",
    "edition": "2024",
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
            "rounds": 10
          },
          "changes": [
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "acid"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "bludgeoning"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "cold"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "fire"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "lightning"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "necrotic"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "piercing"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "poison"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "psychic"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "radiant"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "slashing"
            },
            {
              "kind": "damageDefense",
              "defense": "resistance",
              "damageType": "thunder"
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      },
      "cost": {
        "pool": "monk.focus",
        "amount": 3
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 18,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Überlegene Verteidigung",
    "description": "Zu Beginn deines Zugs kannst du 3 Fokuspunkte verbrauchen, um dich eine Minute lang – oder bis du kampfunfähig wirst – vor Schaden zu schützen. In dieser Zeit bist du gegen alle Schadensarten außer Energieschaden resistent."
  },
  {
    "id": "2024:moench-epische-gabe",
    "slug": "moench-epische-gabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 19,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Epische Gabe",
    "description": "Du erhältst ein Epische-Gabe-Talent (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Gabe des Unwiderstehlichen Angriffs wird empfohlen."
  },
  {
    "id": "2024:moench-koerper-und-geist",
    "slug": "moench-koerper-und-geist",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "stat",
          "stat": "dexterity",
          "operation": "add",
          "value": 4
        },
        "when": null,
        "per": null
      },
      {
        "target": "sheet",
        "change": {
          "kind": "stat",
          "stat": "wisdom",
          "operation": "add",
          "value": 4
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Mönch",
    "name": "Körper und Geist",
    "description": "Du hast Körper und Geist auf neue Höhen weiterentwickelt. Deine Werte für Geschicklichkeit und Weisheit werden um 4 erhöht (auf höchstens 25)."
  },
  {
    "id": "2024:krieger-der-offenen-hand-technik-der-offenen-hand",
    "slug": "krieger-der-offenen-hand-technik-der-offenen-hand",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Krieger der Offenen Hand",
    "name": "Technik der Offenen Hand",
    "description": "Jedes Mal, wenn du eine Kreatur mit einem durch Schlaghagel gewährten Angriff triffst, kannst du einen der folgenden Effekte auf das Ziel wirken:\n\n**Verdattern:** Das Ziel kann bis zum Beginn seines nächsten Zugs keine Gelegenheitsangriffe ausführen.\n\n**Stoßen:** Das Ziel muss einen Stärkerettungswurf bestehen, oder es wird bis zu 4,5 Meter weit von dir weggestoßen.\n\n**Umstoßen:** Das Ziel muss einen Geschicklichkeitsrettungswurf bestehen, oder es wird umgestoßen."
  },
  {
    "id": "2024:krieger-der-offenen-hand-unversehrtheit-des-koerpers",
    "slug": "krieger-der-offenen-hand-unversehrtheit-des-koerpers",
    "source": "srd521",
    "edition": "2024",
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
            "diceByLevel": [
              [
                1,
                "1W6"
              ],
              [
                5,
                "1W8"
              ],
              [
                11,
                "1W10"
              ],
              [
                17,
                "1W12"
              ]
            ],
            "ability": "wisdom"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "abilityModifier",
        "ability": "wisdom",
        "bonus": 0,
        "minimum": 1
      },
      "recharge": "longRest"
    },
    "kind": "subclassFeature",
    "origin": "Krieger der Offenen Hand",
    "name": "Unversehrtheit des Körpers",
    "description": "Du erhältst die Fähigkeit, dich selbst zu heilen.\n\nAls Bonusaktion kannst du mit deinem Kampfkünste-Würfel würfeln. Du erhältst eine Anzahl von Trefferpunkten in Höhe des Ergebnisses plus deines Weisheitsmodifikators zurück (mindestens 1 Trefferpunkt).\n\nDie Anzahl der möglichen Anwendungen dieses Merkmals entspricht deinem Weisheitsmodifikator (mindestens einmal). Du erhältst alle verbrauchten Anwendungen nach einer langen Rast zurück."
  },
  {
    "id": "2024:krieger-der-offenen-hand-flinker-schritt",
    "slug": "krieger-der-offenen-hand-flinker-schritt",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 11,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Krieger der Offenen Hand",
    "name": "Flinker Schritt",
    "description": "Wenn du eine andere Bonusaktion als Windschritt ausführst, kannst du Windschritt sofort nach der Bonusaktion ebenfalls ausführen."
  },
  {
    "id": "2024:krieger-der-offenen-hand-vibrierende-handflaeche",
    "slug": "krieger-der-offenen-hand-vibrierende-handflaeche",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "monk",
    "species": null,
    "level": 17,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Krieger der Offenen Hand",
    "name": "Vibrierende Handfläche",
    "description": "Du erhältst die Fähigkeit, tödliche Vibrationen im Körper einer anderen Kreatur auszulösen. Wenn du eine Kreatur mit einem waffenlosen Angriff triffst, kannst du vier Fokuspunkte verbrauchen, um diese nicht spürbaren Vibrationen zu erzeugen. Sie dauern eine Anzahl von Tagen an, die deiner Mönchsstufe entspricht. Die Vibrationen sind harmlos, solange du keine Aktion ausführst, um sie zu beenden. Wenn du alternativ in deinem Zug die Angriffsaktion ausführst, kannst du auf einen der Angriffe verzichten, um die Vibrationen zu beenden. Dazu musst du dich auf derselben Existenzebene befinden wie das Ziel. Wenn du die Vibrationen beendest, muss das Ziel einen Konstitutionsrettungswurf ausführen.\n\nMisslingt der Wurf, so erleidet das Ziel 10W12 Energieschaden, anderenfalls die Hälfte.\n\nDu kannst dieses Merkmal immer nur auf jeweils eine Kreatur wirken. Du kannst die Vibrationen auch harmlos beenden (keine Aktion erforderlich)."
  },
  {
    "id": "2024:paladin-handauflegen",
    "slug": "paladin-handauflegen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [
        {
          "kind": "heal",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "amount": "entered"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      },
      "cost": {
        "pool": "paladin.layOnHands",
        "amount": "entered"
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Handauflegen",
    "description": "Deine gesegnete Berührung kann Wunden heilen. Du hast einen Vorrat an Heilkraft, der nach einer langen Rast aufgefüllt wird. Mit diesem Vorrat kannst du das Fünffache deiner Paladinstufe an Trefferpunkten wiederherstellen.\n\n**Paladinmerkmale**\n\nAls Bonusaktion kannst du eine Kreatur (auch dich selbst) berühren und Kraft aus deinem Vorrat an Heilkraft ziehen, um bei der Kreatur höchstens so viele Trefferpunkte wiederherzustellen, wie noch im Vorrat vorhanden sind.\n\nDu kannst auch 5 Trefferpunkte aus dem Vorrat an Heilkraft verbrauchen, um den Zustand Vergiftet von der Kreatur zu entfernen. Diese Punkte werden nicht als Trefferpunkte der Kreatur wiederhergestellt.\n\n**d s**\n\n| einen | chwurbrechen |\n| --- | --- |\n\nPaladine versuchen, sich nach den höchsten Verhaltensstandards zu richten, doch selbst die Tugendhaftesten können scheitern. Manchmal werden Paladine ihren Schwüren nicht gerecht. Wenn ein Paladin seinen Schwur gebrochen hat, ersucht er üblicherweise um Absolution, leistet als Zeichen der Buße eine Nachtwache oder legt eine Fastenzeit ein. Nach einem Vergebungsritual ist dem\n\nPaladin ein Neuanfang möglich.\n\nBricht dein Paladin seinen Schwur allerdings reuelos, so sprich mit deinem SL. Dein Paladin sollte wahrscheinlich eine geeignetere Unterklasse auswählen oder sogar seine Klasse wechseln."
  },
  {
    "id": "2024:paladin-waffenbeherrschung",
    "slug": "paladin-waffenbeherrschung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Waffenbeherrschung",
    "description": "Deine Vertrautheit mit Waffen erlaubt dir, die Meisterschaftseigenschaften zweier Waffenarten deiner Wahl zu verwenden, sofern du Übung im Umgang mit diesen hast, beispielsweise Langschwerter und Wurfspeere.\n\nWann immer du eine lange Rast beendest, kannst du die Art der ausgewählten Waffen ändern. Beispiel: Du könntest beschließen, die Meisterschaftseigenschaft von Hellebarden und Flegeln zu verwenden."
  },
  {
    "id": "2024:paladin-zauberwirken",
    "slug": "paladin-zauberwirken",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Zauberwirken",
    "description": "Du hast gelernt, durch Gebete und Meditation Zauber zu wirken. Die Regeln zum Zauberwirken findest du unter „Zauber“. Folgende Informationen erklären, wie du diese Regeln mit den Paladinzaubern verwendest, die in der Zauberliste des Paladins weiter hinten in dieser Klassenbeschreibung aufgeführt sind.\n\n**Zauberplätze:** Die Tabelle „Paladinmerkmale“ zeigt, wie viele Zauberplätze dir zum Wirken deiner Zauber ab dem 1. Grad zur Verfügung stehen.\n\nDu erhältst alle verbrauchten Zauberplätze nach einer langen Rast zurück.\n\n**Vorbereitete Zauber ab dem 1. Grad:** Du bereitest die Liste der Zauber ab dem 1. Grad vor, die dir mit diesem Merkmal zur Verfügung stehen. Wähle zu Beginn zwei Paladinzauber des 1. Grades aus.\n\nHeldenmut und Sengendes Niederstrecken werden empfohlen.\n\nDie Anzahl der Zauber auf deiner Liste erhöht sich, wenn du weitere Paladinstufen erhältst, wie in der Spalte „Vorbereitete Zauber“ der Tabelle „Paladinmerkmale“ dargestellt. Wann immer sich diese Anzahl erhöht, wählst du zusätzliche Paladinzauber aus, bis die Anzahl von Zaubern auf deiner Liste der Anzahl in der Tabelle „Paladinmerkmale“ entspricht. Der Grad der ausgewählten Zauber muss dem der verfügbaren Zauberplätze entsprechen. Beispiel: Wenn du ein Paladin der 5. Stufe bist, kann deine Liste vorbereiteter Zauber sechs Paladinzauber des 1. und 2. Grades in beliebiger Kombination enthalten.\n\nWenn ein anderes Paladinmerkmal dir Zauber gibt, die du stets vorbereitet hast, zählen diese Zauber nicht bei der Anzahl von Zaubern, die du mit diesem Merkmal vorbereiten kannst. Ansonsten zählen diese Zauber jedoch als Paladinzauber für dich.\n\n**Deine vorbereiteten Zauber ändern:** Wann immer du eine lange Rast beendest, kannst du einen der Zauber auf deiner Liste durch einen anderen Paladinzauber ersetzen, für den du Zauberplätze hast.\n\n**Attribut zum Zauberwirken:** Dein Attribut zum Wirken der Paladinzauber ist Charisma.\n\n**Zauberfokus:** Du kannst ein heiliges Symbol als Zauberfokus für deine Paladinzauber verwenden."
  },
  {
    "id": "2024:paladin-kampfstil",
    "slug": "paladin-kampfstil",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "feats",
        "category": "fightingStyle"
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Kampfstil",
    "description": "Du erhältst ein Kampfstil-Talent deiner Wahl (Talente siehe „Talente“). Anstatt eins dieser Talente auszuwählen, kannst du dich auch für die Option unten entscheiden.\n\n**Gesegneter Krieger:** Du erlernst zwei Klerikerzaubertricks deiner Wahl (eine Liste der Klerikerzauber findest du im Abschnitt zur Klerikerklasse). Göttliche Führung und Heilige Flamme werden empfohlen. Die ausgewählten Zaubertricks zählen für dich als Paladinzauber, und dein Attribut zum Wirken dieser Zauber ist Charisma. Wann immer du eine Paladinstufe erhältst, kannst du einen dieser Zaubertricks durch einen anderen Klerikerzaubertrick ersetzen."
  },
  {
    "id": "2024:paladin-paladin-niederstrecken",
    "slug": "paladin-paladin-niederstrecken",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Göttliches Niederstrecken",
            "uses": 1,
            "recharge": "longRest"
          }
        ],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 2,
            "names": [
              "Göttliches Niederstrecken"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Paladin-Niederstrecken",
    "description": "Du hast den Zauber Göttliches Niederstrecken stets vorbereitet. Du kannst diesen Zauber wirken, ohne einen Zauberplatz zu verbrauchen, kannst ihn aber erst nach einer langen Rast erneut auf diese Art wirken."
  },
  {
    "id": "2024:paladin-goettliche-macht-fokussieren",
    "slug": "paladin-goettliche-macht-fokussieren",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Göttliche Macht fokussieren",
    "description": "Du kannst göttliche Energie direkt von den Äußeren Ebenen kanalisieren, um magische Effekte zu wirken. Du beginnst mit einem solchen Effekt: Göttliches Gespür (unten beschrieben).\n\nAndere Paladinmerkmale verleihen dir zusätzliche Effektoptionen bei Göttliche Macht fokussieren.\n\nWann immer du Göttliche Macht fokussieren dieser Klasse einsetzt, wählst du aus, welchen Effekt dieser Klasse du bewirkst.\n\nDu kannst Göttliche Macht fokussieren dieser Klasse zweimal anwenden. Wenn du eine kurze Rast beendest, erhältst du eine verbrauchte Anwendung zurück. Du erhältst alle verbrauchten Anwendungen nach einer langen Rast zurück.\n\nDu erhältst eine zusätzliche Anwendung, wenn du die 11. Paladinstufe erreichst.\n\nWenn ein Effekt von Göttliche Macht fokussieren einen Rettungswurf erfordert, entspricht der SG dem Zauberrettungswurf-SG des Merkmals Zauberwirken dieser Klasse.\n\n**Göttliches Gespür:** Als Bonusaktion kannst du dein Bewusstsein öffnen, um celestische Wesen, Unholde und Untote zu erkennen. In den nächsten zehn Minuten – oder bis du kampfunfähig wirst – kennst du den Ort von jeder Kreatur dieser Typen im Abstand von bis zu 18 Metern von dir, und du erkennst den jeweiligen Kreaturentyp. Innerhalb der gleichen Reichweite erkennst du auch Orte und Gegenstände, die geweiht oder entweiht wurden, als würdest du den Zauber Weihen wirken."
  },
  {
    "id": "2024:paladin-paladin-unterklasse",
    "slug": "paladin-paladin-unterklasse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Paladin-Unterklasse",
    "description": "Du erhältst eine Paladin-Unterklasse deiner Wahl. Die Unterklasse Schwur der Hingabe wird nach der Beschreibung dieser Klasse erläutert. Unterklassen sind Spezialisierungen, die dir auf bestimmten Paladinstufen Merkmale gewähren. Du erhältst für den Rest deiner Laufbahn alle Merkmale deiner Unterklasse, die zu deiner aktuellen Paladinstufe oder den niedrigeren Stufen gehören."
  },
  {
    "id": "2024:paladin-attributswerterhoehung",
    "slug": "paladin-attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Attributswerterhöhung",
    "description": "Du erhältst das Talent Attributswerterhöhung (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Du erhältst dieses Merkmal auf der 8., 12. und 16. Paladinstufe erneut."
  },
  {
    "id": "2024:paladin-zusaetzlicher-angriff",
    "slug": "paladin-zusaetzlicher-angriff",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Zusätzlicher Angriff",
    "description": "Du kannst jetzt zweimal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst."
  },
  {
    "id": "2024:paladin-treues-reittier",
    "slug": "paladin-treues-reittier",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Reittier finden",
            "uses": 1,
            "recharge": "longRest"
          }
        ],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 5,
            "names": [
              "Reittier finden"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Treues Reittier",
    "description": "Du kannst ein außerweltliches Reittier herbeirufen. Du hast den Zauber Reittier finden stets vorbereitet.\n\nDu kannst den Zauber auch einmal wirken, ohne einen Zauberplatz zu verbrauchen. Diese Fähigkeit erhältst du nach einer langen Rast zurück."
  },
  {
    "id": "2024:paladin-aura-des-schutzes",
    "slug": "paladin-aura-des-schutzes",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "d20Bonus",
          "scope": {
            "test": "savingThrow"
          },
          "amount": 0
        },
        "when": null,
        "per": null,
        "scale": {
          "kind": "abilityModifier",
          "ability": "charisma",
          "minimum": 1
        }
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Aura des Schutzes",
    "description": "Du hast eine nicht sichtbare beschützende Aura in einer Ausströmung von drei Metern, die von dir ausgeht. Die Aura ist inaktiv, solange du kampfunfähig bist.\n\nDu und deine Verbündeten in der Aura erhaltet einen Bonus in Höhe deines Charismamodifikators (mindestens +1) auf Rettungswürfe.\n\nWenn ein anderer Paladin anwesend ist, kann eine Kreatur nur von jeweils einer Aura des Schutzes (nach ihrer Wahl) profitieren."
  },
  {
    "id": "2024:paladin-gegner-verdammen",
    "slug": "paladin-gegner-verdammen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 9,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Gegner verdammen",
    "description": "Als magische Aktion kannst du eine Anwendung von Göttliche Macht fokussieren dieser Klasse verbrauchen, um Gegnern gehörige Ehrfurcht einzuflößen. Wenn du dein heiliges Symbol oder deine heilige Waffe präsentierst, kannst du auf eine Anzahl von Kreaturen in Höhe deines Charisma modifikators (mindestens eine Kreatur) im Abstand von bis zu 18 Metern von dir zielen, die du sehen kannst. Jedes Ziel muss einen Weisheitsrettungswurf bestehen, oder es ist eine Minute lang – oder bis es Schaden erleidet – verängstigt. Solange es auf diese Art verängstigt ist, kann es in seinen Zügen nur eine der folgenden Handlungen ausführen: sich bewegen, eine Aktion ausführen, eine Bonusaktion ausführen."
  },
  {
    "id": "2024:paladin-aura-der-tapferkeit",
    "slug": "paladin-aura-der-tapferkeit",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 10,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "conditionImmunity",
          "condition": "frightened"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Aura der Tapferkeit",
    "description": "Du und deine Verbündeten innerhalb deiner Aura des Schutzes seid gegen den Zustand Verängstigt immun. Wenn ein verängstigter Verbündeter die Aura betritt, hat der Zustand keine Wirkung auf ihn, solange er sich innerhalb der Aura aufhält."
  },
  {
    "id": "2024:paladin-gleissende-schlaege",
    "slug": "paladin-gleissende-schlaege",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 11,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "weaponDamageDice",
          "dice": "1W8",
          "damageType": "radiant",
          "when": "meleeWeapon"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Gleißende Schläge",
    "description": "Deine Schläge haben jetzt übernatürliche Macht.\n\nWenn du ein Ziel mit einer Nahkampfwaffe oder einem waffenlosen Angriff triffst, erleidet es zusätzlich 1W8 gleißenden Schaden."
  },
  {
    "id": "2024:paladin-erquickende-beruehrung",
    "slug": "paladin-erquickende-beruehrung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [
        {
          "kind": "removeConditions",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0
          },
          "conditions": [
            "stunned",
            "charmed",
            "blinded",
            "paralyzed",
            "deafened",
            "frightened"
          ],
          "pick": "one"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      },
      "cost": {
        "pool": "paladin.layOnHands",
        "amount": 5
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Erquickende Berührung",
    "description": "Wenn du Handauflegen auf eine Kreatur wirkst, kannst du zusätzlich mindestens einen der folgenden Zustände von der Kreatur entfernen:\n\nBetäubt, Bezaubert, Blind, Gelähmt, Taub oder Verängstigt. Du musst für jeden dieser Zustände, den du entfernen willst, 5 Trefferpunkte aus dem Vorrat an Heilkraft von Handauflegen verbrauchen. Diese Punkte werden nicht als Trefferpunkte der Kreatur wiederhergestellt."
  },
  {
    "id": "2024:paladin-aura-ausdehnung",
    "slug": "paladin-aura-ausdehnung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 18,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Aura-Ausdehnung",
    "description": "Deine Aura des Schutzes ist nun eine Ausströmung von neun Metern."
  },
  {
    "id": "2024:paladin-epische-gabe",
    "slug": "paladin-epische-gabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 19,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Paladin",
    "name": "Epische Gabe",
    "description": "Du erhältst ein Epische-Gabe-Talent (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Gabe des Wahren Blicks wird empfohlen."
  },
  {
    "id": "2024:schwur-der-hingabe-heilige-waffe",
    "slug": "schwur-der-hingabe-heilige-waffe",
    "source": "srd521",
    "edition": "2024",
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
          "scaled": [
            {
              "change": {
                "kind": "d20Bonus",
                "scope": {
                  "test": "attackRoll"
                },
                "amount": 0
              },
              "value": {
                "kind": "abilityModifier",
                "ability": "charisma",
                "minimum": 1
              }
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      },
      "cost": {
        "pool": "paladin.channelDivinity",
        "amount": 1
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Schwur der Hingabe",
    "name": "Heilige Waffe",
    "description": "Wenn du die Angriffsaktion ausführst, kannst du eine Anwendung von Göttliche Macht fokussieren verbrauchen, um eine Nahkampfwaffe, die du hältst, mit positiver Energie zu versehen. Deinen Angriffswürfen mit dieser Waffe fügst du zehn Minuten lang – oder bis du dieses Merkmal erneut einsetzt – deinen Charismamodifikator hinzu (mindestens +1), und bei jedem Treffer mit der Waffe bewirkst du ihre normale Schadensart oder gleißenden Schaden.\n\nAußerdem spendet die Waffe in einem Radius von sechs Metern helles Licht und in einem Radius von weiteren sechs Metern dämmriges Licht.\n\nDu kannst diesen Effekt vorzeitig beenden (keine Aktion erforderlich). Der Effekt endet auch, wenn du die Waffe nicht trägst."
  },
  {
    "id": "2024:schwur-der-hingabe-schwurzauber-der-hingabe",
    "slug": "schwur-der-hingabe-schwurzauber-der-hingabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 3,
            "names": [
              "Schild des Glaubens",
              "Schutz vor Gut und Böse"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Beistand",
              "Zone der Wahrheit"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Leuchtfeuer der Hoffnung",
              "Magie bannen"
            ]
          },
          {
            "minLevel": 13,
            "names": [
              "Bewegungsfreiheit",
              "Hüter des Glaubens"
            ]
          },
          {
            "minLevel": 17,
            "names": [
              "Flammenschlag",
              "Heiliges Gespräch"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Schwur der Hingabe",
    "name": "Schwurzauber der Hingabe",
    "description": "Dank der Magie deines Schwurs hast du stets bestimmte Zauber vorbereitet. Wenn du die in der Tabelle „Schwurzauber der Hingabe“ angegebenen Paladinstufen erreichst, hast du fortan stets die aufgeführten Zauber vorbereitet.\n\n**Schwurzauber der Hingabe**\n\n| Paladinstufe | Zauber |\n| --- | --- |\n| 3 | Schild des Glaubens, Schutz vor Gut und Böse |\n| 5 | Beistand, Zone der Wahrheit |\n| 9 | Leuchtfeuer der Hoffnung, Magie bannen |\n| 13 | Bewegungsfreiheit, Hüter des Glaubens |\n| 17 | Flammenschlag, Heiliges Gespräch |"
  },
  {
    "id": "2024:schwur-der-hingabe-aura-der-hingabe",
    "slug": "schwur-der-hingabe-aura-der-hingabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "conditionImmunity",
          "condition": "charmed"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Schwur der Hingabe",
    "name": "Aura der Hingabe",
    "description": "Du und deine Verbündeten innerhalb deiner Aura des Schutzes seid gegen den Zustand Bezaubert immun. Wenn ein bezauberter Verbündeter die Aura betritt, hat der Zustand keine Wirkung auf ihn, solange er sich innerhalb der Aura aufhält."
  },
  {
    "id": "2024:schwur-der-hingabe-schuetzendes-niederstrecken",
    "slug": "schwur-der-hingabe-schuetzendes-niederstrecken",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 15,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Schwur der Hingabe",
    "name": "Schützendes Niederstrecken",
    "description": "Dein magisches Niederstrecken strahlt nun schützende Energie aus. Wann immer du Göttliches Niederstrecken wirkst, habt du und deine Verbündeten Teildeckung, solange sie sich in deiner Aura des Schutzes aufhalten. Die Aura behält diesen Vorzug bis zum Beginn deines nächsten Zugs bei."
  },
  {
    "id": "2024:schwur-der-hingabe-heiliger-nimbus",
    "slug": "schwur-der-hingabe-heiliger-nimbus",
    "source": "srd521",
    "edition": "2024",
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
          "changes": [
            {
              "kind": "rollMode",
              "scope": {
                "test": "savingThrow",
                "against": "fiendsAndUndead"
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
    },
    "abilityIncrease": [],
    "characterClass": "paladin",
    "species": null,
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "kind": "subclassFeature",
    "origin": "Schwur der Hingabe",
    "name": "Heiliger Nimbus",
    "description": "Als Bonusaktion kannst du deine Aura des Schutzes mit heiliger Macht versehen, welche zehn Minuten lang – oder bis du sie beendest (keine Aktion erforderlich) – die unten beschriebenen Vorzüge gewährt. Du kannst dieses Merkmal erst nach einer langen Rast erneut verwenden. Alternativ kannst du die Anwendung wiederherstellen, indem du einen Zauberplatz des 5. Grades verbrauchst (keine Aktion erforderlich).\n\n**Gleißender Schaden:** Wann immer ein Gegner seinen Zug in der Aura beginnt, erleidet er gleißenden Schaden in Höhe deines Charismamodifikators plus deines Übungsbonus.\n\n**Heiliger Schutz:** Du bist bei allen Rettungswürfen im Vorteil, zu denen Unholde oder Untote dich zwingen.\n\n**Sonnenlicht:** Die Aura ist von hellem Licht erfüllt, bei dem es sich um Sonnenlicht handelt."
  },
  {
    "id": "2024:waldlaeufer-erzfeind",
    "slug": "waldlaeufer-erzfeind",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Zeichen des Jägers",
            "uses": {
              "resource": "ranger.favoredEnemy"
            },
            "recharge": "longRest"
          }
        ],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 1,
            "names": [
              "Zeichen des Jägers"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Erzfeind",
    "description": "Du hast den Zauber Zeichen des Jägers stets vorbereitet. Du kannst ihn zweimal wirken, ohne einen Zauberplatz zu verbrauchen. Du erhältst alle verbrauchten Anwendungen dieser Fähigkeit nach einer langen Rast zurück.\n\nDie Anzahl möglicher Anwendungen ohne Zauberplatz erhöht sich, wenn du bestimmte Waldläuferstufen erreichst, wie in der Spalte „Erzfeind“ der Tabelle „Waldläufermerkmale“ dargestellt."
  },
  {
    "id": "2024:waldlaeufer-waffenbeherrschung",
    "slug": "waldlaeufer-waffenbeherrschung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Waffenbeherrschung",
    "description": "Deine Vertrautheit mit Waffen erlaubt dir, die Meisterschaftseigenschaften zweier Waffenarten deiner Wahl zu verwenden, sofern du Übung im Umgang mit diesen hast, beispielsweise Langbögen und Kurzschwerter.\n\nWann immer du eine lange Rast beendest, kannst du die Art der ausgewählten Waffen ändern. Beispiel: Du könntest beschließen, die Meisterschaftseigenschaft von Krummsäbeln und Langschwertern zu verwenden."
  },
  {
    "id": "2024:waldlaeufer-zauberwirken",
    "slug": "waldlaeufer-zauberwirken",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Zauberwirken",
    "description": "Du hast gelernt, die magische Essenz der Natur zu kanalisieren, um Zauber zu wirken. Die Regeln zum Zauberwirken findest du unter „Zauber“. Folgende Informationen erklären, wie du diese Regeln mit den Waldläuferzaubern verwendest, die in der Zauberliste des Waldläufers weiter hinten in dieser Klassenbeschreibung aufgeführt sind.\n\n**Zauberplätze:** Die Tabelle „Waldläufermerkmale“ zeigt, wie viele Zauberplätze dir zum Wirken deiner Zauber ab dem 1. Grad zur Verfügung stehen.\n\nDu erhältst alle verbrauchten Zauberplätze nach einer langen Rast zurück.\n\n**Vorbereitete Zauber ab dem 1. Grad:** Du bereitest die Liste der Zauber ab dem 1. Grad vor, die dir mit diesem Merkmal zur Verfügung stehen. Wähle zu Beginn zwei Waldläuferzauber des 1. Grades aus. Fesselnder Schlag und Wunden heilen werden empfohlen.\n\nDie Anzahl der Zauber auf deiner Liste erhöht sich, wenn du weitere Waldläuferstufen erhältst, wie in der Spalte „Vorbereitete Zauber“ der Tabelle „Waldläufermerkmale“ dargestellt. Wann immer sich diese Anzahl erhöht, wählst du zusätzliche Waldläuferzauber aus, bis die Anzahl von Zaubern auf deiner Liste der Anzahl in der Tabelle „Waldläufermerkmale“ entspricht. Der Grad der ausgewählten Zauber muss dem der verfügbaren Zauberplätze entsprechen. Beispiel: Wenn du ein Waldläufer der 5. Stufe bist, kann deine Liste vorbereiteter Zauber sechs Waldläuferzauber des 1. und 2. Grades in beliebiger Kombination enthalten.\n\nWenn ein anderes Waldläufermerkmal dir Zauber gibt, die du stets vorbereitet hast, zählen diese Zauber nicht bei der Anzahl von Zaubern, die du mit diesem Merkmal vorbereiten kannst. Ansonsten zählen diese Zauber jedoch als Waldläuferzauber für dich.\n\n**Deine vorbereiteten Zauber ändern:** Wann immer du eine lange Rast beendest, kannst du einen der Zauber auf deiner Liste durch einen anderen Waldläuferzauber ersetzen, für den du Zauberplätze hast.\n\n**Attribut zum Zauberwirken:** Dein Attribut zum Wirken der Waldläuferzauber ist Weisheit.\n\n**Zauberfokus:** Du kannst einen Druidischen Fokus als Zauberfokus für deine Waldläuferzauber verwenden."
  },
  {
    "id": "2024:waldlaeufer-geschickte-erkundung",
    "slug": "waldlaeufer-geschickte-erkundung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "expertise"
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Geschickte Erkundung",
    "description": "Dank deiner Reisen erhältst du die folgenden Vorzüge:\n\n**Expertise:** Wähle eine deiner Fertigkeiten aus, in denen du geübt bist, aber keine Expertise hast. Du erhältst Expertise in dieser Fertigkeit.\n\n**Sprachen:** Du kennst zwei Sprachen deiner Wahl aus den Sprachentabellen unter „Charaktererstellung“."
  },
  {
    "id": "2024:waldlaeufer-kampfstil",
    "slug": "waldlaeufer-kampfstil",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "feats",
        "category": "fightingStyle"
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Kampfstil",
    "description": "Du erhältst ein Kampfstil-Talent deiner Wahl (siehe „Talente“). Anstatt eins dieser Talente auszuwählen, kannst du dich auch für die Option unten entscheiden.\n\n**Druidischer Krieger:** Du erlernst zwei Druidenzaubertricks deiner Wahl (siehe Liste der Druidenzauber im Abschnitt zur Druidenklasse). Göttliche Führung und Sternenfunke werden empfohlen. Die ausgewählten Zaubertricks zählen für dich als Waldläuferzauber, und dein Attribut zum Wirken dieser Zauber ist Weisheit. Wann immer du eine Waldläuferstufe erhältst, kannst du einen dieser Zaubertricks durch einen anderen Waldläuferzaubertrick ersetzen."
  },
  {
    "id": "2024:waldlaeufer-waldlaeufer-unterklasse",
    "slug": "waldlaeufer-waldlaeufer-unterklasse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Waldläufer-Unterklasse",
    "description": "Du erhältst eine Waldläufer-Unterklasse deiner Wahl. Die Unterklasse Jäger wird nach der Beschreibung dieser Klasse erläutert. Unterklassen sind Spezialisierungen, die dir auf bestimmten Waldläuferstufen Merkmale gewähren. Du erhältst für den Rest deiner Laufbahn alle Merkmale deiner Unterklasse, die zu deiner aktuellen Waldläuferstufe oder den niedrigeren Stufen gehören."
  },
  {
    "id": "2024:waldlaeufer-attributswerterhoehung",
    "slug": "waldlaeufer-attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Attributswerterhöhung",
    "description": "Du erhältst das Talent Attributswerterhöhung (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Du erhältst dieses Merkmal auf der 8., 12. und 16. Waldläuferstufe erneut."
  },
  {
    "id": "2024:waldlaeufer-zusaetzlicher-angriff",
    "slug": "waldlaeufer-zusaetzlicher-angriff",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Zusätzlicher Angriff",
    "description": "Du kannst jetzt zweimal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst."
  },
  {
    "id": "2024:waldlaeufer-vagabund",
    "slug": "waldlaeufer-vagabund",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "stat",
          "stat": "speed",
          "operation": "add",
          "value": 3
        },
        "when": "noHeavyArmor",
        "per": null
      },
      {
        "target": "sheet",
        "change": {
          "kind": "movement",
          "mode": "climb",
          "value": "walking"
        },
        "when": "noHeavyArmor",
        "per": null
      },
      {
        "target": "sheet",
        "change": {
          "kind": "movement",
          "mode": "swim",
          "value": "walking"
        },
        "when": "noHeavyArmor",
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Vagabund",
    "description": "Deine Bewegungsrate erhöht sich um drei Meter, sofern du keine schwere Rüstung trägst.\n\nAußerdem hast du eine Kletterbewegungsrate und eine Schwimmbewegungsrate in Höhe deiner Bewegungsrate."
  },
  {
    "id": "2024:waldlaeufer-expertise",
    "slug": "waldlaeufer-expertise",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 9,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "expertise"
      },
      "count": {
        "kind": "fixed",
        "count": 2
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Expertise",
    "description": "Wähle zwei deiner Fertigkeiten aus, in denen du geübt bist, aber keine Expertise hast. Du erhältst Expertise in diesen Fertigkeiten."
  },
  {
    "id": "2024:waldlaeufer-unermuedlichkeit",
    "slug": "waldlaeufer-unermuedlichkeit",
    "source": "srd521",
    "edition": "2024",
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
            "dice": "1W8",
            "ability": "wisdom"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 10,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "abilityModifier",
        "ability": "wisdom",
        "bonus": 0,
        "minimum": 1
      },
      "recharge": "longRest"
    },
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Unermüdlichkeit",
    "description": "Nun helfen dir Urkräfte bei deinen Reisen und gewähren dir folgende Vorzüge:\n\n**Temporäre Trefferpunkte:** Als magische Aktion kannst du dir eine Anzahl von temporären Trefferpunkten in Höhe von 1W8 plus deinem Weisheitsmodifikator verleihen (mindestens 1).\n\nDie Anzahl der möglichen Anwendungen dieser Aktion entspricht deinem Weisheitsmodifikator (mindestens einmal). Du erhältst alle verbrauchten Anwendungen nach einer langen Rast zurück.\n\n**Erschöpfung verringern:** Wann immer du eine kurze Rast beendest, wird deine Erschöpfungsstufe (sofern vorhanden) um 1 verringert."
  },
  {
    "id": "2024:waldlaeufer-unermuedlicher-jaeger",
    "slug": "waldlaeufer-unermuedlicher-jaeger",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 13,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Unermüdlicher Jäger",
    "description": "Deine Konzentration auf den Zauber Zeichen des Jägers wird nicht unterbrochen, wenn du Schaden erleidest."
  },
  {
    "id": "2024:waldlaeufer-naturschleier",
    "slug": "waldlaeufer-naturschleier",
    "source": "srd521",
    "edition": "2024",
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
          "changes": [],
          "condition": "invisible"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "abilityModifier",
        "ability": "wisdom",
        "bonus": 0,
        "minimum": 1
      },
      "recharge": "longRest"
    },
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Naturschleier",
    "description": "Du beschwörst Geister der Natur, um dich auf magische Art zu verstecken. Als Bonusaktion kannst du dir bis zum Ende deines nächsten Zugs den Zustand Unsichtbar verleihen.\n\nDie Anzahl der möglichen Anwendungen dieses Merkmals entspricht deinem Weisheitsmodifikator (mindestens einmal). Du erhältst alle verbrauchten Anwendungen nach einer langen Rast zurück."
  },
  {
    "id": "2024:waldlaeufer-praeziser-jaeger",
    "slug": "waldlaeufer-praeziser-jaeger",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 17,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Präziser Jäger",
    "description": "Du bist bei Angriffswürfen gegen die Kreatur, die aktuell von deinem Zauber Zeichen des Jägers markiert ist, im Vorteil."
  },
  {
    "id": "2024:waldlaeufer-wildes-gespuer",
    "slug": "waldlaeufer-wildes-gespuer",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 18,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "sense",
          "sense": "blindsight",
          "value": 9
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Wildes Gespür",
    "description": "Deine Verbindung mit den Kräften der Natur gewährt dir Blindsicht mit eine Reichweite von neun Metern."
  },
  {
    "id": "2024:waldlaeufer-epische-gabe",
    "slug": "waldlaeufer-epische-gabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 19,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Epische Gabe",
    "description": "Du erhältst ein Epische-Gabe-Talent (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Gabe des Dimensionsreisens wird empfohlen."
  },
  {
    "id": "2024:waldlaeufer-feindestoeter",
    "slug": "waldlaeufer-feindestoeter",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Waldläufer",
    "name": "Feindestöter",
    "description": "Der Schadenswürfel deines Zaubers Zeichen des Jägers ist jetzt ein W10 statt eines W6."
  },
  {
    "id": "2024:jaeger-beute-des-jaegers",
    "slug": "jaeger-beute-des-jaegers",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Jäger",
    "name": "Beute des Jägers",
    "description": "Du erhältst eine der folgenden Merkmal-Optionen nach deiner Wahl. Wann immer du eine kurze oder lange Rast beendest, kannst du die ausgewählte Option durch eine andere ersetzen.\n\n**Hordenbrecher:** Einmal in jedem deiner Züge kannst du, wenn du einen Waffenangriff ausführst, einen weiteren Angriff auf eine andere Kreatur im Abstand von bis zu 1,5 Metern vom ursprünglichen Ziel sowie innerhalb der Waffenreichweite ausführen, sofern du die andere Kreatur in diesem Zug noch nicht angegriffen hast.\n\n**Kolossschlächter:** Deine Hartnäckigkeit kann selbst die zähesten Gegner zermürben. Wenn du eine Kreatur mit einer Waffe triffst, bewirkt diese zusätzlich 1W8 Schaden, sofern das Ziel nicht mehr all seine Trefferpunkte hat. Du kannst diesen zusätzlichen Schaden nur einmal pro Zug bewirken."
  },
  {
    "id": "2024:jaeger-jaegerkunde",
    "slug": "jaeger-jaegerkunde",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Jäger",
    "name": "Jägerkunde",
    "description": "Du kannst die Kräfte der Natur beschwören, um bestimmte Stärken und Schwächen deiner Beute zu enthüllen. Wenn eine Kreatur mit deinem Zeichen des Jägers markiert ist, erkennst du, ob diese Kreatur Immunitäten, Resistenzen oder Anfälligkeiten hat, und wenn ja, welche."
  },
  {
    "id": "2024:jaeger-defensive-taktiken",
    "slug": "jaeger-defensive-taktiken",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Jäger",
    "name": "Defensive Taktiken",
    "description": "Du erhältst eine der folgenden Merkmal-Optionen nach deiner Wahl. Wann immer du eine kurze oder lange Rast beendest, kannst du die ausgewählte Option durch eine andere ersetzen.\n\n**Der Horde entkommen:** Gelegenheitsangriffe auf dich sind im Nachteil.\n\n**Verteidigung gegen Mehrfachangriffe:** Wenn eine Kreatur dich mit einem Angriffswurf trifft, ist sie in diesem Zug bei allen anderen Angriffswürfen gegen dich im Nachteil."
  },
  {
    "id": "2024:jaeger-beute-des-ueberlegenen-jaegers",
    "slug": "jaeger-beute-des-ueberlegenen-jaegers",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 11,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Jäger",
    "name": "Beute des überlegenen Jägers",
    "description": "Einmal pro Zug kannst du, wenn du einer mit deinem Zeichen des Jägers markierten Kreatur Schaden zufügst, den zusätzlichen Schaden des Zaubers noch einer weiteren Kreatur im Abstand von bis zu neun Metern vom ersten Ziel zufügen, die du sehen kannst."
  },
  {
    "id": "2024:jaeger-verteidigung-des-ueberlegenen-jaegers",
    "slug": "jaeger-verteidigung-des-ueberlegenen-jaegers",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "ranger",
    "species": null,
    "level": 15,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Jäger",
    "name": "Verteidigung des überlegenen Jägers",
    "description": "Wenn du Schaden erleidest, kannst du eine Reaktion ausführen, um dir bis zum Ende des aktuellen Zugs Resistenz gegen diesen Schaden und jeden anderen Schaden der gleichen Art zu verleihen."
  },
  {
    "id": "2024:schurke-diebessprache",
    "slug": "schurke-diebessprache",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Diebessprache",
    "description": "Du hast verschiedene Sprachen in den Gemeinschaften gelernt, in denen du dir deine Schurkentalente zugelegt hast. Du beherrschst die Diebessprache und eine andere Sprache deiner Wahl, die du aus den Sprachentabellen unter „Charaktererstellung“ auswählen kannst."
  },
  {
    "id": "2024:schurke-expertise",
    "slug": "schurke-expertise",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "expertise"
      },
      "count": {
        "kind": "steps",
        "steps": [
          [
            1,
            2
          ],
          [
            6,
            4
          ]
        ]
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Expertise",
    "description": "Du erhältst Expertise in zwei Fertigkeiten deiner Wahl, in denen du geübt bist. Fingerfertigkeit und Heimlichkeit werden empfohlen, wenn du in ihnen geübt bist.\n\nAuf der 6. Schurkenstufe erhältst du Expertise in zwei weiteren Fertigkeiten deiner Wahl, in denen du geübt bist."
  },
  {
    "id": "2024:schurke-hinterhaeltiger-angriff",
    "slug": "schurke-hinterhaeltiger-angriff",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Hinterhältiger Angriff",
    "description": "Du weißt, wie man die Ablenkung eines Gegners ausnutzt und subtil zuschlägt. Einmal pro Zug kannst du einer Kreatur, die du mit einem Angriffswurf triffst, 1W6 zusätzlichen Schaden zufügen, sofern du beim Wurf im Vorteil bist und eine Finesse- oder Fernkampfwaffe einsetzt.\n\nDer zusätzliche Schaden ist von der gleichen Art wie der Schaden der Waffe.\n\nEs ist kein Vorteil beim Angriffswurf erforderlich, wenn mindestens einer deiner Verbündeten sich im Abstand von bis zu 1,5 Metern vom Ziel befindet, sofern der Verbündete nicht kampfunfähig ist und du beim Angriffswurf nicht im Nachteil bist.\n\nDer zusätzliche Schaden wird erhöht, wenn du weitere Schurkenstufen erhältst, wie in der Spalte „Hinterhältiger Angriff“ der Tabelle „Schurkenmerkmale“ dargestellt."
  },
  {
    "id": "2024:schurke-waffenbeherrschung",
    "slug": "schurke-waffenbeherrschung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Waffenbeherrschung",
    "description": "Deine Vertrautheit mit Waffen erlaubt dir, die Meisterschaftseigenschaften zweier Waffenarten deiner Wahl zu verwenden, sofern du Übung im Umgang mit diesen hast, beispielsweise Dolche und Kurzbögen.\n\nWann immer du eine lange Rast beendest, kannst du die Art der ausgewählten Waffen ändern. Beispiel: Du könntest beschließen, die Meisterschaftseigenschaft von Krummsäbeln und Kurzschwertern zu verwenden."
  },
  {
    "id": "2024:schurke-raffinierte-aktion",
    "slug": "schurke-raffinierte-aktion",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Raffinierte Aktion",
    "description": "Dank deiner Auffassungsgabe und deiner Beweglichkeit kannst du dich besonders schnell bewegen und rasch handeln. In deinem Zug kannst du eine der folgenden Aktionen als Bonusaktion ausführen: Rückzug, Spurt oder Verstecken."
  },
  {
    "id": "2024:schurke-schurken-unterklasse",
    "slug": "schurke-schurken-unterklasse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Schurken-Unterklasse",
    "description": "Du erhältst eine Schurken-Unterklasse deiner Wahl. Die Unterklasse Dieb wird nach der Beschreibung dieser Klasse erläutert. Unterklassen sind Spezialisierungen, die dir auf bestimmten Schurkenstufen Merkmale gewähren. Du erhältst für den Rest deiner Laufbahn alle Merkmale deiner Unterklasse, die zu deiner aktuellen Schurkenstufe oder den niedrigeren Stufen gehören."
  },
  {
    "id": "2024:schurke-zielsicher",
    "slug": "schurke-zielsicher",
    "source": "srd521",
    "edition": "2024",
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
              "kind": "rollMode",
              "scope": {
                "test": "attackRoll"
              },
              "mode": "advantage"
            },
            {
              "kind": "stat",
              "stat": "speed",
              "operation": "set",
              "value": 0
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Zielsicher",
    "description": "Als Bonusaktion bewirkst du, dass dein nächster Angriffswurf im aktuellen Zug im Vorteil ist. Du kannst dieses Merkmal nur anwenden, wenn du dich in diesem Zug noch nicht bewegt hast. Nach der Bonusaktion beträgt deine Bewegungsrate bis zum Ende des Zugs 0."
  },
  {
    "id": "2024:schurke-attributswerterhoehung",
    "slug": "schurke-attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Attributswerterhöhung",
    "description": "Du erhältst das Talent Attributswerterhöhung (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Du erhältst dieses Merkmal auf der 8., 10., 12. und 16. Schurkenstufe erneut."
  },
  {
    "id": "2024:schurke-raffinierter-schlag",
    "slug": "schurke-raffinierter-schlag",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Raffinierter Schlag",
    "description": "Du hast raffinierte Methoden entwickelt, deinen Hinterhältigen Angriff einzusetzen. Wenn du mit diesem Schaden bewirkst, kannst du einen der folgenden Effekte von Raffinierter Schlag hinzufügen. Jeder Effekt hat Würfelkosten in Form der Schadenswürfel für Hinterhältiger Angriff, auf die du verzichten musst, um den Effekt hinzuzufügen. Du musst diese Würfel vor dem Wurf entfernen, und der Effekt tritt auf, sobald der Schaden des Angriffs bewirkt wurde. Beispiel: Wenn du den Gift-Effekt hinzufügst, entfernst du 1W6 von den Schadenswürfeln des Hinterhältigen Angriffs, bevor du würfelst.\n\nWenn ein Effekt von Raffinierter Schlag einen Rettungswurf erfordert, entspricht der SG 8 plus deinem Geschicklichkeitsmodifikator plus deinem Übungsbonus.\n\n**Fällen (Kosten: 1W6):** Wenn das Ziel von höchstens großer Größe ist, muss es einen Geschicklichkeitsrettungswurf bestehen, oder es wird umgestoßen.\n\n**Gift (Kosten: 1W6):** Du fügst deinem Schlag ein Toxin hinzu, welches das Ziel zu einem Konstitutionsrettungswurf zwingt. Misslingt der Wurf, so ist die Kreatur eine Minute lang vergiftet. Das vergiftete Ziel wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt.\n\nDu musst eine Giftmischerausrüstung bei dir haben, um diesen Effekt zu bewirken.\n\n**Zurückziehen (Kosten: 1W6):** Sofort nach dem Angriff nutzt du bis zur Hälfte deiner Bewegungsrate, ohne Gelegenheitsangriffe zu provozieren."
  },
  {
    "id": "2024:schurke-unglaubliches-ausweichen",
    "slug": "schurke-unglaubliches-ausweichen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Unglaubliches Ausweichen",
    "description": "Trifft dich ein Angreifer, den du sehen kannst, mit einem Angriffswurf, so kannst du eine Reaktion ausführen, um den Schaden des Angriffs zu halbieren (abgerundet)."
  },
  {
    "id": "2024:schurke-entrinnen",
    "slug": "schurke-entrinnen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Entrinnen",
    "description": "Du kannst bestimmten Gefahren geschickt ausweichen. Bist du einem Effekt ausgesetzt, der dir einen Geschicklichkeitsrettungswurf erlaubt, um den Schaden zu halbieren, so erleidest du stattdessen bei einem Erfolg gar keinen und bei einem Misserfolg den halben Schaden. Du kannst dieses Merkmal nicht einsetzen, wenn du kampfunfähig bist."
  },
  {
    "id": "2024:schurke-verlaessliches-talent",
    "slug": "schurke-verlaessliches-talent",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "minimumRoll",
          "scope": {
            "test": "abilityCheck"
          },
          "value": 10,
          "proficientOnly": true
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Verlässliches Talent",
    "description": "Wann immer du einen Attributswurf ausführst, der eine deiner Übungen in Fertigkeiten oder im Umgang mit Werkzeug nutzt, kannst du ein W20-Ergebnis von 9 oder darunter als 10 werten."
  },
  {
    "id": "2024:schurke-verbesserter-raffinierter-schlag",
    "slug": "schurke-verbesserter-raffinierter-schlag",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 11,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Verbesserter Raffinierter Schlag",
    "description": "Wenn du mit Hinterhältiger Angriff Schaden bewirkst, kannst du bis zu zwei der folgenden Effekte von Raffinierter Schlag hinzufügen, sofern du die jeweiligen Würfelkosten bezahlst."
  },
  {
    "id": "2024:schurke-hinterhaeltige-schlaege",
    "slug": "schurke-hinterhaeltige-schlaege",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Hinterhältige Schläge",
    "description": "Du hast dich in neuen Methoden geübt, deinen Hinterhältigen Angriff auf besonders verschlagene Art auszuführen. Nun stehen folgende Effekte von Raffinierter Schlag zur Auswahl:\n\n**Irritieren (Kosten: 2W6):** Das Ziel muss einen Konstitutionsrettungswurf bestehen, oder es kann in seinem nächsten Zug nur eine der folgenden Handlungen vollziehen: sich bewegen, eine Aktion ausführen oder eine Bonusaktion ausführen.\n\n**Lahmlegen (Kosten: 6W6):** Das Ziel muss einen Konstitutionsrettungswurf bestehen, andernfalls ist es eine Minute lang – oder bis es Schaden erleidet – bewusstlos. Das bewusstlose Ziel wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt.\n\n**Verdunkeln (Kosten: 3W6):** Das Ziel muss einen Geschicklichkeitsrettungswurf bestehen, oder es ist bis zum Ende seines nächsten Zugs blind."
  },
  {
    "id": "2024:schurke-entschluepfender-geist",
    "slug": "schurke-entschluepfender-geist",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [
          "wisdom",
          "charisma"
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 15,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Entschlüpfender Geist",
    "description": "Dein raffinierter Verstand ist außergewöhnlich schwierig zu kontrollieren. Du erhältst Übung in Weisheits- und Charismarettungswürfen."
  },
  {
    "id": "2024:schurke-schwer-zu-fassen",
    "slug": "schurke-schwer-zu-fassen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 18,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Schwer zu fassen",
    "description": "Du kannst derart gut ausweichen, dass Angreifer kaum noch die Oberhand gegen dich gewinnen.\n\nKein Angriffswurf gegen dich kann im Vorteil sein, solange du nicht kampfunfähig bist."
  },
  {
    "id": "2024:schurke-epische-gabe",
    "slug": "schurke-epische-gabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 19,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Epische Gabe",
    "description": "Du erhältst ein Epische-Gabe-Talent (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Gabe des Nachtgeists wird empfohlen."
  },
  {
    "id": "2024:schurke-glueckstreffer",
    "slug": "schurke-glueckstreffer",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Schurke",
    "name": "Glückstreffer",
    "description": "Du bist beneidenswert gut darin, Erfolg zu haben, wenn es darauf ankommt. Wenn du bei einer W20-Prüfung scheiterst, kannst du das Ergebnis in eine 20 verwandeln.\n\nDu kannst dieses Merkmal erst nach einer kurzen oder langen Rast erneut verwenden."
  },
  {
    "id": "2024:dieb-flinke-finger",
    "slug": "dieb-flinke-finger",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Dieb",
    "name": "Flinke Finger",
    "description": "Als Bonusaktion kannst du eine der folgenden Optionen ausführen:\n\n**Einen Gegenstand verwenden:** Führe die Verwenden-Aktion oder die magische Aktion aus, um einen magischen Gegenstand zu verwenden, der diese Aktion erfordert.\n\n**Fingerfertigkeit:** Führe einen Geschicklichkeitswurf (Fingerfertigkeit) aus, um mit Diebeswerkzeug ein Schloss zu knacken, eine Falle zu entschärfen oder um einen Taschendiebstahl auszuführen."
  },
  {
    "id": "2024:dieb-kletteraffe",
    "slug": "dieb-kletteraffe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "movement",
          "mode": "climb",
          "value": "walking"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Dieb",
    "name": "Kletteraffe",
    "description": "Du bist darin ausgebildet, an besonders schwierig zu erreichende Orte zu gelangen, was dir diese Vorzüge gewährt:\n\n**Kletterer:** Du erhältst eine Kletterbewegungsrate in Höhe deiner Bewegungsrate.\n\n**Springer:** Du kannst deine Sprungdistanz anhand deiner Geschicklichkeit anstatt deiner Stärke bestimmen."
  },
  {
    "id": "2024:dieb-ausserordentliches-schleichen",
    "slug": "dieb-ausserordentliches-schleichen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 9,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Dieb",
    "name": "Außerordentliches Schleichen",
    "description": "Du erhältst bei Raffinierter Schlag folgende Option:\n\n**Heimlicher Angriff (Kosten: 1W6):** Wenn du aufgrund der Verstecken-Aktion unsichtbar bist, wird die Unsichtbarkeit nicht durch diesen Angriff beendet, sofern du den Zug hinter Dreivierteldeckung oder vollständiger Deckung beendest."
  },
  {
    "id": "2024:dieb-magischen-gegenstand-verwenden",
    "slug": "dieb-magischen-gegenstand-verwenden",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 13,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Dieb",
    "name": "Magischen Gegenstand verwenden",
    "description": "Du hast gelernt, magische Gegenstände optimal zu nutzen, was dir folgende Vorzüge gewährt:\n\n**Einstimmung:** Du kannst dich auf bis zu vier magische Gegenstände auf einmal einstimmen.\n\n**Ladungen:** Wann immer du eine Eigenschaft eines magischen Gegenstands verwendest, die Ladungen verbraucht, würfle mit 1W6. Bei einem Ergebnis von 6 verwendest du die Eigenschaft, ohne eine Ladung zu verbrauchen.\n\n**Schriftrollen:** Du kannst alle Zauberschriftrollen verwenden, und dein Attribut zum Wirken der Zauber ist Intelligenz. Zaubertricks und Zauber des 1. Grades kannst du zuverlässig wirken. Wenn die Schriftrolle einen Zauber höheren Grades enthält, musst du zunächst einen Intelligenzwurf (Arkane Kunde) bestehen (SG 10 plus Zaubergrad). Bei einem Erfolg wirkst du den Zauber von der Schriftrolle. Misslingt der Wurf, so löst die Schriftrolle sich auf."
  },
  {
    "id": "2024:dieb-reflexe-eines-diebes",
    "slug": "dieb-reflexe-eines-diebes",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "rogue",
    "species": null,
    "level": 17,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Dieb",
    "name": "Reflexe eines Diebes",
    "description": "Du bist versiert darin, Hinterhalte zu legen und rasch aus Gefahren zu entkommen. In der ersten Runde jedes Kampfs kannst du zwei Züge ausführen. Du führst den ersten Zug mit deiner normalen Initiative und den zweiten Zug mit deiner Initiative minus 10 aus."
  },
  {
    "id": "2024:zauberer-zauberwirken",
    "slug": "zauberer-zauberwirken",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Zauberer",
    "name": "Zauberwirken",
    "description": "Mithilfe deiner intuitiven Magie kannst du Zauber wirken. Die Regeln zum Zauberwirken findest du unter „Zauber“. Folgende Informationen erklären, wie du diese Regeln mit den Zaubererzaubern verwendest, die in der Zauberliste des Zauberers weiter hinten in dieser Klassenbeschreibung aufgeführt sind.\n\n**Zaubertricks:** Du kennst vier Zaubererzaubertricks deiner Wahl. Explosion der Zauberei, Licht, Schockgriff und Taschenspielerei werden empfohlen. Wann immer du eine Zaubererstufe erhältst, kannst du einen deiner Zaubertricks dieses Merkmals durch einen anderen Zaubererzaubertrick deiner Wahl ersetzen.\n\nAuf der 4. und 10. Zaubererstufe erlernst du jeweils einen weiteren Zaubererzaubertrick deiner Wahl, wie in der Spalte „Zaubertricks“ der Tabelle „Zauberermerkmale“ dargestellt.\n\n**Zauberplätze:** Die Tabelle „Zauberermerkmale“ zeigt, wie viele Zauberplätze dir zum Wirken deiner Zauber ab dem 1. Grad zur Verfügung stehen.\n\nDu erhältst alle verbrauchten Zauberplätze nach einer langen Rast zurück.\n\n**Vorbereitete Zauber ab dem 1. Grad:** Du bereitest die Liste der Zauber ab dem 1. Grad vor, die dir mit diesem Merkmal zur Verfügung stehen. Wähle zu Beginn zwei Zaubererzauber des 1. Grades aus.\n\nBrennende Hände und Magie entdecken werden empfohlen.\n\nDie Anzahl der Zauber auf deiner Liste erhöht sich, wenn du weitere Zaubererstufen erhältst, wie in der Spalte „Vorbereitete Zauber“ der Tabelle „Zauberermerkmale“ dargestellt. Wann immer sich diese Anzahl erhöht, wählst du zusätzliche Zaubererzauber aus, bis die Anzahl von Zaubern auf deiner Liste der Anzahl in der Tabelle „Zauberermerkmale“ entspricht. Der Grad der ausgewählten Zauber muss dem der verfügbaren Zauberplätze entsprechen. Beispiel: Wenn du ein Zauberer der 3. Stufe bist, kann deine Liste vorbereiteter Zauber sechs Zaubererzauber des 1. und 2. Grades in beliebiger Kombination enthalten.\n\nWenn ein anderes Zauberermerkmal dir Zauber gibt, die du stets vorbereitet hast, zählen diese Zauber nicht bei der Anzahl von Zaubern, die du mit diesem Merkmal vorbereiten kannst. Ansonsten zählen diese Zauber jedoch als Zaubererzauber für dich.\n\n**Deine vorbereiteten Zauber ändern:** Wann immer du eine Zaubererstufe erhältst, kannst du einen der Zauber auf deiner Liste durch einen anderen Zaubererzauber ersetzen, für den du Zauberplätze hast.\n\n**Attribut zum Zauberwirken:** Dein Attribut zum Wirken der Zaubererzauber ist Charisma.\n\n**Zauberfokus:** Du kannst einen arkanen Fokus als Zauberfokus für deine Zaubererzauber verwenden."
  },
  {
    "id": "2024:zauberer-intuitive-zauberei",
    "slug": "zauberer-intuitive-zauberei",
    "source": "srd521",
    "edition": "2024",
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
            "rounds": 10
          },
          "changes": [
            {
              "kind": "stat",
              "stat": "spellSaveDc",
              "operation": "add",
              "value": 1
            }
          ]
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      },
      "cost": {
        "pool": "sorcerer.innateSorcery",
        "amount": 1
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Zauberer",
    "name": "Intuitive Zauberei",
    "description": "Ein Ereignis in deiner Vergangenheit hat sein unauslöschliches Zeichen hinterlassen und dich mit schwelender Magie erfüllt. Als Bonusaktion kannst du diese Magie eine Minute lang entfesseln. Während dieser Dauer erhältst du die folgenden Vorzüge:\n\n- Der Zauberrettungswurf-SG deiner Zaubererzauber wird um 1 erhöht.\n- Bei den Angriffswürfen der Zaubererzauber, die du wirkst, bist du im Vorteil.\n\nDu kannst dieses Merkmal zweimal anwenden und erhältst alle verbrauchten Anwendungen nach einer langen Rast zurück."
  },
  {
    "id": "2024:zauberer-metamagie",
    "slug": "zauberer-metamagie",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Metamagie",
        "names": null
      },
      "count": {
        "kind": "steps",
        "steps": [
          [
            2,
            2
          ],
          [
            10,
            4
          ],
          [
            17,
            6
          ]
        ]
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Zauberer",
    "name": "Metamagie",
    "description": "Deine Magie kommt aus deinem Inneren, daher kannst du deine Zauber nach deinen Wünschen ändern. Du erhältst zwei Metamagie-Optionen deiner Wahl unter „Metamagie-Optionen“ weiter hinten in der Beschreibung dieser Klasse.\n\nDie ausgewählten Optionen verwendest du, um Zauber, die du wirkst, vorübergehend zu ändern. Zum Verwenden einer Option musst du die jeweils angegebene Anzahl von Zaubereipunkten verbrauchen.\n\nDu kannst nur eine Metamagie-Option auf einen Zauber anwenden, den du wirkst, sofern bei der jeweiligen Option nicht anders angegeben.\n\nWann immer du eine Zaubererstufe erhältst, kannst du eine der Metamagie-Optionen durch eine ersetzen, die du noch nicht kennst. Auf der 10. und 17. Zaubererstufe erhältst du jeweils zwei weitere Optionen."
  },
  {
    "id": "2024:zauberer-quelle-der-magie",
    "slug": "zauberer-quelle-der-magie",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Zauberer",
    "name": "Quelle der Magie",
    "description": "Du kannst die Quelle der Magie nutzen, die du in dir trägst. Diese Quelle wird durch Zaubereipunkte repräsentiert, die eine Vielzahl magischer Effekte ermöglichen.\n\nDu besitzt 2 Zaubereipunkte und erhältst weitere auf höheren Stufen, wie in der Spalte „Zaubereipunkte“ der Tabelle „Zauberermerkmale“ angegeben. Du kannst nicht mehr Zaubereipunkte besitzen, als für deine Stufe in der Tabelle angegeben sind. Du erhältst alle verbrauchten Zaubereipunkte nach einer langen Rast zurück.\n\nDu kannst deine Zaubereipunkte verwenden, um die Optionen unten sowie andere Merkmale wie Metamagie einzusetzen, welche diese Punkte nutzen.\n\n**Zauberplätze in Zaubereipunkte umwandeln:** Du kannst einen Zauberplatz verbrauchen, um eine Anzahl von Zaubereipunkten in Höhe des Zauberplatzgrades zu erhalten (keine Aktion erforderlich).\n\n**Zauberplätze erschaffen:** Als Bonusaktion kannst du in deinem Zug unverbrauchte Zaubereipunkte in einen Zauberplatz umwandeln. In der Tabelle „Zauberplätze erschaffen“ sind die Kosten von Zauberplätzen bestimmter Grade sowie die zum Umwandeln erforderliche Zaubererstufe angegeben. Du kannst Zauberplätze des höchstens 5. Grades erzeugen.\n\nAlle mit diesem Merkmal erschaffenen Zauberplätze verschwinden nach einer langen Rast.\n\n**Zauberplätze erschaffen**\n\n| Zauberplatzgrad | Zaubereipunktekosten | Min. Zaubererstufe |\n| --- | --- | --- |\n| 1 | 2 | 2 |\n| 2 | 3 | 3 |\n| 3 | 5 | 5 |\n| 4 | 6 | 7 |\n| 5 | 7 | 9 |"
  },
  {
    "id": "2024:zauberer-zauberer-unterklasse",
    "slug": "zauberer-zauberer-unterklasse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Zauberer",
    "name": "Zauberer-Unterklasse",
    "description": "Du erhältst eine Zauberer-Unterklasse deiner Wahl. Die Unterklasse Drakonische Zauberei wird nach der Beschreibung dieser Klasse erläutert. Unterklassen sind Spezialisierungen, die dir auf bestimmten Zaubererstufen Merkmale gewähren. Du erhältst für den Rest deiner Laufbahn alle Merkmale deiner Unterklasse, die zu deiner aktuellen Zaubererstufe oder den niedrigeren Stufen gehören."
  },
  {
    "id": "2024:zauberer-attributswerterhoehung",
    "slug": "zauberer-attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Zauberer",
    "name": "Attributswerterhöhung",
    "description": "Du erhältst das Talent Attributswerterhöhung (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Du erhältst dieses Merkmal auf der 8., 12. und 16. Zaubererstufe erneut."
  },
  {
    "id": "2024:zauberer-zaubereiauffrischung",
    "slug": "zauberer-zaubereiauffrischung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "kind": "classFeature",
    "origin": "Zauberer",
    "name": "Zaubereiauffrischung",
    "description": "Verbrauchte Zaubereipunkte erhältst du nach einer kurzen Rast zurück, jedoch höchstens eine Anzahl in Höhe der Hälfte deiner Zaubererstufe (abgerundet). Du kannst dieses Merkmal erst nach einer langen Rast erneut verwenden."
  },
  {
    "id": "2024:zauberer-zauberei-inkarnat",
    "slug": "zauberer-zauberei-inkarnat",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Zauberer",
    "name": "Zauberei-Inkarnat",
    "description": "Wenn keine Anwendungen von Intuitive Zauberei mehr übrig sind, kannst du diese dennoch einsetzen. Dazu musst du 2 Zaubereipunkte verbrauchen und zum Aktivieren die Bonusaktion ausführen.\n\nAußerdem kannst du, wenn dein Merkmal Intuitive Zauberei aktiv ist, bei jedem Zauber, den du wirkst, bis zu zwei deiner Metamagie-Optionen verwenden."
  },
  {
    "id": "2024:zauberer-epische-gabe",
    "slug": "zauberer-epische-gabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 19,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Zauberer",
    "name": "Epische Gabe",
    "description": "Du erhältst ein Epische-Gabe-Talent (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Gabe des Dimensionsreisens wird empfohlen."
  },
  {
    "id": "2024:zauberer-arkane-vergoettlichung",
    "slug": "zauberer-arkane-vergoettlichung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Zauberer",
    "name": "Arkane Vergöttlichung",
    "description": "Wenn dein Merkmal Intuitive Zauberei aktiv ist, kannst in jedem deiner Züge eine Metamagie-Option verwenden, ohne Zaubereipunkte zu verbrauchen."
  },
  {
    "id": "2024:drakonische-zauberei-drakonische-widerstandskraft",
    "slug": "drakonische-zauberei-drakonische-widerstandskraft",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "stat",
          "stat": "hitPointMaximum",
          "operation": "add",
          "value": 1
        },
        "when": null,
        "per": "classLevel"
      },
      {
        "target": "sheet",
        "change": {
          "kind": "armorClassFormula",
          "formula": {
            "name": "Drakonische Widerstandskraft",
            "base": 10,
            "abilities": [
              "dexterity",
              "charisma"
            ]
          }
        },
        "when": "noArmor",
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Drakonische Zauberei",
    "name": "Drakonische Widerstandskraft",
    "description": "Die Magie in deinem Körper manifestiert physische Merkmale deiner drakonischen Gabe. Dein Trefferpunktemaximum wird um 3 Punkte und auf jeder höheren Zaubererstufe um 1 weiteren Punkt erhöht.\n\nAußerdem sind Teile deines Körpers drachenartig mit Schuppen bedeckt. Solange du keine Rüstung trägst, entspricht deine Basis-Rüstungsklasse 10 plus deinem Geschicklichkeits- plus deinem Charismamodifikator."
  },
  {
    "id": "2024:drakonische-zauberei-drakonische-zauber",
    "slug": "drakonische-zauberei-drakonische-zauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 3,
            "names": [
              "Befehl",
              "Chromatische Kugel",
              "Drachenodem",
              "Gestalt verändern"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Flug",
              "Furcht"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Arkanes Auge",
              "Monster bezaubern"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Drachen herbeirufen",
              "Sagenkunde"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Drakonische Zauberei",
    "name": "Drakonische Zauber",
    "description": "Wenn du eine Zaubererstufe erreichst, die in der Tabelle „Drakonische Zauber“ aufgeführt ist, hast du die aufgeführten Zauber fortan stets vorbereitet.\n\n**Drakonische Zauber**\n\n| Zaubererstufe | Zauber |\n| --- | --- |\n| 3 | Befehl, Chromatische Kugel, Drachenodem, Gestalt verändern |\n| 5 | Fliegen, Furcht |\n| 7 | Arkanes Auge, Monster bezaubern |\n| 9 | Drachen herbeirufen, Sagenkunde |"
  },
  {
    "id": "2024:drakonische-zauberei-elementare-affinitaet",
    "slug": "drakonische-zauberei-elementare-affinitaet",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Elementare Affinität",
        "names": null
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Drakonische Zauberei",
    "name": "Elementare Affinität",
    "description": "Deine drakonische Magie hat eine Affinität mit der Schadensart, die mit Drachen assoziiert ist. Wähle eine der folgenden Arten aus: Blitz, Feuer, Gift, Kälte oder Säure.\n\nDu bist gegen diese Schadensart resistent, und wenn du einen Zauber wirkst, der Schaden dieser Art bewirkt, kannst du einem Schadenswurf dieses Zaubers deinen Charismamodifikator hinzufügen."
  },
  {
    "id": "2024:drakonische-zauberei-drachenflugel",
    "slug": "drakonische-zauberei-drachenflugel",
    "source": "srd521",
    "edition": "2024",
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
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "kind": "subclassFeature",
    "origin": "Drakonische Zauberei",
    "name": "Drachenflügel",
    "description": "Als Bonusaktion kannst du drakonische Flügel auf deinem Rücken erscheinen lassen. Sie bleiben eine Stunde lang bestehen, oder bis du sie verwirfst (keine Aktion erforderlich). Für die Wirkungsdauer hast du eine Flugbewegungsrate von 18 Metern.\n\nDu kannst dieses Merkmal erst nach einer langen Rast erneut verwenden, es sei denn, du verbrauchst 3 Zaubereipunkte (keine Aktion erforderlich), um die Anwendung wiederherzustellen."
  },
  {
    "id": "2024:drakonische-zauberei-drachengefaehrte",
    "slug": "drakonische-zauberei-drachengefaehrte",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Drachen herbeirufen",
            "uses": 1,
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 18,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Drakonische Zauberei",
    "name": "Drachengefährte",
    "description": "Du kannst Drachen herbeirufen ohne Materialkomponente wirken. Du kannst den Zauber auch einmal wirken, ohne einen Zauberplatz zu verbrauchen. Diese Fähigkeit erhältst du nach einer langen Rast zurück.\n\nWann immer du beginnst, diesen Zauber zu wirken, kannst du ihn so verändern, dass er keine Konzentration erfordert. In diesem Fall beträgt die Wirkungsdauer des Zaubers eine Minute."
  },
  {
    "id": "2024:hexenmeister-paktmagie",
    "slug": "hexenmeister-paktmagie",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "name": "Paktmagie",
    "description": "In einer okkulten Zeremonie hast du einen Pakt mit einer mysteriösen Wesenheit geschlossen, um magische Kräfte zu erhalten. Diese Wesenheit ist eine Stimme in den Schatten, ihre Identität ist unklar – doch ihre Gabe für dich ist konkret: die Fähigkeit, Zauber zu wirken. Die Regeln zum Zauberwirken findest du unter „Zauber“. Folgende Informationen erklären, wie du diese Regeln mit den Hexenmeisterzaubern verwendest, die in der Zauberliste des Hexenmeisters weiter hinten in dieser Klassenbeschreibung aufgeführt sind.\n\n**Zaubertricks:** Du kennst zwei Hexenmeisterzaubertricks deiner Wahl. Schauriger Strahl und Taschenspielerei werden empfohlen. Wann immer du eine Hexenmeisterstufe erhältst, kannst du einen deiner Zaubertricks dieses Merkmals durch einen anderen Hexenmeisterzaubertrick deiner Wahl ersetzen.\n\nAuf der 4. und 10. Hexenmeisterstufe erlernst du jeweils einen weiteren Hexenmeisterzaubertrick deiner Wahl, wie in der Spalte „Zaubertricks“ der Tabelle „Hexenmeistermerkmale“ dargestellt.\n\n**Zauberplätze:** Die Tabelle „Hexenmeistermerkmale“ zeigt, wie viele Zauberplätze dir zum Wirken deiner Hexenmeisterzauber des 1. bis 5. Grades zur Verfügung stehen. Sie zeigt außerdem die Grade der Zauberplätze. Du erhältst alle verbrauchten Paktmagie-Zauberplätze nach einer kurzen oder langen Rast zurück.\n\nBeispiel: Wenn du ein Hexenmeister der 5. Stufe bist, hast du zwei Zauberplätze des 3. Grades.\n\nUm den Zauber des 1. Grades Person bezaubern zu wirken, musst du einen dieser Zauberplätze verbrauchen, und du wirkst den Zauber als Zauber des 3. Grades.\n\n**Vorbereitete Zauber ab dem 1. Grad:** Du bereitest die Liste der Zauber ab dem 1. Grad vor, die dir mit diesem Merkmal zur Verfügung stehen. Wähle zu Beginn zwei Hexenmeisterzauber des 1. Grades aus. Person bezaubern und Verwünschen werden empfohlen.\n\nDie Anzahl der Zauber auf deiner Liste erhöht sich, wenn du weitere Hexenmeisterstufen erhältst, wie in der Spalte „Vorbereitete Zauber“ der Tabelle „Hexenmeistermerkmale“ dargestellt. Wann immer sich diese Anzahl erhöht, wählst du zusätzliche Hexenmeisterzauber aus, bis die Anzahl von Zaubern auf deiner Liste der Anzahl in der Tabelle entspricht. Der Grad der ausgewählten Zauber darf dabei den in der Tabelle angegebenen Grad für deine Stufe nicht überschreiten. Wenn du beispielsweise die 6. Stufe erreichst, erlernst du einen neuen Hexenmeisterzauber, der den 1. bis 3. Grad haben kann.\n\nWenn ein anderes Hexenmeistermerkmal dir Zauber gibt, die du stets vorbereitet hast, zählen diese Zauber nicht bei der Anzahl von Zaubern, die du mit diesem Merkmal vorbereiten kannst. Ansonsten zählen diese Zauber jedoch als Hexenmeisterzauber für dich.\n\n**Deine vorbereiteten Zauber ändern:** Wann immer du eine Hexenmeisterstufe erhältst, kannst du einen Zauber auf deiner Liste durch einen anderen Hexenmeisterzauber ersetzen, der einen passenden Grad aufweist.\n\n**Attribut zum Zauberwirken:** Dein Attribut zum Wirken der Hexenmeisterzauber ist Charisma.\n\n**Zauberfokus:** Du kannst einen arkanen Fokus als Zauberfokus für deine Hexenmeisterzauber verwenden."
  },
  {
    "id": "2024:hexenmeister-schauerliche-anrufungen",
    "slug": "hexenmeister-schauerliche-anrufungen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Schauerliche Anrufung",
        "names": null
      },
      "count": {
        "kind": "column",
        "column": "Schauerliche Anrufungen"
      },
      "swappable": true
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "name": "Schauerliche Anrufungen",
    "description": "Du bist auf Schauerliche Anrufungen gestoßen, auf verbotenes Wissen, das dich mit einem dauerhaften magischen Attribut oder anderen Lektionen versehen hat. Du erhältst eine Anrufung deiner Wahl, beispielsweise Pakt des Buches.\n\nDie Anrufungen sind im Abschnitt „Schauerliche-Anrufung-Optionen“ weiter hinten in dieser Klassenbeschreibung erläutert.\n\n**Voraussetzungen:** Wenn eine Anrufung eine Voraussetzung hat, musst du diese erfüllen, um die Anrufung zu erlernen. Beispiel: Wenn eine Anrufung erfordert, dass du ein Hexenmeister ab der 5. Stufe bist, kannst du diese Anrufung erst auswählen, wenn du die 5. Hexenmeisterstufe erreicht hast.\n\n**Anrufungen erlangen und ersetzen:** Wann immer du eine Hexenmeisterstufe erhältst, kannst du eine deiner Anrufungen durch eine andere ersetzen, für die du qualifiziert bist. Du kannst eine Anrufung nicht ersetzen, wenn sie die Voraussetzung für eine andere Anrufung ist, über die du verfügst.\n\nWenn du bestimmte Hexenmeisterstufen erreichst, erhältst du weitere Anrufungen deiner Wahl, wie in der Spalte „Bekannte Anrufungen“ in der Tabelle „Hexenmeistermerkmale“ dargestellt.\n\nDu kannst eine Anrufung nicht mehrfach auswählen, sofern in ihrer Beschreibung nicht anders angegeben."
  },
  {
    "id": "2024:hexenmeister-magische-raffinesse",
    "slug": "hexenmeister-magische-raffinesse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "name": "Magische Raffinesse",
    "description": "Du kannst eine Minute lang einen esoterischen Ritus ausführen. Danach erhältst du verbrauchte Paktmagie-Zauberplätze zurück, jedoch höchstens eine Anzahl in Höhe der Hälfte deines Maximums (aufgerundet). Du kannst dieses Merkmal erst nach einer langen Rast erneut verwenden."
  },
  {
    "id": "2024:hexenmeister-hexenmeister-unterklasse",
    "slug": "hexenmeister-hexenmeister-unterklasse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "name": "Hexenmeister-Unterklasse",
    "description": "Du erhältst eine Hexenmeister-Unterklasse deiner Wahl. Die Unterklasse Unhold-Schutzherr wird nach der Beschreibung dieser Klasse erläutert.\n\nUnterklassen sind Spezialisierungen, die dir auf bestimmten Hexenmeisterstufen Merkmale gewähren. Du erhältst für den Rest deiner Laufbahn alle Merkmale deiner Unterklasse, die zu deiner aktuellen Hexenmeisterstufe oder den niedrigeren Stufen gehören."
  },
  {
    "id": "2024:hexenmeister-attributswerterhoehung",
    "slug": "hexenmeister-attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "name": "Attributswerterhöhung",
    "description": "Du erhältst das Talent Attributswerterhöhung (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Du erhältst dieses Merkmal auf der 8., 12. und 16. Hexenmeisterstufe erneut."
  },
  {
    "id": "2024:hexenmeister-schutzherrn-kontaktieren",
    "slug": "hexenmeister-schutzherrn-kontaktieren",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Kontakt zu anderen Ebenen",
            "uses": 1,
            "recharge": "longRest"
          }
        ],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 9,
            "names": [
              "Kontakt zu anderen Ebenen"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 9,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "name": "Schutzherrn kontaktieren",
    "description": "Bisher hast du deinen Schutzherrn normalerweise durch Mittler angesprochen. Jetzt kannst du direkt mit ihm kommunizieren und hast den Zauber Kontakt zu anderen Ebenen stets vorbereitet. Mit diesem Merkmal kannst du zur Kontaktherstellung den Zauber wirken, ohne einen Zauberplatz zu verbrauchen, und bestehst den Rettungswurf des Zaubers automatisch.\n\nDu kannst den Zauber erst nach einer langen Rast erneut auf diese Art wirken."
  },
  {
    "id": "2024:hexenmeister-mystisches-arkanum",
    "slug": "hexenmeister-mystisches-arkanum",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 11,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "name": "Mystisches Arkanum",
    "description": "Dein Schutzherr gewährt dir ein magisches Geheimnis, das Arkanum genannt wird. Wähle einen Hexenmeisterzauber des 6. Grades als dieses Arkanum aus.\n\nDu kannst diesen Arkanum-Zauber einmal wirken, ohne einen Zauberplatz zu verbrauchen, ihn dann aber erst nach einer langen Rast erneut auf diese Art wirken.\n\nWie in der Tabelle „Hexenmeistermerkmale“ dargestellt, erhältst du je einen weiteren Hexenmeisterzauber deiner Wahl, der auf diese Art gewirkt werden kann, wenn du die 13. (Zauber des 7. Grades), die 15. (Zauber des 8. Grades) und die 17. (Zauber des 9. Grades) Hexenmeisterstufe erreichst. Du erhältst alle verbrauchten Anwendungen von Mystisches Arkanum nach einer langen Rast zurück.\n\nWann immer du eine Hexenmeisterstufe erhältst, kannst du einen deiner Arkanum-Zauber durch einen anderen Hexenmeisterzauber des gleichen Grades ersetzen."
  },
  {
    "id": "2024:hexenmeister-epische-gabe",
    "slug": "hexenmeister-epische-gabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 19,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "name": "Epische Gabe",
    "description": "Du erhältst ein Epische-Gabe-Talent (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Gabe des Schicksals wird empfohlen."
  },
  {
    "id": "2024:hexenmeister-mystischer-meister",
    "slug": "hexenmeister-mystischer-meister",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "name": "Mystischer Meister",
    "description": "Wenn du Magische Raffinesse einsetzt, erhältst du alle verbrauchten Paktmagie-Zauberplätze zurück."
  },
  {
    "id": "2024:unhold-schutzherr-segen-des-dunklen-meisters",
    "slug": "unhold-schutzherr-segen-des-dunklen-meisters",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [
        {
          "kind": "temporaryHitPoints",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "amount": {
            "perLevel": 1,
            "ability": "charisma"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Unhold-Schutzherr",
    "name": "Segen des Dunklen Meisters",
    "description": "Wenn du die Trefferpunkte eines Gegners auf 0 verringerst, erhältst du temporäre Trefferpunkte in Höhe deines Charismamodifikator plus deiner Hexenmeisterstufe (mindestens 1 temporärer Trefferpunkt). Du erhältst diesen Vorzug ebenfalls, wenn jemand anders die Trefferpunkte eines Gegners im Abstand von bis zu drei Metern von dir auf 0 verringert."
  },
  {
    "id": "2024:unhold-schutzherr-unhold-zauber",
    "slug": "unhold-schutzherr-unhold-zauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 3,
            "names": [
              "Befehl",
              "Brennende Hände",
              "Einflüsterung",
              "Sengender Strahl"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Feuerball",
              "Stinkende Wolke"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Feuerschild",
              "Feuerwand"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Geas",
              "Insektenplage"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Unhold-Schutzherr",
    "name": "Unhold-Zauber",
    "description": "Die Magie deines Schutzherrn sorgt dafür, dass du bestimmte Zauber stets verfügbar hast. Wenn du eine Hexenmeisterstufe erreichst, die in der Tabelle „Unhold-Zauber“ angegeben ist, hast du die aufgeführten Zauber stets vorbereitet.\n\n**Unhold-Zauber**\n\n| Hexenmeisterstufe | Zauber |\n| --- | --- |\n| 3 | Befehl, Brennende Hände, Einflüsterung, Sengender Strahl |\n| 5 | Feuerball, Stinkende Wolke |\n| 7 | Feuerschild, Feuerwand |\n| 9 | Geas, Insektenplage |"
  },
  {
    "id": "2024:unhold-schutzherr-schicksal-des-dunklen-meisters",
    "slug": "unhold-schutzherr-schicksal-des-dunklen-meisters",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "abilityModifier",
        "ability": "charisma",
        "bonus": 0,
        "minimum": 1
      },
      "recharge": "longRest"
    },
    "kind": "subclassFeature",
    "origin": "Unhold-Schutzherr",
    "name": "Schicksal des Dunklen Meisters",
    "description": "Du kannst deinen Unhold-Schutzherrn bitten, das Schicksal zu deinen Gunsten zu ändern. Wenn du einen Attributs- oder Rettungswurf ausführst, kannst du dieses Merkmal anwenden, um dem Wurf 1W10 hinzuzufügen. Dies kannst du tun, nachdem der Wurf ausgeführt wurde, aber bevor die Effekte des Wurfs auftreten.\n\nDie Anzahl der möglichen Anwendungen dieses Merkmals entspricht deinem Charismamodifikator (mindestens einmal), doch du kannst es nicht öfter als einmal pro Würfelwurf anwenden. Du erhältst alle verbrauchten Anwendungen nach einer langen Rast zurück."
  },
  {
    "id": "2024:unhold-schutzherr-widerstandskraft-des-unholds",
    "slug": "unhold-schutzherr-widerstandskraft-des-unholds",
    "source": "srd521",
    "edition": "2024",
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
          "changes": [],
          "variants": [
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
              "name": "Wucht",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "bludgeoning"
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
              "name": "Nekrotisch",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "necrotic"
                }
              ]
            },
            {
              "name": "Stich",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "piercing"
                }
              ]
            },
            {
              "name": "Gift",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "poison"
                }
              ]
            },
            {
              "name": "Psychisch",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "psychic"
                }
              ]
            },
            {
              "name": "Gleißend",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "radiant"
                }
              ]
            },
            {
              "name": "Hieb",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "slashing"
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
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 10,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Unhold-Schutzherr",
    "name": "Widerstandskraft des Unholds",
    "description": "Wähle eine Schadensart außer Energie aus, wann immer du eine kurze oder lange Rast beendest. Du bist gegen diese Schadensart resistent, bis du mit diesem Merkmal eine andere auswählst."
  },
  {
    "id": "2024:unhold-schutzherr-schlund-des-wahnsinns",
    "slug": "unhold-schutzherr-schlund-des-wahnsinns",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "kind": "subclassFeature",
    "origin": "Unhold-Schutzherr",
    "name": "Schlund des Wahnsinns",
    "description": "Einmal pro Zug kannst du, wenn du eine Kreatur mit einem Angriffswurf triffst, versuchen, das Ziel sofort in die Unteren Ebenen zu schleudern.\n\nDas Ziel muss einen Charismarettungswurf gegen deinen Zauberrettungswurf-SG bestehen, oder es verschwindet und trudelt durch eine Albtraumlandschaft. Es erleidet 8W10 psychischen Schaden, sofern es kein Unhold ist, und ist bis zum Ende deines nächsten Zugs kampfunfähig.\n\nDann kehrt es in den Bereich zurück, aus dem es verschwunden ist, oder gelangt in den nächstliegenden freien Bereich.\n\nDu kannst dieses Merkmal erst nach einer langen Rast erneut verwenden, es sei denn, du verbrauchst einen Paktmagie-Zauberplatz (keine Aktion erforderlich), um die Anwendung wiederherzustellen."
  },
  {
    "id": "2024:magier-zauberwirken",
    "slug": "magier-zauberwirken",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Magier",
    "name": "Zauberwirken",
    "description": "Als Student arkaner Magie hast du gelernt, Zauber zu wirken. Die Regeln zum Zauberwirken findest du unter „Zauber“. Folgende Informationen erklären, wie du diese Regeln mit den Magierzaubern verwendest, die in der Zauberliste des Magiers weiter hinten in dieser Klassenbeschreibung aufgeführt sind.\n\n**Magiermerkmale**\n\n**Zaubertricks:** Du kennst drei Magierzaubertricks deiner Wahl. Kältestrahl, Licht und Magierhand werden empfohlen. Wann immer du eine lange Rast beendest, kannst du einen deiner Zaubertricks dieses Merkmals durch einen anderen Magierzaubertrick deiner Wahl ersetzen.\n\nAuf der 4. und 10. Magierstufe erlernst du jeweils einen weiteren Magierzaubertrick deiner Wahl, wie in der Spalte „Zaubertricks“ der Tabelle „Magiermerkmale“ dargestellt.\n\n**Zauberbuch:** Die Krönung deiner magischen Ausbildung bestand in der Erschaffung eines Buchs – deines Zauberbuchs. Dieses ist ein winziger Gegenstand, der 1,5 Kilogramm wiegt, 100 Seiten enthält und nur von dir oder jemandem, der den Zauber Identifizieren wirkt, gelesen werden kann. Du bestimmst Erscheinungsbild und Materialien des Buchs. Lege fest, ob es sich beispielsweise um einen Folianten mit Blattgold oder eine Sammlung von verzwirnten Pergamentseiten handelt.\n\nDas Buch enthält die Zauber ab dem 1. Grad, die du kennst. Es beginnt mit sechs Magierzaubern des 1. Grades nach deiner Wahl. Donnerwoge, Federfall, Magie entdecken, Magierrüstung, Magisches Geschoss und Schlaf werden empfohlen.\n\nWann immer du nach der 1. Magierstufe eine weitere erhältst, kannst du deinem Zauberbuch zwei neue Magierzauber nach deiner Wahl hinzufügen. Die Zauber müssen einen Grad aufweisen, für den du Zauberplätze entsprechend der Tabelle „Magiermerkmale“ verfügbar hast. Sie sind der Höhepunkt deiner regelmäßigen arkanen Forschungen.\n\n**Zauberplätze:** Die Tabelle „Magiermerkmale“ zeigt, wie viele Zauberplätze dir zum Wirken deiner Zauber ab dem 1. Grad zur Verfügung stehen.\n\nDu erhältst alle verbrauchten Zauberplätze nach einer langen Rast zurück.\n\n**Vorbereitete Zauber ab dem 1. Grad:** Du bereitest die Liste der Zauber ab dem 1. Grad vor, die dir mit diesem Merkmal zur Verfügung stehen. Wähle dazu vier Zauber aus deinem Zauberbuch aus.\n\nDer Grad der ausgewählten Zauber muss dem der verfügbaren Zauberplätze entsprechen.\n\nDie Anzahl der Zauber auf deiner Liste erhöht sich, wenn du weitere Magierstufen erhältst, wie in der Spalte „Vorbereitete Zauber“ der Tabelle „Magiermerkmale“ dargestellt. Wann immer sich diese Anzahl erhöht, wählst du zusätzliche Magierzauber aus, bis die Anzahl von Zaubern auf deiner Liste der Anzahl in der Tabelle entspricht. Der Grad der ausgewählten Zauber muss dem der verfügbaren Zauberplätze entsprechen. Beispiel: Wenn du ein Magier der 3. Stufe bist, kann deine Liste vorbereiteter Zauber sechs Zauber des 1. und 2. Grades aus deinem Zauberbuch in beliebiger Kombination enthalten.\n\nWenn ein anderes Magiermerkmal dir Zauber gibt, die du stets vorbereitet hast, zählen diese Zauber nicht bei der Anzahl von Zaubern, die du mit diesem Merkmal vorbereiten kannst. Ansonsten zählen diese Zauber jedoch als Magierzauber für dich.\n\n**Deine vorbereiteten Zauber ändern:** Wann immer du eine lange Rast beendest, kannst du deine Liste vorbereiteter Zauber ändern und beliebige Zauber von der Liste mit anderen Zaubern aus deinem Zauberbuch ersetzen.\n\n**Attribut zum Zauberwirken:** Dein Attribut zum Wirken der Magierzauber ist Intelligenz.\n\n**Zauberfokus:** Du kannst einen arkanen Fokus oder dein Zauberbuch als Zauberfokus für deine Magierzauber verwenden."
  },
  {
    "id": "2024:magier-arkane-erholung",
    "slug": "magier-arkane-erholung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Magier",
    "name": "Arkane Erholung",
    "description": "Durch das Studium deines Zauberbuchs kannst du einen Teil deiner magischen Energie zurückerhalten. Nach einer kurzen Rast kannst du dir verbrauchte Zauberplätze aussuchen, die du zurückerhältst.\n\n**d z**\n\n| As ersetzen | Auberbucherweiternoder |\n| --- | --- |\n\nDie Zauber, die du deinem Zauberbuch bei Stufenaufstiegen hinzufügst, spiegeln deine fortlaufenden magischen Forschungen wider. Du könntest im Verlauf deines Abenteuers aber noch andere Zauber finden, die du dem Buch hinzufügen kannst. Beispielsweise könntest du auf einer Zauberschriftrolle einen Magierzauber entdecken, den du in dein Zauberbuch kopierst.\n\n**Einen Zauber ins Buch kopieren:** Wenn du\n\neinen Magierzauber ab dem 1. Grad findest, kannst du ihn in dein Zauberbuch kopieren, sofern er einen Grad aufweist, den du vorbereiten kannst, und du genügend Zeit zum Kopieren hast. Pro Zaubergrad dauert das Kopieren zwei Stunden und kostet 50 GM. Danach kannst du den Zauber wie alle anderen in\n\ndeinem Zauberbuch vorbereiten.\n\n**Das Buch kopieren:** Du kannst Zauber aus\n\ndeinem Zauberbuch in ein anderes Buch kopieren. Dies funktioniert wie das Kopieren eines neuen Zaubers, jedoch schneller und einfacher, da du diese Zauber bereits kennst. Pro Zaubergrad dauert dieser Vorgang nur eine Stunde und kostet 10 GM. Wenn du dein Zauberbuch verlierst, kannst du die vorbereiteten Magierzauber auf die gleiche Weise in ein neues Zauberbuch übertragen. Zum Ausfüllen des restlichen neuen Buchs musst du neue Zauber finden. Aus diesem Grund halten viele Magier ein\n\nErsatzzauberbuch bereit.\n\nDie Zauberplätze dürfen zusammen nur eine Gradzahl besitzen, die höchstens der Hälfte deiner Magierstufe entspricht (aufgerundet), und keiner der Zauberplätze darf den 6. Grad oder höher aufweisen. Beispiel: Wenn du ein Magier der 4. Stufe bist, kannst du Zauberplätze im Wert von zwei Graden zurückerhalten: entweder einen Zauberplatz des 2. oder zwei Zauberplätze des 1. Grades.\n\nDu kannst dieses Merkmal erst nach einer langen Rast erneut verwenden."
  },
  {
    "id": "2024:magier-ritual-adept",
    "slug": "magier-ritual-adept",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Magier",
    "name": "Ritual-Adept",
    "description": "Du kannst jeden Zauber als Ritual wirken, sofern er als Ritual gekennzeichnet und in deinem Zauberbuch enthalten ist. Ein solcher Zauber muss nicht vorbereitet sein, doch du musst ihn aus dem Buch lesen, um ihn auf diese Art zu wirken."
  },
  {
    "id": "2024:magier-gelehrter",
    "slug": "magier-gelehrter",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "expertise"
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Magier",
    "name": "Gelehrter",
    "description": "Beim Studium der Magie hast du dich noch auf ein weiteres Fachgebiet spezialisiert. Wähle eine der folgenden Fertigkeiten aus, sofern du Übung darin hast: Arkane Kunde, Geschichte, Heilkunde, Nachforschungen, Naturkunde oder Religion.\n\nDu hast Expertise in der ausgewählten Fertigkeit."
  },
  {
    "id": "2024:magier-magier-unterklasse",
    "slug": "magier-magier-unterklasse",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Magier",
    "name": "Magier-Unterklasse",
    "description": "Du erhältst eine Magier-Unterklasse deiner Wahl. Die Unterklasse Hervorrufer wird nach der Beschreibung dieser Klasse erläutert. Unterklassen sind Spezialisierungen, die dir auf bestimmten Magierstufen Merkmale gewähren. Du erhältst für den Rest deiner Laufbahn alle Merkmale deiner Unterklasse, die zu deiner aktuellen Magierstufe oder den niedrigeren Stufen gehören."
  },
  {
    "id": "2024:magier-attributswerterhoehung",
    "slug": "magier-attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 4,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Magier",
    "name": "Attributswerterhöhung",
    "description": "Du erhältst das Talent Attributswerterhöhung (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Du erhältst dieses Merkmal auf der 8., 12. und 16. Magierstufe erneut."
  },
  {
    "id": "2024:magier-zauber-auswendig-lernen",
    "slug": "magier-zauber-auswendig-lernen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Magier",
    "name": "Zauber auswendig lernen",
    "description": "Wann immer du eine kurze Rast beendest, kannst du dein Zauberbuch studieren und einen der Magierzauber ab dem 1. Grad, die du für dein Merkmal Zauberwirken vorbereitet hast, durch einen anderen Zauber ab dem 1. Grad aus dem Buch ersetzen."
  },
  {
    "id": "2024:magier-zaubermeisterschaft",
    "slug": "magier-zaubermeisterschaft",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 18,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Magier",
    "name": "Zaubermeisterschaft",
    "description": "Du beherrschst bestimmte Zauber derart meisterhaft, dass du sie beliebig oft wirken kannst. Wähle einen Zauber des 1. und einen Zauber des 2. Grades aus deinem Zauberbuch aus, die den Zeitaufwand von einer Aktion haben. Du hast diese Zauber stets vorbereitet und kannst sie auf dem niedrigsten Grad wirken, ohne einen Zauberplatz zu verbrauchen.\n\nUm einen der Zauber auf einem höheren Grad zu wirken, musst du einen Zauberplatz verbrauchen.\n\nWann immer du eine lange Rast beendest, kannst du dein Zauberbuch studieren und einen dieser Zauber durch einen passenden Zauber des gleichen Grades aus dem Buch ersetzen."
  },
  {
    "id": "2024:magier-epische-gabe",
    "slug": "magier-epische-gabe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 19,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Magier",
    "name": "Epische Gabe",
    "description": "Du erhältst ein Epische-Gabe-Talent (siehe „Talente“) oder ein anderes Talent deiner Wahl, für das du qualifiziert bist. Gabe der Zaubererinnerung wird empfohlen."
  },
  {
    "id": "2024:magier-lieblingszauber",
    "slug": "magier-lieblingszauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Magier",
    "name": "Lieblingszauber",
    "description": "Wähle zwei Zauber des 3. Grades aus deinem Zauberbuch als Lieblingszauber aus. Du hast diese Zauber stets vorbereitet und kannst sie jeweils einmal auf dem 3. Grad wirken, ohne einen Zauberplatz zu verbrauchen. Du kannst dies erst nach einer kurzen oder langen Rast erneut tun.\n\nUm einen der Zauber auf einem höheren Grad zu wirken, musst du einen Zauberplatz verbrauchen."
  },
  {
    "id": "2024:hervorrufer-gelehrter-der-hervorrufungsmagie",
    "slug": "hervorrufer-gelehrter-der-hervorrufungsmagie",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Hervorrufer",
    "name": "Gelehrter der Hervorrufungsmagie",
    "description": "Wähle zwei Magierzauber der Schule der Hervorrufungsmagie des höchstens 2. Grades aus und füge sie gratis deinem Zauberbuch hinzu.\n\nWann immer außerdem ein neuer Zauberplatzgrad in dieser Klasse verfügbar wird, kannst du deinem Zauberbuch gratis einen Magierzauber der Schule der Hervorrufungsmagie hinzufügen. Der Grad des ausgewählten Zaubers muss dem der verfügbaren Zauberplätze entsprechen."
  },
  {
    "id": "2024:hervorrufer-kraftvoller-zaubertrick",
    "slug": "hervorrufer-kraftvoller-zaubertrick",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Hervorrufer",
    "name": "Kraftvoller Zaubertrick",
    "description": "Deine Schadenszaubertricks wirken auch auf Kreaturen, welche die volle Wucht deiner magischen Angriffe zu vermeiden versuchen. Wenn du einen Zaubertrick auf eine Kreatur wirkst und dein Angriffswurf misslingt, oder wenn das Ziel einen Rettungswurf gegen den Zaubertrick besteht, erleidet das Ziel dennoch die Hälfte des Schadens (sofern der Zaubertrick Schaden bewirkt), jedoch keine zusätzliche Effekte."
  },
  {
    "id": "2024:hervorrufer-zauber-formen",
    "slug": "hervorrufer-zauber-formen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Hervorrufer",
    "name": "Zauber formen",
    "description": "Du kannst innerhalb der Effekte deiner Hervorrufungszauber Bereiche von relativer Sicherheit erzeugen. Wenn du einen Hervorrufungszauber wirkst, der andere Kreaturen betrifft, die du sehen kannst, so kannst du eine Anzahl dieser Kreaturen in Höhe von 1 plus Zaubergrad auswählen. Die ausgewählten Kreaturen bestehen ihren Rettungswurf gegen deinen Zauber automatisch und erleiden keinen Schaden, wenn sie normalerweise die Hälfte des Schadens erleiden würden."
  },
  {
    "id": "2024:hervorrufer-maechtige-hervorrufung",
    "slug": "hervorrufer-maechtige-hervorrufung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 10,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Hervorrufer",
    "name": "Mächtige Hervorrufung",
    "description": "Wann immer du einen Magierzauber von der Schule der Hervorrufungsmagie wirkst, kannst du dem Schadenswurf des Zaubers deinen Intelligenzmodifikator hinzufügen."
  },
  {
    "id": "2024:hervorrufer-ueberladen",
    "slug": "hervorrufer-ueberladen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "wizard",
    "species": null,
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Hervorrufer",
    "name": "Überladen",
    "description": "Du kannst die Macht deiner Zauber erhöhen. Wenn du einen Magierzauber mit einem Zauberplatz des 1. bis 5. Grades wirkst und der Zauber Schaden bewirkt, kannst du mit diesem Zauber in dem Zug, in dem du ihn wirkst, maximalen Schaden bewirken.\n\nBeim ersten Mal hat dies keine nachteiligen Effekte für dich. Wenn du dieses Merkmal jedoch vor Ende einer langen Rast erneut einsetzt, erleidest du sofort danach 2W12 nekrotischen Schaden pro Zauberplatzgrad. Dieser Schaden ignoriert Resistenzen und Immunitäten.\n\nWann immer du dieses Merkmal vor Ende einer langen Rast erneut verwendest, erhöht sich der nekrotische Schaden um weitere 1W12 pro Zaubergrad."
  },
  {
    "id": "2024:schauerliche-anrufung-aufsteigender-schritt",
    "slug": "schauerliche-anrufung-aufsteigender-schritt",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Schweben",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": "Ab 5. Hexenmeisterstufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Aufsteigender Schritt",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Schweben auf dich selbst wirken, ohne einen Zauberplatz zu verbrauchen."
  },
  {
    "id": "2024:schauerliche-anrufung-ausserweltlicher-sprung",
    "slug": "schauerliche-anrufung-ausserweltlicher-sprung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Sprung",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": "Ab 2. Hexenmeisterstufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Außerweltlicher Sprung",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Springen auf dich selbst wirken, ohne einen Zauberplatz zu verbrauchen."
  },
  {
    "id": "2024:schauerliche-anrufung-duerstende-klinge",
    "slug": "schauerliche-anrufung-duerstende-klinge",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": "Ab 5. Hexenmeisterstufe, Anrufung Pakt der Klinge Du erhältst das Merkmal Zusätzlicher Angriff, das nur für deine Paktwaffe gilt. Wenn du in deinem Zug die Angriffsaktion ausführst, kannst du mit dieser Waffe zweimal statt einmal angreifen.",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Dürstende Klinge",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": ""
  },
  {
    "id": "2024:schauerliche-anrufung-gabe-der-beschuetzer",
    "slug": "schauerliche-anrufung-gabe-der-beschuetzer",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 9,
    "featCategory": null,
    "prerequisite": "Ab 9. Hexenmeisterstufe, Anrufung Pakt des Buches",
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "name": "Gabe der Beschützer",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "In deinem Buch der Schatten erscheint eine neue Seite, wenn du es beschwörst. Eine Kreatur kann mit deiner Erlaubnis eine Aktion ausführen, um ihren Namen auf diese Seite zu schreiben. Die höchstmögliche Anzahl von Namen auf der Seite entspricht deinem Charismamodifikator (mindestens ein Name).\n\nWenn die Trefferpunkte einer Kreatur, deren Name auf der Seite steht, auf 0 sinken, die Kreatur aber noch nicht stirbt, erhält sie auf magische Art einen Trefferpunkt zurück. Wenn diese Magie ausgelöst wurde, kann sie erst nach einer langen Rast erneut verwendet werden.\n\nAls magische Aktion kannst du einen Namen von der Seite entfernen, indem du ihn berührst."
  },
  {
    "id": "2024:schauerliche-anrufung-gabe-des-kettenmeisters",
    "slug": "schauerliche-anrufung-gabe-des-kettenmeisters",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": "Ab 5. Hexenmeisterstufe, Anrufung Pakt der Kette Wenn du Vertrauten finden wirkst, verleihst du dem beschworenen Vertrauten etwas von deiner schauerlichen Kraft und gewährst ihm damit folgende Vorzüge:",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Gabe des Kettenmeisters",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "**Flugfähig oder aquatisch:** Der Vertraute erhält entweder eine Flug- oder eine Schwimmbewegungsrate (nach deiner Wahl) von zwölf Metern.\n\n**Schneller Angriff:** Als Bonusaktion kannst du deinem Vertrauten befehlen, die Angriffsaktion auszuführen.\n\n**Gleißender oder nekrotischer Schaden:** Wann immer der Vertraute Hieb-, Stich- oder Wuchtschaden bewirkt, kannst du diesen in gleißenden oder nekrotischen Schaden umwandeln.\n\n**Dein Rettungswurf-SG:** Wenn der Vertraute eine Kreatur zu einem Rettungswurf zwingt, gilt dein Zauberrettungswurf-SG.\n\n**Resistenz:** Wenn der Vertraute Schaden erleidet, kannst du eine Reaktion ausführen, um ihm Resistenz gegen diese Schadensart zu gewähren."
  },
  {
    "id": "2024:schauerliche-anrufung-gabe-der-tiefen",
    "slug": "schauerliche-anrufung-gabe-der-tiefen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Wasser atmen",
            "uses": 1,
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": "Ab 5. Hexenmeisterstufe",
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "movement",
          "mode": "swim",
          "value": "walking"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Gabe der Tiefen",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst unter Wasser atmen und erhältst eine Schwimmbewegungsrate in Höhe deiner Bewegungsrate.\n\nAußerdem kannst du den Zauber Wasser atmen wirken, ohne einen Zauberplatz zu verbrauchen. Du erhältst die Fähigkeit, ihn auf diese Art zu wirken, nach einer langen Rast zurück."
  },
  {
    "id": "2024:schauerliche-anrufung-gedankenblick",
    "slug": "schauerliche-anrufung-gedankenblick",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": "Ab 5. Hexenmeisterstufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Gedankenblick",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst eine Bonusaktion verwenden, um eine bereitwillige Kreatur zu berühren und bis zum Ende deines nächsten Zugs ihre Sinne zu nutzen. Solange sich diese Kreatur auf derselben Existenzebene wie du befindet, kannst du in den nächsten Zügen eine Bonusaktion ausführen, um die Verbindung aufrechtzuhalten und die Wirkungsdauer bis zum Ende deines jeweils nächsten Zugs zu verlängern. Die Verbindung endet, wenn sie nicht auf diese Weise aufrechterhalten wird.\n\nWährend du die Sinne der anderen Kreatur nutzt, stehen dir auch all ihre Spezialsinne zur Verfügung, und sofern der Abstand zwischen euch höchstens 18 Meter beträgt, kannst du Zauber nach deiner Wahl von deinem Bereich oder von dem der Kreatur aus wirken."
  },
  {
    "id": "2024:schauerliche-anrufung-grabesflustern",
    "slug": "schauerliche-anrufung-grabesflustern",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Mit Toten sprechen",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": "Ab 7. Hexenmeisterstufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Grabesflüstern",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Mit Toten sprechen wirken, ohne einen Zauberplatz zu verbrauchen."
  },
  {
    "id": "2024:schauerliche-anrufung-hexensicht",
    "slug": "schauerliche-anrufung-hexensicht",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 15,
    "featCategory": null,
    "prerequisite": "Ab 15. Hexenmeisterstufe",
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "sense",
          "sense": "truesight",
          "value": 9
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Hexensicht",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du hast Wahrer Blick mit einer Reichweite von neun Metern."
  },
  {
    "id": "2024:schauerliche-anrufung-lebenstrinker",
    "slug": "schauerliche-anrufung-lebenstrinker",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 9,
    "featCategory": null,
    "prerequisite": "Ab 9. Hexenmeisterstufe, Anrufung Pakt der Klinge",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Lebenstrinker",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Einmal pro Zug kannst du, wenn du eine Kreatur mit deiner Paktwaffe triffst, der Kreatur zusätzlich 1W6 gleißenden, nekrotischen oder psychischen Schaden (nach deiner Wahl) zufügen, und du kannst einen deiner Trefferpunktewürfel verbrauchen, mit ihm würfeln und eine Anzahl von Trefferpunkten in Höhe des Ergebnisses plus deines Konstitutionsmodifikators (mindestens 1 Trefferpunkt) zurückerhalten."
  },
  {
    "id": "2024:schauerliche-anrufung-lektionen-der-aeltesten",
    "slug": "schauerliche-anrufung-lektionen-der-aeltesten",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": "Ab 2. Hexenmeisterstufe",
    "choice": {
      "source": {
        "kind": "feats",
        "category": "origin"
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "name": "Lektionen der Ältesten",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du hast Wissen von einer Ältesten-Wesenheit des Multiversums erhalten, das dir ein Herkunftstalent deiner Wahl (siehe „Talente“) gewährt.\n\n**Kann wiederholt werden:** Du kannst diese Anrufung mehr als einmal erhalten. Wähle bei Wiederholung ein anderes Herkunftstalent aus."
  },
  {
    "id": "2024:schauerliche-anrufung-maske-der-vielen-gesichter",
    "slug": "schauerliche-anrufung-maske-der-vielen-gesichter",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Selbstverkleidung",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": "Ab 2. Hexenmeisterstufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Maske der vielen Gesichter",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Selbstverkleidung wirken, ohne einen Zauberplatz zu verbrauchen."
  },
  {
    "id": "2024:schauerliche-anrufung-meister-der-myriaden-formen",
    "slug": "schauerliche-anrufung-meister-der-myriaden-formen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Gestalt verändern",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": "Ab 5. Hexenmeisterstufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Meister der myriaden Formen",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Gestalt verändern wirken, ohne einen Zauberplatz zu verbrauchen."
  },
  {
    "id": "2024:schauerliche-anrufung-mit-den-schatten-verschmelzen",
    "slug": "schauerliche-anrufung-mit-den-schatten-verschmelzen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Unsichtbarkeit",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": "Ab 5. Hexenmeisterstufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Mit den Schatten verschmelzen",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "In dämmrigem Licht oder Dunkelheit kannst du Unsichtbarkeit auf dich selbst wirken, ohne einen Zauberplatz zu verbrauchen."
  },
  {
    "id": "2024:schauerliche-anrufung-neblige-visionen",
    "slug": "schauerliche-anrufung-neblige-visionen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Lautloses Trugbild",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": "Ab 2. Hexenmeisterstufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Neblige Visionen",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Lautloses Trugbild wirken, ohne einen Zauberplatz zu verbrauchen."
  },
  {
    "id": "2024:schauerliche-anrufung-pakt-des-buches",
    "slug": "schauerliche-anrufung-pakt-des-buches",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Pakt des Buches",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du fügst die Fäden der Schatten zusammen und beschwörst am Ende einer kurzen oder langen Rast ein Buch in deiner Hand. Dieses Buch der Schatten (du bestimmst sein Erscheinungsbild) enthält mystische Magie, die nur dir zur Verfügung steht und dir die unten beschriebenen Vorzüge gewährt. Das Buch verschwindet, wenn du ein weiteres Buch mit diesem Merkmal beschwörst oder wenn du stirbst.\n\n**Zaubertricks und Rituale:** Wenn das Buch erscheint, wähle drei Zaubertricks und zwei Zauber des 1. Grades aus, die als Rituale gekennzeichnet sind. Die Zauber dürfen aus Zauberlisten aller Klassen stammen. Es muss sich um Zauber handeln, die du nicht schon vorbereitet hast. Solange du das Buch bei dir hast, sind die ausgewählten Zauber vorbereitet und zählen für dich als Hexenmeisterzauber.\n\n**Zauberfokus:** Du kannst das Buch als Zauberfokus verwenden."
  },
  {
    "id": "2024:schauerliche-anrufung-pakt-der-kette",
    "slug": "schauerliche-anrufung-pakt-der-kette",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Vertrauten finden",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Pakt der Kette",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du erlernst den Zauber Vertrauten finden und kannst ihn als magische Aktion wirken, ohne einen Zauberplatz zu verbrauchen.\n\nWenn du den Zauber wirkst, wählst du für deinen Vertrauten eine der normalen Gestalten oder eine der folgenden besonderen Gestalten aus: Feengeist, Giftschlange, Pseudodrache, Quasit, Skelett, Sphinx des Wunders oder Teufelchen (Wertekasten des Vertrauten siehe „Monster“).\n\nWenn du außerdem in deinem Zug die Angriffsaktion ausführst, kannst du auf einen deiner Angriffe verzichten und stattdessen deinen Vertrauten mit seiner Reaktion einen eigenen Angriff ausführen lassen."
  },
  {
    "id": "2024:schauerliche-anrufung-pakt-der-klinge",
    "slug": "schauerliche-anrufung-pakt-der-klinge",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Pakt der Klinge",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Als Bonusaktion kannst du eine Paktwaffe in deiner Hand beschwören – eine einfache Nahkampfwaffe oder eine Nahkampf-Kriegswaffe deiner Wahl, mit der du eine Bindung herstellst – oder eine Bindung mit einer magischen Waffe herstellen, indem du sie berührst. Du kannst keine Bindung mit einer magischen Waffe herstellen, wenn jemand anders auf sie eingestimmt oder ein anderer Hexenmeister an sie gebunden ist. Bis die Bindung endet, hast du Übung im Umgang mit der Waffe und kannst sie als Zauberfokus verwenden.\n\nWann immer du einen Angriff mit der Waffe ausführst, an die du gebunden bist, kannst du bei den Angriffs- und Schadenswürfen deinen Charismamodifikator statt Stärke oder Geschicklichkeit verwenden, und du kannst mit der Waffe gleißenden, nekrotischen oder psychischen Schaden oder ihre normale Schadensart bewirken.\n\nDeine Bindung an die Waffe endet, wenn du die Bonusaktion dieses Merkmals erneut einsetzt, wenn die Waffe länger als eine Minute mehr als 1,5 Meter von dir entfernt ist oder wenn du stirbst. Eine beschworene Waffe verschwindet, wenn die Bindung endet."
  },
  {
    "id": "2024:schauerliche-anrufung-qualvoller-strahl",
    "slug": "schauerliche-anrufung-qualvoller-strahl",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": "Ab 2. Hexenmeisterstufe, ein Hexenmeisterzaubertrick, der Schaden bewirkt",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Qualvoller Strahl",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Wähle einen der dir bekannten Hexenmeisterzaubertricks aus, die Schaden bewirken. Du kannst den Schadenswürfen des Zaubers deinen Charismamodifikator hinzufügen.\n\n**Kann wiederholt werden:** Du kannst diese Anrufung mehr als einmal erhalten. Wähle bei Wiederholung einen anderen passenden Zaubertrick aus."
  },
  {
    "id": "2024:schauerliche-anrufung-schattenruestung",
    "slug": "schauerliche-anrufung-schattenruestung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Magierrüstung",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Schattenrüstung",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Magierrüstung auf dich selbst wirken, ohne einen Zauberplatz zu verbrauchen."
  },
  {
    "id": "2024:schauerliche-anrufung-schauerliches-niederstrecken",
    "slug": "schauerliche-anrufung-schauerliches-niederstrecken",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": "Ab 5. Hexenmeisterstufe, Anrufung Pakt der Klinge",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Schauerliches Niederstrecken",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Einmal pro Zug kannst du, wenn du eine Kreatur mit deiner Paktwaffe triffst, einen Paktmagie-Zauberplatz verbrauchen, um dem Ziel zusätzlich 1W8 Energieschaden sowie 1W8 pro Zauberplatzgrad zuzufügen. Wenn das Ziel von höchstens riesiger Größe ist, kannst du es außerdem umstoßen."
  },
  {
    "id": "2024:schauerliche-anrufung-schauerlicher-verstand",
    "slug": "schauerliche-anrufung-schauerlicher-verstand",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "savingThrow",
            "ability": "constitution",
            "against": "concentration"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Schauerlicher Verstand",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du bist bei Konstitutionsrettungswürfen zum Aufrechterhalten der Konzentration im Vorteil."
  },
  {
    "id": "2024:schauerliche-anrufung-teufelssicht",
    "slug": "schauerliche-anrufung-teufelssicht",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": "Ab 2. Hexenmeisterstufe",
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "sense",
          "sense": "darkvision",
          "value": 36
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Teufelssicht",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du hast bei dämmrigem Licht und bei Dunkelheit – sowohl magischer als auch nichtmagischer – normale Sicht mit einer Reichweite von 36 Metern."
  },
  {
    "id": "2024:schauerliche-anrufung-unheimlicher-speer",
    "slug": "schauerliche-anrufung-unheimlicher-speer",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": "Ab 2. Hexenmeisterstufe, ein Hexenmeisterzaubertrick, der Schaden bewirkt",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Unheimlicher Speer",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Wähle einen der dir bekannten Hexenmeisterzaubertricks aus, die Schaden bewirken und eine Reichweite von mindestens drei Metern haben.\n\nWenn du diesen Zauber wirkst, ist seine Reichweite um das Zehnfache deiner Hexenmeisterstufe in Metern erhöht.\n\n**Kann wiederholt werden:** Du kannst diese Anrufung mehr als einmal erhalten. Wähle bei Wiederholung einen anderen passenden Zaubertrick aus."
  },
  {
    "id": "2024:schauerliche-anrufung-unholdische-vitalitaet",
    "slug": "schauerliche-anrufung-unholdische-vitalitaet",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Falsches Leben",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": "Ab 2. Hexenmeisterstufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Unholdische Vitalität",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Falsches Leben auf dich selbst wirken, ohne einen Zauberplatz zu verbrauchen. Wenn du den Zauber mit diesem Merkmal wirkst, würfelst du nicht, um die temporären Trefferpunkte zu ermitteln, sondern erhältst automatisch das höchste Würfelergebnis."
  },
  {
    "id": "2024:schauerliche-anrufung-verschlingende-klinge",
    "slug": "schauerliche-anrufung-verschlingende-klinge",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 12,
    "featCategory": null,
    "prerequisite": "Ab 12. Hexenmeisterstufe, Anrufung Dürstende Klinge",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Verschlingende Klinge",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Der zusätzliche Angriff deiner Anrufung Dürstende Klinge bewirkt jetzt zwei zusätzliche Angriffe statt einem."
  },
  {
    "id": "2024:schauerliche-anrufung-visionen-von-fernen-gefilden",
    "slug": "schauerliche-anrufung-visionen-von-fernen-gefilden",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Arkanes Auge",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 9,
    "featCategory": null,
    "prerequisite": "Ab 9. Hexenmeisterstufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Visionen von fernen Gefilden",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Arkanes Auge wirken, ohne einen Zauberplatz zu verbrauchen."
  },
  {
    "id": "2024:schauerliche-anrufung-zurueckdraengender-strahl",
    "slug": "schauerliche-anrufung-zurueckdraengender-strahl",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 2,
    "featCategory": null,
    "prerequisite": "Ab 2. Hexenmeisterstufe, ein Hexenmeisterzaubertrick, der Schaden über einen Angriffswurf bewirkt",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Zurückdrängender Strahl",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Wähle einen dir bekannten Hexenmeisterzaubertrick aus, der einen Angriffswurf erfordert. Wenn du eine Kreatur von höchstens großer Größe mit diesem Zaubertrick triffst, kannst du sie um bis zu drei Meter in gerader Linie von dir wegstoßen.\n\n**Kann wiederholt werden:** Du kannst diese Anrufung mehr als einmal erhalten. Wähle bei Wiederholung einen anderen passenden Zaubertrick aus."
  },
  {
    "id": "2024:metamagie-bedachter-zauber",
    "slug": "metamagie-bedachter-zauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Bedachter Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Kosten: 1 Zaubereipunkt\n\nWenn du einen Zauber wirkst, der andere Kreaturen zu einem Rettungswurf zwingt, kannst du einige dieser Kreaturen vor der vollen Stärke des Zaubers schützen. Verbrauche dazu einen Zaubereipunkt und wähle eine Anzahl betroffener Kreaturen bis zur Höhe deines Charismamodifikators aus (mindestens eine Kreatur). Eine ausgewählte Kreatur besteht ihren Rettungswurf gegen den Zauber automatisch und erleidet keinen Schaden, wenn sie normalerweise bei einem erfolgreichen Rettungswurf die Hälfte des Schadens erleiden würde."
  },
  {
    "id": "2024:metamagie-beschleunigter-zauber",
    "slug": "metamagie-beschleunigter-zauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Beschleunigter Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Kosten: 2 Zaubereipunkte\n\nWirkst du einen Zauber mit einem Zeitaufwand von einer Aktion, so kannst du 2 Zaubereipunkte verbrauchen, um den Zeitaufwand in eine Bonusaktion zu ändern. Du kannst einen Zauber nicht auf diese Art verändern, wenn du im aktuellen Zug bereits einen Zauber des mindestens 1. Grades gewirkt hast. Außerdem kannst du im aktuellen Zug keinen Zauber des mindestens 1. Grades wirken, wenn du bereits einen Zauber auf diese Art verändert hast."
  },
  {
    "id": "2024:metamagie-gespiegelter-zauber",
    "slug": "metamagie-gespiegelter-zauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Gespiegelter Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Kosten: 1 Zaubereipunkt Wenn du einen Zauber wie Person bezaubern wirkst, der mit einem Zauberplatz eines höheren Grades gewirkt werden kann, um auf eine weitere Kreatur zu zielen, kannst du einen Zaubereipunkt verbrauchen, um den effektiven Grad des Zaubers um 1 zu erhöhen."
  },
  {
    "id": "2024:metamagie-konzentrierter-zauber",
    "slug": "metamagie-konzentrierter-zauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Konzentrierter Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Kosten: 2 Zaubereipunkte\n\nWenn du einen Zauber wirkst, der Kreaturen zu einem Rettungswurf zwingt, kannst du 2 Zaubereipunkte verbrauchen, damit ein Ziel bei Rettungswürfen gegen den Zauber im Nachteil ist."
  },
  {
    "id": "2024:metamagie-maechtiger-zauber",
    "slug": "metamagie-maechtiger-zauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Mächtiger Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Kosten: 1 Zaubereipunkt Wenn du den Schaden eines Zaubers auswürfelst, kannst du einen Zaubereipunkt verbrauchen, um mit einer Anzahl von Schadenswürfeln bis zur Höhe deines Charismamodifikators (mindestens einem) erneut zu würfeln. In diesem Fall musst du die neuen Ergebnisse verwenden.\n\nDu kannst Mächtiger Zauber auch dann einsetzen, wenn du beim Wirken des Zaubers schon eine andere Metamagie-Option verwendet hast."
  },
  {
    "id": "2024:metamagie-subtiler-zauber",
    "slug": "metamagie-subtiler-zauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Subtiler Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Kosten: 1 Zaubereipunkt\n\nWenn du einen Zauber wirkst, kannst du einen Zaubereipunkt verbrauchen, um den Zauber ohne Verbal-, Gesten- oder Materialkomponenten (außer Materialkomponenten, die vom Zauber verbraucht werden oder beim Zauber angegebene Kosten haben) zu wirken."
  },
  {
    "id": "2024:metamagie-verlaengerter-zauber",
    "slug": "metamagie-verlaengerter-zauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Verlängerter Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Kosten: 1 Zaubereipunkt Wenn du einen Zauber mit einer Wirkungsdauer von mindestens einer Minute wirkst, kannst du einen Zaubereipunkt verbrauchen, um die Dauer des Zaubers zu verdoppeln (höchstens 24 Stunden).\n\nWenn dieser Zauber Konzentration erfordert, bist du bei allen Rettungswürfen, die du zum Aufrechterhalten dieser Konzentration ausführst, im Vorteil."
  },
  {
    "id": "2024:metamagie-verwandelter-zauber",
    "slug": "metamagie-verwandelter-zauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Verwandelter Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Kosten: 1 Zaubereipunkt\n\nWenn du einen Zauberspruch mit einer Schadensart aus der folgenden Liste wirkst, kannst du einen Zaubereipunkt verbrauchen, um diese Schadensart in eine der anderen aufgeführten zu ändern: Blitz, Feuer, Gift, Kälte, Säure, Schall."
  },
  {
    "id": "2024:metamagie-weitreichender-zauber",
    "slug": "metamagie-weitreichender-zauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Weitreichender Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Kosten: 1 Zaubereipunkt Wenn du einen Zauber mit einer Reichweite von mindestens 1,5 Metern wirkst, kannst du einen Zaubereipunkt verbrauchen, um die Reichweite des Zaubers zu verdoppeln. Wirkst du einen Zauber mit Berührungsreichweite, so kannst du einen Zaubereipunkt verbrauchen, um die Reichweite auf neun Meter zu erhöhen."
  },
  {
    "id": "2024:metamagie-zielsuchzauber",
    "slug": "metamagie-zielsuchzauber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Zielsuchzauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Kosten: 1 Zaubereipunkt\n\nWenn der Angriffswurf eines deiner Zauber misslingt, kannst du einen Zaubereipunkt verbrauchen und erneut mit dem W20 würfeln. In diesem Fall musst du das neue Ergebnis verwenden.\n\nDu kannst Zielsuchzauber auch dann einsetzen, wenn du beim Wirken des Zaubers schon eine andere Metamagie-Option verwendet hast."
  },
  {
    "id": "2024:drachenbluetiger-drakonische-abstammung",
    "slug": "drachenbluetiger-drakonische-abstammung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Drakonische Abstammung",
        "names": null
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "name": "Drakonische Abstammung",
    "kind": "speciesTrait",
    "origin": "Drachenblütiger",
    "description": "Deine Abstammungslinie geht auf einen Drachenvorfahren zurück.\n\nWähle die Art des Drachen aus der Tabelle „Drakonische Ahnen“ aus. Diese Entscheidung bestimmt deine Odemwaffe, deine Schadensresistenz sowie dein Erscheinungsbild.\n\n**Drakonische Ahnen**\n\n| Drache | Schadensart | Drache | Schadensart |\n| --- | --- | --- | --- |\n| Blau | Blitz | Messing | Feuer |\n| Bronze | Blitz | Rot | Feuer |\n| Gold | Feuer | Schwarz | Säure |\n| Grün | Gift | Silber | Kälte |\n| Kupfer | Säure | Weiß | Kälte |"
  },
  {
    "id": "2024:drachenbluetiger-drakonischer-flug",
    "slug": "drachenbluetiger-drakonischer-flug",
    "source": "srd521",
    "edition": "2024",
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
          "changes": [
            {
              "kind": "movement",
              "mode": "fly",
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
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "name": "Drakonischer Flug",
    "kind": "speciesTrait",
    "origin": "Drachenblütiger",
    "description": "Wenn du die 5. Charakterstufe erreichst, kannst du drakonische Magie kanalisieren, um vorübergehend fliegen zu können. Als Bonusaktion kannst du dir geisterhafte Flügel wachsen lassen, die zehn Minuten lang erhalten bleiben, oder bis du die Flügel verwirfst (keine Aktion erforderlich) oder kampfunfähig wirst. Mit den Flügeln hast du eine Flugbewegungsrate in Höhe deiner Bewegungsrate. Das Erscheinungsbild deiner Flügel entspricht der Energie deiner Odemwaffe. Du kannst dieses Merkmal erst nach einer langen Rast erneut verwenden."
  },
  {
    "id": "2024:drachenbluetiger-dunkelsicht",
    "slug": "drachenbluetiger-dunkelsicht",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "sense",
          "sense": "darkvision",
          "value": 18
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Dunkelsicht",
    "kind": "speciesTrait",
    "origin": "Drachenblütiger",
    "description": "Du hast Dunkelsicht mit einer Reichweite von 18 Metern."
  },
  {
    "id": "2024:drachenbluetiger-schadensresistenz",
    "slug": "drachenbluetiger-schadensresistenz",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Schadensresistenz",
    "kind": "speciesTrait",
    "origin": "Drachenblütiger",
    "description": "Du bist gegen die Schadensart resistent, die mit deiner drakonischen Abstammung assoziiert ist."
  },
  {
    "id": "2024:drachenbluetiger-odemwaffe",
    "slug": "drachenbluetiger-odemwaffe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "proficiencyBonus"
      },
      "recharge": "longRest"
    },
    "name": "Odemwaffe",
    "kind": "speciesTrait",
    "origin": "Drachenblütiger",
    "description": "Wenn du in deinem Zug die Angriffsaktion ausführst, kannst du einen der Angriffe durch ein Ausatmen magischer Energie ersetzen, die sich entweder in einem Kegel von 4,5 Metern oder in einer neun Meter langen, 1,5 Meter breiten Linie ausbreitet (wähle die Form bei jedem Einsatz aus). Jede Kreatur in diesem Bereich muss einen Geschicklichkeitsrettungswurf (SG 8 plus dein Konstitutionsmodifikator plus dein Übungsbonus) ausführen. Misslingt der Wurf, so erleidet die Kreatur 1W10 Schaden der Art, die deiner drakonischen Abstammung entspricht. Bei einem erfolgreichen Rettungswurf erleidet die Kreatur halb so viel Schaden. Dieser Schaden wird um jeweils 1W10 erhöht, wenn du die 5. (2W10), die 11. (3W10) und die 17. (4W10) Charakterstufe erreichst.\n\nDie Häufigkeit, mit der du diese Odemwaffe einsetzen kannst, entspricht deinem Übungsbonus. Du erhältst alle verbrauchten Anwendungen nach einer langen Rast zurück."
  },
  {
    "id": "2024:elf-dunkelsicht",
    "slug": "elf-dunkelsicht",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Elf",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "sense",
          "sense": "darkvision",
          "value": 18
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Dunkelsicht",
    "kind": "speciesTrait",
    "origin": "Elf",
    "description": "Du hast Dunkelsicht mit einer Reichweite von 18 Metern."
  },
  {
    "id": "2024:elf-elfische-abstammung",
    "slug": "elf-elfische-abstammung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Elf",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Elfische Abstammung",
        "names": null
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "name": "Elfische Abstammung",
    "kind": "speciesTrait",
    "origin": "Elf",
    "description": "Du bist Teil einer Abstammungslinie, die dir übernatürliche Fähigkeiten gewährt. Wähle eine Abstammung aus der Tabelle „Elfische Abstammungen“ aus. Du erhältst durch diese Linie den Vorzug für die 1. Stufe.\n\nWenn du die 3. und 5. Charakterstufe erreichst, erlernst du einen Zauber eines höheren Grades wie in der Tabelle angegeben. Du hast diesen Zauber stets vorbereitet. Du kannst ihn einmal wirken, ohne einen Zauberplatz zu verbrauchen. Diese Fähigkeit erhältst du nach einer langen Rast zurück.\n\n**Elfische Abstammungen**\n\n| Abstammung 1. Stufe |  | 3. Stufe | 5. Stufe |\n| --- | --- | --- | --- |\n| Drow | Die Reichweite deiner Dunkelsicht ist auf 36 Meter erhöht. Außerdem kennst du den Zaubertrick Tanzende Lichter. | Feenfeuer | Dunkelheit |\n| Hochelf | Du kennst den Zaubertrick Taschenspielerei. Wann immer du eine lange Rast beendest, kannst du diesen Zaubertrick durch einen anderen Zaubertrick von der Zauberliste des Magiers ersetzen. | Magie entdecken Nebelschritt |  |\n| Waldelf | Deine Bewegungsrate ist auf zehn Meter erhöht. Außerdem kennst du den Zaubertrick Druidenkunst. | Lange Schritte | Spurloses Gehen |\n\nDu kannst den Zauber auch mit einem beliebigen verfügbaren Zauberplatz des entsprechenden Grades wirken.\n\nIntelligenz, Weisheit oder Charisma ist dein Attribut zum Wirken der Zauber dieser Abstammungslinie (wähle das Attribut aus, wenn du dich für eine Linie entscheidest)."
  },
  {
    "id": "2024:elf-feenblut",
    "slug": "elf-feenblut",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Elf",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "savingThrow",
            "against": "charmed"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Feenblut",
    "kind": "speciesTrait",
    "origin": "Elf",
    "description": "Du bist bei Rettungswürfen zum Vermeiden oder Beenden des Zustands Bezaubert im Vorteil."
  },
  {
    "id": "2024:elf-scharfe-sinne",
    "slug": "elf-scharfe-sinne",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Elf",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "skills",
        "from": [
          "insight",
          "survival",
          "perception"
        ]
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "name": "Scharfe Sinne",
    "kind": "speciesTrait",
    "origin": "Elf",
    "description": "Du bist in einer der Fertigkeiten Motiv erkennen, Überlebenskunst oder Wahrnehmung geübt."
  },
  {
    "id": "2024:elf-trance",
    "slug": "elf-trance",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Elf",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Trance",
    "kind": "speciesTrait",
    "origin": "Elf",
    "description": "Du musst nicht schlafen und kannst nicht magisch zum Einschlafen gebracht werden. Du kannst eine lange Rast in vier Stunden beenden, wenn du diese Stunden in tranceartiger Meditation verbringst. Dabei bleibst du bei Bewusstsein."
  },
  {
    "id": "2024:gnom-dunkelsicht",
    "slug": "gnom-dunkelsicht",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Gnom",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "sense",
          "sense": "darkvision",
          "value": 18
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Dunkelsicht",
    "kind": "speciesTrait",
    "origin": "Gnom",
    "description": "Du hast Dunkelsicht mit einer Reichweite von 18 Metern."
  },
  {
    "id": "2024:gnom-gnomische-abstammung",
    "slug": "gnom-gnomische-abstammung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Gnom",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Gnomische Abstammung",
        "names": null
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "name": "Gnomische Abstammung",
    "kind": "speciesTrait",
    "origin": "Gnom",
    "description": "Du bist Teil einer Abstammungslinie, die dir übernatürliche Fähigkeiten gewährt. Wähle eine der folgenden Optionen aus. Charisma, Intelligenz oder Weisheit ist dein Attribut zum Wirken der Zauber dieser Abstammungslinie (wähle das Attribut aus, wenn du dich für eine Linie entscheidest)."
  },
  {
    "id": "2024:gnomische-abstammung-felsengnom",
    "slug": "gnomische-abstammung-felsengnom",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Ausbessern",
            "uses": "atWill",
            "recharge": "longRest"
          },
          {
            "name": "Taschenspielerei",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Gnom",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Felsengnom",
    "kind": "speciesTrait",
    "origin": "Gnomische Abstammung",
    "description": "Du kennst die Zaubertricks Ausbessern und Taschenspielerei. Außerdem kannst du zehn Minuten mit dem Zaubertrick Taschenspielerei verbringen, um ein winziges Uhrwerkgerät (RK 5, 1 TP) zu bauen, beispielsweise ein Spielzeug, einen Anzünder oder eine Spieluhr. Bestimme die Funktion des Geräts, indem du einen Effekt von Taschenspielerei auswählst. Das Gerät erzeugt den Effekt, wann immer du – oder eine andere Kreatur – eine Bonusaktion ausführst, um es mit einer Berührung zu aktivieren. Wenn der ausgewählte Effekt Optionen aufweist, entscheidest du dich für eine dieser Optionen, wenn du das Gerät baust. Beispiel: Wenn du den Entfachen- und Löschen-Effekt des Zaubers auswählst, entscheidest du, ob das Gerät Feuer entfacht oder löscht – das Gerät tut nicht beides. Du kannst bis zu drei dieser Geräte gleichzeitig verfügbar haben. Jedes Gerät fällt entweder acht Stunden nach seiner Erschaffung oder dann auseinander, wenn du es mit einer Berührung (eine Verwenden-Aktion) zerlegst."
  },
  {
    "id": "2024:gnomische-abstammung-waldgnom",
    "slug": "gnomische-abstammung-waldgnom",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Einfache Illusion",
            "uses": "atWill",
            "recharge": "longRest"
          },
          {
            "name": "Mit Tieren sprechen",
            "uses": "proficiencyBonus",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Gnom",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Waldgnom",
    "kind": "speciesTrait",
    "origin": "Gnomische Abstammung",
    "description": "Du kennst den Zaubertrick Einfache Illusion. Außerdem hast du den Zauber Mit Tieren sprechen stets vorbereitet. Die Anzahl der Male, die du den Zauber ohne Zauberplatz wirken kannst, entspricht deinem Übungsbonus.\n\nDu erhältst alle verbrauchten Anwendungen nach einer langen Rast zurück. Du kannst den Zauber auch mit einem verfügbaren Zauberplatz wirken."
  },
  {
    "id": "2024:gnom-gnomische-gerissenheit",
    "slug": "gnom-gnomische-gerissenheit",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Gnom",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "savingThrow",
            "ability": "charisma"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      },
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "savingThrow",
            "ability": "intelligence"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      },
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "savingThrow",
            "ability": "wisdom"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Gnomische Gerissenheit",
    "kind": "speciesTrait",
    "origin": "Gnom",
    "description": "Du bist bei Charisma-, Intelligenz- und Weisheitsrettungswürfen im Vorteil."
  },
  {
    "id": "2024:goliath-grosse-gestalt",
    "slug": "goliath-grosse-gestalt",
    "source": "srd521",
    "edition": "2024",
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
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Goliath",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "name": "Große Gestalt",
    "kind": "speciesTrait",
    "origin": "Goliath",
    "description": "Ab die 5. Charakterstufe kannst du deine Größe als Bonusaktion in die Kategorie Groß ändern, sofern du genügend Platz dazu hast. Diese Verwandlung bleibt zehn Minuten lang bestehen, oder bis du sie beendest (keine Aktion erforderlich). Während dieser Dauer bist du bei Stärkewürfen im Vorteil, und deine Bewegungsrate ist um drei Meter erhöht. Du kannst dieses Merkmal erst nach einer langen Rast erneut verwenden."
  },
  {
    "id": "2024:goliath-kraeftiger-koerperbau",
    "slug": "goliath-kraeftiger-koerperbau",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Goliath",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "abilityCheck",
            "against": "grappled"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Kräftiger Körperbau",
    "kind": "speciesTrait",
    "origin": "Goliath",
    "description": "Du bist bei allen Attributswürfen zum Beenden des Zustands Gepackt im Vorteil. Außerdem gilt bei deiner Traglast die nächsthöhere Größenkategorie."
  },
  {
    "id": "2024:goliath-riesische-abstammung",
    "slug": "goliath-riesische-abstammung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Goliath",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Riesische Abstammung",
        "names": null
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": {
      "count": {
        "kind": "proficiencyBonus"
      },
      "recharge": "longRest"
    },
    "name": "Riesische Abstammung",
    "kind": "speciesTrait",
    "origin": "Goliath",
    "description": "Du stammst von Riesen ab. Wähle einen der folgenden Vorzüge als übernatürliche Gabe durch deine Abstammung aus. Die Anzahl der möglichen Anwendungen dieses Vorzugs entspricht deinem Übungsbonus. Du erhältst alle verbrauchten Anwendungen nach einer langen Rast zurück."
  },
  {
    "id": "2024:riesische-abstammung-eiseskaelte-frostriese",
    "slug": "riesische-abstammung-eiseskaelte-frostriese",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Goliath",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Eiseskälte (Frostriese)",
    "kind": "speciesTrait",
    "origin": "Riesische Abstammung",
    "description": "Wenn du ein Ziel mit einem Angriffswurf triffst und ihm Schaden zufügst, kannst du ihm zusätzlich 1W6 Kälteschaden zufügen und seine Bewegungsrate bis zum Beginn deines nächsten Zugs um drei Meter verringern."
  },
  {
    "id": "2024:riesische-abstammung-felsenfestigkeit-steinriese",
    "slug": "riesische-abstammung-felsenfestigkeit-steinriese",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Goliath",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Felsenfestigkeit (Steinriese)",
    "kind": "speciesTrait",
    "origin": "Riesische Abstammung",
    "description": "Wenn du Schaden erleidest, kannst du eine Reaktion ausführen, um mit 1W12 zu würfeln. Füge dem Ergebnis deinen Konstitutionsmodifikator hinzu und ziehe die Summe vom erlittenen Schaden ab."
  },
  {
    "id": "2024:riesische-abstammung-feuersbrunst-feuerriese",
    "slug": "riesische-abstammung-feuersbrunst-feuerriese",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Goliath",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Feuersbrunst (Feuerriese)",
    "kind": "speciesTrait",
    "origin": "Riesische Abstammung",
    "description": "Wenn du ein Ziel mit einem Angriffswurf triffst und ihm Schaden zufügst, kannst du ihm zusätzlich 1W10 Feuerschaden zufügen."
  },
  {
    "id": "2024:riesische-abstammung-huegelsturz-huegelriese",
    "slug": "riesische-abstammung-huegelsturz-huegelriese",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Goliath",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Hügelsturz (Hügelriese)",
    "kind": "speciesTrait",
    "origin": "Riesische Abstammung",
    "description": "Wenn du eine Kreatur von höchstens großer Größe mit einem Angriffswurf triffst und ihr Schaden zufügst, kannst du sie außerdem umstoßen."
  },
  {
    "id": "2024:riesische-abstammung-sturmdonner-sturmriese",
    "slug": "riesische-abstammung-sturmdonner-sturmriese",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Goliath",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Sturmdonner (Sturmriese)",
    "kind": "speciesTrait",
    "origin": "Riesische Abstammung",
    "description": "Wenn dir eine Kreatur im Abstand von bis zu 18 Metern von dir Schaden zufügt, kannst du eine Reaktion ausführen, um dieser Kreatur 1W8 Schallschaden zuzufügen."
  },
  {
    "id": "2024:riesische-abstammung-wolkensprung-wolkenriese",
    "slug": "riesische-abstammung-wolkensprung-wolkenriese",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Goliath",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Wolkensprung (Wolkenriese)",
    "kind": "speciesTrait",
    "origin": "Riesische Abstammung",
    "description": "Als Bonusaktion kannst du dich auf magische Art bis zu neun Meter weit in einen freien Bereich teleportieren, den du sehen kannst."
  },
  {
    "id": "2024:halbling-angeborene-verstohlenheit",
    "slug": "halbling-angeborene-verstohlenheit",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Halbling",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Angeborene Verstohlenheit",
    "kind": "speciesTrait",
    "origin": "Halbling",
    "description": "Du kannst die Verstecken-Aktion auch dann ausführen, wenn du nur von einer Kreatur verdeckt wirst, die mindestens eine Kategorie größer ist als du."
  },
  {
    "id": "2024:halbling-halblingsgewandtheit",
    "slug": "halbling-halblingsgewandtheit",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Halbling",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Halblingsgewandtheit",
    "kind": "speciesTrait",
    "origin": "Halbling",
    "description": "Du kannst dich durch den Bereich jeder Kreatur bewegen, die mindestens eine Kategorie größer ist als du. Du kannst jedoch nicht in ihrem Bereich anhalten."
  },
  {
    "id": "2024:halbling-halblingsglueck",
    "slug": "halbling-halblingsglueck",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Halbling",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Halblingsglück",
    "kind": "speciesTrait",
    "origin": "Halbling",
    "description": "Wenn du bei einer W20-Prüfung eine 1 würfelst, kannst du erneut würfeln. In diesem Fall musst du das neue Ergebnis verwenden."
  },
  {
    "id": "2024:halbling-tapferkeit",
    "slug": "halbling-tapferkeit",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Halbling",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "savingThrow",
            "against": "frightened"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Tapferkeit",
    "kind": "speciesTrait",
    "origin": "Halbling",
    "description": "Du bist bei Rettungswürfen zum Vermeiden oder Beenden des Zustands Verängstigt im Vorteil."
  },
  {
    "id": "2024:mensch-einfallsreich",
    "slug": "mensch-einfallsreich",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Mensch",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Einfallsreich",
    "kind": "speciesTrait",
    "origin": "Mensch",
    "description": "Du erhältst Heldische Inspiration, wann immer du eine lange Rast beendest."
  },
  {
    "id": "2024:mensch-geschickt",
    "slug": "mensch-geschickt",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Mensch",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "skills",
        "from": null
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "name": "Geschickt",
    "kind": "speciesTrait",
    "origin": "Mensch",
    "description": "Du bist in einer Fertigkeit deiner Wahl geübt."
  },
  {
    "id": "2024:mensch-vielseitig",
    "slug": "mensch-vielseitig",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Mensch",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "feats",
        "category": "origin"
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "name": "Vielseitig",
    "kind": "speciesTrait",
    "origin": "Mensch",
    "description": "Du erhältst ein Herkunftstalent deiner Wahl (siehe „Talente“). Begabt wird empfohlen."
  },
  {
    "id": "2024:ork-adrenalinrausch",
    "slug": "ork-adrenalinrausch",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [
        {
          "kind": "temporaryHitPoints",
          "targets": {
            "allies": 1,
            "perSlotAbove": 0,
            "self": true
          },
          "amount": "entered"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Ork",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "proficiencyBonus"
      },
      "recharge": "shortRest"
    },
    "name": "Adrenalinrausch",
    "kind": "speciesTrait",
    "origin": "Ork",
    "description": "Du kannst die Spurt-Aktion als Bonusaktion ausführen. In diesem Fall erhältst du eine Anzahl von temporären Trefferpunkten in Höhe deines Übungsbonus.\n\nDie Häufigkeit, mit der du dieses Merkmal einsetzen kannst, entspricht deinem Übungsbonus. Du erhältst alle verbrauchten Anwendungen nach einer kurzen oder langen Rast zurück."
  },
  {
    "id": "2024:ork-dunkelsicht",
    "slug": "ork-dunkelsicht",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Ork",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "sense",
          "sense": "darkvision",
          "value": 36
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Dunkelsicht",
    "kind": "speciesTrait",
    "origin": "Ork",
    "description": "Du hast Dunkelsicht mit einer Reichweite von 36 Metern."
  },
  {
    "id": "2024:ork-durchhaltevermoegen",
    "slug": "ork-durchhaltevermoegen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Ork",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "name": "Durchhaltevermögen",
    "kind": "speciesTrait",
    "origin": "Ork",
    "description": "Wenn deine Trefferpunkte auf 0 sinken, du aber nicht direkt stirbst, behältst du stattdessen 1 Trefferpunkt. Du kannst dieses Merkmal erst nach einer langen Rast erneut verwenden."
  },
  {
    "id": "2024:tiefling-ausserweltliche-praesenz",
    "slug": "tiefling-ausserweltliche-praesenz",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Thaumaturgie",
            "uses": "atWill",
            "recharge": "longRest"
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Tiefling",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Außerweltliche Präsenz",
    "kind": "speciesTrait",
    "origin": "Tiefling",
    "description": "Du kennst den Zaubertrick Thaumaturgie. Wenn du ihn mit diesem Merkmal wirkst, verwendest du das gleiche Attribut zum Zauberwirken wie bei deinem Merkmal Unholdisches Erbe."
  },
  {
    "id": "2024:tiefling-dunkelsicht",
    "slug": "tiefling-dunkelsicht",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Tiefling",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "sense",
          "sense": "darkvision",
          "value": 18
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Dunkelsicht",
    "kind": "speciesTrait",
    "origin": "Tiefling",
    "description": "Du hast Dunkelsicht mit einer Reichweite von 18 Metern."
  },
  {
    "id": "2024:tiefling-unholdisches-erbe",
    "slug": "tiefling-unholdisches-erbe",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Tiefling",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Unholdisches Erbe",
        "names": null
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "name": "Unholdisches Erbe",
    "kind": "speciesTrait",
    "origin": "Tiefling",
    "description": "Dein Erbe gewährt dir übernatürliche Fähigkeiten. Wähle ein Erbe in der Tabelle „Unholdisches Erbe“ aus. Du erhältst durch dieses Erbe den Vorzug für die 1. Stufe.\n\n**Unholdisches Erbe**\n\n| Erbe: | 1. Stufe | 3. Stufe | 5. Stufe |\n| --- | --- | --- | --- |\n| Abyssisch | Du bist gegen Giftschaden resistent. Außerdem kennst du den Zaubertrick Gift versprühen. | Strahl der Übelkeit | Person festhalten |\n| Chthonisch | Du bist gegen nekrotischen Schaden resistent. Außerdem kennst du den Zaubertrick Kalte Hand. | Falsches Leben | Schwächestrahl |\n| Infernalisch | Du bist gegen Feuerschaden resistent. Außerdem kennst du den Zaubertrick Feuerpfeil. | Höllischer Tadel | Dunkelheit |\n\nWenn du die 3. und 5. Charakterstufe erreichst, erlernst du einen Zauber eines höheren Grades wie in der Tabelle angegeben. Du hast diesen Zauber stets vorbereitet. Du kannst ihn einmal wirken, ohne einen Zauberplatz zu verbrauchen. Diese Fähigkeit erhältst du nach einer langen Rast zurück. Du kannst den Zauber auch mit einem beliebigen verfügbaren Zauberplatz des entsprechenden Grades wirken.\n\nWähle eine der folgenden Optionen aus. Charisma, Intelligenz oder Weisheit ist dein Attribut zum Wirken der Zauber dieser Abstammungslinie (wähle das Attribut aus, wenn du dich für ein Erbe entscheidest)."
  },
  {
    "id": "2024:zwerg-dunkelsicht",
    "slug": "zwerg-dunkelsicht",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Zwerg",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "sense",
          "sense": "darkvision",
          "value": 36
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Dunkelsicht",
    "kind": "speciesTrait",
    "origin": "Zwerg",
    "description": "Du hast Dunkelsicht mit einer Reichweite von 36 Metern."
  },
  {
    "id": "2024:zwerg-steingespuer",
    "slug": "zwerg-steingespuer",
    "source": "srd521",
    "edition": "2024",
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
          "changes": [
            {
              "kind": "sense",
              "sense": "tremorsense",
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
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Zwerg",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": {
      "count": {
        "kind": "proficiencyBonus"
      },
      "recharge": "longRest"
    },
    "name": "Steingespür",
    "kind": "speciesTrait",
    "origin": "Zwerg",
    "description": "Als Bonusaktion erhältst du zehn Minuten lang Erschütterungssinn mit einer Reichweite von 18 Metern. Du musst dich auf einer steinernen Oberfläche befinden oder eine solche berühren, um den Erschütterungssinn nutzen zu können. Es kann sich um naturbelassenen oder bearbeiteten Stein handeln.\n\nDie Häufigkeit, mit der du diese Bonusaktion ausführen kannst, entspricht deinem Übungsbonus. Du erhältst alle verbrauchten Anwendungen nach einer langen Rast zurück."
  },
  {
    "id": "2024:zwerg-zwergische-unverwuestlichkeit",
    "slug": "zwerg-zwergische-unverwuestlichkeit",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Zwerg",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "poison"
        },
        "when": null,
        "per": null
      },
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "savingThrow",
            "against": "poisoned"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Zwergische Unverwüstlichkeit",
    "kind": "speciesTrait",
    "origin": "Zwerg",
    "description": "Du bist gegen Giftschaden resistent. Außerdem bist du bei Rettungswürfen zum Vermeiden oder Beenden des Zustands Vergiftet im Vorteil."
  },
  {
    "id": "2024:zwerg-zwergische-zaehigkeit",
    "slug": "zwerg-zwergische-zaehigkeit",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Zwerg",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "stat",
          "stat": "hitPointMaximum",
          "operation": "add",
          "value": 1
        },
        "when": null,
        "per": "characterLevel"
      }
    ],
    "uses": null,
    "name": "Zwergische Zähigkeit",
    "kind": "speciesTrait",
    "origin": "Zwerg",
    "description": "Dein Trefferpunktemaximum wird um 1 und bei jedem Stufenaufstieg um 1 weiteren Punkt erhöht."
  },
  {
    "id": "2024:begabt",
    "slug": "begabt",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "origin",
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "skills",
        "from": null
      },
      "count": {
        "kind": "fixed",
        "count": 3
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "description": "Du bist in drei Fertigkeiten oder Werkzeugen deiner Wahl in beliebiger Kombination geübt.\n\n**Kann wiederholt werden:** Du kannst dieses Talent mehr als einmal verwenden.",
    "name": "Begabt",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:eingeweihter-der-magie",
    "slug": "eingeweihter-der-magie",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "origin",
    "prerequisite": null,
    "choice": {
      "source": {
        "kind": "spells",
        "spellLevel": 1,
        "lists": [
          "cleric",
          "druid",
          "wizard"
        ],
        "abilities": [
          "intelligence",
          "wisdom",
          "charisma"
        ],
        "cantrips": 2,
        "spells": 1
      },
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "description": "Du erhältst folgende Vorzüge:\n\n**Zwei Zaubertricks:** Du beherrschst zwei Zaubertricks deiner Wahl aus der Zauberliste des Druiden, des Klerikers oder des Magiers. Dein Attribut zum Wirken der Zauber dieses Talents ist Intelligenz, Weisheit oder Charisma (wähle aus, wenn du dieses Talent auswählst).\n\n**Zauber des 1. Grades:** Wähle einen Zauber des 1. Grades von der Liste aus, die du für die Zaubertricks dieses Talents ausgewählt hast. Du hast diesen Zauber stets vorbereitet. Du kannst ihn einmal wirken, ohne einen Zauberplatz zu verbrauchen. Diese Fähigkeit erhältst du nach einer langen Rast zurück. Du kannst den Zauber auch mit einem beliebigen verfügbaren Zauberplatz wirken.\n\n**Zauberwechsel:** Wann immer du eine neue Stufe erhältst, kannst du einen der Zauber, die du für dieses Talent ausgewählt hast, durch einen anderen Zauber des gleichen Grades von der ausgewählten Zauberliste ersetzen.\n\n**Kann wiederholt werden:** Du kannst dieses Talent mehr als einmal verwenden, aber du musst jedes Mal eine andere Zauberliste auswählen.",
    "name": "Eingeweihter der Magie",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:wachsam",
    "slug": "wachsam",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "origin",
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "d20Bonus",
          "scope": {
            "test": "initiative"
          },
          "amount": 1
        },
        "when": null,
        "per": "proficiencyBonus"
      }
    ],
    "uses": null,
    "description": "Du erhältst folgende Vorzüge:\n\n**Initiative-Übung:** Wenn du die Initiative auswürfelst, kannst du dem Ergebnis deinen Übungsbonus hinzufügen.\n\n**Initiativetausch:** Sofort nach dem Auswürfeln der Initiative kannst du deine Initiative mit der eines bereitwilligen Verbündeten im selben Kampf tauschen. Der Tausch ist nicht möglich, wenn mindestens einer von euch beiden kampfunfähig ist.",
    "name": "Wachsam",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:wilder-angreifer",
    "slug": "wilder-angreifer",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "origin",
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "description": "Du bist darin ausgebildet, besonders schadensintensive Schläge auszuführen. Einmal pro Zug kannst du, wenn du ein Ziel mit einer Waffe triffst, zweimal mit den Schadenswürfeln der Waffe würfeln und dir eins der Ergebnisse aussuchen.",
    "name": "Wilder Angreifer",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:attributswerterhoehung",
    "slug": "attributswerterhoehung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "general",
    "prerequisite": "min. 4. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "description": "Erhöhe einen Attributswert deiner Wahl um 2 Punkte oder zwei Attributswerte deiner Wahl um je 1 Punkt. Kein Attribut kann dadurch einen Wert von 20 überschreiten.\n\n**Kann wiederholt werden:** Du kannst dieses Talent mehr als einmal verwenden.",
    "name": "Attributswerterhöhung",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:ringer",
    "slug": "ringer",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [
      "strength",
      "dexterity"
    ],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "general",
    "prerequisite": "min. 4. Stufe, min. Stärke oder Geschicklichkeit 13",
    "choice": null,
    "effects": [],
    "uses": null,
    "description": "Du erhältst folgende Vorzüge:\n\n**Attributswerterhöhung:** Dein Stärke- oder dein Geschicklichkeitswert wird um 1 Punkt erhöht (auf höchstens 20).\n\n**Zuschlagen und packen:** Wenn du eine Kreatur als Teil der Angriffsaktion in deinem Zug mit einem waffenlosen Angriff triffst, kannst du sowohl den Schaden bewirken als auch die Packen-Option verwenden. Du kannst diesen Vorzug nur einmal pro Zug anwenden.\n\n**Angriffsvorteil:** Du bist bei Angriffswürfen gegen eine Kreatur, die du gepackt hältst, im Vorteil.\n\n**Flinker Ringer:** Du musst keine zusätzliche Bewegung verbrauchen, wenn du eine Kreatur bewegst, die du gepackt hältst, sofern die Kreatur höchstens so groß ist wie du.",
    "name": "Ringer",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:bogenschiessen",
    "slug": "bogenschiessen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "fightingStyle",
    "prerequisite": "Kampfstil-Merkmal",
    "choice": null,
    "effects": [
      {
        "target": "weapon",
        "attack": 2,
        "damage": 0,
        "when": "rangedWeapon"
      }
    ],
    "uses": null,
    "description": "Du erhältst einen Bonus von +2 auf alle Angriffswürfe mit Fernkampfwaffen.",
    "name": "Bogenschießen",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:kampf-mit-grossen-waffen",
    "slug": "kampf-mit-grossen-waffen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "fightingStyle",
    "prerequisite": "Kampfstil-Merkmal",
    "choice": null,
    "effects": [],
    "uses": null,
    "description": "Wenn du den Schaden eines Angriffs mit einer Nahkampfwaffe auswürfelst, die du mit beiden Händen hältst, kannst du alle Ergebnisse des Schadens würfels von 1 oder 2 als 3 werten.\n\nDie Waffe muss die Eigenschaft Zweihändig oder Vielseitig besitzen, damit du diesen Vorzug erhältst.",
    "name": "Kampf mit großen Waffen",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:verteidigung",
    "slug": "verteidigung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "fightingStyle",
    "prerequisite": "Kampfstil-Merkmal",
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "stat",
          "stat": "armorClass",
          "operation": "add",
          "value": 1
        },
        "when": "wearingArmor",
        "per": null
      }
    ],
    "uses": null,
    "description": "Wenn du leichte, mittelschwere oder schwere Rüstung trägst, erhältst du einen Bonus von +1 auf die Rüstungsklasse.",
    "name": "Verteidigung",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:zwei-waffen-kampf",
    "slug": "zwei-waffen-kampf",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "fightingStyle",
    "prerequisite": "Kampfstil-Merkmal",
    "choice": null,
    "effects": [],
    "uses": null,
    "description": "Wenn du als Ergebnis der Eigenschaft Leicht einer Waffe einen zusätzlichen Angriff ausführst, kannst du dem Angriffsschaden deinen Attributsmodifikator hinzufügen, sofern du dies nicht ohnehin schon tust.",
    "name": "Zwei-Waffen-Kampf",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:gabe-des-dimensionsreisens",
    "slug": "gabe-des-dimensionsreisens",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [
      "strength",
      "dexterity",
      "constitution",
      "intelligence",
      "wisdom",
      "charisma"
    ],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "epicBoon",
    "prerequisite": "min. 19. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "description": "Du erhältst folgende Vorzüge:\n\n**Attributswerterhöhung:** Ein Attributswert deiner Wahl wird um 1 Punkt erhöht (auf höchstens 30).\n\n**Flimmerschritte:** Sofort, nachdem du die Angriffsaktion oder die magische Aktion ausgeführt hast, kannst du dich bis zu neun Meter weit in einen freien Bereich teleportieren, den du sehen kannst.",
    "name": "Gabe des Dimensionsreisens",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:gabe-der-kampffertigkeit",
    "slug": "gabe-der-kampffertigkeit",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [
      "strength",
      "dexterity",
      "constitution",
      "intelligence",
      "wisdom",
      "charisma"
    ],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "epicBoon",
    "prerequisite": "min. 19. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "description": "Du erhältst folgende Vorzüge:\n\n**Attributswerterhöhung:** Ein Attributswert deiner Wahl wird um 1 Punkt erhöht (auf höchstens 30).\n\n**Unübertroffenes Zielen:** Wenn du bei einem Angriffswurf nicht triffst, kannst du den Wurf in einen Treffer verwandeln. Wenn du diesen Vorzug angewendet hast, ist dies erst nach Beginn deines nächsten Zugs erneut möglich.",
    "name": "Gabe der Kampffertigkeit",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:gabe-des-nachtgeists",
    "slug": "gabe-des-nachtgeists",
    "source": "srd521",
    "edition": "2024",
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
          "changes": [],
          "condition": "invisible"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [
      "strength",
      "dexterity",
      "constitution",
      "intelligence",
      "wisdom",
      "charisma"
    ],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "epicBoon",
    "prerequisite": "min. 19. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "description": "Du erhältst folgende Vorzüge:\n\n**Attributswerterhöhung:** Ein Attributswert deiner Wahl wird um 1 Punkt erhöht (auf höchstens 30).\n\n**Schattentarnung:** In dämmrigem Licht oder Dunkelheit kannst du dich als Bonusaktion unsichtbar machen. Der Zustand endet sofort, nachdem du eine Aktion, eine Bonusaktion oder eine Reaktion ausgeführt hast.\n\n**Schattige Gestalt:** In dämmrigem Licht oder Dunkelheit bist du gegen alle Schadensarten außer Gleißend und Psychisch resistent.",
    "name": "Gabe des Nachtgeists",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:gabe-des-schicksals",
    "slug": "gabe-des-schicksals",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [
      "strength",
      "dexterity",
      "constitution",
      "intelligence",
      "wisdom",
      "charisma"
    ],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "epicBoon",
    "prerequisite": "min. 19. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "description": "Du erhältst folgende Vorzüge:\n\n**Attributswerterhöhung:** Ein Attributswert deiner Wahl wird um 1 Punkt erhöht (auf höchstens 30).\n\n**Schicksal verbessern:** Wenn du oder eine andere Kreatur im Abstand von bis zu 18 Metern von dir eine W20-Prüfung ausführt, kannst du mit 2W4 würfeln und der W20-Prüfung das Gesamtergebnis als Bonus oder Malus hinzufügen. Du kannst diesen Vorzug erst nach einem Initiativewurf oder einer kurzen oder langen Rast erneut verwenden.",
    "name": "Gabe des Schicksals",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:gabe-des-unwiderstehlichen-angriffs",
    "slug": "gabe-des-unwiderstehlichen-angriffs",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [
      "strength",
      "dexterity"
    ],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "epicBoon",
    "prerequisite": "min. 19. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "description": "Du erhältst folgende Vorzüge:\n\n**Attributswerterhöhung:** Dein Stärke- oder dein Geschicklichkeitswert wird um 1 Punkt erhöht (auf höchstens 30).\n\n**Verteidigung überwinden:** Jeder Hieb-, Stich- und Wuchtschaden, den du bewirkst, ignoriert entsprechende Resistenzen.\n\n**Überwältigender Schlag:** Wenn du bei einem Angriffswurf mit dem W20 eine 20 würfelst, kannst du dem Ziel zusätzlichen Schaden in Höhe des durch dieses Talent erhöhten Attributswerts zufügen.\n\nDer zusätzliche Schaden ist von der gleichen Art wie der Schaden des Angriffs.",
    "name": "Gabe des Unwiderstehlichen Angriffs",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:gabe-des-wahren-blicks",
    "slug": "gabe-des-wahren-blicks",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [
      "strength",
      "dexterity",
      "constitution",
      "intelligence",
      "wisdom",
      "charisma"
    ],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "epicBoon",
    "prerequisite": "min. 19. Stufe",
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "sense",
          "sense": "truesight",
          "value": 18
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "description": "Du erhältst folgende Vorzüge:\n\n**Attributswerterhöhung:** Ein Attributswert deiner Wahl wird um 1 Punkt erhöht (auf höchstens 30).\n\n**Wahrer Blick:** Du hast Wahrer Blick mit einer Reichweite von 18 Metern.",
    "name": "Gabe des Wahren Blicks",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:gabe-der-zaubererinnerung",
    "slug": "gabe-der-zaubererinnerung",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [
      "intelligence",
      "wisdom",
      "charisma"
    ],
    "characterClass": null,
    "species": null,
    "level": null,
    "featCategory": "epicBoon",
    "prerequisite": "min. 19. Stufe, Merkmal Zauberwirken",
    "choice": null,
    "effects": [],
    "uses": null,
    "description": "Du erhältst folgende Vorzüge:\n\n**Attributswerterhöhung:** Dein Intelligenz-, dein Weisheits- oder dein Charismawert wird um 1 Punkt erhöht (auf maximal 30).\n\n**Freies Zauberwirken:** Wann immer du einen Zauber mit einem Zauberplatz des 1. bis 4. Grades wirkst, würfle mit 1W4. Wenn das Würfelergebnis dem Grad des Zauberplatzes entspricht, so wird dieser nicht verbraucht.",
    "name": "Gabe der Zaubererinnerung",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2024:urtuemliche-ordnung-magier",
    "slug": "urtuemliche-ordnung-magier",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "d20Bonus",
          "scope": {
            "test": "abilityCheck",
            "skill": "arcana"
          },
          "amount": 0
        },
        "when": null,
        "per": null,
        "scale": {
          "kind": "abilityModifier",
          "ability": "wisdom",
          "minimum": 1
        }
      },
      {
        "target": "sheet",
        "change": {
          "kind": "d20Bonus",
          "scope": {
            "test": "abilityCheck",
            "skill": "nature"
          },
          "amount": 0
        },
        "when": null,
        "per": null,
        "scale": {
          "kind": "abilityModifier",
          "ability": "wisdom",
          "minimum": 1
        }
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Urtümliche Ordnung",
    "name": "Magier",
    "description": "**Magier:** Du kennst einen zusätzlichen Zaubertrick aus der Zauberliste des Druiden. Außerdem gibt dir deine mystische Verbindung mit der Natur einen Bonus auf deine Intelligenzwürfe (Arkane Kunde oder Naturkunde). Dieser Bonus entspricht deinem Weisheitsmodifikator (mindestens +1)."
  },
  {
    "id": "2024:urtuemliche-ordnung-waechter",
    "slug": "urtuemliche-ordnung-waechter",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Urtümliche Ordnung",
    "name": "Wächter",
    "description": "**Wächter:** Du wurdest für den Kampf ausgebildet, daher hast du Übung im Umgang mit Kriegswaffen und Vertrautheit mit mittelschwerer Rüstung."
  },
  {
    "id": "2024:elementare-wut-verstaerkte-zaubertricks",
    "slug": "elementare-wut-verstaerkte-zaubertricks",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Elementare Wut",
    "name": "Verstärkte Zaubertricks",
    "description": "**Verstärkte Zaubertricks:** Füge dem Schaden, den du mit Druidenzaubertricks bewirkst, deinen Weisheitsmodifikator hinzu."
  },
  {
    "id": "2024:elementare-wut-urschlag",
    "slug": "elementare-wut-urschlag",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Elementare Wut",
    "name": "Urschlag",
    "description": "**Urschlag:** Einmal in jedem deiner Züge kannst du, wenn du eine Kreatur mit einem Angriffswurf triffst, den du mit einer Waffe oder in Tiergestalt mit dem Angriff des Tieres ausführst, dem Ziel zusätzlich 1W8 Blitz-, Feuer-, Kälte- oder Schallschaden (nach deiner Wahl) zufügen."
  },
  {
    "id": "2024:zirkelzauber-des-landes-gemaessigtes-land",
    "slug": "zirkelzauber-des-landes-gemaessigtes-land",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 3,
            "names": [
              "Nebelschritt",
              "Schlaf",
              "Schockgriff"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Blitz"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Bewegungsfreiheit"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Baumwandeln"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Zirkelzauber des Landes",
    "name": "Gemäßigtes Land",
    "description": ""
  },
  {
    "id": "2024:zirkelzauber-des-landes-polares-land",
    "slug": "zirkelzauber-des-landes-polares-land",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 3,
            "names": [
              "Kältestrahl",
              "Nebelwolke",
              "Person festhalten"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Schneesturm"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Eissturm"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Kältekegel"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Zirkelzauber des Landes",
    "name": "Polares Land",
    "description": ""
  },
  {
    "id": "2024:zirkelzauber-des-landes-trockenes-land",
    "slug": "zirkelzauber-des-landes-trockenes-land",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 3,
            "names": [
              "Brennende Hände",
              "Feuerpfeil",
              "Verschwimmen"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Feuerball"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Dürre"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Steinwand"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Zirkelzauber des Landes",
    "name": "Trockenes Land",
    "description": ""
  },
  {
    "id": "2024:zirkelzauber-des-landes-tropisches-land",
    "slug": "zirkelzauber-des-landes-tropisches-land",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "preparedSpells": [
          {
            "minLevel": 3,
            "names": [
              "Säurespritzer",
              "Strahl der Übelkeit"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Stinkende Wolke"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Verwandlung"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Insektenplage"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "druid",
    "species": null,
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Zirkelzauber des Landes",
    "name": "Tropisches Land",
    "description": ""
  },
  {
    "id": "2024:elementare-affinitaet-blitz",
    "slug": "elementare-affinitaet-blitz",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "lightning"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Elementare Affinität",
    "name": "Blitz",
    "description": "Resistenz gegen Blitz"
  },
  {
    "id": "2024:elementare-affinitaet-feuer",
    "slug": "elementare-affinitaet-feuer",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "fire"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Elementare Affinität",
    "name": "Feuer",
    "description": "Resistenz gegen Feuer"
  },
  {
    "id": "2024:elementare-affinitaet-gift",
    "slug": "elementare-affinitaet-gift",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "poison"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Elementare Affinität",
    "name": "Gift",
    "description": "Resistenz gegen Gift"
  },
  {
    "id": "2024:elementare-affinitaet-kaelte",
    "slug": "elementare-affinitaet-kaelte",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "cold"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Elementare Affinität",
    "name": "Kälte",
    "description": "Resistenz gegen Kälte"
  },
  {
    "id": "2024:elementare-affinitaet-saeure",
    "slug": "elementare-affinitaet-saeure",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "acid"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "subclassFeature",
    "origin": "Elementare Affinität",
    "name": "Säure",
    "description": "Resistenz gegen Säure"
  },
  {
    "id": "2024:drakonische-abstammung-blau",
    "slug": "drakonische-abstammung-blau",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "lightning"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Drakonische Abstammung",
    "name": "Blau",
    "description": "Blau: Blitz"
  },
  {
    "id": "2024:drakonische-abstammung-bronze",
    "slug": "drakonische-abstammung-bronze",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "lightning"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Drakonische Abstammung",
    "name": "Bronze",
    "description": "Bronze: Blitz"
  },
  {
    "id": "2024:drakonische-abstammung-gold",
    "slug": "drakonische-abstammung-gold",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "fire"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Drakonische Abstammung",
    "name": "Gold",
    "description": "Gold: Feuer"
  },
  {
    "id": "2024:drakonische-abstammung-gruen",
    "slug": "drakonische-abstammung-gruen",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "poison"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Drakonische Abstammung",
    "name": "Grün",
    "description": "Grün: Gift"
  },
  {
    "id": "2024:drakonische-abstammung-kupfer",
    "slug": "drakonische-abstammung-kupfer",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "acid"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Drakonische Abstammung",
    "name": "Kupfer",
    "description": "Kupfer: Säure"
  },
  {
    "id": "2024:drakonische-abstammung-messing",
    "slug": "drakonische-abstammung-messing",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "fire"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Drakonische Abstammung",
    "name": "Messing",
    "description": "Messing: Feuer"
  },
  {
    "id": "2024:drakonische-abstammung-rot",
    "slug": "drakonische-abstammung-rot",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "fire"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Drakonische Abstammung",
    "name": "Rot",
    "description": "Rot: Feuer"
  },
  {
    "id": "2024:drakonische-abstammung-schwarz",
    "slug": "drakonische-abstammung-schwarz",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "acid"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Drakonische Abstammung",
    "name": "Schwarz",
    "description": "Schwarz: Säure"
  },
  {
    "id": "2024:drakonische-abstammung-silber",
    "slug": "drakonische-abstammung-silber",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "cold"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Drakonische Abstammung",
    "name": "Silber",
    "description": "Silber: Kälte"
  },
  {
    "id": "2024:drakonische-abstammung-weiss",
    "slug": "drakonische-abstammung-weiss",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Drachenblütiger",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "cold"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Drakonische Abstammung",
    "name": "Weiß",
    "description": "Weiß: Kälte"
  },
  {
    "id": "2024:elfische-abstammung-drow",
    "slug": "elfische-abstammung-drow",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Tanzende Lichter",
            "uses": "atWill",
            "recharge": "longRest"
          },
          {
            "name": "Feenfeuer",
            "uses": 1,
            "recharge": "longRest",
            "minLevel": 3
          },
          {
            "name": "Dunkelheit",
            "uses": 1,
            "recharge": "longRest",
            "minLevel": 5
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Elf",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "sense",
          "sense": "darkvision",
          "value": 36
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Elfische Abstammung",
    "name": "Drow",
    "description": "Die Reichweite deiner Dunkelsicht ist auf 36 Meter erhöht. Außerdem kennst du den Zaubertrick Tanzende Lichter. 3. Stufe: Feenfeuer. 5. Stufe: Dunkelheit."
  },
  {
    "id": "2024:elfische-abstammung-hochelf",
    "slug": "elfische-abstammung-hochelf",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Taschenspielerei",
            "uses": "atWill",
            "recharge": "longRest"
          },
          {
            "name": "Magie entdecken",
            "uses": 1,
            "recharge": "longRest",
            "minLevel": 3
          },
          {
            "name": "Nebelschritt",
            "uses": 1,
            "recharge": "longRest",
            "minLevel": 5
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Elf",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Elfische Abstammung",
    "name": "Hochelf",
    "description": "Du kennst den Zaubertrick Taschenspielerei. Wann immer du eine lange Rast beendest, kannst du diesen Zaubertrick durch einen anderen Zaubertrick von der Zauberliste des Magiers ersetzen. 3. Stufe: Magie entdecken. 5. Stufe: Nebelschritt."
  },
  {
    "id": "2024:elfische-abstammung-waldelf",
    "slug": "elfische-abstammung-waldelf",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Druidenkunst",
            "uses": "atWill",
            "recharge": "longRest"
          },
          {
            "name": "Lange Schritte",
            "uses": 1,
            "recharge": "longRest",
            "minLevel": 3
          },
          {
            "name": "Spurloses Gehen",
            "uses": 1,
            "recharge": "longRest",
            "minLevel": 5
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Elf",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "stat",
          "stat": "speed",
          "operation": "atLeast",
          "value": 10
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Elfische Abstammung",
    "name": "Waldelf",
    "description": "Deine Bewegungsrate ist auf zehn Meter erhöht. Außerdem kennst du den Zaubertrick Druidenkunst. 3. Stufe: Lange Schritte. 5. Stufe: Spurloses Gehen."
  },
  {
    "id": "2024:unholdisches-erbe-abyssisch",
    "slug": "unholdisches-erbe-abyssisch",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Gift versprühen",
            "uses": "atWill",
            "recharge": "longRest"
          },
          {
            "name": "Strahl der Übelkeit",
            "uses": 1,
            "recharge": "longRest",
            "minLevel": 3
          },
          {
            "name": "Person festhalten",
            "uses": 1,
            "recharge": "longRest",
            "minLevel": 5
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Tiefling",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "poison"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Unholdisches Erbe",
    "name": "Abyssisch",
    "description": "Du bist gegen Giftschaden resistent. Außerdem kennst du den Zaubertrick Gift versprühen. 3. Stufe: Strahl der Übelkeit. 5. Stufe: Person festhalten."
  },
  {
    "id": "2024:unholdisches-erbe-chthonisch",
    "slug": "unholdisches-erbe-chthonisch",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Kalte Hand",
            "uses": "atWill",
            "recharge": "longRest"
          },
          {
            "name": "Falsches Leben",
            "uses": 1,
            "recharge": "longRest",
            "minLevel": 3
          },
          {
            "name": "Schwächestrahl",
            "uses": 1,
            "recharge": "longRest",
            "minLevel": 5
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Tiefling",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "necrotic"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Unholdisches Erbe",
    "name": "Chthonisch",
    "description": "Du bist gegen nekrotischen Schaden resistent. Außerdem kennst du den Zaubertrick Kalte Hand. 3. Stufe: Falsches Leben. 5. Stufe: Schwächestrahl."
  },
  {
    "id": "2024:unholdisches-erbe-infernalisch",
    "slug": "unholdisches-erbe-infernalisch",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Feuerpfeil",
            "uses": "atWill",
            "recharge": "longRest"
          },
          {
            "name": "Höllischer Tadel",
            "uses": 1,
            "recharge": "longRest",
            "minLevel": 3
          },
          {
            "name": "Dunkelheit",
            "uses": 1,
            "recharge": "longRest",
            "minLevel": 5
          }
        ],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Tiefling",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "fire"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "kind": "speciesTrait",
    "origin": "Unholdisches Erbe",
    "name": "Infernalisch",
    "description": "Du bist gegen Feuerschaden resistent. Außerdem kennst du den Zaubertrick Feuerpfeil. 3. Stufe: Höllischer Tadel. 5. Stufe: Dunkelheit."
  },
  {
    "id": "2024:goettliche-ordnung-beschuetzer",
    "slug": "goettliche-ordnung-beschuetzer",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "kind": "classFeature",
    "origin": "Göttliche Ordnung",
    "name": "Beschützer",
    "description": "Du wurdest für den Kampf ausgebildet, daher hast du Übung im Umgang mit Kriegswaffen und Vertrautheit mit schwerer Rüstung."
  },
  {
    "id": "2024:goettliche-ordnung-thaumaturg",
    "slug": "goettliche-ordnung-thaumaturg",
    "source": "srd521",
    "edition": "2024",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      }
    },
    "abilityIncrease": [],
    "characterClass": "cleric",
    "species": null,
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "d20Bonus",
          "scope": {
            "test": "abilityCheck",
            "skill": "arcana"
          },
          "amount": 0
        },
        "when": null,
        "per": null,
        "scale": {
          "kind": "abilityModifier",
          "ability": "wisdom",
          "minimum": 1
        }
      },
      {
        "target": "sheet",
        "change": {
          "kind": "d20Bonus",
          "scope": {
            "test": "abilityCheck",
            "skill": "religion"
          },
          "amount": 0
        },
        "when": null,
        "per": null,
        "scale": {
          "kind": "abilityModifier",
          "ability": "wisdom",
          "minimum": 1
        }
      }
    ],
    "uses": null,
    "kind": "classFeature",
    "origin": "Göttliche Ordnung",
    "name": "Thaumaturg",
    "description": "Du kennst einen zusätzlichen Zaubertrick aus der Zauberliste des Klerikers.\n\nAußerdem gibt dir deine mystische Verbindung mit dem Göttlichen einen Bonus auf deine Intelligenzwürfe (Arkane Kunde oder Religion). Dieser Bonus entspricht deinem Weisheitsmodifikator (mindestens +1)."
  }
];
