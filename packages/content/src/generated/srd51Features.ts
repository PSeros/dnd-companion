// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.
import type { Feature } from '@dnd/domain';

export const SRD51_FEATURES: readonly Feature[] = [
  {
    "id": "2014:barbar-kampfrausch",
    "slug": "barbar-kampfrausch",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Kampfrausch",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Du kämpfst mit urtümlicher Wildheit. Als Bonusaktion kannst du dich in deinem Zug in einen Kampfrausch versetzen.\n\nIm Kampfrausch erhältst du die folgenden Vorteile, solange du keine schwere Rüstung trägst:\n\n- Du bist bei Stärkewürfen und -rettungswürfen im Vorteil.\n- Bei einem Nahkampfwaffenangriff, der Stärke verwendet, erhältst du einen Bonus auf den Schadenswurf, der in der Spalte „Kampfrausch-Schaden“ der Barbarentabelle angezeigt wird.\n- Du bist gegen Hieb-, Stich- und Wuchtschaden resistent.\n\nFalls du Zauber wirken kannst, ist dies während des Kampfrauschs ebenso unmöglich wie die Konzentration auf einen Zauber.\n\nDein Kampfrausch dauert eine Minute. Er endet vorzeitig, wenn du bewusstlos geschlagen wirst oder wenn dein Zug endet und du seit deinem letzten Zug keine feindliche Kreatur angegriffen oder Schaden erlitten hast. Zudem kannst du den Kampfrausch als Bonusaktion in deinem Zug selbst beenden.\n\nBist du so viele Male in den Kampfrausch verfallen, wie es für deine Barbarenstufe in der Tabelle angegeben ist, kannst du diese Fähigkeit erst nach einer langen Rast erneut einsetzen."
  },
  {
    "id": "2014:barbar-ungeruestete-verteidigung",
    "slug": "barbar-ungeruestete-verteidigung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Ungerüstete Verteidigung",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Solange du keine Rüstung trägst, entspricht deine Rüstungsklasse 10 + dein Geschicklichkeitsmodifikator + dein Konstitutionsmodifikator. Von diesem Vorzug profitierst du auch, wenn du einen Schild verwendest."
  },
  {
    "id": "2014:barbar-ruecksichtsloser-angriff",
    "slug": "barbar-ruecksichtsloser-angriff",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Rücksichtsloser Angriff",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Ab der 2. Stufe kannst du deine Verteidigung völlig außer Acht lassen und mit wilder Entschlossenheit angreifen. Beim ersten Angriff in deinem Zug kannst du dich dazu entscheiden, einen Rücksichtslosen Angriff auszuführen. Dadurch bist du in diesem Zug bei Angriffswürfen mit Nahkampfwaffen, die Stärke verwenden, im Vorteil. Allerdings sind Angriffswürfe gegen dich bis zu deinem nächsten Zug ebenfalls im Vorteil."
  },
  {
    "id": "2014:barbar-gefahrengespuer",
    "slug": "barbar-gefahrengespuer",
    "source": "srd51",
    "edition": "2014",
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
            "ability": "dexterity",
            "against": "visibleEffects"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Gefahrengespür",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Ab der 2. Stufe bekommst du einen untrüglichen Sinn dafür, ob die Dinge in deiner Nähe so sind, wie sie sein sollten, sodass du Gefahren besser ausweichen kannst.\n\nDu bist bei Geschicklichkeitsrettungswürfen gegen Effekte wie Fallen oder Zauber, die du sehen kannst, im Vorteil. Um diesen Vorteil zu erhalten, darfst du nicht blind, taub oder kampfunfähig sein."
  },
  {
    "id": "2014:barbar-urtuemlicher-pfad",
    "slug": "barbar-urtuemlicher-pfad",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Urtümlicher Pfad",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Auf der 3. Stufe entscheidest du dich für einen Pfad, der die Natur deines Kampfrauschs bestimmt.\n\nWähle den Pfad des Berserkers, der am Ende der Klassenbeschreibung näher erläutert werden. Deine Wahl gewährt dir ab der 3. sowie ab der 6., 10. und 14. Stufe weitere Merkmale."
  },
  {
    "id": "2014:barbar-attributswerterhoehung",
    "slug": "barbar-attributswerterhoehung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Attributswerterhöhung",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Auf der 4., 8., 12., 16. und 19. Stufe kannst du einen Attributswert deiner Wahl um 2 oder zwei Attributswerte um je 1 steigern. Wie üblich darf auf diese Weise kein Attribut über einen Wert von 20 steigen."
  },
  {
    "id": "2014:barbar-zusaetzlicher-angriff",
    "slug": "barbar-zusaetzlicher-angriff",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zusätzlicher Angriff",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Ab der 5. Stufe kannst du zweimal statt nur einmal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst."
  },
  {
    "id": "2014:barbar-schnelle-bewegung",
    "slug": "barbar-schnelle-bewegung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Schnelle Bewegung",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Ab der 5. Stufe erhöht sich deine Geschwindigkeit um drei Meter, wenn du keine schwere Rüstung trägst."
  },
  {
    "id": "2014:barbar-wilder-instinkt",
    "slug": "barbar-wilder-instinkt",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Wilder Instinkt",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Ab der 7. Stufe sind deine Instinkte derart geschärft, dass du bei Initiativewürfen im Vorteil bist.\n\nSolltest du bei Kampfbeginn überrascht und nicht kampfunfähig sein, kannst du in deinem Zug normal agieren, jedoch nur, wenn du in den Kampfrausch fällst, bevor du irgendetwas anderes tust."
  },
  {
    "id": "2014:barbar-brutaler-kritischer-treffer",
    "slug": "barbar-brutaler-kritischer-treffer",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Brutaler kritischer Treffer",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Ab der 9. Stufe kannst du einen zusätzlichen Schadenswürfel der Waffe verwenden, um den zusätzlichen Schaden für einen kritischen Treffer bei einem Nahkampfangriff zu bestimmen.\n\nAuf der 13. und 17. Stufe erhöht sich die Anzahl auf zwei beziehungsweise drei Schadenswürfel der Waffe."
  },
  {
    "id": "2014:barbar-unerbittlicher-kampfrausch",
    "slug": "barbar-unerbittlicher-kampfrausch",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Unerbittlicher Kampfrausch",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Ab der 11. Stufe bist du in der Lage, trotz schwerer Verletzungen weiterzukämpfen. Wenn deine Trefferpunkte auf 0 sinken, während du im Kampfrausch bist, stirbst du nicht sofort, sondern führst einen SG-10-Konstitutionsrettungswurf aus. Bei einem Erfolg fällst du stattdessen auf 1 Trefferpunkt.\n\nJedes Mal, wenn du dieses Merkmal nutzt, steigt der SG um 5. Nach einer kurzen oder langen Rast sinkt der SG wieder auf 10."
  },
  {
    "id": "2014:barbar-anhaltender-kampfrausch",
    "slug": "barbar-anhaltender-kampfrausch",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Anhaltender Kampfrausch",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Ab der 15. Stufe ist dein Kampfrausch so wild, dass er nur vorzeitig endet, wenn du bewusstlos wirst oder ihn selbst beendest."
  },
  {
    "id": "2014:barbar-unbaendige-staerke",
    "slug": "barbar-unbaendige-staerke",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Unbändige Stärke",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Sollte ab der 18. Stufe das Gesamtergebnis deines Stärkewurfs unter deinem Stärkewert liegen, kannst du stattdessen deinen Attributswert als Gesamtergebnis nehmen."
  },
  {
    "id": "2014:barbar-meister-der-wildnis",
    "slug": "barbar-meister-der-wildnis",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Meister der Wildnis",
    "kind": "classFeature",
    "origin": "Barbar",
    "description": "Ab der 20. Stufe verkörperst du die Macht der Wildnis. Dein Stärke- und dein Konstitutionswert steigen um 4. Das Maximum für diese Attribute beträgt jetzt 24."
  },
  {
    "id": "2014:pfad-des-berserkers-raserei",
    "slug": "pfad-des-berserkers-raserei",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Raserei",
    "kind": "subclassFeature",
    "origin": "Pfad des Berserkers",
    "description": "Wenn du auf der 3. Stufe diesen Pfad wählst, kannst du in Raserei verfallen, sobald du deinen Kampfrausch entfesselst. In diesem Fall kannst du für die Dauer deines Kampfrauschs am Ende jedes Zugs außer dem ersten einen Nahkampfwaffenangriff als Bonusaktion ausführen. Endet der Kampfrausch, erhältst du eine Stufe Erschöpfung (wie in Anhang PH-A beschrieben)."
  },
  {
    "id": "2014:pfad-des-berserkers-geistloser-kampfrausch",
    "slug": "pfad-des-berserkers-geistloser-kampfrausch",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Geistloser Kampfrausch",
    "kind": "subclassFeature",
    "origin": "Pfad des Berserkers",
    "description": "Ab der 6. Stufe kannst du im Kampfrausch nicht länger bezaubert oder verängstigt werden. Bist du bei Eintritt in den Kampfrausch bezaubert oder verängstigt, wird die Wirkung für die Dauer des Kampfrauschs ausgesetzt."
  },
  {
    "id": "2014:pfad-des-berserkers-einschuechternde-praesenz",
    "slug": "pfad-des-berserkers-einschuechternde-praesenz",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Einschüchternde Präsenz",
    "kind": "subclassFeature",
    "origin": "Pfad des Berserkers",
    "description": "Ab der 10. Stufe kannst du eine Aktion verwenden, um jemanden mit deiner bedrohlichen Präsenz zu verängstigen. Bestimme dazu eine Kreatur im Abstand von bis zu neun Metern von dir, die du sehen kannst. Kann dich die Kreatur sehen oder hören, muss sie einen Weisheitsrettungswurf (SG 8 + dein Übungsbonus + dein Charismamodifikator) bestehen, ansonsten ist sie bis zum Beginn deines nächsten Zugs verängstigt. In den darauffolgenden Zügen kannst du deine Aktion verwenden, um die Dauer der Wirkung auf die verängstigte Kreatur bis zum Ende deines nächsten Zugs zu verlängern.\n\nDie Wirkung endet, wenn die Kreatur ihren Zug außerhalb deiner Sicht oder mehr als 18 Meter von dir entfernt beendet.\n\nBei einem erfolgreichen Rettungswurf der Kreatur kannst du dieses Merkmal innerhalb der nächsten 24 Stunden nicht erneut gegen sie einsetzen."
  },
  {
    "id": "2014:pfad-des-berserkers-vergeltung",
    "slug": "pfad-des-berserkers-vergeltung",
    "source": "srd51",
    "edition": "2014",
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
    "uses": null,
    "name": "Vergeltung",
    "kind": "subclassFeature",
    "origin": "Pfad des Berserkers",
    "description": "Wenn du ab der 14. Stufe Schaden durch eine Kreatur im Abstand von bis zu 1,5 Metern von dir erleidest, kannst du deine Reaktion verwenden, um einen Nahkampfwaffenangriff gegen diese Kreatur auszuführen."
  },
  {
    "id": "2014:barde-zauberwirken",
    "slug": "barde-zauberwirken",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zauberwirken",
    "kind": "classFeature",
    "origin": "Barde",
    "description": "Du hast gelernt, das Gewebe der Realität im Einklang mit deinen Wünschen und deiner Musik zu entwirren und zu formen. Deine Zauber sind Teil eines gewaltigen Repertoires und du kannst deine Magie auf unterschiedliche Situationen abstimmen.\n\n**Zaubertricks**\n\nDu beherrschst zwei Zaubertricks deiner Wahl aus der Zauberliste des Barden. Weitere Barden-Zaubertricks deiner Wahl erlernst du auf höheren Stufen (siehe Spalte „Bekannte Zaubertricks“ in der Bardentabelle).\n\n**Zauberplätze**\n\nIn der Bardentabelle siehst du, wie viele Zauberplätze dir für Zauber des 1. Grades und höherer Grade zur Verfügung stehen. Um einen dieser Zauber zu wirken, musst du einen Platz des gleichen oder höheren Grades verbrauchen. Verbrauchte Zauberplätze werden nach einer langen Rast wiederhergestellt.\n\nWenn du beispielsweise den Zauber Wunden heilen (1. Grad) kennst und einen Zauberplatz des 1. und 2. Grades zur Verfügung hast, kannst du Wunden heilen in einem der beiden Grade wirken.\n\n**Bekannte Zauber des 1. Grades und höher**\n\nDu beherrschst vier Zauber des 1. Grades deiner Wahl aus der Zauberliste des Barden.\n\nDie Spalte „Bekannte Zauber“ in der Bardentabelle gibt an, wann du weitere Bardenzauber lernen kannst. Der Grad dieser Zauber muss dem der verfügbaren Zauberplätze entsprechen (siehe Tabelle). Erreichst du in dieser Klasse beispielsweise die 3. Stufe, kannst du einen neuen Zauber des 1. oder 2. Grades erlernen.\n\nWenn du mit dieser Klasse eine Stufe aufsteigst, kannst du zudem einen der bekannten Bardenzauber durch einen anderen aus der Liste ersetzen, dessen Grad einem deiner verfügbaren Zauberplätze entsprechen muss.\n\n**Attribut zum Zauberwirken**\n\nDein Attribut zum Wirken der Bardenzauber ist Charisma. Deine Magie kommt direkt aus deinem Herzen und aus deiner Seele, die du in deine Musik oder Worte einfließen lässt. Wenn sich ein Bardenzauber auf das zum Wirken nötige Attribut bezieht, verwendest du deinen Charismawert.\n\nAußerdem verwendest du deinen Charismamodifikator beim Festlegen des Rettungswurf-SG für gewirkte Bardenzauber und bei Angriffswürfen damit.\n\nZauberrettungswurf-SG = 8 + dein Übungsbonus +\n\ndein Charismamodifikator\n\nAngriffszauber-Modifikator = dein Übungsbonus +\n\ndein Charismamodifikator\n\n**Rituale wirken**\n\nDu kannst bekannte Bardenzauber auch als Ritual wirken, falls sie als solche gekennzeichnet sind.\n\n**Zauberfokus**\n\nDu kannst ein Musikinstrument (siehe „Ausrüstung“) als Zauberfokus für deine Bardenzauber verwenden."
  },
  {
    "id": "2014:barde-bardische-inspiration",
    "slug": "barde-bardische-inspiration",
    "source": "srd51",
    "edition": "2014",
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
            "rounds": 100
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
    "name": "Bardische Inspiration",
    "kind": "classFeature",
    "origin": "Barde",
    "description": "Du kannst andere durch bewegende Worte oder Musik inspirieren. Als Bonusaktion kannst du in deinem Zug im Abstand von bis zu 18 Metern von dir eine Kreatur außer dir selbst bestimmen, die dich hören kann. Diese Kreatur erhält einen bardischen Inspirationswürfel, einen W6.\n\nEinmal innerhalb der nächsten zehn Minuten kann die Kreatur diesen Würfel nutzen und das Ergebnis zu einem Attributs-, Angriffs- oder Rettungswurf addieren. Sie kann auch nach diesem Wurf entscheiden, ob sie den bardischen Inspirationswürfel einsetzen möchte, muss das jedoch tun, bevor der SL angibt, ob der Wurf erfolgreich war. Der bardische Inspirationswürfel geht danach verloren. Eine Kreatur darf immer nur über einen Inspirationswürfel verfügen.\n\nDu kannst dieses Merkmal so oft einsetzen, wie es der Höhe deines Charismamodifikators entspricht (mindestens einmal). Nach einer langen Rast erhältst du alle verbrauchten Anwendungen zurück.\n\nDer bardische Inspirationswürfel verändert sich, sobald du bestimmte Stufen in dieser Klasse erreichst. Der Würfel wird auf der 5. Stufe zu einem W8, auf der 10. Stufe zu einem W10 und auf der 15. Stufe zu einem W12."
  },
  {
    "id": "2014:barde-alleskoenner",
    "slug": "barde-alleskoenner",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Alleskönner",
    "kind": "classFeature",
    "origin": "Barde",
    "description": "Ab der 2. Stufe kannst du deinen halben Übungsbonus (abgerundet) auf jeden Attributswurf addieren, der nicht bereits durch deinen Übungsbonus verbessert wird."
  },
  {
    "id": "2014:barde-lied-der-erholung",
    "slug": "barde-lied-der-erholung",
    "source": "srd51",
    "edition": "2014",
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
    "effects": [],
    "uses": null,
    "name": "Lied der Erholung",
    "kind": "classFeature",
    "origin": "Barde",
    "description": "Ab der 2. Stufe kannst du während einer kurzen Rast mit sanfter Musik oder Erzählungen den Heilungsprozess deiner verwundeten Verbündeten beschleunigen. Wenn du oder eine verbündete Kreatur, die dich hören kann, durch das Verwenden von Trefferwürfeln zum Ende einer kurzen Rast Trefferpunkte zurückerhält, erhält jede Kreatur 1W6 zusätzliche Trefferpunkte zurück.\n\nDie zusätzlichen Trefferpunkte erhöhen sich, wenn du bestimmte Stufen in dieser Klasse erreichst: auf der 9. Stufe auf 1W8, auf der 13. Stufe auf 1W10 und auf der 17. Stufe auf 1W12."
  },
  {
    "id": "2014:barde-bardenschule",
    "slug": "barde-bardenschule",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Bardenschule",
    "kind": "classFeature",
    "origin": "Barde",
    "description": "Auf der 3. Stufe wirst du in die fortgeschrittenen Techniken einer Bardenschule deiner Wahl wie der Schule des Wissens eingeweiht. Deine Wahl gewährt dir ab der 3. sowie ab der 6. und 14. Stufe weitere Merkmale."
  },
  {
    "id": "2014:barde-expertise",
    "slug": "barde-expertise",
    "source": "srd51",
    "edition": "2014",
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
        "kind": "expertise"
      },
      "count": {
        "kind": "steps",
        "steps": [
          [
            3,
            2
          ],
          [
            10,
            4
          ]
        ]
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "name": "Expertise",
    "kind": "classFeature",
    "origin": "Barde",
    "description": "Auf der 3. Stufe wählst du zwei deiner Fertigkeiten aus, in denen du geübt bist. Dein Übungsbonus wird bei allen Attributswürfen verdoppelt, bei denen diese Fertigkeiten zur Anwendung kommen.\n\nAuf der 10. Stufe wählst du zwei weitere Fertigkeiten, in denen du geübt bist, die ebenfalls von diesem Vorzug profitieren."
  },
  {
    "id": "2014:barde-attributswerterhoehung",
    "slug": "barde-attributswerterhoehung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Attributswerterhöhung",
    "kind": "classFeature",
    "origin": "Barde",
    "description": "Auf der 4., 8., 12., 16. und 19. Stufe kannst du einen Attributswert deiner Wahl um 2 oder zwei Attributswerte um je 1 steigern. Wie üblich darf auf diese Weise kein Attribut über einen Wert von 20 steigen."
  },
  {
    "id": "2014:barde-quelle-der-inspiration",
    "slug": "barde-quelle-der-inspiration",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Quelle der Inspiration",
    "kind": "classFeature",
    "origin": "Barde",
    "description": "Ab der 5. Stufe erhältst du all deine Anwendungen der Bardischen Inspiration zurück, sobald du eine kurze oder lange Rast beendet hast."
  },
  {
    "id": "2014:barde-bannlied",
    "slug": "barde-bannlied",
    "source": "srd51",
    "edition": "2014",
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
            "rounds": 1
          },
          "changes": [
            {
              "kind": "rollMode",
              "scope": {
                "test": "savingThrow",
                "against": "charmed"
              },
              "mode": "advantage"
            },
            {
              "kind": "rollMode",
              "scope": {
                "test": "savingThrow",
                "against": "frightened"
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
    "characterClass": "bard",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Bannlied",
    "kind": "classFeature",
    "origin": "Barde",
    "description": "Auf der 6. Stufe erlangst du die Fähigkeit, mit Zaubern gewobene Musik und Worte der Macht zu nutzen, um geistesbeeinflussende Effekte abzuwenden.\n\nAls Aktion kannst du eine Darbietung geben, die bis zum Ende deines nächsten Zuges andauert. Während dieser Zeit sind deine Verbündeten und du im Abstand von bis zu neun Metern von dir bei Rettungswürfen gegen Bezaubert oder Verängstigt im Vorteil. Eine Kreatur muss dich hören können, damit sie diesen Vorzug nutzen kann. Dies endet vorzeitig, falls du zum Schweigen gebracht oder kampfunfähig wirst. Du kannst sie auch freiwillig beenden, wozu keine Aktion notwendig ist."
  },
  {
    "id": "2014:barde-magische-geheimnisse",
    "slug": "barde-magische-geheimnisse",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Magische Geheimnisse",
    "kind": "classFeature",
    "origin": "Barde",
    "description": "Mit dem Erreichen der 10. Stufe hast du dir ein breites Spektrum an magischem Wissen angeeignet. Wähle zwei Zaubersprüche einer beliebigen Klasse, auch deiner eigenen. Dies kann ein Zauber eines verfügbaren Grades (siehe Aufstiegstabelle des Barden) oder ein Zaubertrick sein.\n\nDie ausgewählten Zaubersprüche gelten als Bardenzauber und werden auf die Anzahl der in der Aufstiegstabelle des Barden angezeigten „Bekannten Zauber“ angerechnet.\n\nAuf der 14. Stufe und der 18. Stufe lernst du zwei zusätzliche Zauber aus einer beliebigen Klasse."
  },
  {
    "id": "2014:barde-ueberlegene-inspiration",
    "slug": "barde-ueberlegene-inspiration",
    "source": "srd51",
    "edition": "2014",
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
    "level": 20,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Überlegene Inspiration",
    "kind": "classFeature",
    "origin": "Barde",
    "description": "Würfelst du auf der 20. Stufe die Initiative und hast keine Anwendung der Bardischen Inspiration mehr übrig, erhältst du eine Anwendung zurück."
  },
  {
    "id": "2014:schule-des-wissens-zusaetzliches-wissen",
    "slug": "schule-des-wissens-zusaetzliches-wissen",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zusätzliches Wissen",
    "kind": "subclassFeature",
    "origin": "Schule des Wissens",
    "description": "Mit dem Beitritt zur Schule des Wissens auf der 3. Stufe erhältst du Übung in drei Fertigkeiten deiner Wahl."
  },
  {
    "id": "2014:schule-des-wissens-schneidende-worte",
    "slug": "schule-des-wissens-schneidende-worte",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Schneidende Worte",
    "kind": "subclassFeature",
    "origin": "Schule des Wissens",
    "description": "Auf der 3. Stufe lernst du außerdem, mit Verstand und Schlagfertigkeit für Ablenkung und Verwirrung zu sorgen oder auf anderen Wegen Einfluss und Selbstsicherheit anderer zu schwächen. Führt eine Kreatur, die du sehen kannst, im Abstand von bis zu 18 Metern von dir einen Angriffs-, Attributs- oder Schadenswurf aus, kannst du als Reaktion eine Anwendung deiner bardischen Inspiration verbrauchen. Würfle mit deinem Inspirationswürfel und ziehe das Ergebnis vom Wurf der Kreatur ab. Dies kannst du tun, nachdem die Kreatur gewürfelt hat, jedoch bevor der SL das Ergebnis des Angriffs-, Attributs- oder Schadenswurf bekannt gibt oder bevor der Schaden angewendet wird. Die Kreatur ist immun, wenn sie dich nicht hören kann oder gegen Bezauberung immun ist."
  },
  {
    "id": "2014:schule-des-wissens-zusaetzliche-magische-geheimnisse",
    "slug": "schule-des-wissens-zusaetzliche-magische-geheimnisse",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zusätzliche magische Geheimnisse",
    "kind": "subclassFeature",
    "origin": "Schule des Wissens",
    "description": "Auf der 6. Stufe lernst du zwei Zauber deiner Wahl aus einer beliebigen Klasse. Dies kann ein Zauber eines verfügbaren Grades (siehe Aufstiegstabelle des Barden) oder ein Zaubertrick sein. Die ausgewählten Zaubersprüche gelten als Bardenzauber, werden aber nicht auf die maximale Anzahl deiner bekannten Zauber angerechnet."
  },
  {
    "id": "2014:schule-des-wissens-grenzenlose-begabung",
    "slug": "schule-des-wissens-grenzenlose-begabung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Grenzenlose Begabung",
    "kind": "subclassFeature",
    "origin": "Schule des Wissens",
    "description": "Ab der 14. Stufe kannst du bei einem Attributswurf eine Anwendung deiner bardischen Inspiration verwenden. Wirf einen bardischen Inspirationswürfel und erhöhe deinen Attributswurf um das Ergebnis. Du kannst dich nach deinem Attributswurf dafür entscheiden, musst dies allerdings tun, bevor der SL das Ergebnis bekannt gibt."
  },
  {
    "id": "2014:kleriker-zauberwirken",
    "slug": "kleriker-zauberwirken",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zauberwirken",
    "kind": "classFeature",
    "origin": "Kleriker",
    "description": "Als Instrument göttlicher Kräfte kannst du Klerikerzauber wirken.\n\n**Zaubertricks**\n\nAuf der 1. Stufe beherrschst du drei Zaubertricks deiner Wahl aus der Zauberliste des Klerikers.\n\nWeitere Klerikerzaubertricks deiner Wahl erlernst du auf höheren Stufen (siehe Spalte „Bekannte Zaubertricks“ in der Klerikertabelle).\n\n**Zauber vorbereiten und wirken**\n\nIn der Klerikertabelle siehst du, wie viele Zauberplätze dir für Zauber des 1. Grades und höherer Grade zur Verfügung stehen. Um einen dieser Zauber zu wirken, musst du einen Platz des gleichen oder höheren Grades verbrauchen. Verbrauchte Zauberplätze werden nach einer langen Rast wiederhergestellt.\n\nDu bereitest die Liste der Klerikerzauber, die dir zum Wirken zur Verfügung stehen, mithilfe der Klerikerzauberliste vor. Wähle dazu eine Anzahl von Klerikerzaubern aus, die deinem Weisheitsmodifikator + deiner Klerikerstufe entsprechen (mindestens ein Zauber). Der Grad dieser Zauber muss dem der verfügbaren Zauberplätze entsprechen.\n\nAls Kleriker der 3. Stufe hast du beispielsweise vier Zauberplätze des 1. und zwei des 2. Grades.\n\nBei einem Weisheitswert von 16 kann deine Liste vorbereiteter Zauber sechs Zauber des 1. oder des 2. Grades in beliebiger Kombination enthalten. Wenn du als Zauber des 1. Grades Wunden heilen vorbereitest, kannst du ihn von einem Zauberplatz des 1. oder 2. Grades wirken. Er wird durch das Wirken nicht von deiner Liste vorbereiteter Zauber entfernt.\n\nDu kannst deine Liste der vorbereiteten Zauber nach einer langen Rast ändern. Das Vorbereiten einer neuen Klerikerzauberliste erfordert eine gewisse Zeit für Gebet oder Meditation: mindestens eine Minute pro Zaubergrad für jeden Zauber auf der Liste.\n\n**Attribut zum Zauberwirken**\n\nDein Attribut zum Wirken der Klerikerzauber ist Weisheit. Die Macht deiner Zauber speist sich aus deiner Ergebenheit deiner Gottheit gegenüber.\n\nWenn sich ein Klerikerzauber auf das zum Wirken nötige Attribut bezieht, verwendest du Weisheit.\n\nAußerdem verwendest du deinen Weisheitsmodifikator beim Festlegen des Rettungswurf-SG für Klerikerzauber, die du wirkst, und für Angriffswürfe damit.\n\nZauberrettungswurf-SG = 8 + dein Übungsbonus +\n\ndein Weisheitsmodifikator\n\nAngriffszauber-Modifikator = dein Übungsbonus +\n\ndein Weisheitsmodifikator\n\n**Rituale wirken**\n\nDu kannst einen Klerikerzauber als Ritual wirken, wenn der Zauber den Zusatz „Ritual“ aufweist und du ihn vorbereitet hast.\n\n**Zauberfokus**\n\nDu kannst ein heiliges Symbol (siehe „Ausrüstung“) als Zauberfokus für deine Klerikerzauber verwenden."
  },
  {
    "id": "2014:kleriker-goettliche-domaene",
    "slug": "kleriker-goettliche-domaene",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Göttliche Domäne",
    "kind": "classFeature",
    "origin": "Kleriker",
    "description": "Such dir eine Domäne aus, die in Verbindung mit deiner Gottheit steht, beispielsweise Leben. Diese Domäne wird am Ende der Klassenbeschreibung detailliert beschrieben, inklusive Beispiele für Götter, die mit ihr verbunden sind. Deine Wahl gewährt dir bereits ab der 1. Stufe Domänenzauber und andere Merkmale. Außerdem erhältst du zusätzliche Möglichkeiten, göttliche Macht zu fokussieren, wenn du dieses Merkmal auf der 2. Stufe erhältst, sowie weitere Vorzüge auf der 6., 8. und 17. Stufe.\n\n**Domänenzauber**\n\nJede Domäne hat eine Liste von Zaubern: die Domänenzauber, die du auf den Klerikerstufen erhältst, die in der Domänenbeschreibung aufgeführt sind. Erhältst du einen Domänenzauber, so ist dieser stets vorbereitet und wird bei der Anzahl von Zaubern, die du täglich vorbereiten kannst, nicht berücksichtigt.\n\nHast du einen Domänenzauber, der nicht in deiner Kleriker-Zauberliste auftaucht, gilt er für dich dennoch als Klerikerzauber."
  },
  {
    "id": "2014:kleriker-goettliche-macht-fokussieren",
    "slug": "kleriker-goettliche-macht-fokussieren",
    "source": "srd51",
    "edition": "2014",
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
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Göttliche Macht fokussieren",
    "kind": "classFeature",
    "origin": "Kleriker",
    "description": "Ab der 2. Stufe kannst du göttliche Macht direkt von deiner Gottheit fokussieren und die Energie für magische Effekte nutzen. Du beginnst mit zwei solchen Effekten: Untote vertreiben sowie einem durch deine Domäne bestimmten Effekt. Manche Domänen gewähren dir bei Stufenaufstiegen zusätzliche Effekte, die du in der Domänenbeschreibung findest.\n\nWenn du deine göttliche Macht fokussierst, wählst du aus, welchen Effekt du erzeugst. Danach kannst du deine göttliche Macht erst nach einer kurzen oder langen Rast wieder fokussieren.\n\nManche Effekte dieses Merkmals erfordern Rettungswürfe. Wenn du einen solchen Effekt dieser Klasse einsetzt, entspricht der SG deinem Kleriker-Zauberrettungswurf-SG.\n\nAb der 6. Stufe kannst du zweimal göttliche Macht fokussieren, bevor eine Rast erforderlich wird.\n\nNach einer kurzen oder langen Rast erhältst du verbrauchte Anwendungen zurück.\n\n**Göttliche Macht fokussieren: Untote vertreiben**\n\nAls Aktion zeigst du dein heiliges Symbol und sprichst ein Gebet, um die Untoten zu vertreiben. Jeder Untote im Abstand von bis zu neun Metern von dir, der dich hören oder sehen kann, muss einen Weisheitsrettungswurf ausführen. Scheitert der Rettungswurf, gilt die Kreatur eine Minute lang − oder bis sie Schaden erleidet − als vertrieben.\n\nEine vertriebene Kreatur muss ihren Zug dafür verwenden, sich so weit wie möglich von dir zu entfernen, und darf dir nicht absichtlich näher als neun Meter kommen. Außerdem kann sie nicht reagieren. Als Aktion kann sie nur spurten oder versuchen, sich von einem Effekt zu befreien, der sie daran hindert, sich zu bewegen. Gibt es keinen Ort, an den sie sich bewegen kann, darf sie die Ausweichaktion einsetzen."
  },
  {
    "id": "2014:kleriker-attributswerterhoehung",
    "slug": "kleriker-attributswerterhoehung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Attributswerterhöhung",
    "kind": "classFeature",
    "origin": "Kleriker",
    "description": "Auf der 4., 8., 12., 16. und 19. Stufe kannst du einen Attributswert deiner Wahl um 2 oder zwei Attributswerte um je 1 steigern. Wie üblich darf auf diese Weise kein Attribut über einen Wert von 20 steigen."
  },
  {
    "id": "2014:kleriker-untote-zerstoeren",
    "slug": "kleriker-untote-zerstoeren",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Untote zerstören",
    "kind": "classFeature",
    "origin": "Kleriker",
    "description": "Hast du die 5. Stufe erreicht und misslingt einem Untoten der Rettungswurf gegen dein Merkmal Untote vertreiben, wird er sofort zerstört, sofern sein Herausforderungsgrad einen bestimmten in der Tabelle „Untote zerstören“ angegebenen Wert nicht übersteigt.\n\n**Untote zerstören**\n\n**Klerikerstufe  Untote zerstören mit HG ...**\n\n| 5. | 1/2 oder niedriger |\n| --- | --- |\n| 8. | 1 oder niedriger |\n| 11. | 2 oder niedriger |\n| 14. | 3 oder niedriger |\n| 17. | 4 oder niedriger |"
  },
  {
    "id": "2014:kleriker-goettliche-intervention",
    "slug": "kleriker-goettliche-intervention",
    "source": "srd51",
    "edition": "2014",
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
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "name": "Göttliche Intervention",
    "kind": "classFeature",
    "origin": "Kleriker",
    "description": "Ab der 10. Stufe kannst du deine Gottheit in großer Not bitten, dir beizustehen.\n\nUm deine Gottheit anzurufen, musst du deine Aktion verwenden. Beschreibe die Hilfe, die du erbittest, und wirf einen Prozentwürfel. Ist dein Ergebnis maximal so hoch wie deine Klerikerstufe, greift deine Gottheit ein. Der SL entscheidet über die Art der Intervention, wobei der Effekt jedes Klerikerzaubers angemessen wäre.\n\nSollte deine Gottheit eingreifen, kannst du dieses Merkmal die nächsten sieben Tage nicht verwenden. Anderenfalls steht es dir nach einer langen Rast wieder zur Verfügung.\n\nAb der 20. Stufe gelingt dir die Anrufung der Gottheit automatisch und es ist kein Wurf erforderlich."
  },
  {
    "id": "2014:domaene-des-lebens-zusaetzliche-uebung",
    "slug": "domaene-des-lebens-zusaetzliche-uebung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zusätzliche Übung",
    "kind": "subclassFeature",
    "origin": "Domäne des Lebens",
    "description": "Wählst du diese Domäne auf der 1. Stufe, bist du im Umgang mit schwerer Rüstung geübt."
  },
  {
    "id": "2014:domaene-des-lebens-juenger-des-lebens",
    "slug": "domaene-des-lebens-juenger-des-lebens",
    "source": "srd51",
    "edition": "2014",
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
          "kind": "healingBonus",
          "bonus": {
            "base": 2,
            "perSpellLevel": 1
          }
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Jünger des Lebens",
    "kind": "subclassFeature",
    "origin": "Domäne des Lebens",
    "description": "Ab der 1. Stufe werden auch deine Heilzauber effektiver. Wenn du einen Zauber des 1. Grades oder höher wirkst, der bei einer Kreatur Trefferpunkte wiederherstellt, erhält die Kreatur zusätzlich Trefferpunkte in Höhe von 2 + Zaubergrad zurück."
  },
  {
    "id": "2014:domaene-des-lebens-goettliche-macht-fokussieren-leben-erhalten",
    "slug": "domaene-des-lebens-goettliche-macht-fokussieren-leben-erhalten",
    "source": "srd51",
    "edition": "2014",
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
    "level": 2,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Göttliche Macht fokussieren: Leben erhalten",
    "kind": "subclassFeature",
    "origin": "Domäne des Lebens",
    "description": "Ab der 2. Stufe kannst du durch Göttliche Macht fokussieren auch schwere Verletzungen heilen.\n\nAls Aktion zeigst du dein heiliges Symbol und beschwörst heilende Energie, mit der sich Trefferpunkte in Höhe des Fünffachen deiner Klerikerstufe wiederherstellen lassen. Wähle beliebige Kreaturen im Abstand von bis zu neun Metern von dir aus und teile diese Trefferpunkte unter ihnen auf. Dieses Merkmal kann keine Trefferpunkte über die Hälfte des Trefferpunktemaximums hinaus wiederherstellen. Es wirkt nicht bei Konstrukten und Untoten."
  },
  {
    "id": "2014:domaene-des-lebens-gesegneter-heiler",
    "slug": "domaene-des-lebens-gesegneter-heiler",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Gesegneter Heiler",
    "kind": "subclassFeature",
    "origin": "Domäne des Lebens",
    "description": "Ab der 6. Stufe wirken Heilzauber, die du auf andere wirkst, auch auf dich. Wirkst du einen Heilzauber des 1. Grades oder höher auf eine andere Kreatur, erhältst du selbst Trefferpunkte in Höhe von 2 + Zaubergrad zurück."
  },
  {
    "id": "2014:domaene-des-lebens-goettlicher-schlag",
    "slug": "domaene-des-lebens-goettlicher-schlag",
    "source": "srd51",
    "edition": "2014",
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
    "level": 8,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Göttlicher Schlag",
    "kind": "subclassFeature",
    "origin": "Domäne des Lebens",
    "description": "Auf der 8. Stufe erhältst du die Fähigkeit, die Hiebe deiner Waffe mit göttlicher Energie aufzuladen.\n\nEinmal pro Zug kannst du bei einem erfolgreichen Waﬀenangriﬀ 1W8 zusätzlichen gleißender Schaden beim Ziel verursachen. Ab der 14. Stufe erhöht sich der zusätzliche Schaden auf 2W8."
  },
  {
    "id": "2014:domaene-des-lebens-hoechste-heilung",
    "slug": "domaene-des-lebens-hoechste-heilung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Höchste Heilung",
    "kind": "subclassFeature",
    "origin": "Domäne des Lebens",
    "description": "Hast du die 17. Stufe erreicht und würdest normalerweise mindestens einen Würfel werfen, um mit einem Zauber Trefferpunkte wiederherzustellen, verwendest du stattdessen für jeden Würfel das höchstmögliche Ergebnis. Beispielsweise stellst du bei einer Kreatur 12 statt 2W6 Trefferpunkte wieder her."
  },
  {
    "id": "2014:druide-druidisch",
    "slug": "druide-druidisch",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Druidisch",
    "kind": "classFeature",
    "origin": "Druide",
    "description": "Du beherrscht Druidisch, die Geheimsprache der Druiden. Du kannst die Sprache sprechen und darin versteckte Botschaften hinterlassen. Jeder, der dieser Sprache mächtig ist, findet eine solche Botschaft automatisch. Andere erkennen sie nur, wenn sie einen SG-15-Weisheitswurf (Wahrnehmung) bestehen, können den Inhalt ohne magische Hilfe jedoch nicht entschlüsseln."
  },
  {
    "id": "2014:druide-zauberwirken",
    "slug": "druide-zauberwirken",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zauberwirken",
    "kind": "classFeature",
    "origin": "Druide",
    "description": "Indem du dich der göttlichen Essenz der Natur bedienst, kannst du Zauber wirken und diese Essenz nach deinem Willen formen.\n\n**Zaubertricks**\n\nAuf der 1. Stufe beherrschst du zwei Zaubertricks deiner Wahl aus der Druidenzauberliste. Weitere Druidenzaubertricks deiner Wahl erlernst du auf höheren Stufen (siehe Spalte „Bekannte Zaubertricks“ in der Druidentabelle).\n\n**Zauber vorbereiten und wirken**\n\nIn der Druidentabelle siehst du, wie viele Zauberplätze dir für Zauber des 1. Grades und höherer Grade zur Verfügung stehen. Um einen dieser Zauber zu wirken, musst du einen Platz des gleichen oder höheren Grades verbrauchen. Verbrauchte Zauberplätze werden nach einer langen Rast wiederhergestellt.\n\nDu bereitest die Liste der Druidenzauber, die dir zum Wirken zur Verfügung stehen, mithilfe der Druidenzauberliste vor. Wähle dazu eine Anzahl von Druidenzaubern aus, die deinem Weisheitsmodifikator + deiner Druidenstufe entsprechen (mindestens ein Zauber). Der Grad dieser Zauber muss dem der verfügbaren Zauberplätze entsprechen.\n\nAls Druide der 3. Stufe hast du beispielsweise vier Zauberplätze des 1. und zwei des 2. Grades. Bei einem Weisheitswert von 16 kann deine Liste vorbereiteter Zauber sechs Zauber des 1. oder des 2. Grades in beliebiger Kombination enthalten. Wenn du als Zauber des 1. Grades Wunden heilen vorbereitest, kannst du ihn von einem Zauberplatz des 1. oder 2. Grades wirken. Er wird durch das Wirken nicht von deiner Liste vorbereiteter Zauber entfernt.\n\nDu kannst deine Liste der vorbereiteten Zauber nach einer langen Rast ändern. Das Vorbereiten einer neuen Druidenzauberliste erfordert eine gewisse Zeit für Gebet oder Meditation: mindestens eine Minute pro Zaubergrad für jeden Zauber auf der Liste.\n\n**Attribut zum Zauberwirken**\n\nDein Attribut zum Wirken der Druidenzauber ist Weisheit, da du deine Magie aus der Hingabe zur Natur und der Einheit mit ihr schöpfst. Wenn sich ein Druidenzauber auf das zum Wirken nötige Attribut bezieht, verwendest du Weisheit. Außerdem verwendest du deinen Weisheitsmodifikator beim Festlegen des Rettungswurf-SG für Druidenzauber, die du wirkst, und für Angriffswürfe damit.\n\nZauberrettungswurf-SG = 8 + dein Übungsbonus +\n\ndein Weisheitsmodifikator\n\nAngriffszauber-Modifikator = dein Übungsbonus +\n\ndein Weisheitsmodifikator\n\n**Rituale wirken**\n\nDu kannst einen Druidenzauber als Ritual wirken, wenn der Zauber den Zusatz „Ritual“ aufweist und du ihn vorbereitet hast.\n\n**Zauberfokus**\n\nDu kannst einen druidischen Fokus (siehe „Ausrüstung“) als Zauberfokus für deine Druidenzauber verwenden."
  },
  {
    "id": "2014:druide-tiergestalt",
    "slug": "druide-tiergestalt",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Tiergestalt",
    "kind": "classFeature",
    "origin": "Druide",
    "description": "Ab der 2. Stufe kannst du deine Aktion verwenden, um auf magische Weise die Gestalt jedes Tiers anzunehmen, das du schon einmal gesehen hast.\n\nDu kannst dieses Merkmal zweimal einsetzen.\n\nVerbrauchte Anwendungen werden nach einer kurzen oder langen Rast wiederhergestellt.\n\nDeine Druidenstufe bestimmt die Art der Tiere, in die du dich verwandeln kannst, wie in der Tabelle „Tiergestalt“ angegeben. Ab der 2. Stufe kannst du dich beispielsweise in jedes Tier mit einem Herausforderungsgrad von 1/4 oder niedriger verwandeln, das weder eine Flug- noch Schwimmbewegungsrate aufweist.\n\n**Tiergestalt**\n\n| Stufe Max. HG Einschränkungen |  |  | Beispiel |\n| --- | --- | --- | --- |\n| 2. | 1/4 | Keine Flug- oder Schwimmbewegungsrate | Wolf |\n| 4. | 1/2 | Keine Flugbewegungsrate | Krokodil |\n| 8. | 1 | − | Riesenadler |\n\nDu kannst für eine Anzahl von Stunden in Tiergestalt bleiben, die deiner halben Druidenstufe (abgerundet) entspricht. Danach verwandelst du dich in deine normale Gestalt zurück, es sei denn, du verbrauchst eine weitere Anwendung dieses Merkmals.\n\nAls Bonusaktion in deinem Zug kannst du dich auch schon früher wieder zurückverwandeln.\n\nDu verwandelst dich automatisch zurück, wenn du bewusstlos wirst, auf 0 Trefferpunkte sinkst oder stirbst.\n\nSolange du verwandelt bist, gelten folgende Regeln:\n\n- Deine Spielwerte werden durch die Werte des gewählten Tiers ersetzt, du behältst jedoch deine Gesinnung, Persönlichkeit und deine Intelligenz-, Weisheits- und Charismawerte. Du bist weiterhin in deinen Fertigkeiten und Rettungswürfen geübt und darüber hinaus in denen der Kreatur. Sollte es zu Überschneidungen kommen und die Kreatur einen höheren Übungsbonus aufweisen, benutzt du diesen statt deinen. Besitzt die Kreatur legendäre Aktionen oder Hortaktionen, kannst du diese nicht verwenden.\n- Wenn du dich verwandelst, übernimmst du die Trefferpunkte und Trefferwürfel der Kreatur.\n\nNimmst du wieder deine normale Gestalt an., hast du so viele Trefferpunkte wie vor der Verwandlung. Solltest du dich jedoch zurückverwandeln, weil du in Tiergestalt auf 0 Trefferpunkte gesunken bist, wird der überschüssige Schaden auf deine normale Gestalt übertragen. Erleidest du in Tiergestalt beispielsweise 10 Schaden und hast nur noch 1 Trefferpunkt übrig, kehrst du in deine normale Gestalt zurück und erleidest 9 Schaden. Solange der überschüssige Schaden dich in deiner normalen Gestalt nicht auf 0 Trefferpunkte sinken lässt, wirst du nicht bewusstlos.\n\n- Du kannst keine Zauber wirken, und deine Fähigkeit, zu sprechen oder Aktionen auszuführen, bei denen die Hände benötigst, ist auf die Fähigkeiten deiner Tiergestalt beschränkt. Die Verwandlung unterbricht nicht deine Konzentration auf einen bereits gewirkten Zauber, und verhindert auch nicht, dass du Aktionen ausführen kannst, die Teil dieses Zaubers sind, wie beispielsweise bei Blitze herbeirufen, wenn du den Zauber bereits gewirkt hast.\n- Du behältst alle Vorzüge deiner Klasse, deines Volkes oder anderer Quellen und kannst sie anwenden, falls deine neue Gestalt körperlich dazu in der Lage ist. Allerdings kannst du Spezialsinne wie Dunkelsicht nur nutzen, wenn deine neue Gestalt ebenfalls darüber verfügt.\n- Du entscheidest, ob deine Ausrüstung an Ort und Stelle zu Boden fällt, mit deiner neuen Gestalt verschmilzt oder von ihr getragen wird. Getragene Ausrüstung kann normal verwendet werden, aber der SL entscheidet abhängig von der Größe und Gestalt der Kreatur, ob sie dieser etwas nutzt.\n\nDeine Ausrüstung verändert weder Größe noch\n\nForm, um sich an die neue Gestalt anzupassen,\n\nund jede Ausrüstung, die in der neuen Gestalt\n\nnicht getragen werden kann, muss entweder zu\n\nBoden fallen oder damit verschmelzen. Ausrüstung,\n\ndie mit der Gestalt verschmilzt, kann erst nach\n\nVerlassen der Gestalt wieder genutzt werden."
  },
  {
    "id": "2014:druide-druidenzirkel",
    "slug": "druide-druidenzirkel",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Druidenzirkel",
    "kind": "classFeature",
    "origin": "Druide",
    "description": "Auf der 2. Stufe suchst du dir einen Druidenzirkel wie den Zirkel des Landes aus, dem du von nun an angehörst. Deine Wahl gewährt dir auf der 2. sowie auf der 6., 10. und 14. Stufe weitere Merkmale."
  },
  {
    "id": "2014:druide-attributswerterhoehung",
    "slug": "druide-attributswerterhoehung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Attributswerterhöhung",
    "kind": "classFeature",
    "origin": "Druide",
    "description": "Auf der 4., 8., 12., 16. und 19. Stufe kannst du einen Attributswert deiner Wahl um 2 oder zwei Attributswerte um je 1 steigern. Wie üblich darf auf diese Weise kein Attribut über einen Wert von 20 steigen."
  },
  {
    "id": "2014:druide-zeitloser-koerper",
    "slug": "druide-zeitloser-koerper",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zeitloser Körper",
    "kind": "classFeature",
    "origin": "Druide",
    "description": "Ab der 18. Stufe lässt dich die urtümliche Magie, die du wirkst, langsamer altern. Für je zehn Jahre, die vergehen, wird dein Körper ein Jahr älter."
  },
  {
    "id": "2014:druide-in-tiergestalt-zaubern",
    "slug": "druide-in-tiergestalt-zaubern",
    "source": "srd51",
    "edition": "2014",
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
    "name": "In Tiergestalt zaubern",
    "kind": "classFeature",
    "origin": "Druide",
    "description": "Ab der 18. Stufe kannst du viele deiner Druidenzauber in jeder Tiergestalt wirken, die du annimmst. Gesten- und verbale Komponenten eines Druidenzaubers kannst du in Tiergestalt ausführen, jedoch stehen dir keine Materialkomponenten zur Verfügung."
  },
  {
    "id": "2014:druide-erzdruide",
    "slug": "druide-erzdruide",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Erzdruide",
    "kind": "classFeature",
    "origin": "Druide",
    "description": "Ab der 20. Stufe kannst du unbegrenzt oft Tiergestalt annehmen.\n\nDarüber hinaus ignorierst du die Gesten- und verbalen Komponenten deiner Druidenzaubers sowie Materialkomponenten, für die keine Kosten angegeben sind und die nicht durch den Zauber verbraucht werden. Du genießt diesen Vorzug sowohl in deiner normalen Gestalt als auch in Tiergestalt."
  },
  {
    "id": "2014:zirkel-des-landes-zusaetzlicher-zaubertrick",
    "slug": "zirkel-des-landes-zusaetzlicher-zaubertrick",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zusätzlicher Zaubertrick",
    "kind": "subclassFeature",
    "origin": "Zirkel des Landes",
    "description": "Wenn du diesen Zirkel auf der 2. Stufe wählst, lernst du einen zusätzlichen Druidenzaubertrick deiner Wahl."
  },
  {
    "id": "2014:zirkel-des-landes-natuerliche-erholung",
    "slug": "zirkel-des-landes-natuerliche-erholung",
    "source": "srd51",
    "edition": "2014",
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
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "name": "Natürliche Erholung",
    "kind": "subclassFeature",
    "origin": "Zirkel des Landes",
    "description": "Ab der 2. Stufe kannst du einen Teil deiner magischen Energie zurückerhalten, indem du meditierst und Zwiesprache mit der Natur hältst. Nach einer kurzen Rast kannst du dir verbrauchte Zauberplätze aussuchen, die du zurückerhältst.\n\nDie Zauberplätze dürfen zusammen nur eine Gradzahl besitzen, die höchstens gleich der Hälfte deiner Druidenstufe ist (aufgerundet), und keiner der Zauberplätze darf den 6. Grad oder höher aufweisen. Du kannst dieses Merkmal erst nach einer langen Rast erneut verwenden.\n\nAls Druide der 4. Stufe kannst du beispielsweise bis zu zwei Grade an Zauberplätzen zurückerhalten. Du kannst also entweder zwei Zauberplätze des 1. Grades oder einen Zauberplatz des 2. Grades zurückerhalten."
  },
  {
    "id": "2014:zirkel-des-landes-zauber-des-zirkels",
    "slug": "zirkel-des-landes-zauber-des-zirkels",
    "source": "srd51",
    "edition": "2014",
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
        "origin": "Zauber des Zirkels",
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
    "name": "Zauber des Zirkels",
    "kind": "subclassFeature",
    "origin": "Zirkel des Landes",
    "description": "Deine mystische Verbindung mit dem Land verleiht dir die Fähigkeit, bestimmte Zaubersprüche zu wirken. Auf der 3., 5., 7. und 9. Stufe erhältst du Zugang zu Zaubern des Zirkels, die mit dem Land verbunden sind, in dem du zum Druiden wurdest. Wähle eine Landschaftsart − Arktis, Berge, Grasland, Küste, Sumpf, Wald oder Wüste − und sieh dir die entsprechende Zauberliste an.\n\nSobald du Zugang zu einem Zauber des Zirkels hast, ist dieser immer vorbereitet und zählt nicht zur maximalen Zahl der Zauber, die du jeden Tag vorbereiten kannst. Falls der Zauber nicht in der Druidenzauberliste aufgeführt ist, so zählt er für dich dennoch als Druidenzauber.\n\n**Arktis**\n\n| Druidenstufe | Zauber des Zirkels |\n| --- | --- |\n| 3. | Dornenwuchs, Person festhalten |\n| 5. | Schneesturm, Verlangsamen |\n| 7. | Bewegungsfreiheit, Eissturm |\n| 9. | Einswerden mit der Natur, Kältekegel |\n\n**Gebirge**\n\n| Druidenstufe | Zauber des Zirkels |\n| --- | --- |\n| 3. | Dornenwuchs, Spinnenklettern |\n| 5. | Blitz, Mit Stein verschmelzen |\n| 7. | Stein formen, Steinhaut |\n| 9. | Steinwand, Wände passieren |\n\n**Grasland**\n\n| Druidenstufe | Zauber des Zirkels |\n| --- | --- |\n| 3. | Spurloses Gehen, Unsichtbarkeit |\n| 5. | Hast. Tageslicht |\n| 7. | Bewegungsfreiheit, Weissagung |\n| 9. | Insektenplage, Traum |\n\n**Küste**\n\n| Druidenstufe | Zauber des Zirkels |\n| --- | --- |\n| 3. | Nebelschritt, Spiegelbilder |\n| 5. | Auf Wasser gehen, Wasser atmen |\n| 7. | Bewegungsfreiheit, Wasser kontrollieren |\n| 9. | Ausspähung, Elementar beschwören |\n\n**Sumpf**\n\n| Druidenstufe | Zauber des Zirkels |\n| --- | --- |\n| 3. | Dunkelheit, Säurepfeil |\n| 5. | Auf Wasser gehen, Stinkende Wolke |\n| 7. | Bewegungsfreiheit, Kreatur aufspüren |\n| 9. | Ausspähung, Insektenplage |\n\n**Wald**\n\n| Druidenstufe | Zauber des Zirkels |\n| --- | --- |\n| 3. | Rindenhaut, Spinnenklettern |\n| 5. | Blitze herbeirufen, Pflanzenwachstum |\n| 7. | Bewegungsfreiheit, Weissagung |\n| 9. | Einswerden mit der Natur, Hölzerner Weg |\n\n**Wüste**\n\n| Druidenstufe | Zauber des Zirkels |\n| --- | --- |\n| 3. | Stille, Verschwimmen |\n| 5. | Nahrung und Wasser erschaffen, Schutz vor Energie |\n| 7. | Plage, Scheingelände |\n| 9. | Insektenplage, Steinwand |"
  },
  {
    "id": "2014:zirkel-des-landes-sicherer-schritt",
    "slug": "zirkel-des-landes-sicherer-schritt",
    "source": "srd51",
    "edition": "2014",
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
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "rollMode",
          "scope": {
            "test": "savingThrow",
            "against": "magicalPlants"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Sicherer Schritt",
    "kind": "subclassFeature",
    "origin": "Zirkel des Landes",
    "description": "Ab der 6. Stufe kostet dich das Durchqueren von nichtmagischem schwierigem Gelände keine zusätzliche Bewegungsrate mehr. Du kannst dich außerdem durch nichtmagische Pflanzen bewegen, ohne von ihnen verlangsamt zu werden oder Schaden zu nehmen, falls sie Dornen, Stacheln oder ähnliche Gefahren aufweisen.\n\nDarüber hinaus bist du bei Rettungswürfen gegen Pflanzen, die magisch erschaffen oder manipuliert wurden, um die Bewegung einzuschränken − wie beispielsweise durch den Zauber Verstricken − im Vorteil."
  },
  {
    "id": "2014:zirkel-des-landes-schutz-der-natur",
    "slug": "zirkel-des-landes-schutz-der-natur",
    "source": "srd51",
    "edition": "2014",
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
          "kind": "damageDefense",
          "defense": "immunity",
          "damageType": "poison"
        },
        "when": null,
        "per": null
      },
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
    "name": "Schutz der Natur",
    "kind": "subclassFeature",
    "origin": "Zirkel des Landes",
    "description": "Ab der 10. Stufe kannst du nicht mehr von Feenwesen bezaubert oder verängstigt werden und bist gegen Gift und Krankheiten immun."
  },
  {
    "id": "2014:zirkel-des-landes-heiligtum-der-natur",
    "slug": "zirkel-des-landes-heiligtum-der-natur",
    "source": "srd51",
    "edition": "2014",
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
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Heiligtum der Natur",
    "kind": "subclassFeature",
    "origin": "Zirkel des Landes",
    "description": "Ab der 14. Stufe spüren natürliche Kreaturen deine Verbindung zur Natur und zögern, dich anzugreifen. Um dich anzugreifen, muss ein Tier oder eine Pflanze einen Weisheitsrettungswurf gegen deinen Druiden-Zauberrettungswurf-SG bestehen. Scheitert der Wurf, muss sich die Kreatur ein anderes Ziel aussuchen oder verfehlt dich automatisch. Bei einem erfolgreichen Rettungswurf ist die Kreatur 24 Stunden lang gegen diesen Effekt immun.\n\nDie Kreatur ist sich schon vor dem Angriff auf dich dieses Effekts bewusst.\n\nHeilige Pflanzen und Holz\n\nEin Druide sieht bestimmte Pflanzen als heilig an, insbesondere Birke, Eibe, Eiche, Erle, Esche, Haselnuss, Holunder, Mistel, Stechpalme, Vogelbeere, Wacholder und Weide. Druiden nutzen diese Pflanzen häufig als Zauberfokus, indem sie einen Eiben- oder Eichenast oder Mistelzweige bei sich tragen. Ebenso nutzt ein Druide derartige Hölzer zum Herstellen anderer Gegenstände wie Waffen und Schilde. Eibenholz wird mit Tod und Wiedergeburt in Verbindung gebracht, daher fertigt man oft Waffengriffe für Krummsäbel und Sicheln daraus. Eschen werden mit dem Leben assoziiert und Eichen mit Stärke. Diese Hölzer geben hervorragende Hefte oder ganze Waffen wie Knüppel und Kampfstäbe oder Schilde ab. Erle steht für die Luft und eignet sich gut für Wurfwaffen\n\nwie Wurfpfeile oder -speere.\n\nDruiden aus Regionen, in denen die hier beschriebenen Pflanzen nicht wachsen, können entsprechende Alternativen verwenden. Beispielsweise schätzt ein Druide aus einer Wüstenregion vermutlich Yuccas und Kakteen.\n\nDruiden und die Götter\n\nEinige Druiden verehren die Naturkräfte, aber die meisten beten einen der vielen Naturgötter des Multiversums an (mehr darüber in der Götterliste in Anhang PH-B). Das Anbeten dieser Götter wird oft als weitaus ältere Tradition angesehen als der Glaube der Kleriker und städtisch geprägten Bevölkerung."
  },
  {
    "id": "2014:kaempfer-kampfstil",
    "slug": "kaempfer-kampfstil",
    "source": "srd51",
    "edition": "2014",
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
        "kind": "options",
        "origin": "Kampfstil",
        "names": [
          "Bogenschießen",
          "Duellieren",
          "Kampf mit großen Waffen",
          "Leibwache",
          "Verteidigung",
          "Zwei-Waffen-Kampf"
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
    "name": "Kampfstil",
    "kind": "classFeature",
    "origin": "Kämpfer",
    "description": "Du wählst einen bestimmten Kampfstil als Spezialisierung. Entscheide dich für eine der folgenden Optionen. Du kannst keinen der Kampfstile mehr als einmal wählen, selbst wenn du dir später erneut einen aussuchen darfst.\n\n- Bogenschießen\n- Duellieren\n- Kampf mit großen Waffen\n- Leibwache\n- Verteidigung\n- Zwei-Waffen-Kampf"
  },
  {
    "id": "2014:kampfstil-bogenschiessen",
    "slug": "kampfstil-bogenschiessen",
    "source": "srd51",
    "edition": "2014",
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
    "effects": [
      {
        "target": "weapon",
        "attack": 2,
        "damage": 0,
        "when": "rangedWeapon"
      }
    ],
    "uses": null,
    "name": "Bogenschießen",
    "kind": "classFeature",
    "origin": "Kampfstil",
    "description": "Du erhältst einen Bonus von +2 auf alle Angriffswürfe mit Fernkampfwaffen."
  },
  {
    "id": "2014:kampfstil-duellieren",
    "slug": "kampfstil-duellieren",
    "source": "srd51",
    "edition": "2014",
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
    "effects": [
      {
        "target": "weapon",
        "attack": 0,
        "damage": 2,
        "when": "oneHandedMeleeWeapon"
      }
    ],
    "uses": null,
    "name": "Duellieren",
    "kind": "classFeature",
    "origin": "Kampfstil",
    "description": "Kämpfst du mit einer einhändig geführten Nahkampfwaffe und keiner weiteren Waffe in deiner Zweithand, erhältst du einen Bonus von +2 auf die Schadenswürfe mit dieser Waffe."
  },
  {
    "id": "2014:kampfstil-kampf-mit-grossen-waffen",
    "slug": "kampfstil-kampf-mit-grossen-waffen",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Kampf mit großen Waffen",
    "kind": "classFeature",
    "origin": "Kampfstil",
    "description": "Wenn du beim Angriff mit einer zweihändigen Nahkampfwaffe beim Schadenswurf eine 1 oder 2 würfelst, darfst du mit dem entsprechenden Würfel erneut würfeln. Das neue Ergebnis gilt, auch wenn es wieder eine 1 oder 2 ist. Die Waffe muss die Waffeneigenschaft zweihändig oder vielseitig besitzen, um dir diesen Vorzug zu gewähren."
  },
  {
    "id": "2014:kampfstil-leibwache",
    "slug": "kampfstil-leibwache",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Leibwache",
    "kind": "classFeature",
    "origin": "Kampfstil",
    "description": "Führt eine Kreatur einen Angriff auf ein Ziel im Umkreis von bis zu 1,5 Metern von dir aus, das nicht du selbst bist, kannst du deine Reaktion dazu verwenden, dem Angreifer bei seinem Angriffswurf einen Nachteil zu verleihen. Du musst dafür einen Schild tragen."
  },
  {
    "id": "2014:kampfstil-verteidigung",
    "slug": "kampfstil-verteidigung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Verteidigung",
    "kind": "classFeature",
    "origin": "Kampfstil",
    "description": "Solange du eine Rüstung trägst, erhältst du einen Bonus von +1 auf deine RK."
  },
  {
    "id": "2014:kampfstil-zwei-waffen-kampf",
    "slug": "kampfstil-zwei-waffen-kampf",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zwei-Waffen-Kampf",
    "kind": "classFeature",
    "origin": "Kampfstil",
    "description": "Wenn du mit zwei Waffen angreifst, kannst du deinen Attributsmodifikator zum Schaden des zweiten Angriffs addieren."
  },
  {
    "id": "2014:kaempfer-durchschnaufen",
    "slug": "kaempfer-durchschnaufen",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Durchschnaufen",
    "kind": "classFeature",
    "origin": "Kämpfer",
    "description": "Du hast einen gewissen Vorrat an Ausdauer, den du im Kampf zu deinem Schutz nutzen kannst.\n\nDu kannst in deinem Zug eine Bonusaktion verwenden, um Trefferpunkte in Höhe von 1W10 + deine Kämpferstufe zurückzuerhalten. Hast du dieses Merkmal einmal eingesetzt, steht es dir erst wieder nach einer kurzen oder langen Rast zur Verfügung."
  },
  {
    "id": "2014:kaempfer-tatendrang",
    "slug": "kaempfer-tatendrang",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Tatendrang",
    "kind": "classFeature",
    "origin": "Kämpfer",
    "description": "Ab der 2. Stufe vermagst du es, dich für einen kurzen Augenblick über deine körperlichen Grenzen hinwegzusetzen. In deinem Zug kannst du neben deiner normalen Aktion und einer möglichen Bonusaktion eine zusätzliche Aktion ausführen.\n\nHast du dieses Merkmal einmal eingesetzt, steht es dir erst wieder nach einer kurzen oder langen Rast zur Verfügung. Ab der 17. Stufe kannst du dieses Merkmal vor einer Rast zweimal einsetzen, jedoch nur einmal pro Zug."
  },
  {
    "id": "2014:kaempfer-kampfarchetypen",
    "slug": "kaempfer-kampfarchetypen",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Kampfarchetypen",
    "kind": "classFeature",
    "origin": "Kämpfer",
    "description": "Auf der 3. Stufe entscheidest du dich für einen Archetypen wie den Champion, der deinen Weg als Kämpfer bestimmt und deine Techniken und Kampfstile beeinflusst. Der gewählte Archetyp verleiht dir auf der 3., 7., 10., 15. und 18. Stufe weitere Merkmale."
  },
  {
    "id": "2014:kaempfer-attributswerterhoehung",
    "slug": "kaempfer-attributswerterhoehung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Attributswerterhöhung",
    "kind": "classFeature",
    "origin": "Kämpfer",
    "description": "Auf der 4., 6., 8., 12., 14., 16. und 19. Stufe kannst du einen Attributswert deiner Wahl um 2 oder zwei Attributswerte um je 1 steigern. Wie üblich darf auf diese Weise kein Attribut über einen Wert von 20 steigen."
  },
  {
    "id": "2014:kaempfer-zusaetzlicher-angriff",
    "slug": "kaempfer-zusaetzlicher-angriff",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zusätzlicher Angriff",
    "kind": "classFeature",
    "origin": "Kämpfer",
    "description": "Ab der 5. Stufe kannst du zweimal statt nur einmal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst.\n\nDie Anzahl deiner Angriffe steigt auf der 11.\n\nKämpferstufe auf drei und auf der 20. Kämpferstufe auf vier."
  },
  {
    "id": "2014:kaempfer-unbeugsamkeit",
    "slug": "kaempfer-unbeugsamkeit",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Unbeugsamkeit",
    "kind": "classFeature",
    "origin": "Kämpfer",
    "description": "Ab der 9. Stufe kannst du einen misslungenen Rettungswurf wiederholen. Wenn du das tust, musst du das neue Ergebnis verwenden und kannst dieses Merkmal erst nach einer langen Rast erneut verwenden.\n\nDu kannst dieses Merkmal ab der 13. Stufe zweimal und ab der 17. Stufe dreimal zwischen einer langen Rast verwenden."
  },
  {
    "id": "2014:champion-verbesserter-kritischer-treffer",
    "slug": "champion-verbesserter-kritischer-treffer",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Verbesserter kritischer Treffer",
    "kind": "subclassFeature",
    "origin": "Champion",
    "description": "Wählst du diesen Archetyp, verursacht deine Waffe ab der 3. Stufe bei einem Würfelergebnis von 19 oder 20 kritische Treffer."
  },
  {
    "id": "2014:champion-bemerkenswerter-athlet",
    "slug": "champion-bemerkenswerter-athlet",
    "source": "srd51",
    "edition": "2014",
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
    "choice": null,
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "halfProficiency",
          "scope": {
            "test": "abilityCheck",
            "ability": "strength"
          },
          "rounding": "down"
        },
        "when": null,
        "per": null
      },
      {
        "target": "sheet",
        "change": {
          "kind": "halfProficiency",
          "scope": {
            "test": "abilityCheck",
            "ability": "dexterity"
          },
          "rounding": "down"
        },
        "when": null,
        "per": null
      },
      {
        "target": "sheet",
        "change": {
          "kind": "halfProficiency",
          "scope": {
            "test": "abilityCheck",
            "ability": "constitution"
          },
          "rounding": "down"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Bemerkenswerter Athlet",
    "kind": "subclassFeature",
    "origin": "Champion",
    "description": "Ab der 7. Stufe kannst du deinen halben Übungsbonus (abgerundet) auf jeden Stärke-, Geschicklichkeit- oder Konstitutionswurf addieren, der nicht bereits durch deinen Übungsbonus verbessert wird.\n\nAußerdem kannst du aus dem Lauf pro Punkt deines Stärkemodifikators 30 Zentimeter weiter springen als gewöhnlich."
  },
  {
    "id": "2014:champion-weiterer-kampfstil",
    "slug": "champion-weiterer-kampfstil",
    "source": "srd51",
    "edition": "2014",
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
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Kampfstil",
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
    "name": "Weiterer Kampfstil",
    "kind": "subclassFeature",
    "origin": "Champion",
    "description": "Auf der 10. Stufe kannst du eine zweite Option aus der Liste „Kampfstil-Klassenmerkmal“ auswählen."
  },
  {
    "id": "2014:champion-ueberlegener-kritischer-treffer",
    "slug": "champion-ueberlegener-kritischer-treffer",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Überlegener kritischer Treffer",
    "kind": "subclassFeature",
    "origin": "Champion",
    "description": "Ab der 15. Stufe erzielt dein Waffenangriff bei einem Würfelergebnis von 18 bis 20 kritische Treffer."
  },
  {
    "id": "2014:champion-ueberlebender",
    "slug": "champion-ueberlebender",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Überlebender",
    "kind": "subclassFeature",
    "origin": "Champion",
    "description": "Auf der 18. Stufe erklimmst du den Gipfel körperlicher Zähigkeit im Kampf. Zu Beginn jedes deiner Züge erhältst du Trefferpunkte in Höhe von 5 + dein Konstitutionsmodifikator zurück, falls du nicht mehr als die Hälfte deiner Trefferpunkte besitzt. Solltest du 0 Trefferpunkte haben, erhältst du diesen Vorzug nicht."
  },
  {
    "id": "2014:moench-ungeruestete-verteidigung",
    "slug": "moench-ungeruestete-verteidigung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Ungerüstete Verteidigung",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 1. Stufe entspricht deine Rüstungsklasse 10 + dein Geschicklichkeitsmodifikator + dein Weisheitsmodifikator, solange du weder eine Rüstung noch einen Schild trägst."
  },
  {
    "id": "2014:moench-kampfkuenste",
    "slug": "moench-kampfkuenste",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Kampfkünste",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Auf der 1. Stufe erlangst du dank deiner Übung in den Kampfkünsten Meisterschaft im waffenlosen Kampf und Umgang mit Mönchwaffen wie Kurzschwertern und allen einfachen Nahkampfwaffen, die nicht als zweihändig oder schwer gekennzeichnet sind.\n\nDu erhältst die folgenden Vorteile, wenn du unbewaffnet bist oder nur Mönchwaffen benutzt und keine Rüstung und keinen Schild trägst:\n\n- Du kannst für deine Angriffs- und Schadenswürfe mit waffenlosen Angriffen oder Mönchwaffen Geschicklichkeit anstelle von Stärke verwenden.\n- Wirf bei waffenlosen Angriffen oder dem Kampf mit einer Mönchwaffe einen W4 anstelle des normalen Schadenswürfels. Dieser Würfel verbessert sich auf höheren Mönchstufen, wie in der „Kampfkünste“-Spalte der Mönchtabelle angegeben.\n- Setzt du in deinem Zug deine Angriffsaktion mit einem waffenlosen Angriff oder einer Mönchwaffe ein, so kannst du einen waffenlosen Angriff als Bonusaktion ausführen. Bei einer Angriffsaktion mit einem Kampfstab kannst du beispielsweise zusätzlich einen waffenlosen Angriff als Bonusaktion ausführen, vorausgesetzt, du hast in diesem Zug noch keine andere Bonusaktion eingesetzt.\n\nBestimmte Klöster verwenden spezialisierte Formen von Mönchwaffen. Du kannst zum Beispiel einen Knüppel benutzen, der aus zwei durch eine Kette verbundenen Holzstücken besteht − Nunchaku genannt − oder eine Sichel mit kürzerer, gerader Klinge, auch Kama genannt. Welchen Namen deine Mönchwaffe auch trägt, so verwendest du die entsprechenden Spielwerte der Waffe."
  },
  {
    "id": "2014:moench-ki",
    "slug": "moench-ki",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Ki",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 2. Stufe erlaubt es dir dein Training, die geheimnisvolle Energie des Ki zu nutzen. Dein Zugriff auf diese Energie wird durch eine bestimmte Anzahl an Ki-Punkten repräsentiert. Deine Mönchstufe bestimmt die Anzahl deiner Punkte, die in der „Ki-Punkte“-Spalte der Mönchtabelle aufgeführt sind.\n\nDu kannst diese Punkte für verschiedene Ki-Merkmale einsetzen. Am Anfang kennst du drei solcher Merkmale: Geduldige Verteidigung, Schlaghagel und Windschritt. Auf höheren Stufen dieser Klasse erlangst du weitere Ki-Merkmale hinzu.\n\nWenn du einen Ki-Punkt verbrauchst, ist er erst nach einer kurzen oder langen Rast wieder verfügbar. Du musst während dieser Rast mindestens 30 Minuten meditieren, um deine Ki-Punkte zurückzuerhalten.\n\nEinige deiner Ki-Merkmale erfordern, dass das Ziel einen Rettungswurf ausführt, um den Effekten zu widerstehen. Der Rettungswurf-SG wird wie folgt berechnet:\n\nKi-Rettungswurf-SG = 8 + dein Übungsbonus +\n\ndein Weisheitsmodifikator\n\n**Geduldige Verteidigung**\n\nDu kannst in deinem Zug einen Ki-Punkt verbrauchen, um in deinem Zug die Ausweichaktion als Bonusaktion auszuführen.\n\n**Schlaghagel**\n\nDu kannst unmittelbar nach deiner Angriffsaktion in deinem Zug einen Ki-Punkt verbrauchen, um als Bonusaktion zwei waffenlose Angriffe auszuführen.\n\n**Windschritt**\n\nDu kannst einen Ki-Punkt verbrauchen, um in deinem Zug die Rückzug- oder Spurt-Aktion als Bonusaktion auszuführen, und deine Sprungdistanz ist in diesem Zug verdoppelt."
  },
  {
    "id": "2014:moench-ungeruestete-bewegung",
    "slug": "moench-ungeruestete-bewegung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Ungerüstete Bewegung",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 2. Stufe steigt deine Bewegungsrate um drei Meter, wenn du weder Rüstung noch Schild trägst. Dieser Bonus erhöht sich, wenn du bestimmten Mönchstufen erreichst, wie in der Mönchtabelle angegeben.\n\nAuf der 9. Stufe erhältst du die Fähigkeit, dich in deinem Zug auf vertikalen Oberflächen oder Flüssigkeiten zu bewegen, ohne zu stürzen."
  },
  {
    "id": "2014:moench-klostertradition",
    "slug": "moench-klostertradition",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Klostertradition",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 3. Stufe verschreibst du dich einer Klostertradition wie dem Weg der Offenen Hand. Deine Tradition verleiht dir auf der 3., 6., 11. und 17. Stufe weitere Merkmale."
  },
  {
    "id": "2014:moench-geschosse-abwehren",
    "slug": "moench-geschosse-abwehren",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Geschosse abwehren",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 3. Stufe kannst du deine Reaktion verwenden, um ein Geschoss abzuwehren oder zu fangen, wenn du mit einem Fernkampfwaffenangriff getroffen wirst. Tust du dies, verringert sich der durch diesen Angriff erlittene Schaden um 1W10 + dein Geschicklichkeitsmodifikator + deine Mönchstufe.\n\nWenn du den Schaden auf 0 verringerst, fängst du das Geschoss, solange es klein genug ist, dass du es in einer Hand halten kannst, und du eine Hand frei hast. Fängst du das Geschoss auf diese Weise, kannst du einen Ki-Punkt verbrauchen, um als Teil derselben Reaktion einen Fernkampfangriff mit der Waffe oder dem soeben gefangenen Geschoss ausführen. Du bist bei diesem Angriff ungeachtet deiner Übung mit Waffen geübt und das Geschoss zählt bei diesem Angriff als Mönchwaffe, hat eine Grundreichweite von sechs Metern und eine Maximalreichweite von 18 Metern."
  },
  {
    "id": "2014:moench-attributswerterhoehung",
    "slug": "moench-attributswerterhoehung",
    "source": "srd51",
    "edition": "2014",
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
    "level": 8,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Attributswerterhöhung",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Auf der 4., 8., 12., 16. und 19. Stufe kannst du einen Attributswert deiner Wahl um 2 oder zwei Attributswerte um je 1 steigern. Wie üblich darf auf diese Weise kein Attribut über einen Wert von 20 steigen."
  },
  {
    "id": "2014:moench-sturz-abfedern",
    "slug": "moench-sturz-abfedern",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Sturz abfedern",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 4. Stufe kannst du deine Reaktion beim Fallen verwenden, um den Sturzschaden um das Fünffache deiner Mönchstufe zu reduzieren."
  },
  {
    "id": "2014:moench-zusaetzlicher-angriff",
    "slug": "moench-zusaetzlicher-angriff",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zusätzlicher Angriff",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 5. Stufe kannst du zweimal statt nur einmal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst."
  },
  {
    "id": "2014:moench-betaeubender-schlag",
    "slug": "moench-betaeubender-schlag",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Betäubender Schlag",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 5. Stufe kannst du den Fluss des Ki im Körper eines Gegners stören. Wenn du eine andere Kreatur mit einem Nahkampfwaffenangriff triffst, kannst du einen Ki-Punkt verbrauchen und einen betäubenden Schlag ausführen. Das Ziel musst einen Konstitutionsrettungswurf bestehen oder ist bis zum Ende deines nächsten Zugs betäubt."
  },
  {
    "id": "2014:moench-ki-schlaege",
    "slug": "moench-ki-schlaege",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Ki-Schläge",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 6. Stufe zählen deine waffenlosen Angriffe als magisch, wenn es um das Überwinden von Resistenzen und Immunitäten gegen nichtmagische Angriffe und nichtmagischen Schaden geht."
  },
  {
    "id": "2014:moench-entrinnen",
    "slug": "moench-entrinnen",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Entrinnen",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 7. Stufe kannst du dich dank deiner instinktiven Gewandtheit aus dem Wirkungsbereich bestimmter Effekte wie dem Blitzodem eines blauen Drachen oder dem Zauber Feuerball entfernen. Bist du einem Effekt ausgesetzt, der dir einen Geschicklichkeitsrettungswurf erlaubt, um den Schaden zu halbieren, erleidest du stattdessen bei einem Erfolg gar keinen und bei einem Misserfolg den halben Schaden."
  },
  {
    "id": "2014:moench-ruhiger-geist",
    "slug": "moench-ruhiger-geist",
    "source": "srd51",
    "edition": "2014",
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
            "frightened"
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
    "level": 7,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Ruhiger Geist",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 7. Stufe kannst du deine Aktion verwenden, um einen auf dich wirkenden Effekt zu beenden, durch den du bezaubert oder verängstigt bist."
  },
  {
    "id": "2014:moench-reinheit-des-koerpers",
    "slug": "moench-reinheit-des-koerpers",
    "source": "srd51",
    "edition": "2014",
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
    "effects": [
      {
        "target": "sheet",
        "change": {
          "kind": "damageDefense",
          "defense": "immunity",
          "damageType": "poison"
        },
        "when": null,
        "per": null
      },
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
    "name": "Reinheit des Körpers",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 10. Stufe beherrschst du das durch deinen Körper fließende Ki derart meisterhaft, dass du gegen Krankheit und Gift immun bist."
  },
  {
    "id": "2014:moench-sprache-von-sonne-und-mond",
    "slug": "moench-sprache-von-sonne-und-mond",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Sprache von Sonne und Mond",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Auf der 13. Stufe lernst du, das Ki in den Gedanken anderer zu berühren und so jede gesprochene Sprache zu verstehen. Überdies versteht auch jede Kreatur, die eine Sprache beherrscht, deine Worte."
  },
  {
    "id": "2014:moench-diamantseele",
    "slug": "moench-diamantseele",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Diamantseele",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 14. Stufe bist du dank deiner Beherrschung des Ki in allen Rettungswürfen geübt.\n\nZudem kannst du bei einem misslungenen Rettungswurf einen Ki-Punkt verbrauchen und erneut würfeln, musst das zweite Ergebnis dann jedoch anwenden."
  },
  {
    "id": "2014:moench-zeitloser-koerper",
    "slug": "moench-zeitloser-koerper",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zeitloser Körper",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 15. Stufe schützt dich dein Ki vor den negativen Auswirkungen des Alterns, zusätzlich kannst du nicht mehr magisch gealtert werden.\n\nDu kannst allerdings noch immer an Altersschwäche sterben. Außerdem musst du nicht mehr essen und trinken."
  },
  {
    "id": "2014:moench-geist-ueber-koerper",
    "slug": "moench-geist-ueber-koerper",
    "source": "srd51",
    "edition": "2014",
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
          ],
          "condition": "invisible"
        }
      ],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": []
      },
      "cost": {
        "pool": "monk.ki",
        "amount": 4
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
    "name": "Geist über Körper",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Ab der 18. Stufe kannst du deine Aktion verwenden, um vier Ki-Punkte zu verbrauchen und eine Minute lang unsichtbar zu werden. In dieser Zeit bist du gegen alle Schadensarten außer Energieschaden resistent.\n\nFerner kannst du acht Ki-Punkte verbrauchen und den Zauber Astrale Projektion wirken, ohne Materialkomponenten zu benötigen. Wenn du dies tust, kannst du keine anderen Kreaturen mitnehmen."
  },
  {
    "id": "2014:moench-perfektes-selbst",
    "slug": "moench-perfektes-selbst",
    "source": "srd51",
    "edition": "2014",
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
    "effects": [],
    "uses": null,
    "name": "Perfektes Selbst",
    "kind": "classFeature",
    "origin": "Mönch",
    "description": "Würfelst du auf der 20. Stufe die Initiative und hast keine Ki-Punkte mehr, erhältst du vier Ki-Punkte zurück."
  },
  {
    "id": "2014:weg-der-offenen-hand-technik-der-offenen-hand",
    "slug": "weg-der-offenen-hand-technik-der-offenen-hand",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Technik der Offenen Hand",
    "kind": "subclassFeature",
    "origin": "Weg der Offenen Hand",
    "description": "Wenn du auf der 3. Stufe diese Tradition wählst, kannst du das Ki deines Gegners manipulieren, indem du dir dein eigenes zunutze machst. Jedes Mal, wenn du eine Kreatur mit einem der durch dein Merkmal Schlaghagel gewährten Angriffe triffst, kannst du einen der folgenden Effekte wählen:\n\n- Das Ziel muss einen Geschicklichkeitsrettungswurf bestehen oder wird umgestoßen.\n- Das Ziel muss einen Stärkerettungswurf bestehen. Scheitert der Wurf, wird es 4,5 Meter von dir weggestoßen.\n- Es kann bis zum Ende deines nächsten Zugs keine Reaktionen verwenden."
  },
  {
    "id": "2014:weg-der-offenen-hand-unversehrtheit-des-koerpers",
    "slug": "weg-der-offenen-hand-unversehrtheit-des-koerpers",
    "source": "srd51",
    "edition": "2014",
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
            "perLevel": 3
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
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "name": "Unversehrtheit des Körpers",
    "kind": "subclassFeature",
    "origin": "Weg der Offenen Hand",
    "description": "Auf der 6. Stufe erhältst du die Fähigkeit, dich selbst zu heilen. Du kannst als Aktion Trefferpunkte in der Höhe des Dreifachen deiner Mönchstufe zurückerhalten. Dieses Merkmal steht dir erst nach einer langen Rast erneut zur Verfügung."
  },
  {
    "id": "2014:weg-der-offenen-hand-innere-ruhe",
    "slug": "weg-der-offenen-hand-innere-ruhe",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Innere Ruhe",
    "kind": "subclassFeature",
    "origin": "Weg der Offenen Hand",
    "description": "Ab der 11. Stufe kannst du dich in eine besondere Meditation vertiefen, die dich mit einer Aura des Friedens umgibt. Am Ende einer langen Rast erhältst du den Effekt des Zaubers Heiligtum, der bis zum Beginn deiner nächsten langen Rast anhält (der Zauber kann wie gewöhnlich vorzeitig beendet werden). Der Rettungswurf-SG für diesen Zauber ist 8 + dein Weisheitsmodifikator + dein Übungsbonus."
  },
  {
    "id": "2014:weg-der-offenen-hand-vibrierende-handflaeche",
    "slug": "weg-der-offenen-hand-vibrierende-handflaeche",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Vibrierende Handfläche",
    "kind": "subclassFeature",
    "origin": "Weg der Offenen Hand",
    "description": "Auf der 17. Stufe erhältst du die Fähigkeit, tödliche Vibrationen im Körper eines Gegners auszulösen. Wenn du eine Kreatur mit einem waffenlosen Angriff triffst, kannst du drei Ki-Punkte verbrauchen, um diese nicht spürbaren Vibrationen zu erzeugen, die eine deiner Mönchstufe entsprechende Anzahl von Tagen andauern. Die Vibrationen sind harmlos, solange du keine Aktion verwendest, um sie zu beenden. Dazu müssen sich das Ziel und du auf derselben Existenzebene befinden. Wenn du dies tust, muss das Ziel einen Konstitutionsrettungswurf ausführen. Scheitert der Wurf, wird es auf 0 Trefferpunkt reduziert. Anderenfalls erleidet es 10W10 nekrotischen Schaden.\n\nDu kannst immer nur eine Kreatur gleichzeitig mit dieser Fähigkeit beeinflussen. Es steht dir frei, die Vibrationen harmlos enden zu lassen, indem du keine Aktion dafür verwendest."
  },
  {
    "id": "2014:paladin-goettliches-gespuer",
    "slug": "paladin-goettliches-gespuer",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Göttliches Gespür",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Deine Sinne nehmen die Gegenwart von starkem Bösen wie einen Geruch der Verderbnis wahr, wohingegen das machtvolle Gute in deinen Ohren wie himmlische Musik klingt. Du kannst als Aktion deine Wahrnehmung für derartige Kräfte öffnen. Bis zum Ende deines nächsten Zuges ist dir der Aufenthaltsort aller Celestischen, Unholde und Untoten im Abstand von bis zu 18 Metern von dir bekannt, sofern sie sich nicht in vollständiger Deckung befinden. Du kennst die Art aller Wesen, deren Anwesenheit du spürst (Celestisch, Unhold oder Untoter), aber nicht ihre Identität − beispielsweise, dass es sich um den Vampir Graf Strahd von Zarowitsch handelt. Innerhalb desselben Radius erkennst du auch Orte oder Gegenstände, die geweiht oder entweiht wurden, als würdest du den Zauber Weihen wirken.\n\nDu kannst dieses Merkmal so oft einsetzen, wie es deinem Charismamodifikator + 1 entspricht (mindestens einmal). Verbrauchte Anwendungen werden nach einer langen Rast wiederhergestellt."
  },
  {
    "id": "2014:paladin-handauflegen",
    "slug": "paladin-handauflegen",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Handauflegen",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Deine gesegnete Berührung kann Wunden heilen. Du hast einen Vorrat an Heilkraft, der sich auffüllt, wenn du eine lange Rast einlegst. Mit diesem Vorrat kannst du das Fünffache deiner Paladinstufe an Trefferpunkten wiederherstellen.\n\nAls Aktion kannst du eine Kreatur berühren und Kraft aus diesem Vorrat ziehen, um bei ihr maximal so viele Trefferpunkte wiederherstellen, wie noch in deinem Vorrat vorhanden sind.\n\nAlternativ kannst du auch 5 Trefferpunkte aus deinem Heilungsvorrat verbrauchen, um das Ziel von einer Krankheit zu heilen oder ein auf sie wirkendes Gift zu neutralisieren. Du kannst mit einer einzigen Anwendung von Handauflegen mehrere Krankheiten heilen und mehrere Gifte neutralisieren, musst die entsprechenden Trefferpunkte jedoch einzeln verwenden.\n\nDieses Merkmal wirkt nicht bei Untoten und Konstrukten."
  },
  {
    "id": "2014:paladin-kampfstil",
    "slug": "paladin-kampfstil",
    "source": "srd51",
    "edition": "2014",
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
        "kind": "options",
        "origin": "Kampfstil",
        "names": [
          "Duellieren",
          "Kampf mit großen Waffen",
          "Leibwache",
          "Verteidigung"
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
    "name": "Kampfstil",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Auf der 2. Stufe wählst du einen bestimmten Kampfstil als Spezialisierung. Entscheide dich für eine der folgenden Optionen. Du kannst keinen der Kampfstile mehr als einmal wählen, selbst wenn du dir später erneut einen aussuchen darfst.\n\n**Duellieren**\n\nKämpfst du mit einer einhändig geführten Nahkampfwaffe und keiner weiteren Waffe in deiner Zweithand, erhältst du einen Bonus von +2 auf die Schadenswürfe mit dieser Waffe.\n\n**Kampf mit großen Waffen**\n\nWürfelst du beim Angriff mit einer zweihändigen Nahkampfwaffe beim Schadenswurf eine 1 oder 2, darfst du den Wurf dieses Würfels wiederholen, musst das neue Ergebnis jedoch verwenden.\n\nDie Waffe muss die Waffeneigenschaft zweihändig oder vielseitig besitzen, um dir diesen Vorzug zu gewähren.\n\n**Leibwache**\n\nFührt eine Kreatur einen Angriff auf ein Ziel im Umkreis von bis zu 1,5 Metern von dir aus, das nicht du selbst bist, kannst du deine Reaktion dazu verwenden, dem Angreifer bei seinem Angriffswurf einen Nachteil zu verleihen. Du musst dafür einen Schild tragen.\n\n**Verteidigung**\n\nSolange du eine Rüstung trägst, erhältst du einen Bonus von +1 auf deine RK."
  },
  {
    "id": "2014:paladin-zauberwirken",
    "slug": "paladin-zauberwirken",
    "source": "srd51",
    "edition": "2014",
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
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Zauberwirken",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Auf der 2. Stufe hast du gelernt, durch Meditation und Gebete wie ein Kleriker göttliche Magie zum Wirken von Zaubern zu nutzen.\n\n**Zauber vorbereiten und wirken**\n\nIn der Paladintabelle siehst du, wie viele Zauberplätze dir zum Wirken deiner Zauber zur Verfügung stehen. Um einen der Paladinzauber des 1. oder eines höheren Grades zu wirken, musst du einen Platz des gleichen oder eines höheren Grades verbrauchen. Verbrauchte Zauberplätze werden nach einer langen Rast wiederhergestellt.\n\nDu bereitest die Liste der Paladinzauber, die dir zum Wirken zur Verfügung stehen, mithilfe der Paladinzauberliste vor. Wähle dazu eine Anzahl von Paladinzaubern aus, die deinem Charismamodifikator + der Hälfte deiner Paladinstufe entsprechen (mindestens ein Zauber). Der Grad dieser Zauber muss dem der verfügbaren Zauberplätze entsprechen.\n\nAls Paladin der 5. Stufe hast du beispielsweise vier Zauberplätze des 1. und zwei des 2. Grades.\n\nBei einem Charismawert von 14 kann deine Liste vorbereiteter Zauber vier Zauber des 1. oder 2.\n\nGrades in beliebiger Kombination enthalten.\n\nWenn du als Zauber des 1. Grades Wunden heilen vorbereitest, kannst du ihn von einem Zauberplatz des 1. oder 2. Grades wirken. Er wird durch das Wirken nicht von deiner Liste vorbereiteter Zauber entfernt.\n\nDu kannst deine Liste der vorbereiteten Zauber nach einer langen Rast ändern. Das Vorbereiten einer neuen Paladinzauberliste erfordert eine gewisse Zeit für Gebet oder Meditation: mindestens eine Minute pro Zaubergrad für jeden Zauber auf der Liste.\n\n**Attribut zum Zauberwirken**\n\nDein Attribut zum Wirken von Paladinzaubern ist Charisma, da deine Macht auf der Kraft deiner Überzeugungen basiert. Wenn sich ein Paladinzauber auf das zum Wirken nötige Attribut bezieht, verwendest du deinen Charismawert. Außerdem verwendest du deinen Charismamodifikator beim Festlegen des Rettungswurf-SG für gewirkte Paladinzauber und bei Angriffswürfen damit.\n\nZauberrettungswurf-SG = 8 + dein Übungsbonus +\n\ndein Charismamodifikator\n\nAngriffszauber-Modifikator = dein Übungsbonus +\n\ndein Charismamodifikator\n\n**Zauberfokus**\n\nDu kannst ein heiliges Symbol als Zauberfokus für deine Paladinzauber verwenden."
  },
  {
    "id": "2014:paladin-goettliches-niederstrecken",
    "slug": "paladin-goettliches-niederstrecken",
    "source": "srd51",
    "edition": "2014",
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
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Göttliches Niederstrecken",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Triffst du ab der 2. Stufe eine Kreatur mit einem Nahkampfwaffenangriff, kannst du einen Zauberplatz verbrauchen, um dem Ziel zusätzlich zum Waffenschaden gleißenden Schaden zuzufügen. Der zusätzliche Schaden beträgt 2W8 für einen Zauberplatz des 1. Grades plus 1W8 für jeden Zaubergrad über dem 1. bis zu einem Maximum von 5W8. Der Zusatzschaden erhöht sich um 1W8, wenn das Ziel ein Untoter oder ein Unhold ist."
  },
  {
    "id": "2014:paladin-goettliche-gesundheit",
    "slug": "paladin-goettliche-gesundheit",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Göttliche Gesundheit",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Die göttliche Magie, die dich durchströmt, macht dich gegen Krankheiten immun."
  },
  {
    "id": "2014:paladin-heiliger-schwur",
    "slug": "paladin-heiliger-schwur",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Heiliger Schwur",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Auf der 3. Stufe legst du den Eid ab, der dich als Paladin auf ewig bindet. Bislang warst du in einer Vorbereitungsphase und hattest dich zwar dem Pfad verpflichtet, warst jedoch nicht darauf eingeschworen. Nun entscheidest du dich für einen Schwur, etwa den Schwur der Hingabe.\n\nDeine Wahl verleiht dir auf der 3., 7., 15. und 20. Stufe weitere Merkmale. Dazu gehören die Schwurzauber sowie das Merkmal Göttliche Macht fokussieren.\n\n**Schwurzauber**\n\nZu jedem Schwur gehört eine Zauberliste. Du erhältst auf den in der Schwurbeschreibung angegebenen Stufen Zugriff auf diese Zauber. Sobald du Zugang zu einem Schwurzauber hast, ist dieser immer vorbereitet und zählt nicht zur maximalen Zahl der Zauber, die du jeden Tag vorbereiten kannst.\n\nFalls der Schwurzauber nicht in der Paladinzauberliste aufgeführt ist, so zählt er für dich dennoch als Paladinzauber.\n\n**Göttliche Macht fokussieren**\n\nDein Schwur erlaubt es dir, göttliche Macht direkt in magische Effekte zu kanalisieren. Bei jeder von deinem Schwur ermöglichten Option von Göttliche Macht fokussieren ist ihre Anwendungsweise aufgeführt.\n\nWenn du deine göttliche Macht fokussierst, wählst du die genutzte Option aus. Danach kannst du deine göttliche Macht erst nach einer kurzen oder langen Rast wieder fokussieren.\n\nManche Effekte dieses Merkmals erfordern Rettungswürfe. Wenn du einen solchen Effekt dieser Klasse einsetzt, entspricht der SG deinem Paladin-Zauberrettungswurf-SG."
  },
  {
    "id": "2014:paladin-attributswerterhoehung",
    "slug": "paladin-attributswerterhoehung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Attributswerterhöhung",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Auf der 4., 8., 12., 16. und 19. Stufe kannst du einen Attributswert deiner Wahl um 2 oder zwei Attributswerte um je 1 steigern. Wie üblich darf auf diese Weise kein Attribut über einen Wert von 20 steigen."
  },
  {
    "id": "2014:paladin-zusaetzlicher-angriff",
    "slug": "paladin-zusaetzlicher-angriff",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zusätzlicher Angriff",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Ab der 5. Stufe kannst du zweimal statt nur einmal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst."
  },
  {
    "id": "2014:paladin-aura-des-schutzes",
    "slug": "paladin-aura-des-schutzes",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Aura des Schutzes",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Ab der 6. Stufe und wenn du oder eine verbündete Kreatur im Abstand von bis zu drei Metern von dir einen Rettungswurf ausführen muss, erhält die Kreatur einen Bonus in Höhe deines Charismamodifikators (mindestens +1) auf den Rettungswurf. Du musst bei Bewusstsein sein, um diesen Bonus zu gewähren.\n\nAb der 18. Stufe erhöht sich die Reichweite dieser Aura auf neun Meter."
  },
  {
    "id": "2014:paladin-aura-der-tapferkeit",
    "slug": "paladin-aura-der-tapferkeit",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Aura der Tapferkeit",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Ab der 10. Stufe könnt du und verbündete Kreaturen im Abstand von bis zu drei Metern von dir nicht länger verängstigt werden, solange du bei Bewusstsein bist.\n\nAb der 18. Stufe erhöht sich die Reichweite dieser Aura auf neun Meter."
  },
  {
    "id": "2014:paladin-verbessertes-goettliches-niederstrecken",
    "slug": "paladin-verbessertes-goettliches-niederstrecken",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Verbessertes Göttliches Niederstrecken",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Ab der 11. Stufe bist du derart von rechtschaffener Macht durchdrungen, dass deine Nahkampfwaffenangriffe göttliche Kraft in sich bergen. Wenn du eine Kreatur mit einer Nahkampfwaffe triffst, erleidet sie zusätzliche 1W8 gleißenden Schaden. Hast du bei diesem Angriff Göttliches Niederstrecken eingesetzt, fügst du diesen Schaden dem Zusatzschaden deines Göttliches Niederstreckens hinzu."
  },
  {
    "id": "2014:paladin-reinigende-beruehrung",
    "slug": "paladin-reinigende-beruehrung",
    "source": "srd51",
    "edition": "2014",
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
    "level": 14,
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
    "name": "Reinigende Berührung",
    "kind": "classFeature",
    "origin": "Paladin",
    "description": "Ab der 14. Stufe kannst du deine Aktion verwenden, um bei dir oder einer bereitwilligen Kreatur, die du berührst, einen Zauber zu beenden.\n\nDu kannst dieses Merkmal so oft einsetzen, wie es der Höhe deines Charismamodifikators entspricht (mindestens einmal). Verbrauchte Anwendungen werden nach einer langen Rast wiederhergestellt."
  },
  {
    "id": "2014:schwur-der-hingabe-lehren-der-hingabe",
    "slug": "schwur-der-hingabe-lehren-der-hingabe",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Lehren der Hingabe",
    "kind": "subclassFeature",
    "origin": "Schwur der Hingabe",
    "description": "Der genaue Wortlaut und Ablauf des Schwurs der Hingabe variiert, doch folgende Lehren gelten für die eingeschworenen Paladine.\n\n**Ehrlichkeit:** Nicht lügen oder betrügen. Lass deine Worte ein Versprechen sein.\n\n**Mut:** Fürchte dich nie zu handeln, aber lass auch Vorsicht walten.\n\n**Mitgefühl:** Hilf anderen, beschütze die Schwachen und bestrafe jene, die sie bedrohen. Zeige deinen Feinden Gnade, doch gehe dabei weise vor.\n\n**Ehre:** Behandle andere gerecht und lass ihnen deine ehrenhaften Taten ein Beispiel sein. Tu so viel Gutes wie möglich, und verursache so wenig Schaden wie nötig.\n\n**Pflichtbewusstsein:** Übernimm Verantwortung für deine Taten und ihre Konsequenzen, beschütze jene, die dir anvertraut wurden, und gehorche denen, die eine berechtigte Autorität über dich haben."
  },
  {
    "id": "2014:schwur-der-hingabe-schwurzauber",
    "slug": "schwur-der-hingabe-schwurzauber",
    "source": "srd51",
    "edition": "2014",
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
              "Heiligtum",
              "Schutz vor Gut und Böse"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Schwache Genesung",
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
    "name": "Schwurzauber",
    "kind": "subclassFeature",
    "origin": "Schwur der Hingabe",
    "description": "Du erhältst Schwurzauber auf den aufgeführten Paladinstufen.\n\n**Schwurzauber der Hingabe**\n\n| Paladinstufe | Zauber |\n| --- | --- |\n| 3. | Heiligtum, Schutz vor Gut und Böse |\n| 5. | Schwache Genesung, Zone der Wahrheit |\n| 9. | Leuchtfeuer der Hoffnung, Magie bannen |\n| 13. | Bewegungsfreiheit, Hüter des Glaubens |\n| 17. | Flammenschlag, Heiliges Gespräch |"
  },
  {
    "id": "2014:schwur-der-hingabe-goettliche-macht-fokussieren",
    "slug": "schwur-der-hingabe-goettliche-macht-fokussieren",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Göttliche Macht fokussieren",
    "kind": "subclassFeature",
    "origin": "Schwur der Hingabe",
    "description": "Wenn du diesen Eid auf der 3. Stufe abgelegt hast, erhältst du die folgenden zwei Arten, göttliche Macht zu fokussieren.\n\n**Heilige Waffe:** Als Aktion kannst du mithilfe von Göttliche Macht fokussieren eine Waffe in deiner Hand mit positiver Energie durchdringen. Eine Minute lang addierst du deinen Charismamodifikator zu Angriffswürfen mit dieser Waffe (mindestens +1). Die Waffe strahlt in einem Radius von sechs Metern helles Licht und in einem Radius von weiteren sechs Metern dämmriges Licht aus. Ist die Waffe nicht bereits magisch, wird sie dies für die Wirkungsdauer.\n\nDu kannst diesen Effekt in deinem Zug als Teil einer beliebigen anderen Aktion beenden. Trägst oder hältst du die Waffe nicht länger oder wirst du bewusstlos, endet der Effekt.\n\n**Vertreibe die Unheiligen:** Als Aktion zeigst du dein heiliges Symbol und sprichst ein Gebet, um Unholde und Untoten zu vertreiben, indem du göttliche Macht fokussierst. Jeder Unhold oder Untote im Abstand von bis zu neun Metern von dir, der dich hören oder sehen kann, muss einen Weisheitsrettungswurf ausführen. Scheitert der Rettungswurf, gilt die Kreatur eine Minute lang − oder bis sie Schaden erleidet − als vertrieben.\n\nEine vertriebene Kreatur muss ihren Zug dafür verwenden, sich so weit wie möglich von dir zu entfernen, und darf dir nicht absichtlich näher als neun Meter kommen. Außerdem kann sie nicht reagieren. Als Aktion kann sie nur die Spurt-Aktion ausführen oder versuchen, sich von einem Effekt zu befreien, der sie in ihrer Bewegung einschränkt. Gibt es keinen Ort, an den sie sich bewegen kann, darf sie die Ausweichaktion einsetzen."
  },
  {
    "id": "2014:schwur-der-hingabe-aura-der-hingabe",
    "slug": "schwur-der-hingabe-aura-der-hingabe",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Aura der Hingabe",
    "kind": "subclassFeature",
    "origin": "Schwur der Hingabe",
    "description": "Ab der 7. Stufe könnt du und verbündete Kreaturen im Abstand von bis zu drei Metern von dir nicht länger bezaubert werden, solange du bei Bewusstsein bist.\n\nAb der 18. Stufe erhöht sich die Reichweite dieser Aura auf neun Meter."
  },
  {
    "id": "2014:schwur-der-hingabe-reinheit-des-geistes",
    "slug": "schwur-der-hingabe-reinheit-des-geistes",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Reinheit des Geistes",
    "kind": "subclassFeature",
    "origin": "Schwur der Hingabe",
    "description": "Ab der 15. Stufe stehst du dauerhaft unter den Effekten des Zaubers Schutz vor Gut und Böse."
  },
  {
    "id": "2014:schwur-der-hingabe-heiliger-nimbus",
    "slug": "schwur-der-hingabe-heiliger-nimbus",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Heiliger Nimbus",
    "kind": "subclassFeature",
    "origin": "Schwur der Hingabe",
    "description": "Ab der 20. Stufe kannst du als Aktion eine Aura des Sonnenlichts ausstrahlen. Du strahlst eine Minute lang in einem Radius von neun Metern helles Licht und in einem Radius von weiteren neun Metern dämmriges Licht aus.\n\nWann immer eine feindliche Kreatur ihren Zug im hellen Licht beginnt, erleidet sie 10 Punkte gleißenden Schaden.\n\nAußerdem bist du für die Wirkungsdauer bei Rettungswürfen gegen von Unholden oder Untoten gewirkten Zaubern im Vorteil.\n\nDu kannst dieses Merkmal erst nach einer langen Rast erneut verwenden.\n\nDeinen Schwur brechen\n\nEin Paladin versucht, sich den höchsten Verhaltensregeln zu unterwerfen, doch selbst der Tugendhafteste kann scheitern. Manchmal erweist sich der rechte Weg als zu fordernd oder eine Situation erzwingt, sich für das kleinere von zwei Übeln zu entscheiden. Zuweilen führen auch Gefühlswallungen dazu, dass ein Paladin seinen Schwur bricht. Ein Paladin, der ein Gelübde gebrochen hat, ersucht normalerweise einen Kleriker seines Glaubens oder einen anderen Paladin desselben Ordens um Absolution. Als Zeichen der Reue könnte er eine ganze Nacht im Gebet verbringen, fasten oder sich auf andere Weise läutern. Nach einem Glaubensbekenntnis wird dem Paladin vergeben. Hat ein Paladin seinen Schwur vorsätzlich gebrochen und zeigt keinerlei Reue, erwarten ihn schwerwiegendere Konsequenzen. Nach Ermessen des SL kann ein uneinsichtiger Paladin gezwungen werden, seine Klasse aufzugeben und eine\n\nandere anzunehmen."
  },
  {
    "id": "2014:waldlaeufer-erzfeind",
    "slug": "waldlaeufer-erzfeind",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Erzfeind",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Ab der 1. Stufe hast du beträchtliche Erfahrung im Beobachten, Aufspüren und Jagen eines bestimmten Gegners und sogar bei der Verständigung mit diesem.\n\nWähle einen Erzfeind: Aberrationen, Celestische, Drachen, Elementare, Feenwesen, Konstrukte, Monstrositäten, Pflanzen, Riesen, Schlicke, Tiere, Unholde oder Untote. Alternativ kannst du auch zwei humanoide Völker wie etwa Gnolle und Orks als Erzfeinde auswählen.\n\nDu bist bei Weisheitswürfen (Überlebenskunst), um deine Erzfeinde aufzuspüren, sowie bei Intelligenzwürfen, um dich an Informationen über sie zu erinnern, im Vorteil.\n\nWenn du dieses Merkmal erhältst, lernst du zudem eine Sprache deiner Wahl, die von deinen Erzfeinden gesprochen wird, falls es eine solche gibt.\n\nAuf der 6. und 14. Stufe suchst du dir einen weiteren Erzfeind und eine dazugehörige Sprache aus. Dabei sollte deine Wahl die Art der Monster widerspiegeln, denen du bei deinen Abenteuern begegnet bist."
  },
  {
    "id": "2014:waldlaeufer-bevorzugtes-gelaende",
    "slug": "waldlaeufer-bevorzugtes-gelaende",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Bevorzugtes Gelände",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Du bist mit einer bestimmten Art von natürlichem Gelände vertraut und beim Reisen und Überleben in diesen Regionen sehr geschickt. Wähle ein bevorzugtes Gelände: Arktis, Berge, Grasland, Küste, Sumpf, Wald oder Wüste. Führst du einen Intelligenz- oder Weisheitswurf in Verbindung mit deinem bevorzugten Gelände aus, wird dein Übungsbonus verdoppelt, falls du eine Fertigkeit anwendest, in der du geübt bist.\n\nReist du mindestens eine Stunde durch dein bevorzugtes Gelände, erhältst du die folgenden Vorteile:\n\n- Schwieriges Gelände verringert das Reisetempo deiner Gruppe nicht.\n- Deine Gruppe kann sich nur auf magische Weise verirren.\n- Selbst wenn du dich während der Reise mit anderen Dingen wie der Navigation, dem Spurenlesen oder der Nahrungssuche beschäftigst, achtest du auf Gefahren.\n- Wenn du allein reist, kannst du dich in normaler Geschwindigkeit heimlich fortgewegen.\n- Bei der Nahrungssuche findest du doppelt so viel Nahrung wie sonst.\n- Beim Spurenlesen findest du auch heraus, wie viele Kreaturen es waren, wie groß sie sind und wann sie dieses Gebiet passiert haben.\n\nAuf der 6. und 10. Stufe kannst du dir ein weiteres bevorzugtes Gelände aussuchen."
  },
  {
    "id": "2014:waldlaeufer-kampfstil",
    "slug": "waldlaeufer-kampfstil",
    "source": "srd51",
    "edition": "2014",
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
        "kind": "options",
        "origin": "Kampfstil",
        "names": [
          "Bogenschießen",
          "Duellieren",
          "Verteidigung",
          "Zwei-Waffen-Kampf"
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
    "name": "Kampfstil",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Auf der 2. Stufe wählst du einen bestimmten Kampfstil als Spezialisierung. Entscheide dich für eine der folgenden Optionen. Du kannst keinen der Kampfstile mehr als einmal wählen, selbst wenn du dir später erneut einen aussuchen darfst.\n\n**Bogenschießen**\n\nDu erhältst einen Bonus von +2 auf alle Angriffswürfe mit Fernkampfwaffen.\n\n**Duellieren**\n\nKämpfst du mit einer einhändig geführten Nahkampfwaffe und keiner weiteren Waffe in deiner Zweithand, erhältst du einen Bonus von +2 auf die Schadenswürfe mit dieser Waffe.\n\n**Verteidigung**\n\nSolange du eine Rüstung trägst, erhältst du einen Bonus von +1 auf deine RK.\n\n**Zwei-Waffen-Kampf**\n\nWenn du mit zwei Waffen angreifst, kannst du deinen Attributsmodifikator zum Schaden des zweiten Angriffs addieren."
  },
  {
    "id": "2014:waldlaeufer-zauberwirken",
    "slug": "waldlaeufer-zauberwirken",
    "source": "srd51",
    "edition": "2014",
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
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Zauberwirken",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Ab der 2. Stufe hast du gelernt, so wie ein Druide die magische Essenz der Natur zum Wirken von Zaubern zu verwenden.\n\n**Zauberplätze**\n\nIn der Waldläufertabelle siehst du, wie viele Zauberplätze dir für Zauber des 1. Grades und höherer Grade zur Verfügung stehen. Um einen dieser Zauber zu wirken, musst du einen Platz des gleichen oder höheren Grades verbrauchen.\n\nVerbrauchte Zauberplätze werden nach einer langen Rast wiederhergestellt.\n\nWenn du beispielsweise den Zauber Tierfreundschaft (1. Grad) kennst und einen Zauberplatz des 1. und 2. Grades zur Verfügung hast, kannst du Tierfreundschaft in einem der beiden Grade wirken.\n\n**Bekannte Zauber des 1. Grades und höher**\n\nDu beherrschst zwei Zauber des 1. Grades deiner Wahl aus der Zauberliste des Waldläufers.\n\nDie Spalte „Bekannte Zauber“ in der Waldläufertabelle gibt an, wann du weitere Waldläuferzauber lernen kannst. Der Grad dieser Zauber muss dem der verfügbaren Zauberplätze entsprechen. Erreichst du in dieser Klasse beispielsweise die 5. Stufe, kannst du einen neuen Zauber des 1. oder 2. Grades erlernen.\n\nWenn du mit dieser Klasse eine Stufe aufsteigst, kannst du zudem einen der bekannten Waldläuferzauber durch einen anderen aus der Liste ersetzen, dessen Grad einem deiner verfügbaren Zauberplätze entsprechen muss.\n\n**Attribut zum Zauberwirken**\n\nDein Attribut zum Wirken der Waldläuferzauber ist Weisheit, da du deine Magie aus der Einheit mit der Natur schöpfst. Wenn sich ein Druidenzauber auf das zum Wirken nötige Attribut bezieht, verwendest du Weisheit. Außerdem verwendest du deinen Weisheitsmodifikator beim Festlegen des Rettungswurf-SG für Waldläuferzauber, die du wirkst, und für Angriffswürfe damit.\n\nZauberrettungswurf-SG = 8 + dein Übungsbonus +\n\ndein Weisheitsmodifikator\n\nAngriffszauber-Modifikator = dein Übungsbonus +\n\ndein Weisheitsmodifikator"
  },
  {
    "id": "2014:waldlaeufer-waldlaeuferarchetyp",
    "slug": "waldlaeufer-waldlaeuferarchetyp",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Waldläuferarchetyp",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Auf der 3. Stufe entscheidest du dich für einen Archetypen wie den Jäger, der deinen Weg als Waldläufer bestimmt. Deine Wahl verleiht dir auf der 3., 7., 11. und 15. Stufe weitere Merkmale."
  },
  {
    "id": "2014:waldlaeufer-urtuemliche-wahrnehmung",
    "slug": "waldlaeufer-urtuemliche-wahrnehmung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Urtümliche Wahrnehmung",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Ab der 3. Stufe kannst du deine Aktion verwenden und einen Waldläuferzauberplatz verbrauchen, um deine Wahrnehmung auf die unmittelbare Umgebung zu konzentrieren. Pro Grad des verbrauchten Zauberplatzes spürst du eine Minute lang, ob sich eine der folgenden Kreaturen im Abstand von bis zu 1,6 Kilometern von dir befindet (oder im Abstand von bis zu 9,5 Kilometern, falls du dich in deinem bevorzugten Gelände aufhältst): Aberrationen, Celestische, Drachen, Elementare, Feenwesen, Unholde und Untote. Durch dieses Merkmal findest du weder den Ort noch die Anzahl der Kreaturen heraus."
  },
  {
    "id": "2014:waldlaeufer-attributswerterhoehung",
    "slug": "waldlaeufer-attributswerterhoehung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Attributswerterhöhung",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Auf der 4., 8., 12., 16. und 19. Stufe kannst du einen Attributswert deiner Wahl um 2 oder zwei Attributswerte um je 1 steigern. Wie üblich darf auf diese Weise kein Attribut über einen Wert von 20 steigen."
  },
  {
    "id": "2014:waldlaeufer-zusaetzlicher-angriff",
    "slug": "waldlaeufer-zusaetzlicher-angriff",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zusätzlicher Angriff",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Ab der 5. Stufe kannst du zweimal statt nur einmal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst."
  },
  {
    "id": "2014:waldlaeufer-sicherer-schritt",
    "slug": "waldlaeufer-sicherer-schritt",
    "source": "srd51",
    "edition": "2014",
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
    "level": 8,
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
            "against": "magicalPlants"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Sicherer Schritt",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Ab der 8. Stufe kostet dich das Durchqueren von nichtmagischem schwierigem Gelände keine zusätzliche Bewegungsrate mehr. Du kannst dich außerdem durch nichtmagische Pflanzen bewegen, ohne von ihnen verlangsamt zu werden oder Schaden zu nehmen, falls sie Dornen, Stacheln oder ähnliche Gefahren aufweisen.\n\nDarüber hinaus bist du bei Rettungswürfen gegen Pflanzen, die magisch erschaffen oder manipuliert wurden, um die Bewegung einzuschränken − etwa durch den Zauber Verstricken − im Vorteil."
  },
  {
    "id": "2014:waldlaeufer-tarnung",
    "slug": "waldlaeufer-tarnung",
    "source": "srd51",
    "edition": "2014",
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
    "level": 10,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Tarnung",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Ab der 10. Stufe kannst du dir innerhalb von einer Minute Tarnung verschaffen. Du musst frischen Schlamm, Schmutz, Pflanzen, Ruß oder andere natürlich vorkommende Materialien zur Verfügung haben, die zu Tarnungszwecken geeignet sind.\n\nBist du auf diese Weise getarnt, kannst du dich verstecken, indem du dich gegen eine feste Oberfläche drückst (etwa einen Baum oder eine Mauer), die mindestens so hoch und breit ist wie du selbst. Du erhältst einen Bonus von +10 auf Geschicklichkeitswürfe (Heimlichkeit), solange du dort reglos stehen bleibst. Sobald du dich bewegst oder eine Aktion oder Reaktion verwendest, musst du dich erneut tarnen, um diesen Vorzug zu erhalten."
  },
  {
    "id": "2014:waldlaeufer-verschwinden",
    "slug": "waldlaeufer-verschwinden",
    "source": "srd51",
    "edition": "2014",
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
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Verschwinden",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Ab der 14. Stufe kannst du die Verstecken-Aktion als Bonusaktion in deinem Zug ausführen. Außerdem kannst du nicht länger durch nichtmagische Mittel aufgespürt werden, wenn du nicht absichtlich eine Fährte hinterlässt."
  },
  {
    "id": "2014:waldlaeufer-wildes-gespuer",
    "slug": "waldlaeufer-wildes-gespuer",
    "source": "srd51",
    "edition": "2014",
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
    "effects": [],
    "uses": null,
    "name": "Wildes Gespür",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Ab der 18. Stufe erhältst du übernatürliche Sinne, die dir im Kampf gegen Kreaturen helfen, die du nicht sehen kannst. Greifst du eine solche Kreatur an, bist du bei deinen Angriffswürfen gegen sie trotz deiner Unfähigkeit, sie zu sehen, nicht im Nachteil.\n\nDu kennst zudem den Standort jeder unsichtbaren Kreatur im Abstand von bis zu neun Metern von dir, solange sie nicht vor dir versteckt ist und du nicht blind oder taub bist."
  },
  {
    "id": "2014:waldlaeufer-feindestoeter",
    "slug": "waldlaeufer-feindestoeter",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Feindestöter",
    "kind": "classFeature",
    "origin": "Waldläufer",
    "description": "Ab der 20. Stufe wirst du zu einem beispiellosen Jäger deiner Feinde. Einmal in jedem deiner Züge kannst du deinen Weisheitsmodifikator zu einem Angriffs- oder Schadenswurf gegen einen deiner Erzfeinde addieren. Du kannst vor oder nach dem Wurf entscheiden, ob du dieses Merkmal einsetzt, musst dies jedoch tun, bevor das Ergebnis des Wurfs angewendet wird."
  },
  {
    "id": "2014:jaeger-des-jaegers-beute",
    "slug": "jaeger-des-jaegers-beute",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Des Jägers Beute",
    "kind": "subclassFeature",
    "origin": "Jäger",
    "description": "Mit Erreichen der 3. Stufe erhältst du eines der folgenden Merkmale deiner Wahl.\n\n**Hordenbrecher:** Wenn du einen Waffenangriff ausführst, kannst du einmal in jedem deiner Züge einen weiteren Angriff mit derselben Waffe auf eine andere Kreatur ausführen, die sich im Abstand von bis zu 1,5 Metern vom ersten Ziel und in deiner Waffenreichweite befindet.\n\n**Kolossschlächter:** Deine Hartnäckigkeit kann die mächtigsten Feinde zermürben. Wenn du eine Kreatur mit einem Waffenangriff triffst, die weniger als ihr Trefferpunktemaximum besitzt, erleidet sie zusätzliche 1W8 Schaden. Du kannst diesen zusätzlichen Schaden nur einmal pro Zug verursachen.\n\n**Riesentöter:** Wenn dich eine mindestens große Kreatur, die sich im Abstand von bis zu 1,5 Metern von dir befindet, mit einem Angriffswurf trifft oder verfehlt, kannst du deine Reaktion verwenden, um die Kreatur unmittelbar nach ihrem Angriff anzugreifen, falls du sie sehen kannst."
  },
  {
    "id": "2014:jaeger-defensive-taktiken",
    "slug": "jaeger-defensive-taktiken",
    "source": "srd51",
    "edition": "2014",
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
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Defensive Taktiken",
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
    "name": "Defensive Taktiken",
    "kind": "subclassFeature",
    "origin": "Jäger",
    "description": "Mit Erreichen der 7. Stufe erhältst du eines der folgenden Merkmale deiner Wahl.\n\n**Der Horde entkommen:** Gelegenheitsangriffe gegen dich sind im Nachteil.\n\n**Eiserner Wille:** Du bist bei Rettungswürfen gegen Verängstigt im Vorteil.\n\n**Verteidigung gegen Mehrfachangriffe:** Wenn dich eine Kreatur mit einem Angriff trifft, erhältst du für den Rest des Zuges einen Bonus von +4 auf deine RK gegen alle nachfolgenden Angriffe dieser Kreatur."
  },
  {
    "id": "2014:jaeger-mehrfachangriff",
    "slug": "jaeger-mehrfachangriff",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Mehrfachangriff",
    "kind": "subclassFeature",
    "origin": "Jäger",
    "description": "Mit Erreichen der 11. Stufe erhältst du eines der folgenden Merkmale deiner Wahl.\n\n**Geschosshagel:** Du kannst deine Aktion verwenden, um einen Fernkampfangriff gegen eine beliebige Anzahl von Kreaturen im Abstand von bis zu drei Metern um einen Punkt herum auszuführen, den du sehen kannst und der sich in Waffenreichweite befindet. Du musst wie üblich für jeden Angriff Geschosse verwenden und die Angriffswürfe für jedes Ziel einzeln ausführen.\n\n**Wirbelwindangriff:** Du kannst deine Aktion verwenden, um einen Nahkampfangriff gegen eine beliebige Anzahl von Kreaturen im Abstand von bis zu 1,5 Metern um dich herum auszuführen, und musst für jedes Ziel einen separaten Angriffswurf ausführen."
  },
  {
    "id": "2014:jaeger-ausserordentliche-verteidigung-des-jaegers",
    "slug": "jaeger-ausserordentliche-verteidigung-des-jaegers",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Außerordentliche Verteidigung des Jägers",
    "kind": "subclassFeature",
    "origin": "Jäger",
    "description": "Mit Erreichen der 15. Stufe erhältst du eines der folgenden Merkmale deiner Wahl.\n\n**Entrinnen:** Bist du einem Effekt wie dem Feuerodem eines roten Drachen oder dem Zauber Blitz ausgesetzt, der dir einen Geschicklichkeitsrettungswurf erlaubt, um den Schaden zu halbieren, erleidest du stattdessen bei einem Erfolg gar keinen und bei einem Misserfolg den halben Schaden.\n\n**Gegen den Strom:** Verfehlt dich eine feindlich gesinnte Kreatur mit einem Nahkampfangriff, kannst du deine Reaktion verwenden, um die Kreatur zu zwingen, denselben Angriff gegen eine andere Kreatur deiner Wahl (außer sich selbst) zu wiederholen.\n\n**Unglaubliches Ausweichen:** Trifft dich ein Angreifer, den du sehen kannst, mit einem Angriff, kannst du deine Reaktion verwenden, um den verursachten Schaden zu halbieren."
  },
  {
    "id": "2014:schurke-expertise",
    "slug": "schurke-expertise",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Expertise",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "Auf der 1. Stufe wählst du zwei deiner Fertigkeiten aus, in denen du geübt bist, oder eine Fertigkeit, in der du geübt bist, und den Umgang mit Diebeswerkzeug. Dein Übungsbonus wird bei allen Attributswürfen verdoppelt, bei denen diese Fertigkeiten zur Anwendung kommen.\n\nAuf der 6. Stufe kannst du zwei weitere geübte Fertigkeiten aussuchen, auf die du den gleichen Vorzug erhältst − auch den Umgang mit Diebeswerkzeug."
  },
  {
    "id": "2014:schurke-hinterhaeltiger-angriff",
    "slug": "schurke-hinterhaeltiger-angriff",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Hinterhältiger Angriff",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "Schon ab der 1. Stufe weißt du, wie man einen abgelenkten Gegners ausnutzt, um gezielt zuzuschlagen. Einmal pro Zug kannst du einer Kreatur, die du mit einem Angriff triffst, 1W6 zusätzlichen Schaden zufügen, falls du beim Angriffswurf im Vorteil bist. Der Angriff muss dabei mit einer Waffe mit der Eigenschaft Finesse oder einer Fernkampfwaffe ausgeführt werden.\n\nDu musst beim Angriffswurf nicht im Vorteil sein, wenn sich ein anderer Gegner des Ziels im Abstand von bis zu 1,5 Metern davon befindet, dieser Gegner nicht kampfunfähig ist und du bei dem Angriffswurf nicht im Nachteil bist.\n\nDie Höhe des zusätzlichen Schadens steigt auf bestimmten Stufen (siehe Spalte „Hinterhältiger Angriff“ der Schurkentabelle)."
  },
  {
    "id": "2014:schurke-diebessprache",
    "slug": "schurke-diebessprache",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Diebessprache",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "In deiner Ausbildung zum Schurken hast du die Diebessprache erlernt, eine geheime Mischung aus Dialekt, Kauderwelsch und Codewörtern, mit der du in scheinbar gewöhnlichen Unterhaltungen Botschaften versteckst. Diese Botschaften können nur Kreaturen verstehen, die ebenfalls die Diebessprache beherrschen. Die Übermittlung einer solchen Botschaft dauert viermal länger als in einer normalen Unterhaltung.\n\nAußerdem kennst du geheime Zeichen und Symbole, mit denen kurze, einfache Nachrichten übermittelt werden können − etwa ob ein Stadtteil gefährlich oder das Gebiet einer Diebesgilde ist, ob Beute in der Nähe ist, ob die Einwohner in der Gegend sich leicht übers Ohr hauen lassen oder Dieben auf der Flucht Unterschlupf bieten."
  },
  {
    "id": "2014:schurke-raffinierte-aktion",
    "slug": "schurke-raffinierte-aktion",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Raffinierte Aktion",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "Ab der 2. Stufe kannst du dich besonders schnell bewegen und rasch handeln. So kannst du in jedem Zug im Kampf eine Bonusaktion ausführen. Diese ist auf die Aktionen Rückzug, Spurt und Verstecken beschränkt."
  },
  {
    "id": "2014:schurke-schurkenarchetyp",
    "slug": "schurke-schurkenarchetyp",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Schurkenarchetyp",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "Auf der 3. Stufe entscheidest du dich für einen Archetypen wie den Dieb, dem du bei der Ausübung deiner Schurkenfähigkeiten nacheiferst. Dein Archetyp gewährt dir ab der 3. sowie ab der 9., 13. und 17.\n\nStufe weitere Merkmale."
  },
  {
    "id": "2014:schurke-attributswerterhoehung",
    "slug": "schurke-attributswerterhoehung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Attributswerterhöhung",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "Ab der 4., 8., 10., 12., 16. und 19. Stufe kannst du einen Attributswert deiner Wahl um 2 oder zwei Attributswerte um je 1 steigern. Wie üblich darf auf diese Weise kein Attribut über einen Wert von 20 steigen."
  },
  {
    "id": "2014:schurke-unglaubliches-ausweichen",
    "slug": "schurke-unglaubliches-ausweichen",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Unglaubliches Ausweichen",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "Trifft dich ab der 5. Stufe der Angriff einer Kreatur, die du sehen kannst, darfst du mit deiner Reaktion den verursachten Schaden halbieren."
  },
  {
    "id": "2014:schurke-entrinnen",
    "slug": "schurke-entrinnen",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Entrinnen",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "Ab der 7. Stufe kannst du dich dank deiner instinktiven Gewandtheit aus dem Wirkungsbereich bestimmter Effekte wie dem Feuerodem eines roten Drachen oder dem Zauber Eissturm entfernen. Bist du einem Effekt ausgesetzt, der dir einen Geschicklichkeitsrettungswurf erlaubt, um den Schaden zu halbieren, erleidest du stattdessen bei einem Erfolg gar keinen und bei einem Misserfolg den halben Schaden."
  },
  {
    "id": "2014:schurke-verlaessliches-talent",
    "slug": "schurke-verlaessliches-talent",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Verlässliches Talent",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "Ab der 11. Stufe beherrschst du deine ausgewählten Fertigkeiten schon nahezu perfekt. Wenn du einen Attributswurf ausführst, zu dem du deinen Übungsbonus addieren darfst, behandelst du ein Ergebnis eines W20-Wurfs von 9 oder niedriger als 10."
  },
  {
    "id": "2014:schurke-blindgespuer",
    "slug": "schurke-blindgespuer",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Blindgespür",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "Ab der 14. Stufe kennst du den Standort jeder versteckten oder unsichtbaren Kreatur im Umkreis von drei Metern um dich, solange du nicht taub bist."
  },
  {
    "id": "2014:schurke-entschluepfender-geist",
    "slug": "schurke-entschluepfender-geist",
    "source": "srd51",
    "edition": "2014",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [
          "wisdom"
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
    "name": "Entschlüpfender Geist",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "Ab der 15. Stufe hast du eine große mentale Stärke entwickelt. Du bist in Weisheitsrettungswürfen geübt."
  },
  {
    "id": "2014:schurke-schwer-zu-fassen",
    "slug": "schurke-schwer-zu-fassen",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Schwer zu fassen",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "Ab der 18. Stufe kannst du derart gut ausweichen, dass Angreifer kaum noch die Oberhand gegen dich gewinnen. Solange du nicht kampfunfähig bist, sind Angriffswürfe gegen dich nie im Vorteil."
  },
  {
    "id": "2014:schurke-glueckstreffer",
    "slug": "schurke-glueckstreffer",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Glückstreffer",
    "kind": "classFeature",
    "origin": "Schurke",
    "description": "Ab der 20. Stufe hast du ein unglaubliches Talent dafür, immer den nötigen Erfolg zu haben. Verfehlt dein Angriff ein Ziel innerhalb der Reichweite, kannst du den misslungenen Wurf in einen Treffer verwandeln. Alternativ kannst du bei einem gescheiterten Attributswurf den W20-Wurf als 20 behandeln.\n\nDu kannst dieses Merkmal erst nach einer kurzen oder langen Rast erneut verwenden."
  },
  {
    "id": "2014:dieb-flinke-finger",
    "slug": "dieb-flinke-finger",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Flinke Finger",
    "kind": "subclassFeature",
    "origin": "Dieb",
    "description": "Ab der 3. Stufe kannst du mit deiner Raffinierten Aktion einen Geschicklichkeitswurf (Fingerfertigkeit) ausführen, mit deinen Diebeswerkzeugen Falle entschärfen oder Schlösser knacken oder die Aktion Gegenstand benutzen verwenden."
  },
  {
    "id": "2014:dieb-kletteraffe",
    "slug": "dieb-kletteraffe",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Kletteraffe",
    "kind": "subclassFeature",
    "origin": "Dieb",
    "description": "Wenn du diesen Archetyp auf der 3. Stufe wählst, kannst du schneller als normal klettern. Klettern kostet dich dann keine zusätzliche Bewegungsrate mehr.\n\nAußerdem kannst du aus dem Lauf pro Punkt deines Geschicklichkeitsmodifikators 30 Zentimeter weiter springen als gewöhnlich."
  },
  {
    "id": "2014:dieb-ausserordentliches-schleichen",
    "slug": "dieb-ausserordentliches-schleichen",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Außerordentliches Schleichen",
    "kind": "subclassFeature",
    "origin": "Dieb",
    "description": "Ab der 9. Stufe bist du bei Geschicklichkeitswürfen (Heimlichkeit) im Vorteil, wenn du dich in diesem Zug nicht weiter als die halbe Bewegungsrate bewegst."
  },
  {
    "id": "2014:dieb-magischen-gegenstand-benutzen",
    "slug": "dieb-magischen-gegenstand-benutzen",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Magischen Gegenstand benutzen",
    "kind": "subclassFeature",
    "origin": "Dieb",
    "description": "Ab der 13. Stufe hast du genug über das Wesen der Magie gelernt, um beim Gebrauch magischer Gegenstände zu improvisieren, selbst wenn sie gar nicht für dich gedacht sind. Du kannst bei der Verwendung eines magischen Gegenstands alle Voraussetzungen hinsichtlich Klasse, Volk und Stufe ignorieren."
  },
  {
    "id": "2014:dieb-die-reflexe-des-diebes",
    "slug": "dieb-die-reflexe-des-diebes",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Die Reflexe des Diebes",
    "kind": "subclassFeature",
    "origin": "Dieb",
    "description": "Ab der 17. Stufe bist du geschickt im Legen von Hinterhalten und dem Entrinnen von Gefahren.\n\nIn der ersten Runde jedes Kampfes darfst du zwei Züge ausführen. Du machst deinen ersten Zug bei deiner normalen Initiative und den zweiten Zug bei deiner Initiative minus 10. Du kannst dieses Merkmal nur verwenden, wenn du nicht überrascht bist."
  },
  {
    "id": "2014:zauberer-zauberwirken",
    "slug": "zauberer-zauberwirken",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zauberwirken",
    "kind": "classFeature",
    "origin": "Zauberer",
    "description": "Ein Ereignis in deiner Vergangenheit oder im Leben deiner Vorfahren hat dich gezeichnet und mit arkaner Zauberkraft erfüllt. Diese Quelle der Magie, welchen Ursprungs sie auch sein mag, speist deine Zauber.\n\n**Zaubertricks**\n\nAuf der 1. Stufe beherrschst du vier Zaubertricks deiner Wahl aus der Zaubererzauberliste. Weitere Zaubererzaubertricks deiner Wahl erlernst du auf höheren Stufen (siehe Spalte „Bekannte Zaubertricks“ in der Zauberertabelle).\n\n**Zauberplätze**\n\nIn der Zauberertabelle siehst du, wie viele Zauberplätze dir für Zauber des 1. Grades und höherer Grade zur Verfügung stehen. Um einen dieser Zauber zu wirken, musst du einen Platz des gleichen oder höheren Grades verbrauchen.\n\nVerbrauchte Zauberplätze werden nach einer langen Rast wiederhergestellt.\n\nWenn du zum Beispiel als Zauber des 1. Grades Brennende Hände kennst und über einen Zauberplatz des 1. Grades und einen des 2. Grades verfügst, kannst du jeden der beiden Plätze nutzen, um den Zauber Brennende Hände zu wirken.\n\n**Bekannte Zauber des 1. Grades und höher**\n\nDu beherrschst zwei Zauber des 1. Grades deiner Wahl aus der Zaubererzauberliste.\n\nDie Spalte „Bekannte Zauber“ in der Zauberertabelle gibt an, wann du weitere Zauber lernen kannst.\n\nDer Grad dieser Zauber muss dem der verfügbaren Zauberplätze entsprechen. Erreichst du in dieser Klasse beispielsweise die 3. Stufe, kannst du einen neuen Zauber des 1. oder 2. Grades erlernen.\n\nWenn du mit dieser Klasse eine Stufe aufsteigst, kannst du zudem einen der bekannten Zaubererzauber durch einen anderen aus der Liste ersetzen, dessen Grad einem deiner verfügbaren Zauberplätze entsprechen muss.\n\n**Attribut zum Zauberwirken**\n\nDein Attribut zum Wirken deiner Zauber ist Charisma, da die Macht deiner Magie auf deiner Fähigkeit beruht, deinen Willen in die Welt zu projizieren. Wenn sich ein Zaubererzauber auf das zum Wirken nötige Attribut bezieht, verwendest du deinen Charismawert. Außerdem verwendest du deinen Charismamodifikator beim Festlegen des Rettungswurf-SG für gewirkte Zaubererzauber und bei Angriffswürfen damit.\n\nZauberrettungswurf-SG = 8 + dein Übungsbonus +\n\ndein Charismamodifikator\n\nAngriffszauber-Modifikator = dein Übungsbonus +\n\ndein Charismamodifikator\n\n**Zauberfokus**\n\nDu kannst einen arkanen Fokus als Zauberfokus für deine Zaubererzauber verwenden."
  },
  {
    "id": "2014:zauberer-ursprung-der-zauberei",
    "slug": "zauberer-ursprung-der-zauberei",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Ursprung der Zauberei",
    "kind": "classFeature",
    "origin": "Zauberer",
    "description": "Wähle einen Ursprung deiner angeborenen magischen Kraft, etwa die drakonische Blutlinie.\n\nDeine Wahl gewährt dir ab der 1. sowie ab der 6., 14. und 18. Stufe weitere Merkmale."
  },
  {
    "id": "2014:zauberer-quelle-der-magie",
    "slug": "zauberer-quelle-der-magie",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Quelle der Magie",
    "kind": "classFeature",
    "origin": "Zauberer",
    "description": "Ab der 2. Stufe kannst du die Quelle der Magie in deinem Inneren anzapfen. Diese Quelle wird durch Zaubereipunkte repräsentiert, die eine Vielzahl magischer Effekte ermöglichen.\n\n**Zaubereipunkte**\n\nDu besitzt zwei Zaubereipunkte und erhältst weitere auf höheren Stufen, wie in der „Zaubereipunkte“-Spalte der Zauberertabelle angegeben. Du kannst nie mehr Zaubereipunkte besitzen, als für deine Stufe in der Tabelle angegeben ist. Verbrauchte Zaubereipunkte stehen dir nach einer langen Rast wieder zur Verfügung.\n\n**Flexibles Zauberwirken**\n\nDu kannst deine Zaubereipunkte verwenden, um zusätzliche Zauberplätze zu erhalten, oder Zauberplätze für zusätzliche Zaubereipunkte aufgeben. Auf höheren Stufen lernst du weitere Methoden, deine Zaubereipunkte einzusetzen.\n\n**Zauberplätze erschaffen:** Du kannst in deinem Zug als Bonusaktion unverbrauchte Zaubereipunkte in einen Zauberplatz umwandeln. In der Tabelle „Zauberplätze erschaffen“ sind die Punktekosten auf den jeweiligen Stufen angegeben. Du kannst maximal einen Zauberplatz des 5. Grades erschaffen.\n\nAlle mit diesem Merkmal erschaffenen Zauberplätze verschwinden nach einer langen Rast.\n\n**Zauberplätze erschaffen**\n\n| Zauberplatzstufe | Zaubereipunktkosten |\n| --- | --- |\n| 1. | 2 |\n| 2. | 3 |\n| 3. | 5 |\n| 4. | 6 |\n| 5. | 7 |\n\n**Einen Zauberplatz in Zaubereipunkte umwandeln:** Du kannst in deinem Zug als Bonusaktion einen Zauberplatz verbrauchen, um Zaubereipunkte in Höhe des Grades zu erhalten."
  },
  {
    "id": "2014:zauberer-metamagie",
    "slug": "zauberer-metamagie",
    "source": "srd51",
    "edition": "2014",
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
            3,
            2
          ],
          [
            10,
            3
          ],
          [
            17,
            4
          ]
        ]
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "name": "Metamagie",
    "kind": "classFeature",
    "origin": "Zauberer",
    "description": "Mit Erreichen der 3. Stufe erlangst du die Fähigkeit, deine Zauber an deine Bedürfnisse anzupassen. Du erhältst zwei der folgenden Metamagie-Optionen deiner Wahl. Jeweils eine weitere erhältst du auf der 10. und 17. Stufe.\n\nDu kannst nur eine Metamagie-Option auf einen gewirkten Zauber anwenden, sofern in der Beschreibung nichts anderes angegeben ist.\n\n- Bedachter Zauber\n- Beschleunigter Zauber\n- Gespiegelter Zauber\n- Konzentrierter Zauber\n- Mächtiger Zauber\n- Subtiler Zauber\n- Verlängerter Zauber\n- Weitreichender Zauber"
  },
  {
    "id": "2014:metamagie-bedachter-zauber",
    "slug": "metamagie-bedachter-zauber",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Bedachter Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Wenn du einen Zauber wirkst, der andere Kreaturen zu einem Rettungswurf zwingt, kannst du einige dieser Kreaturen vor der vollen Stärke des Zaubers schützen. Verbrauche einen Zaubereipunkt und wähle maximal so viele betroffene Kreaturen, wie es deinem Charismamodifikator entspricht (mindestens eine Kreatur). Eine ausgewählte Kreatur besteht den Rettungswurf gegen diesen Zauber automatisch."
  },
  {
    "id": "2014:metamagie-beschleunigter-zauber",
    "slug": "metamagie-beschleunigter-zauber",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Beschleunigter Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Wirkst du einen Zauber mit einem Zeitaufwand von einer Aktion, kannst du zwei Zaubereipunkte verbrauchen, um den Zeitaufwand auf eine Bonusaktion zu verändern."
  },
  {
    "id": "2014:metamagie-gespiegelter-zauber",
    "slug": "metamagie-gespiegelter-zauber",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Gespiegelter Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Wenn du einen Zauber wirkst, der nur eine Kreatur und nicht die Reichweite „Selbst“ zum Ziel hat, kannst du eine Anzahl von Zaubereipunkten in Höhe des Zaubergrades verbrauchen, um eine zweite Kreatur in Reichweite mit demselben Zauber anzugreifen (einen Zaubereipunkt, wenn es sich um einen Zaubertrick handelt).\n\nUm den Zauber mit dieser Option wirken zu können, darf er auf dem aktuellen Grad nicht mehr als eine Kreatur zum Ziel haben. Magisches Geschoss und Sengender Strahl sind zum Beispiel nicht geeignet, Kältestrahl jedoch schon."
  },
  {
    "id": "2014:metamagie-konzentrierter-zauber",
    "slug": "metamagie-konzentrierter-zauber",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Konzentrierter Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Wenn du einen Zauber wirkst, der eine Kreatur zu einem Rettungswurf zwingt, um seinen Effekten zu widerstehen, kannst du drei Zaubereipunkte verbrauchen, damit ein Ziel beim ersten Rettungswurf gegen den Zauber im Nachteil ist."
  },
  {
    "id": "2014:metamagie-maechtiger-zauber",
    "slug": "metamagie-maechtiger-zauber",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Mächtiger Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Wenn du den Schaden eines Zaubers auswürfelst, kannst du einen Zaubereipunkt verbrauchen, um maximal so viele Schadenswürfel neu zu würfeln, wie es deinem Charismamodifikator entspricht (mindestens einen). Du musst das neue Ergebnis verwenden.\n\nDu kannst den mächtigen Zauber sogar dann einsetzen, wenn du beim Wirken des Zaubers eine andere Metamagie-Option verwendet hast."
  },
  {
    "id": "2014:metamagie-subtiler-zauber",
    "slug": "metamagie-subtiler-zauber",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Subtiler Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Beim Wirken eines Zaubers kannst du einen Zaubereipunkt verbrauchen, um ihn ohne Gesten- oder verbale Komponenten zu wirken."
  },
  {
    "id": "2014:metamagie-verlaengerter-zauber",
    "slug": "metamagie-verlaengerter-zauber",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Verlängerter Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Wenn du einen Zauber mit einer Wirkungsdauer von mindestens einer Minute wirkst, kannst du einen Zaubereipunkt verbrauchen, um die Dauer des Zaubers bis zu einem Maximum von 24 Stunden zu verdoppeln."
  },
  {
    "id": "2014:metamagie-weitreichender-zauber",
    "slug": "metamagie-weitreichender-zauber",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Weitreichender Zauber",
    "kind": "classFeature",
    "origin": "Metamagie",
    "description": "Wenn du einen Zauber mit einer Reichweite von mindestens 1,5 Metern wirkst, kannst du einen Zaubereipunkt verbrauchen, um die Reichweite des Zaubers zu verdoppeln.\n\nWirkst du einen Zauber mit Berührungsreichweite, kannst du einen Zaubereipunkt verbrauchen, um die Reichweite auf neun Meter zu erhöhen."
  },
  {
    "id": "2014:zauberer-attributswerterhoehung",
    "slug": "zauberer-attributswerterhoehung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Attributswerterhöhung",
    "kind": "classFeature",
    "origin": "Zauberer",
    "description": "Auf der 4., 8., 12., 16. und 19. Stufe kannst du einen Attributswert deiner Wahl um 2 oder zwei Attributswerte um je 1 steigern. Wie üblich darf auf diese Weise kein Attribut über einen Wert von 20 steigen."
  },
  {
    "id": "2014:zauberer-zaubereiauffrischung",
    "slug": "zauberer-zaubereiauffrischung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zaubereiauffrischung",
    "kind": "classFeature",
    "origin": "Zauberer",
    "description": "Auf der 20. Stufe erhältst du nach jeder kurzen Rast 4 verbrauchte Zaubereipunkte zurück."
  },
  {
    "id": "2014:drakonische-blutlinie-drachenvorfahren",
    "slug": "drakonische-blutlinie-drachenvorfahren",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Drachenvorfahren",
    "kind": "subclassFeature",
    "origin": "Drakonische Blutlinie",
    "description": "Auf der 1. Stufe wählst du die Art deines drakonischen Vorfahren aus. Der mit jedem Drachen verbundene Schadensart kommt bei Merkmalen zum Tragen, die du später erlernst.\n\n**Drakonische Abstammung**\n\n| Drache | Schadensart |\n| --- | --- |\n| Blau | Blitz |\n| Bronze | Blitz |\n| Gold | Feuer |\n| Grün | Gift |\n| Kupfer Messing Feuer | Säure |\n| Rot Schwarz Säure | Feuer |\n| Silber | Kälte |\n| Weiß | Kälte |\n\nDu kannst Drakonisch sprechen, lesen und schreiben. Außerdem wird dein Übungsbonus verdoppelt, wenn du bei der Interaktion mit Drachen einen Charismawurf machen musst und dieser auf den Wurf angewendet werden kann."
  },
  {
    "id": "2014:drakonische-blutlinie-drakonische-widerstandskraft",
    "slug": "drakonische-blutlinie-drakonische-widerstandskraft",
    "source": "srd51",
    "edition": "2014",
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
            "base": 13,
            "abilities": [
              "dexterity"
            ]
          }
        },
        "when": "noArmor",
        "per": null
      }
    ],
    "uses": null,
    "name": "Drakonische Widerstandskraft",
    "kind": "subclassFeature",
    "origin": "Drakonische Blutlinie",
    "description": "Die durch deinen Körper fließende Magie lässt körperliche Merkmale deiner drakonischen Vorfahren hervortreten. Dein Trefferpunktemaximum steigt auf der 1. Stufe um 1 und bei jedem Stufenaufstieg in dieser Klasse um 1 weiteren Punkt.\n\nDarüber hinaus sind Teile deiner Haut mit einer dünnen Schicht drachenartiger Schuppen bedeckt. Wenn du keine Rüstung trägst, beträgt deine RK 13 + dein Geschicklichkeitsmodifikator."
  },
  {
    "id": "2014:drakonische-blutlinie-elementare-affinitaet",
    "slug": "drakonische-blutlinie-elementare-affinitaet",
    "source": "srd51",
    "edition": "2014",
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
        "pool": "sorcerer.sorceryPoints",
        "amount": 1
      }
    },
    "abilityIncrease": [],
    "characterClass": "sorcerer",
    "species": null,
    "level": 6,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Elementare Affinität",
    "kind": "subclassFeature",
    "origin": "Drakonische Blutlinie",
    "description": "Ab der 6. Stufe kannst du deinen Charismamodifikator zu einem Schadenswurf dieses Zaubers hinzuaddieren, wenn du einen Zauber wirkst, der Schaden der mit deiner drakonischen Abstammung verbundenen Art verursacht. Zudem kannst du 1 Zaubereipunkt verbrauchen, um eine Stunde lang gegen diese Schadensart resistent zu sein."
  },
  {
    "id": "2014:drakonische-blutlinie-drachenfluegel",
    "slug": "drakonische-blutlinie-drachenfluegel",
    "source": "srd51",
    "edition": "2014",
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
    "characterClass": "sorcerer",
    "species": null,
    "level": 14,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Drachenflügel",
    "kind": "subclassFeature",
    "origin": "Drakonische Blutlinie",
    "description": "Auf der 14. Stufe erlangst du die Fähigkeit, dir als Bonusaktion in deinem Zug Drachenflügel wachsen zu lassen, die dir eine Flugbewegungsrate entsprechend deiner aktuellen Bewegungsrate ermöglichen.\n\nDie Flügel bleiben bestehen, bis du sie als Bonusaktion in deinem Zug wieder verschwinden lässt.\n\nDu kannst dir keine Flügel wachsen lassen, wenn du eine Rüstung trägst, die nicht speziell dafür angefertigt wurde. Kleidung, die nicht auf die Flügel angepasst wurde, wird zerstört."
  },
  {
    "id": "2014:drakonische-blutlinie-drakonische-praesenz",
    "slug": "drakonische-blutlinie-drakonische-praesenz",
    "source": "srd51",
    "edition": "2014",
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
      },
      "cost": {
        "pool": "sorcerer.sorceryPoints",
        "amount": 5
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
    "name": "Drakonische Präsenz",
    "kind": "subclassFeature",
    "origin": "Drakonische Blutlinie",
    "description": "Ab der 18. Stufe kannst du die grässliche Präsenz deines Drachenvorfahren kanalisieren, um alle um dich herum zu beeindrucken oder zu verängstigen. Als Aktion kannst du fünf Zaubereipunkte verbrauchen, um diese Kraft zu nutzen und in einem Umkreis von 18 Metern um dich eine Aura der Ehrfurcht oder Furcht (deine Wahl) zu erschaffen. Eine Minute lang oder bis du deine Konzentration verlierst (als würdest du dich auf einen Zauber konzentrieren) muss jede feindlich gesinnte Kreatur, die ihren Zug in dieser Aura beginnt, einen Weisheitsrettungswurf bestehen oder sie ist bezaubert (falls du Ehrfurcht gewählt hast) oder verängstigt (bei Furcht), bis die Aura endet. Bei einem erfolgreichen Rettungswurf ist die Kreatur 24 Stunden lang gegen deine Aura immun."
  },
  {
    "id": "2014:hexenmeister-ausserweltlicher-schutzherr",
    "slug": "hexenmeister-ausserweltlicher-schutzherr",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Außerweltlicher Schutzherr",
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "description": "Auf der 1. Stufe hast du einen Pakt mit einem außerweltlichen Wesen deiner Wahl geschlossen: einer Erzfee, einem Unhold (am Ende dieser Klassenbeschreibung näher erläutert) oder einem Großen Alten. Deine Wahl gewährt dir auf der 1. sowie auf der 6., 10. und 14. Stufe weitere Merkmale."
  },
  {
    "id": "2014:hexenmeister-paktmagie",
    "slug": "hexenmeister-paktmagie",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Paktmagie",
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "description": "Deine arkane Forschung und die dir von deinem Schutzherrn verliehene Magie gewähren dir die Fähigkeit, Zauber zu wirken.\n\n**Zaubertricks**\n\nDu beherrschst zwei Zaubertricks deiner Wahl aus der Hexenmeisterzauberliste. Weitere Hexenmeisterzaubertricks deiner Wahl erlernst du auf höheren Stufen (siehe Spalte „Bekannte Zaubertricks“ in der Hexenmeistertabelle).\n\n**Zauberplätze**\n\nIn der Hexenmeistertabelle siehst du, wie viele Zauberplätze dir zur Verfügung stehen. Dort siehst du auch den Grad dieser Zauberplätze, wobei alle deine Zauberplätze denselben Grad haben. Um einen der Hexenmeisterzauber des 1. Grades oder höher zu wirken, musst du einen Zauberplatz verbrauchen. Verbrauchte Zauberplätze werden nach einer kurzen oder langen Rast wiederhergestellt.\n\nAls Hexenmeister der 5. Stufe hast du beispielsweise zwei Zauberplätze des 3. Grades. Um als Zauber des 1. Grades Donnerwoge zu wirken, musst du einen dieser Zauberplätze verbrauchen, und du wirkst ihn im 3. Grad.\n\n**Bekannte Zauber des 1. Grades und höher**\n\nAuf der 1. Stufe beherrschst du zwei Zauber des 1. Grades deiner Wahl aus der Hexenmeisterzauberliste.\n\nDie Spalte „Bekannte Zauber“ in der Hexenmeistertabelle gibt an, wann du weitere Zauber des 1.\n\nGrades oder höherer Grade lernen kannst. Der Grad des ausgewählten Zaubers darf dabei den in der Tabelle angegebenen Grad für deine Stufe nicht übersteigen. Erreichst du beispielsweise die 6. Stufe, lernst du einen neuen Hexenmeisterzauber des 1., 2. oder 3. Grades.\n\nWenn du mit dieser Klasse eine Stufe aufsteigst, kannst du zudem einen der bekannten Hexenmeisterzauber durch einen anderen aus der Liste ersetzen, dessen Grad einem deiner verfügbaren Zauberplätze entsprechen muss.\n\n**Attribut zum Zauberwirken**\n\nDein Attribut zum Zauberwirken ist Charisma, und wann immer die Beschreibung eines Zaubers den Begriff „Attribut zum Zauberwirken“ enthält, verwendest du deinen Charismawert. Außerdem verwendest du deinen Charismamodifikator beim Festlegen des Rettungswurf-SG für gewirkte Hexenmeisterzauber und bei Angriffswürfen damit.\n\nZauberrettungswurf-SG = 8 + dein Übungsbonus +\n\ndein Charismamodifikator\n\nAngriffszauber-Modifikator = dein Übungsbonus +\n\ndein Charismamodifikator\n\n**Zauberfokus**\n\nDu kannst einen arkanen Fokus als Zauberfokus für deine Hexenmeisterzauber verwenden."
  },
  {
    "id": "2014:hexenmeister-schauerliche-anrufungen",
    "slug": "hexenmeister-schauerliche-anrufungen",
    "source": "srd51",
    "edition": "2014",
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
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Schauerliche Anrufung",
        "names": null
      },
      "count": {
        "kind": "column",
        "column": "Bekannte Anrufungen"
      },
      "swappable": true
    },
    "effects": [],
    "uses": null,
    "name": "Schauerliche Anrufungen",
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "description": "Bei deinem Studium des okkulten Wissens bist du auf schauerliche Anrufungen gestoßen, Fragmente verbotener Kenntnisse, die dir dauerhafte magische Fähigkeiten verleihen.\n\nAuf der 2. Stufe erhältst du zwei schauerliche Anrufungen deiner Wahl. Weitere Informationen zu den Anrufungen findest du am Ende der Klassenbeschreibung. Weitere Anrufungen deiner Wahl erlernst du auf höheren Stufen (siehe Spalte „Bekannte Anrufungen“ in der Hexenmeistertabelle).\n\nWenn du mit dieser Klasse eine Stufe aufsteigst, kannst du zudem eine der bekannten Anrufungen durch eine anderen aus der Liste ersetzen, die du auf dieser Stufe lernen kannst."
  },
  {
    "id": "2014:hexenmeister-segen-des-pakts",
    "slug": "hexenmeister-segen-des-pakts",
    "source": "srd51",
    "edition": "2014",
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
    "choice": {
      "source": {
        "kind": "options",
        "origin": "Segen des Pakts",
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
    "name": "Segen des Pakts",
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "description": "Auf der 3. Stufe erhältst du von deinem außerweltlichen Schutzherrn ein Geschenk für deine treuen Dienste. Er gewährt dir eines der folgenden Merkmale deiner Wahl:\n\n- Pakt der Kette\n- Pakt der Klinge\n- Pakt des Buches"
  },
  {
    "id": "2014:segen-des-pakts-pakt-der-kette",
    "slug": "segen-des-pakts-pakt-der-kette",
    "source": "srd51",
    "edition": "2014",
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
    "level": 3,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Pakt der Kette",
    "kind": "classFeature",
    "origin": "Segen des Pakts",
    "description": "Du lernst den Zauber Vertrauten finden und kannst ihn als Ritual wirken. Er zählt nicht zur Anzahl der dir bekannten Zauber.\n\nWenn du den Zauber wirkst, kannst du für deinen Vertrauten eine der normalen oder eine der folgenden besonderen Formen wählen: Feengeist, Pseudodrache, Teufelchen oder Quasit.\n\nWenn du außerdem in deinem Zug die Angreifen-Aktion ausführst, kannst du auf einen deiner Angriffe verzichten und stattdessen deinen Vertrauten mit seiner Reaktion einen eigenen Angriff ausführen lassen."
  },
  {
    "id": "2014:segen-des-pakts-pakt-der-klinge",
    "slug": "segen-des-pakts-pakt-der-klinge",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Pakt der Klinge",
    "kind": "classFeature",
    "origin": "Segen des Pakts",
    "description": "Du kannst eine Aktion verwenden, um eine Paktwaffe in deiner leeren Hand erscheinen zu lassen. Die Form dieser Nahkampfwaffe kannst du jedes Mal frei bestimmen. Du bist im Umgang mit der Waffe geübt, solange du sie führst. Diese Waffe zählt als magisch, wenn es um das Überwinden von Resistenzen und Immunitäten gegen nichtmagische Angriffe und nichtmagischen Schaden geht.\n\nDeine Paktwaffe verschwindet, wenn sie mindestens eine Minute lang mehr als 1,5 Meter von dir entfernt ist. Sie verschwindet ebenso, wenn du dieses Merkmal erneut verwendest, wenn du die Waffe auflöst (keine Aktion erforderlich) oder wenn du stirbst.\n\nDu kannst eine gehaltene magische Waffe in deine Paktwaffe verwandeln, indem du ein spezielles Ritual durchführst. Dieses Ritual dauert eine Stunde und kann während einer kurzen Rast durchgeführt werden. Danach kannst du die Waffe in einem extradimensionalen Raum verschwinden und bei jedem Erschaffen deiner Paktwaffe wieder erscheinen lassen. Ein Artefakt oder eine intelligente Waffe kann nicht auf diese Weise beeinflusst werden.\n\nDie Waffe ist nicht länger deine Paktwaffe, wenn du stirbst, wenn du das einstündige Ritual mit einer anderen Waffe durchführst oder wenn du ein einstündiges Ritual durchführst, um die Bindung aufzuheben. Die Waffe erscheint vor deinen Füßen, wenn sie sich bei Unterbrechung der Bindung im extradimensionalen Raum befindet."
  },
  {
    "id": "2014:segen-des-pakts-pakt-des-buches",
    "slug": "segen-des-pakts-pakt-des-buches",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Pakt des Buches",
    "kind": "classFeature",
    "origin": "Segen des Pakts",
    "description": "Dein Schutzherr überlässt dir ein Grimoire: das Buch der Schatten. Wenn du dieses Merkmal erhältst, wählst du drei Zaubertricks aus beliebigen Zauberlisten aus (sie müssen nicht aus derselben Liste stammen). Solange du das Buch bei dir trägst, kannst du diese Zaubertricks beliebig oft wirken. Sie zählen nicht zur Anzahl der dir bekannten Zaubertricks. Auch wenn sie nicht auf deiner Hexenmeisterzauberliste stehen, gelten sie für dich doch als Hexenmeisterzauber.\n\nFalls du das Buch der Schatten verlierst, kannst du eine einstündige Zeremonie abhalten, um deinen Schutzherrn um Ersatz zu bitten. Diese Zeremonie kann während einer kurzen oder langen Rast durchgeführt werden und zerstört das vorherige Buch. Das Buch zerfällt zu Asche, wenn du stirbst."
  },
  {
    "id": "2014:hexenmeister-attributswerterhoehung",
    "slug": "hexenmeister-attributswerterhoehung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Attributswerterhöhung",
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "description": "Auf der 4., 8., 12., 16. und 19. Stufe kannst du einen Attributswert deiner Wahl um 2 oder zwei Attributswerte um je 1 steigern. Wie üblich darf auf diese Weise kein Attribut über einen Wert von 20 steigen."
  },
  {
    "id": "2014:hexenmeister-mystisches-arkanum",
    "slug": "hexenmeister-mystisches-arkanum",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Mystisches Arkanum",
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "description": "Auf der 11. Stufe vertraut dir dein Schutzherr ein magisches Geheimnis an, das Arkanum genannt wird. Wähle einen Zauber des 6. Grades aus der Hexenmeisterzauberliste als dieses Arkanum.\n\nDu kannst diesen Zauber wirken, ohne einen Zauberplatz zu verbrauchen. Du kannst dies erst nach einer kurzen oder langen Rast erneut tun.\n\nAuf höheren Stufen erhältst du weitere Hexenmeisterzauber deiner Wahl, die auf diese Weise gewirkt werden können: einen Zauber des 7. Grades auf der 13. Stufe, einen Zauber des 8. Grades auf der 15. Stufe und einen Zauber des 9. Grades auf der 17. Stufe. Verbrauchte Anwendungen stehen dir nach einer langen Rast wieder zur Verfügung."
  },
  {
    "id": "2014:hexenmeister-mystischer-meister",
    "slug": "hexenmeister-mystischer-meister",
    "source": "srd51",
    "edition": "2014",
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
    "uses": {
      "count": {
        "kind": "fixed",
        "count": 1
      },
      "recharge": "longRest"
    },
    "name": "Mystischer Meister",
    "kind": "classFeature",
    "origin": "Hexenmeister",
    "description": "Ab der 20. Stufe bist du dank deines Schutzherrn in der Lage, von deinen inneren Reserven an mystischer Energie zu zehren und so verbrauchte Zauberplätze zurückzuerhalten. Du kannst deinen Schutzherrn eine Minute lang anflehen, um alle verbrauchten Zauberplätze des Merkmals Paktmagie zurückzuerhalten. Hast du mit diesem Merkmal Zauberplätze zurückerhalten, steht es dir erst nach einer langen Rast erneut zur Verfügung."
  },
  {
    "id": "2014:der-unhold-erweiterte-zauberliste",
    "slug": "der-unhold-erweiterte-zauberliste",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Erweiterte Zauberliste",
    "kind": "subclassFeature",
    "origin": "Der Unhold",
    "description": "Der Unhold gewährt dir die Wahl aus einer erweiterten Zauberliste, wenn du einen neuen Hexenmeisterzauber lernst. Die Zauberliste des Hexenmeisters wurde um folgende Zauber erweitert:\n\n**Erweiterte Zauberliste des Unholds**\n\n| Zaubergrad | Zauber |\n| --- | --- |\n| 1. | Befehl, Brennende Hände |\n| 2. | Blindheit/Taubheit, Sengender Strahl |\n| 3. | Feuerball, Stinkende Wolke |\n| 4. | Feuerschild, Feuerwand |\n| 5. | Flammenschlag, Weihen |"
  },
  {
    "id": "2014:der-unhold-segen-des-dunklen-meisters",
    "slug": "der-unhold-segen-des-dunklen-meisters",
    "source": "srd51",
    "edition": "2014",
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
    "level": 1,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Segen des Dunklen Meisters",
    "kind": "subclassFeature",
    "origin": "Der Unhold",
    "description": "Wenn du ab der 1. Stufe eine feindlich gesinnte Kreatur auf 0 Trefferpunkte reduzierst, erhältst du temporäre Trefferpunkte in Höhe deines Charismamodifikators + deine Hexenmeisterstufe (mindestens 1)."
  },
  {
    "id": "2014:der-unhold-schicksal-des-dunklen-meisters",
    "slug": "der-unhold-schicksal-des-dunklen-meisters",
    "source": "srd51",
    "edition": "2014",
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
        "kind": "fixed",
        "count": 1
      },
      "recharge": "shortRest"
    },
    "name": "Schicksal des Dunklen Meisters",
    "kind": "subclassFeature",
    "origin": "Der Unhold",
    "description": "Ab der 6. Stufe kannst du deinen Schutzherrn bitten, das Schicksal zu deinen Gunsten zu ändern. Wenn du einen Attributs- oder Rettungswurf ausführst, kannst du dieses Merkmal verwenden, um dem Wurf einen W10 hinzuzufügen. Du kannst dies tun, nachdem der Wurf ausgeführt wurde, aber bevor die Effekte des Wurfs angewendet werden.\n\nDu kannst dieses Merkmal erst nach einer kurzen oder langen Rast erneut verwenden."
  },
  {
    "id": "2014:der-unhold-widerstandskraft-des-unholds",
    "slug": "der-unhold-widerstandskraft-des-unholds",
    "source": "srd51",
    "edition": "2014",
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
              "name": "Energie",
              "changes": [
                {
                  "kind": "damageDefense",
                  "defense": "resistance",
                  "damageType": "force"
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
    "name": "Widerstandskraft des Unholds",
    "kind": "subclassFeature",
    "origin": "Der Unhold",
    "description": "Ab der 10. Stufe kannst du nach einer kurzen oder langen Rast eine Schadensart festlegen. Du bist gegen diese Schadensart resistent, bis du mit diesem Merkmal eine andere auswählst. Schaden durch magische oder Silberwaffen ignoriert diese Resistenz."
  },
  {
    "id": "2014:der-unhold-schlund-des-wahnsinns",
    "slug": "der-unhold-schlund-des-wahnsinns",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Schlund des Wahnsinns",
    "kind": "subclassFeature",
    "origin": "Der Unhold",
    "description": "Ab der 14. Stufe kannst du dieses Merkmal nutzen, wenn du eine Kreatur mit einem Angriff triffst, um das Ziel sofort auf die Unteren Ebenen zu befördern. Die Kreatur verschwindet und wird durch eine albtraumhafte Landschaft geschleudert.\n\nAm Ende deines nächsten Zugs erscheint sie wieder an der Stelle, an der sie sich zuvor befand, oder an der nächstgelegenen freien Stelle. Ist das Ziel kein Unhold, erleidet es durch die verstörende Erfahrung 10W10 psychischen Schaden.\n\nDu kannst dieses Merkmal erst nach einer langen Rast erneut verwenden.\n\nDein Segen des Pakts\n\nJeder Segen des Pakts gewährt dir eine besondere Kreatur oder einen Gegenstand entsprechend der Natur deines\n\nSchutzherrn.\n\n**Pakt der Kette:** Dein Vertrauter ist gerissener als üblich.\n\nDie Standardform kann deinen Schutzherrn widerspiegeln, wobei Quasite und Teufelchen an den Unhold gebunden sind.\n\n**Pakt der Klinge:** Wenn du dem Unhold dienst, ist deine\n\nWaffe vielleicht eine Axt aus schwarzem Metall und mit\n\neinem Flammenmuster verziert.\n\n**Pakt des Buches:** Dein Buch der Schatten könnte ein dicker\n\nFoliant sein, den dir der Unhold geschenkt hat − in Dämonenhaut gebunden, mit Eisen beschlagen und mit Beschwörungszaubern sowie verbotenem Wissen über die unheimlichen Regionen\n\ndes Kosmos."
  },
  {
    "id": "2014:magier-zauberwirken",
    "slug": "magier-zauberwirken",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zauberwirken",
    "kind": "classFeature",
    "origin": "Magier",
    "description": "Als Schüler der arkanen Magie besitzt du ein Zauberbuch mit Sprüchen, die deine arkanen Forschungen widerspiegeln.\n\n**Zaubertricks**\n\nAuf der 1. Stufe beherrschst du drei Zaubertricks deiner Wahl aus der Magierzauberliste. Weitere Magierzaubertricks deiner Wahl erlernst du auf höheren Stufen (siehe Spalte „Bekannte Zaubertricks“ in der Magiertabelle).\n\n**Zauberbuch**\n\nAuf der 1. Stufe hast du ein Zauberbuch mit sechs Zaubern des 1. Grades. In diesem hältst du alle dir bekannten Magierzauber fest − außer deinen Zaubertricks, die du nicht vergessen kannst.\n\n**Zauber vorbereiten und wirken**\n\nIn der Magiertabelle siehst du, wie viele Zauberplätze dir für Zauber des 1. Grades und höherer Grade zur Verfügung stehen. Um einen dieser Zauber zu wirken, musst du einen Platz des gleichen oder höheren Grades verbrauchen. Verbrauchte Zauberplätze werden nach einer langen Rast wiederhergestellt.\n\nDu bereitest die Liste der Magierzauber vor, die dir zur Verfügung stehen. Dazu wählst du eine Anzahl von Magierzaubern aus deinem Zauberbuch, die deinem Intelligenzmodifikator + deiner Magierstufe entspricht (mindestens ein Zauber). Der Grad dieser Zauber muss dem der verfügbaren Zauberplätze entsprechen.\n\nAls Magier der 3. Stufe hast du beispielsweise vier Zauberplätze des 1. und zwei des 2. Grades. Bei einem Intelligenzwert von 16 kann deine Liste vorbereiteter Zauber sechs Zauber des 1. oder des 2. Grades aus deinem Zauberbuch in beliebiger Kombination enthalten. Wenn du als Zauber des 1. Grades Magisches Geschoss vorbereitest, kannst du ihn mit einem Zauberplatz des 1. oder 2. Grades wirken.\n\nEr wird durch das Wirken nicht von deiner Liste vorbereiteter Zauber entfernt.\n\nDu kannst deine Liste der vorbereiteten Zauber nach einer langen Rast ändern. Das Vorbereiten einer neuen Magierzauberliste erfordert eine gewisse Zeit für das Studium deines Zauberbuchs und das Einprägen der Zauberformeln und -gesten: mindestens eine Minute pro Zaubergrad für jeden Zauber.\n\n**Attribut zum Zauberwirken**\n\nDein Attribut, mit dem du deine Magierzauber wirkst, ist deine Intelligenz, da du deine Zauber durch intensives Studium und Auswendiglernen verinnerlichst. Wenn sich ein Magierzauber auf das zum Wirken nötige Attribut bezieht, verwendest du deine Intelligenz. Außerdem verwendest du deinen Intelligenzmodifikator beim Festlegen des Rettungswurf-SG für gewirkte Magierzauber und bei Angriffswürfen damit.\n\nZauberrettungswurf-SG = 8 + dein Übungsbonus +\n\ndein Intelligenzmodifikator\n\nAngriffszauber-Modifikator = dein Übungsbonus +\n\ndein Intelligenzmodifikator\n\n**Rituale wirken**\n\nDu kannst einen Magierzauber als Ritual wirken, wenn der Zauber den Zusatz „Ritual“ aufweist und du ihn im Zauberbuch hast. Ein Vorbereiten des Zaubers ist nicht erforderlich.\n\n**Zauberfokus**\n\nDu kannst einen arkanen Fokus als Zauberfokus für deine Magierzauber verwenden.\n\n**Zauber des 1. Grades und höher erlernen**\n\nWenn du als Magier eine Stufe aufsteigst, darfst du zwei neue Magierzauber in dein Zauberbuch eintragen, ohne Ziet und Geld dafür aufzuwenden. Die Zauber müssen einen Grad aufweisen, für den du Zauberplätze entsprechend der Magiertabelle verfügbar hast. Auf deinen Abenteuern findest du vielleicht neue Sprüche, die du deinem Zauberbuch hinzufügen kannst (siehe dazu den Kasten „Dein Zauberbuch“)."
  },
  {
    "id": "2014:magier-arkane-erholung",
    "slug": "magier-arkane-erholung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Arkane Erholung",
    "kind": "classFeature",
    "origin": "Magier",
    "description": "Durch Studium deines Zauberbuchs hast du gelernt, deine magische Energie teilweise zurückzuerhalten. Einmal täglich kannst du dir nach einer kurzen Rast verbrauchte Zauberplätze aussuchen, die du zurückerhältst. Die Zauberplätze dürfen zusammen nur eine Gradzahl besitzen, die höchstens gleich der Hälfte deiner Magierstufe ist (aufgerundet), und keiner der Zauberplätze darf den 6. Grad oder höher aufweisen.\n\nAls Magier der 4. Stufe kannst du beispielsweise bis zu zwei Grade an Zauberplätzen zurückerhalten. Du kannst also entweder zwei Zauberplätze des 1. Grades oder einen Zauberplatz des 2. Grades zurückerhalten."
  },
  {
    "id": "2014:magier-arkane-tradition",
    "slug": "magier-arkane-tradition",
    "source": "srd51",
    "edition": "2014",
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
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Arkane Tradition",
    "kind": "classFeature",
    "origin": "Magier",
    "description": "Auf der 2. Stufe wählst du eine arkane Tradition und orientierst dich dabei an einer der acht Schulen wie beispielsweise der Hervorrufungsmagie.\n\nDeine Wahl gewährt dir auf der 2. sowie auf der 6., 10. und 14. Stufe weitere Merkmale."
  },
  {
    "id": "2014:magier-attributswerterhoehung",
    "slug": "magier-attributswerterhoehung",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Attributswerterhöhung",
    "kind": "classFeature",
    "origin": "Magier",
    "description": "Auf der 4., 8., 12., 16. und 19. Stufe kannst du einen Attributswert deiner Wahl um 2 oder zwei Attributswerte um je 1 steigern. Wie üblich darf auf diese Weise kein Attribut über einen Wert von 20 steigen."
  },
  {
    "id": "2014:magier-zaubermeisterschaft",
    "slug": "magier-zaubermeisterschaft",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zaubermeisterschaft",
    "kind": "classFeature",
    "origin": "Magier",
    "description": "Ab der 18. Stufe beherrschst du bestimmte Zauber derart meisterhaft, dass du sie beliebig oft wirken kannst. Wähle einen Magierzauber des 1. Grades und einen 2. Grades aus deinem Zauberbuch. Du kannst diese Zauber im niedrigsten Grad wirken, ohne einen Zauberplatz zu verbrauchen, solange du sie vorbereitet hast. Willst du einen der Zauber in einem höheren Grad wirken, musst du wie üblich einen Zauberplatz verbrauchen.\n\nDurch achtstündiges Studium kannst du einen oder beide dieser Zauber gegen andere Zauber desselben Grades austauschen."
  },
  {
    "id": "2014:magier-lieblingszauber",
    "slug": "magier-lieblingszauber",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Lieblingszauber",
    "kind": "classFeature",
    "origin": "Magier",
    "description": "Ab der 20. Stufe meisterst du zwei mächtige Zauber und kannst sie mit wenig Aufwand wirken. Wähle zwei Magierzauber des 3. Grades aus deinem Zauberbuch als Lieblingszauber aus. Diese Zauber gelten stets als vorbereitet, zählen jedoch nicht zu deinen vorbereiteten Zaubern, und du kannst jeden davon einmal auf dem 3. Grad wirken, ohne einen Zauberplatz zu verbrauchen. Du kannst dies erst nach einer kurzen oder langen Rast erneut tun.\n\nWillst du einen der Zauber in einem höheren Grad wirken, musst du wie üblich einen Zauberplatz verbrauchen."
  },
  {
    "id": "2014:schule-der-hervorrufungsmagie-gelehrter-der-hervorrufungsmagie",
    "slug": "schule-der-hervorrufungsmagie-gelehrter-der-hervorrufungsmagie",
    "source": "srd51",
    "edition": "2014",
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
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Gelehrter der Hervorrufungsmagie",
    "kind": "subclassFeature",
    "origin": "Schule der Hervorrufungsmagie",
    "description": "Ab der Wahl dieser Schule auf der 2. Stufe sind Geld- und Zeitaufwand für das Übertragen von Hervorrufungszaubern in dein Zauberbuch halbiert."
  },
  {
    "id": "2014:schule-der-hervorrufungsmagie-zauber-formen",
    "slug": "schule-der-hervorrufungsmagie-zauber-formen",
    "source": "srd51",
    "edition": "2014",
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
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Zauber formen",
    "kind": "subclassFeature",
    "origin": "Schule der Hervorrufungsmagie",
    "description": "Ab der 2. Stufe kannst du innerhalb der Effekte deiner Hervorrufungszauber Bereiche relativer Sicherheit erzeugen. Wenn du einen Hervorrufungszauber wirkst, der andere Kreaturen in Sichtweite betrifft, darfst du eine Anzahl dieser Kreaturen bestimmen, die 1 + Zaubergrad entspricht. Die ausgewählten Kreaturen bestehen ihren Rettungswurf gegen deinen Zauber automatisch und erleiden keinen Schaden, wenn sie üblicherweise die Hälfte des Schadens durch ihn erleiden würden."
  },
  {
    "id": "2014:schule-der-hervorrufungsmagie-kraftvolle-zaubertricks",
    "slug": "schule-der-hervorrufungsmagie-kraftvolle-zaubertricks",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Kraftvolle Zaubertricks",
    "kind": "subclassFeature",
    "origin": "Schule der Hervorrufungsmagie",
    "description": "Ab der 6. Stufe wirken deine schadenverursachenden Zaubertricks auch auf die Kreaturen, die der vollen Wucht deines magischen Angriffs ausweichen.\n\nWenn eine Kreatur den Rettungswurf gegen deinen Zaubertrick besteht, erleidet sie trotzdem die Hälfte des Schadens − sofern der Zaubertrick einen solchen verursacht."
  },
  {
    "id": "2014:schule-der-hervorrufungsmagie-maechtige-hervorrufungsmagie",
    "slug": "schule-der-hervorrufungsmagie-maechtige-hervorrufungsmagie",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Mächtige Hervorrufungsmagie",
    "kind": "subclassFeature",
    "origin": "Schule der Hervorrufungsmagie",
    "description": "Ab der 10. Stufe kannst du deinen Intelligenzmodifikator zu einem Schadenswurf eines beliebigen von dir gewirkten Hervorrufungszaubers addieren."
  },
  {
    "id": "2014:schule-der-hervorrufungsmagie-ueberladen",
    "slug": "schule-der-hervorrufungsmagie-ueberladen",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Überladen",
    "kind": "subclassFeature",
    "origin": "Schule der Hervorrufungsmagie",
    "description": "Ab der 14. Stufe kannst du die Kraft deiner einfacheren Zauber steigern. Wirkst du einen Magierzauber des 1. bis 5. Grades, der Schaden verursacht, kannst du mit diesem Zauber den maximalen Schaden verursachen.\n\nSetzt du dies zum ersten Mal ein, hat dies keine nachteiligen Effekte. Nutzt du dieses Merkmal vor Ende einer langen Rast erneut, erleidest du 2W12 nekrotischen Schaden für jeden Grad des Zaubers, unmittelbar nachdem du ihn gewirkt hast. Jedes Mal, wenn du dieses Merkmal vor Ende einer langen Rast erneut verwendest, steigt der nekrotische Schaden um weitere 1W12 pro Zaubergrad. Dieser Schaden ignoriert Resistenzen und Immunitäten.\n\nDein Zauberbuch\n\nDie Zaubersprüche, die du bei jedem Stufenaufstieg in dein Zauberbuch einträgst, spiegeln dein Studium des Arkanen und deine neu erlangten Erkenntnisse über die Beschaffenheit des Multiversums wider. Im Lauf deiner Abenteuer kannst du neue Zauber entdecken. Du könntest beispielsweise eine Schriftrolle mit einem Zauber in der Truhe eines bösen Magiers oder in einem staubigen Folianten in einer alten Bibliothek finden.\n\n**Einen Zauber ins Buch kopieren:** Findest du einen\n\nMagierzauber des 1. Grades oder höher, kannst du ihn deinem Zauberbuch hinzufügen, sofern du Zauber dieses Grades vorbereiten kannst. Außerdem musst du die zum Entziffern und Kopieren erforderliche Zeit haben. Beim Kopieren eines Zaubers musst du die Grundform des Zaubers reproduzieren und dann das Notationssystem des Magiers entschlüsseln, der ihn geschrieben hat. Du musst die für den Zauber erforderlichen Laute oder Gesten üben und ihn dann mit deiner eigenen Notation in dein Zauberbuch\n\nübernehmen.\n\nPro Zaubergrad dauert dieser Vorgang zwei Stunden und kostet 50 GM. Die Kosten ergeben sich aus den Materialkomponenten, die du beim Experimentieren mit dem Zauber benötigst, sowie den zum Aufschreiben des Zaubers erforderlichen edlen Tinten. Nachdem du den Zauber erlernt und kopiert hast, kannst du ihn wie üblich vorbereiten.\n\n**Das Buch ersetzen:** Du kannst Zauber aus deinem eigenen\n\nZauberbuch in ein anderes kopieren, wenn du beispielsweise eine Kopie anlegen willst. Dies funktioniert wie das Kopieren eines neuen Zaubers, ist jedoch schneller und einfacher, da du die Zauber und deren Notation bereits kennst. Pro Zaubergrad dauert dieser Vorgang nur eine Stunde\n\nund kostet 10 GM.\n\nWenn dein Zauberbuch verloren geht, kannst du die vorbereiteten Zauber auf dieselbe Weise in ein neues Zauberbuch übertragen. Zum Ausfüllen des restlichen Zauberbuchs musst du wie gewöhnlich neue Zauber finden. Daher bewahren viele Magier eine Kopie ihres Zauberbuchs\n\nan einem sicheren Ort auf.\n\n**Das Erscheinungsbild des Buches:** Dein Zauberbuch ist\n\neine einzigartige Zusammenstellung von Zaubern, mit seinen ganz eigenen Verzierungen und Anmerkungen. Es kann ein einfaches Buch mit Ledereinband sein, das dir dein Meister geschenkt hat, ein kunstvoll gebundener Band, den du in einer alten Bibliothek gefunden hast, oder sogar eine lose Sammlung von Notizen, weil du dein vorheriges Zauberbuch\n\nverloren hast."
  },
  {
    "id": "2014:schauerliche-anrufung-ausserweltlicher-sprung",
    "slug": "schauerliche-anrufung-ausserweltlicher-sprung",
    "source": "srd51",
    "edition": "2014",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Springen",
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
    "prerequisite": "9. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Außerweltlicher Sprung",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Springen beliebig oft wirken, ohne dafür einen Zauberplatz oder Materialkomponenten verbrauchen zu müssen."
  },
  {
    "id": "2014:schauerliche-anrufung-aufsteigender-schritt",
    "slug": "schauerliche-anrufung-aufsteigender-schritt",
    "source": "srd51",
    "edition": "2014",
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
    "level": 9,
    "featCategory": null,
    "prerequisite": "9. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Aufsteigender Schritt",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Schweben beliebig oft auf dich selbst wirken, ohne dafür einen Zauberplatz oder Materialkomponenten verbrauchen zu müssen."
  },
  {
    "id": "2014:schauerliche-anrufung-auge-des-runenwaechters",
    "slug": "schauerliche-anrufung-auge-des-runenwaechters",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Auge des Runenwächters",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst jede Schrift lesen."
  },
  {
    "id": "2014:schauerliche-anrufung-buch-der-uralten-geheimnisse",
    "slug": "schauerliche-anrufung-buch-der-uralten-geheimnisse",
    "source": "srd51",
    "edition": "2014",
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
    "prerequisite": "Merkmal: Pakt des Buches",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Buch der uralten Geheimnisse",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst jetzt magische Rituale in deinem Buch der Schatten festhalten. Wähle zwei Zauber des 1. Grades mit dem Zusatz „Ritual“ aus beliebigen Zauberlisten (sie müssen nicht aus derselben Liste stammen). Diese Zauber erscheinen in deinem Buch und zählen nicht zur Anzahl der dir bekannten Zauber. Mit deinem Buch der Schatten in der Hand kannst du die ausgewählten Zauber als Rituale wirken. Solange du die Zauber nicht auf andere Weise gelernt hast, stehen sie dir ausschließlich als Rituale zur Verfügung. Zudem kannst du bekannte Hexenmeisterzauber als Ritual wirken, falls sie als solche gekennzeichnet sind.\n\nWährend deiner Abenteuer kannst du deinem Buch der Schatten weitere Ritualzauber hinzufügen. Findest du einen solchen Zauber, kannst du ihn in dein Buch schreiben, falls sein Grad höchstens deiner halben Hexenmeisterstufe entspricht (aufgerundet) und du die entsprechende Zeit dafür verwendest. Pro Zaubergrad dauert die Übertragung zwei Stunden und kostet 50 GM für die dafür benötigten seltenen Tinten."
  },
  {
    "id": "2014:schauerliche-anrufung-dieb-der-fuenf-schicksale",
    "slug": "schauerliche-anrufung-dieb-der-fuenf-schicksale",
    "source": "srd51",
    "edition": "2014",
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
              "Verderben"
            ]
          }
        ]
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
    "name": "Dieb der fünf Schicksale",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst einmal Verderben wirken, indem du einen Hexenmeisterzauberplatz verbrauchst. Du kannst dies erst nach einer kurzen oder langen Rast erneut tun."
  },
  {
    "id": "2014:schauerliche-anrufung-duerstende-klinge",
    "slug": "schauerliche-anrufung-duerstende-klinge",
    "source": "srd51",
    "edition": "2014",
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
    "prerequisite": "5. Stufe, Merkmal: Pakt der Klinge",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Dürstende Klinge",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst mit deiner Paktwaffe zweimal anstatt einmal angreifen, wenn du in deinem Zug die Angriffsaktion ausführst."
  },
  {
    "id": "2014:schauerliche-anrufung-fleischbildhauer",
    "slug": "schauerliche-anrufung-fleischbildhauer",
    "source": "srd51",
    "edition": "2014",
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
              "Verwandlung"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": "7. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Fleischbildhauer",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst einmal Verwandlung wirken, indem du einen Hexenmeisterzauberplatz verbrauchst.\n\nDu kannst dies erst nach einer kurzen oder langen Rast erneut tun."
  },
  {
    "id": "2014:schauerliche-anrufung-fuerchterliches-wort",
    "slug": "schauerliche-anrufung-fuerchterliches-wort",
    "source": "srd51",
    "edition": "2014",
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
              "Verwirrung"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": "7. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Fürchterliches Wort",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst einmal Verwirrung wirken, indem du einen Hexenmeisterzauberplatz verbrauchst. Du kannst dies erst nach einer kurzen oder langen Rast erneut tun."
  },
  {
    "id": "2014:schauerliche-anrufung-gedankenblick",
    "slug": "schauerliche-anrufung-gedankenblick",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Gedankenblick",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst deine Aktion verwenden, um eine bereitwillige humanoide Kreatur zu berühren und bist zum Ende deines nächsten Zugs ihre Sinne zu nutzen. Solange sich diese Kreatur auf derselben Existenzebene wie du befindet, kannst du in darauffolgenden Zügen deine Aktion verwenden, um die Verbindung aufrechtzuhalten und die Wirkungsdauer bis zum Ende deines nächsten Zugs zu verlängern. Während du die Sinne der anderen Kreatur nutzt, erhältst du alle Vorzüge ihrer Spezialsinne, bist jedoch blind und taub für deine eigene Umgebung."
  },
  {
    "id": "2014:schauerliche-anrufung-grabesfluestern",
    "slug": "schauerliche-anrufung-grabesfluestern",
    "source": "srd51",
    "edition": "2014",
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
    "level": 9,
    "featCategory": null,
    "prerequisite": "9. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Grabesflüstern",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Mit Toten sprechen beliebig oft wirken, ohne dafür einen Zauberplatz verbrauchen zu müssen."
  },
  {
    "id": "2014:schauerliche-anrufung-hexensicht",
    "slug": "schauerliche-anrufung-hexensicht",
    "source": "srd51",
    "edition": "2014",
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
    "prerequisite": "15. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Hexensicht",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst die wahre Gestalt jedes Gestaltwandlers oder jeder Kreatur erkennen, die durch Illusions- oder Verwandlungsmagie verborgen wird, solange sich die Kreatur im Abstand von bis zu neun Metern von dir und in deiner Sichtlinie aufhält."
  },
  {
    "id": "2014:schauerliche-anrufung-ketten-von-carceri",
    "slug": "schauerliche-anrufung-ketten-von-carceri",
    "source": "srd51",
    "edition": "2014",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Monster festhalten",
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
    "level": 15,
    "featCategory": null,
    "prerequisite": "15. Stufe, Merkmal: Pakt der Kette",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Ketten von Carceri",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst beliebig oft Monster festhalten auf einen Celestischen, Elementar oder Unhold wirken, ohne dafür einen Zauberplatz oder Materialkomponenten verbrauchen zu müssen. Du kannst diese Anrufung bei derselben Kreatur erst nach einer langen Rast erneut verwenden."
  },
  {
    "id": "2014:schauerliche-anrufung-lebenstrinker",
    "slug": "schauerliche-anrufung-lebenstrinker",
    "source": "srd51",
    "edition": "2014",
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
    "prerequisite": "12. Stufe, Merkmal: Pakt der Klinge",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Lebenstrinker",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Wenn du eine Kreatur mit deiner Paktwaffe triffst, erleidet die Kreatur zusätzlichen nekrotischen Schaden in Höhe deines Charismamodifikators (mindestens 1)."
  },
  {
    "id": "2014:schauerliche-anrufung-maske-der-vielen-gesichter",
    "slug": "schauerliche-anrufung-maske-der-vielen-gesichter",
    "source": "srd51",
    "edition": "2014",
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
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Maske der vielen Gesichter",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Selbstverkleidung beliebig oft wirken, ohne dafür einen Zauberplatz verbrauchen zu müssen."
  },
  {
    "id": "2014:schauerliche-anrufung-meister-der-myriaden-formen",
    "slug": "schauerliche-anrufung-meister-der-myriaden-formen",
    "source": "srd51",
    "edition": "2014",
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
    "level": 15,
    "featCategory": null,
    "prerequisite": "15. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Meister der myriaden Formen",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Gestalt verändern beliebig oft wirken, ohne dafür einen Zauberplatz verbrauchen zu müssen."
  },
  {
    "id": "2014:schauerliche-anrufung-mit-den-schatten-verschmelzen",
    "slug": "schauerliche-anrufung-mit-den-schatten-verschmelzen",
    "source": "srd51",
    "edition": "2014",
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
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": "5. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Mit den Schatten verschmelzen",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Wenn du dich in einem Gebiet mit dämmrigem Licht oder Dunkelheit aufhältst, kannst du deine Aktion verwenden, um unsichtbar zu werden, bis du dich bewegst oder eine Aktion oder Reaktion verwendest."
  },
  {
    "id": "2014:schauerliche-anrufung-neblige-visionen",
    "slug": "schauerliche-anrufung-neblige-visionen",
    "source": "srd51",
    "edition": "2014",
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
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Neblige Visionen",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Lautloses Trugbild beliebig oft wirken, ohne dafür einen Zauberplatz oder Materialkomponenten verbrauchen zu müssen."
  },
  {
    "id": "2014:schauerliche-anrufung-qualvoller-strahl",
    "slug": "schauerliche-anrufung-qualvoller-strahl",
    "source": "srd51",
    "edition": "2014",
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
    "prerequisite": "Zaubertrick Schauriger Strahl",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Qualvoller Strahl",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Addiere bei einem Treffer mit Schauriger Strahl deinen Charismamodifikator zum Schaden."
  },
  {
    "id": "2014:schauerliche-anrufung-schattenruestung",
    "slug": "schauerliche-anrufung-schattenruestung",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Du kannst Magierrüstung beliebig oft auf dich selbst wirken, ohne dafür einen Zauberplatz oder Materialkomponenten verbrauchen zu müssen."
  },
  {
    "id": "2014:schauerliche-anrufung-stimme-des-kettenmeisters",
    "slug": "schauerliche-anrufung-stimme-des-kettenmeisters",
    "source": "srd51",
    "edition": "2014",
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
    "prerequisite": "Merkmal: Pakt der Kette",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Stimme des Kettenmeisters",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst telepathisch mit deinem Vertrauten kommunizieren und seine Sinne nutzen, solange ihr euch auf derselben Existenzebene befindet.\n\nWährend du die Sinne deines Vertrauten nutzt, kannst du zudem mit deiner Stimme durch ihn sprechen, selbst wenn dein Vertrauter des Sprechens normalerweise nicht mächtig ist."
  },
  {
    "id": "2014:schauerliche-anrufung-teufelssicht",
    "slug": "schauerliche-anrufung-teufelssicht",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Du kannst sowohl in magischer als auch nichtmagischer Dunkelheit 36 Meter weit normal sehen."
  },
  {
    "id": "2014:schauerliche-anrufung-tiersprache",
    "slug": "schauerliche-anrufung-tiersprache",
    "source": "srd51",
    "edition": "2014",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Mit Tieren sprechen",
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
    "name": "Tiersprache",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Mit Tieren sprechen beliebig oft wirken, ohne dafür einen Zauberplatz verbrauchen zu müssen."
  },
  {
    "id": "2014:schauerliche-anrufung-unheimliche-sicht",
    "slug": "schauerliche-anrufung-unheimliche-sicht",
    "source": "srd51",
    "edition": "2014",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Magie entdecken",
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
    "name": "Unheimliche Sicht",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst beliebig oft Magie entdecken wirken, ohne dafür einen Zauberplatz verbrauchen zu müssen."
  },
  {
    "id": "2014:schauerliche-anrufung-unheimlicher-speer",
    "slug": "schauerliche-anrufung-unheimlicher-speer",
    "source": "srd51",
    "edition": "2014",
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
    "prerequisite": "Zaubertrick Schauriger Strahl",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Unheimlicher Speer",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Die Reichweite von Schauriger Strahl erhöht sich auf 90 Meter."
  },
  {
    "id": "2014:schauerliche-anrufung-unholde-vitalitaet",
    "slug": "schauerliche-anrufung-unholde-vitalitaet",
    "source": "srd51",
    "edition": "2014",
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
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Unholde Vitalität",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst beliebig oft Falsches Leben als Zauber des 1. Grades wirken, ohne dafür einen Zauberplatz oder Materialkomponenten verbrauchen zu müssen."
  },
  {
    "id": "2014:schauerliche-anrufung-untergebene-des-chaos",
    "slug": "schauerliche-anrufung-untergebene-des-chaos",
    "source": "srd51",
    "edition": "2014",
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
              "Elementar beschwören"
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
    "prerequisite": "9. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Untergebene des Chaos",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst einmal Elementar beschwören wirken, indem du einen Hexenmeisterzauberplatz verbrauchst. Du kannst dies erst nach einer kurzen oder langen Rast erneut tun."
  },
  {
    "id": "2014:schauerliche-anrufung-verfuehrerischer-einfluss",
    "slug": "schauerliche-anrufung-verfuehrerischer-einfluss",
    "source": "srd51",
    "edition": "2014",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "skills": [
          "deception",
          "persuasion"
        ]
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
    "name": "Verführerischer Einfluss",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du bist in den Fertigkeiten Täuschen und Überzeugen geübt."
  },
  {
    "id": "2014:schauerliche-anrufung-verhexendes-fluestern",
    "slug": "schauerliche-anrufung-verhexendes-fluestern",
    "source": "srd51",
    "edition": "2014",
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
              "Zwang"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 7,
    "featCategory": null,
    "prerequisite": "7. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Verhexendes Flüstern",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst einmal Zwang wirken, indem du einen Hexenmeisterzauberplatz verbrauchst. Du kannst dies erst nach einer kurzen oder langen Rast erneut tun."
  },
  {
    "id": "2014:schauerliche-anrufung-versumpfen-lassen",
    "slug": "schauerliche-anrufung-versumpfen-lassen",
    "source": "srd51",
    "edition": "2014",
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
              "Verlangsamen"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": "5. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Versumpfen lassen",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst einmal Verlangsamen wirken, indem du einen Hexenmeisterzauberplatz verbrauchst.\n\nDu kannst dies erst nach einer kurzen oder langen Rast erneut tun."
  },
  {
    "id": "2014:schauerliche-anrufung-visionen-von-fernen-reichen",
    "slug": "schauerliche-anrufung-visionen-von-fernen-reichen",
    "source": "srd51",
    "edition": "2014",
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
    "level": 15,
    "featCategory": null,
    "prerequisite": "15. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Visionen von fernen Reichen",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst Arkanes Auge beliebig oft wirken, ohne dafür einen Zauberplatz verbrauchen zu müssen."
  },
  {
    "id": "2014:schauerliche-anrufung-zeichen-des-schlechten-omens",
    "slug": "schauerliche-anrufung-zeichen-des-schlechten-omens",
    "source": "srd51",
    "edition": "2014",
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
              "Fluch"
            ]
          }
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": "warlock",
    "species": null,
    "level": 5,
    "featCategory": null,
    "prerequisite": "5. Stufe",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Zeichen des schlechten Omens",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Du kannst einmal Fluch wirken, indem du einen Hexenmeisterzauberplatz verbrauchst. Du kannst dies erst nach einer kurzen oder langen Rast erneut tun."
  },
  {
    "id": "2014:schauerliche-anrufung-zurueckdraengender-strahl",
    "slug": "schauerliche-anrufung-zurueckdraengender-strahl",
    "source": "srd51",
    "edition": "2014",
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
    "prerequisite": "Zaubertrick Schauriger Strahl",
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Zurückdrängender Strahl",
    "kind": "classFeature",
    "origin": "Schauerliche Anrufung",
    "description": "Wenn du eine Kreatur mit Schauriger Strahl triffst, kannst du sie bis zu drei Meter in gerader Linie von dir wegstoßen."
  },
  {
    "id": "2014:elf-dunkelsicht",
    "slug": "elf-dunkelsicht",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Da du an zwielichtige Wälder und den Nachthimmel gewöhnt bist, besitzt du sowohl in Dunkelheit als auch in dämmrigem Licht überlegene Sicht. Im Radius von 18 Metern kannst du in dämmrigem Licht wie in hellem Licht sehen, bei Dunkelheit wie in dämmrigem Licht. Allerdings kannst du im Dunkeln keine Farben, sondern nur Graustufen erkennen."
  },
  {
    "id": "2014:elf-scharfe-sinne",
    "slug": "elf-scharfe-sinne",
    "source": "srd51",
    "edition": "2014",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "skills": [
          "perception"
        ]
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
    "name": "Scharfe Sinne",
    "kind": "speciesTrait",
    "origin": "Elf",
    "description": "Du bist in der Fertigkeit Wahrnehmung geübt."
  },
  {
    "id": "2014:elf-feenblut",
    "slug": "elf-feenblut",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Du bist bei Rettungswürfen gegen Bezaubert im Vorteil und gegen Schlafzauber immun."
  },
  {
    "id": "2014:elf-trance",
    "slug": "elf-trance",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Elfen müssen nicht schlafen. Stattdessen verweilen sie täglich für vier Stunden in tiefer Meditation in einem halbwachen Zustand. (Das Wort der Gemeinsprache für eine derartige Meditation ist „Trance“.) Während du meditierst, kannst du nach Belieben träumen, was einer mentalen Übung gleichkommt, die über Jahre zum Reflex wurde.\n\nNachdem du dich auf diese Weise ausgeruht hast, erhältst du die gleichen Vorzüge wie ein Mensch, der acht Stunden geschlafen hat."
  },
  {
    "id": "2014:hochelf-elfische-waffenvertrautheit",
    "slug": "hochelf-elfische-waffenvertrautheit",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Elfische Waffenvertrautheit",
    "kind": "speciesTrait",
    "origin": "Hochelf",
    "description": "Du bist im Umgang mit dem Kurzschwert, Langschwert, Kurzbogen und Langbogen geübt."
  },
  {
    "id": "2014:hochelf-zaubertrick",
    "slug": "hochelf-zaubertrick",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Zaubertrick",
    "kind": "speciesTrait",
    "origin": "Hochelf",
    "description": "Du beherrschst einen Zaubertrick deiner Wahl aus der Zauberliste des Magiers.\n\nDein Attribut zum Zauberwirken ist dabei deine Intelligenz."
  },
  {
    "id": "2014:halbling-halblingsglueck",
    "slug": "halbling-halblingsglueck",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Würfelst du mit einem W20 bei einem Angriffs-, Attributs- oder Rettungswurf eine 1, darfst du den Wurf wiederholen, musst das zweite Ergebnis aber verwenden."
  },
  {
    "id": "2014:halbling-tapferkeit",
    "slug": "halbling-tapferkeit",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Du bist bei Rettungswürfen gegen Verängstigt im Vorteil."
  },
  {
    "id": "2014:halbling-halblingsgewandheit",
    "slug": "halbling-halblingsgewandheit",
    "source": "srd51",
    "edition": "2014",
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
    "name": "Halblingsgewandheit",
    "kind": "speciesTrait",
    "origin": "Halbling",
    "description": "Du kannst dich durch den Bereich aller anderen Kreaturen bewegen, die einer höheren Größenkategorie angehören."
  },
  {
    "id": "2014:leichtfuss-halbling-angeborene-verstohlenheit",
    "slug": "leichtfuss-halbling-angeborene-verstohlenheit",
    "source": "srd51",
    "edition": "2014",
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
    "origin": "Leichtfuß-Halbling",
    "description": "Du kannst sogar versuchen, dich zu verstecken, wenn du von einer Kreatur verdeckt wirst, die mindestens eine Kategorie größer ist als du."
  },
  {
    "id": "2014:zwerg-dunkelsicht",
    "slug": "zwerg-dunkelsicht",
    "source": "srd51",
    "edition": "2014",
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
          "value": 18
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Dunkelsicht",
    "kind": "speciesTrait",
    "origin": "Zwerg",
    "description": "Das Leben unter der Erde hat dazu geführt, dass du sowohl in Dunkelheit als auch in dämmrigem Licht eine überlegene Sicht hast.\n\nIm Radius von 18 Metern kannst du in dämmrigem Licht wie in hellem Licht sehen, bei Dunkelheit wie in dämmrigem Licht. Allerdings kannst du im Dunkeln keine Farben, sondern nur Graustufen erkennen."
  },
  {
    "id": "2014:zwerg-zwergische-unverwuestlichkeit",
    "slug": "zwerg-zwergische-unverwuestlichkeit",
    "source": "srd51",
    "edition": "2014",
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
          "kind": "rollMode",
          "scope": {
            "test": "savingThrow",
            "against": "poison"
          },
          "mode": "advantage"
        },
        "when": null,
        "per": null
      },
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
    "name": "Zwergische Unverwüstlichkeit",
    "kind": "speciesTrait",
    "origin": "Zwerg",
    "description": "Du bist bei Rettungswürfen gegen Vergiftet im Vorteil und gegen Giftschaden resistent."
  },
  {
    "id": "2014:zwerg-zwergisches-kampftraining",
    "slug": "zwerg-zwergisches-kampftraining",
    "source": "srd51",
    "edition": "2014",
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
    "effects": [],
    "uses": null,
    "name": "Zwergisches Kampftraining",
    "kind": "speciesTrait",
    "origin": "Zwerg",
    "description": "Du bist im Umgang mit Beilen, Kriegshämmern, leichten Hämmern und Streitäxten geübt."
  },
  {
    "id": "2014:zwerg-handwerkliches-geschick",
    "slug": "zwerg-handwerkliches-geschick",
    "source": "srd51",
    "edition": "2014",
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
    "effects": [],
    "uses": null,
    "name": "Handwerkliches Geschick",
    "kind": "speciesTrait",
    "origin": "Zwerg",
    "description": "Du bist mit dem Handwerkszeug eines der folgenden Berufe nach deiner Wahl geübt: Braumeister, Schmied oder Steinmetz."
  },
  {
    "id": "2014:zwerg-steingespuer",
    "slug": "zwerg-steingespuer",
    "source": "srd51",
    "edition": "2014",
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
    "effects": [],
    "uses": null,
    "name": "Steingespür",
    "kind": "speciesTrait",
    "origin": "Zwerg",
    "description": "Wenn du einen Intelligenzwurf (Geschichte) ausführst, der mit der Herkunft von Steinarbeiten zu tun hat, giltst du als in der Fertigkeit geübt und darfst deinen doppelten Übungsbonus auf den Wurf addieren anstatt nur den einfachen."
  },
  {
    "id": "2014:huegelzwerg-zwergische-zaehigkeit",
    "slug": "huegelzwerg-zwergische-zaehigkeit",
    "source": "srd51",
    "edition": "2014",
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
    "origin": "Hügelzwerg",
    "description": "Dein Trefferpunktemaximum steigt um 1 und bei jedem Stufenaufstieg um 1 weiteren Punkt."
  },
  {
    "id": "2014:drachenbluetiger-drakonische-abstammung",
    "slug": "drachenbluetiger-drakonische-abstammung",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Deine Vorfahren waren Drachen. Wähle eine Drachenart aus der Tabelle „Drakonische Abstammung“ aus. Deine Odemwaffe und deine Schadensresistenz werden von der ausgewählten Drachenart bestimmt."
  },
  {
    "id": "2014:drachenbluetiger-odemwaffe",
    "slug": "drachenbluetiger-odemwaffe",
    "source": "srd51",
    "edition": "2014",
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
        "kind": "fixed",
        "count": 1
      },
      "recharge": "shortRest"
    },
    "name": "Odemwaffe",
    "kind": "speciesTrait",
    "origin": "Drachenblütiger",
    "description": "Du kannst eine Aktion verwenden, um zerstörerische Energie auszuatmen. Deine drakonische Abstammung bestimmt die Größe, Form und Schadensart der Odemwaffe.\n\nWenn du deine Odemwaffe verwendest, muss jede Kreatur im Wirkungsbereich einen Rettungswurf ausführen, dessen Art von deiner drakonischen Abstammung bestimmt wird. Der Rettungswurf-SG für diesen Wurf ist 8 + dein Konstitutionsmodifikator + dein Übungsbonus. Scheitert der Wurf, erleidet eine Kreatur 2W6 Schaden, anderenfalls die Hälfte.\n\nDer Schaden steigt auf der 6. Stufe auf 3W6, auf der 11. Stufe auf 4W6 und auf der 16. Stufe auf 5W6.\n\nNach dem Einsatz deiner Odemwaffe kannst du sie erst nach einer kurzen oder langen Rast erneut verwenden."
  },
  {
    "id": "2014:drachenbluetiger-schadensresistenz",
    "slug": "drachenbluetiger-schadensresistenz",
    "source": "srd51",
    "edition": "2014",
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
    "id": "2014:gnom-dunkelsicht",
    "slug": "gnom-dunkelsicht",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Das Leben unter der Erde hat dazu geführt, dass du sowohl in Dunkelheit als auch in dämmrigem Licht eine überlegene Sicht hast.\n\nIm Radius von 18 Metern kannst du in dämmrigem Licht wie in hellem Licht sehen, bei Dunkelheit wie in dämmrigem Licht. Allerdings kannst du im Dunkeln keine Farben, sondern nur Graustufen erkennen."
  },
  {
    "id": "2014:gnom-gnomische-gerissenheit",
    "slug": "gnom-gnomische-gerissenheit",
    "source": "srd51",
    "edition": "2014",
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
            "ability": "intelligence",
            "against": "magic"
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
            "ability": "wisdom",
            "against": "magic"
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
            "ability": "charisma",
            "against": "magic"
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
    "description": "Du bist bei Intelligenz-, Weisheits- und Charismarettungswürfen im Vorteil."
  },
  {
    "id": "2014:felsengnom-artefaktkunde",
    "slug": "felsengnom-artefaktkunde",
    "source": "srd51",
    "edition": "2014",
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
    "effects": [],
    "uses": null,
    "name": "Artefaktkunde",
    "kind": "speciesTrait",
    "origin": "Felsengnom",
    "description": "Wann immer du einen Intelligenzwurf (Geschichte) im Zusammenhang mit magischen Gegenständen, alchemistischen Objekten oder technischen Gerätschaften ausführst, darfst du den doppelten statt den einfachen Übungsbonus hinzuaddieren."
  },
  {
    "id": "2014:felsengnom-tueftler",
    "slug": "felsengnom-tueftler",
    "source": "srd51",
    "edition": "2014",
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
    "effects": [],
    "uses": null,
    "name": "Tüftler",
    "kind": "speciesTrait",
    "origin": "Felsengnom",
    "description": "Du bist im Umgang mit Handwerkszeug (Tüftlerwerkzeug) geübt. Mit diesem Werkzeug kannst du eine Stunde und Material im Wert von 10 GM nutzen, um ein winziges Uhrwerkgerät (RK 5, 1 TP) zu bauen. Dieses Gerät funktioniert nach 24 Stunden nicht mehr − es sei denn, du verbringst eine Stunde damit, es funktionsfähig zu halten. Du kannst auch eine Aktion verwenden, um es zu zerlegen und die bei der Herstellung verwendeten Materialien zurückzubekommen. Du kannst bist zu drei derartige aktive Geräte besitzen.\n\nWenn du ein Gerät herstellst, wähle eine der folgenden Optionen:\n\nAnzünder: Das Gerät erzeugt eine winzige Flamme,\n\nmit der eine Kerze, eine Fackel oder ein Lagerfeuer\n\nangezündet werden kann. Das Verwenden des\n\nGeräts erfordert eine Aktion.\n\nSpieluhr: Beim Öffnen spielt diese Spieluhr ein Lied\n\nin moderater Lautstärke. Die Spieluhr verstummt,\n\nwenn das Lied zu Ende ist oder wenn sie\n\ngeschlossen wird.\n\nUhrwerk-Spielzeug: Dieses Spielzeug kann ein Tier,\n\nein Monster oder eine Person darstellen,\n\nbeispielsweise einen Frosch, eine Maus, einen\n\nDrachen oder einen Soldaten. Wird es auf den\n\nBoden gesetzt, bewegt sich das Spielzeug in jedem\n\ndeiner Züge 1,5 Meter in eine zufällige Richtung.\n\nEs macht Geräusche, die der Kreatur entsprechen,\n\ndie es darstellt."
  },
  {
    "id": "2014:halbelf-dunkelsicht",
    "slug": "halbelf-dunkelsicht",
    "source": "srd51",
    "edition": "2014",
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
    "species": "Halbelf",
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
    "origin": "Halbelf",
    "description": "Dank deines elfischen Blutes besitzt du sowohl in Dunkelheit als auch in dämmrigem Licht überlegene Sicht. Im Radius von 18 Metern kannst du in dämmrigem Licht wie in hellem Licht sehen, bei Dunkelheit wie in dämmrigem Licht.\n\nAllerdings kannst du im Dunkeln keine Farben, sondern nur Graustufen erkennen."
  },
  {
    "id": "2014:halbelf-feenblut",
    "slug": "halbelf-feenblut",
    "source": "srd51",
    "edition": "2014",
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
    "species": "Halbelf",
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
    "origin": "Halbelf",
    "description": "Du bist bei Rettungswürfen gegen Bezaubert im Vorteil und gegen Schlafzauber immun."
  },
  {
    "id": "2014:halbelf-vielseitigkeit",
    "slug": "halbelf-vielseitigkeit",
    "source": "srd51",
    "edition": "2014",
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
    "species": "Halbelf",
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
        "count": 2
      },
      "swappable": false
    },
    "effects": [],
    "uses": null,
    "name": "Vielseitigkeit",
    "kind": "speciesTrait",
    "origin": "Halbelf",
    "description": "Du bist in zwei Fertigkeiten deiner Wahl geübt."
  },
  {
    "id": "2014:halbork-dunkelsicht",
    "slug": "halbork-dunkelsicht",
    "source": "srd51",
    "edition": "2014",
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
    "species": "Halbork",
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
    "origin": "Halbork",
    "description": "Dank deines orkischen Blutes besitzt du sowohl in Dunkelheit als auch in dämmrigem Licht überlegene Sicht. Im Radius von 18 Metern kannst du in dämmrigem Licht wie in hellem Licht sehen, bei Dunkelheit wie in dämmrigem Licht.\n\nAllerdings kannst du im Dunkeln keine Farben, sondern nur Graustufen erkennen."
  },
  {
    "id": "2014:halbork-bedrohlich",
    "slug": "halbork-bedrohlich",
    "source": "srd51",
    "edition": "2014",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [],
        "savingThrows": [],
        "skills": [
          "intimidation"
        ]
      }
    },
    "abilityIncrease": [],
    "characterClass": null,
    "species": "Halbork",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Bedrohlich",
    "kind": "speciesTrait",
    "origin": "Halbork",
    "description": "Du bist in der Fertigkeit Einschüchtern geübt."
  },
  {
    "id": "2014:halbork-unermuedliches-durchhaltevermoegen",
    "slug": "halbork-unermuedliches-durchhaltevermoegen",
    "source": "srd51",
    "edition": "2014",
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
    "species": "Halbork",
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
    "name": "Unermüdliches Durchhaltevermögen",
    "kind": "speciesTrait",
    "origin": "Halbork",
    "description": "Wenn deine Trefferpunkte auf 0 sinken, du aber nicht direkt stirbst, behältst du stattdessen noch 1 Trefferpunkt. Du kannst dieses Merkmal erst nach einer langen Rast erneut verwenden."
  },
  {
    "id": "2014:halbork-wilde-angriffe",
    "slug": "halbork-wilde-angriffe",
    "source": "srd51",
    "edition": "2014",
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
    "species": "Halbork",
    "level": null,
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Wilde Angriffe",
    "kind": "speciesTrait",
    "origin": "Halbork",
    "description": "Wenn du mit einem Nahkampfwaffenangriff einen kritischen Treffer erzielst, kannst du einen der Schadenswürfel der Waffe ein weiteres Mal würfeln und das Ergebnis zum Zusatzschaden des kritischen Treffers addieren."
  },
  {
    "id": "2014:tiefling-dunkelsicht",
    "slug": "tiefling-dunkelsicht",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Deine infernalische Herkunft verschafft dir eine überlegene Sicht sowohl in Dunkelheit als auch in dämmrigem Licht. Im Radius von 18 Metern kannst du in dämmrigem Licht wie in hellem Licht sehen, bei Dunkelheit wie in dämmrigem Licht. Allerdings kannst du im Dunkeln keine Farben, sondern nur Graustufen erkennen."
  },
  {
    "id": "2014:tiefling-hoellische-resistenz",
    "slug": "tiefling-hoellische-resistenz",
    "source": "srd51",
    "edition": "2014",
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
          "kind": "damageDefense",
          "defense": "resistance",
          "damageType": "fire"
        },
        "when": null,
        "per": null
      }
    ],
    "uses": null,
    "name": "Höllische Resistenz",
    "kind": "speciesTrait",
    "origin": "Tiefling",
    "description": "Du bist gegen Feuerschaden resistent."
  },
  {
    "id": "2014:tiefling-infernalisches-erbe",
    "slug": "tiefling-infernalisches-erbe",
    "source": "srd51",
    "edition": "2014",
    "mechanics": {
      "actions": [],
      "toggles": [],
      "grants": {
        "spells": [
          {
            "name": "Thaumaturgie",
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
    "effects": [],
    "uses": null,
    "name": "Infernalisches Erbe",
    "kind": "speciesTrait",
    "origin": "Tiefling",
    "description": "Du kennst den Zaubertrick Thaumaturgie. Ab der 3. Stufe kannst du dank dieses Merkmals einmal am Tag Höllischer Tadel wirken, einen Zauber des 2. Grades. Er steht dir erst nach einer langen Rast wieder zur Verfügung. Ab der 5. Stufe kannst du dank dieses Merkmals einmal am Tag den Zauber Dunkelheit wirken. Er steht dir erst nach einer langen Rast wieder zur Verfügung. Dein Attribut zum Zauberwirken ist dabei dein Charisma."
  },
  {
    "id": "2014:ringer",
    "slug": "ringer",
    "source": "srd51",
    "edition": "2014",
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
    "prerequisite": "Mindestens Stärke 13",
    "choice": null,
    "effects": [],
    "uses": null,
    "description": "Du hast die nötigen Fertigkeiten entwickelt, um dich im Nahkampf zu behaupten. Du erhältst folgende Vorteile:\n\n- Du bist bei Angriffswürfen gegen eine Kreatur, die du gepackt hast, im Vorteil.\n- Du kannst eine Aktion verwenden, um zu versuchen, eine von dir gepackte Kreatur niederzudrücken. Dazu musst du einen weiteren Ringenwurf ausführen. Bei einem Erfolg sind die Kreatur und du festgesetzt, bis sich das Ziel befreit hat.",
    "name": "Ringer",
    "kind": "feat",
    "origin": ""
  },
  {
    "id": "2014:tempeldiener-zufluchtsort-der-glaeubigen",
    "slug": "tempeldiener-zufluchtsort-der-glaeubigen",
    "source": "srd51",
    "edition": "2014",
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
    "featCategory": null,
    "prerequisite": null,
    "choice": null,
    "effects": [],
    "uses": null,
    "name": "Zufluchtsort der Gläubigen",
    "kind": "backgroundFeature",
    "origin": "Tempeldiener",
    "description": "Als Tempeldiener kannst du die Zeremonien deiner Gottheit ausführen und wirst von denen respektiert, die deinen Glauben teilen. Deine Abenteurergefährten und du könnt an jedem Tempel, Schrein und jeder anderen Stätte deiner Gottheit kostenlose Heilung und Fürsorge erhalten, wobei ihr die Komponenten für Zauber selbst bereitstellen müsst. Wer deine Religion teilt, wird dir und nur dir einen bescheidenen Lebensstil ermöglichen.\n\nDu könntest außerdem mit einem bestimmten Tempel deiner Gottheit oder einem Pantheon verbunden sein und dort auch deinen Wohnsitz haben. Vielleicht ist das der Tempel, in dem du einst gedient oder den du als neues Zuhause gefunden hast. In der Nähe deines Tempels kannst du die Priester zur Hilfe rufen, sofern sie dadurch nicht in Gefahr geraten und du dem Tempel weiterhin im Guten verbunden bist."
  },
  {
    "id": "2014:zauber-des-zirkels-arktis",
    "slug": "zauber-des-zirkels-arktis",
    "source": "srd51",
    "edition": "2014",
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
              "Dornenwuchs",
              "Person festhalten"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Schneesturm",
              "Verlangsamen"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Bewegungsfreiheit",
              "Eissturm"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Einswerden mit der Natur",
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
    "origin": "Zauber des Zirkels",
    "name": "Arktis",
    "description": ""
  },
  {
    "id": "2014:zauber-des-zirkels-gebirge",
    "slug": "zauber-des-zirkels-gebirge",
    "source": "srd51",
    "edition": "2014",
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
              "Dornenwuchs",
              "Spinnenklettern"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Blitz",
              "Mit Stein verschmelzen"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Stein formen",
              "Steinhaut"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Steinwand",
              "Wände passieren"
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
    "origin": "Zauber des Zirkels",
    "name": "Gebirge",
    "description": ""
  },
  {
    "id": "2014:zauber-des-zirkels-grasland",
    "slug": "zauber-des-zirkels-grasland",
    "source": "srd51",
    "edition": "2014",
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
              "Spurloses Gehen",
              "Unsichtbarkeit"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Hast",
              "Tageslicht"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Bewegungsfreiheit",
              "Weissagung"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Insektenplage",
              "Traum"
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
    "origin": "Zauber des Zirkels",
    "name": "Grasland",
    "description": ""
  },
  {
    "id": "2014:zauber-des-zirkels-kueste",
    "slug": "zauber-des-zirkels-kueste",
    "source": "srd51",
    "edition": "2014",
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
              "Spiegelbilder"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Auf Wasser gehen",
              "Wasser atmen"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Bewegungsfreiheit",
              "Wasser kontrollieren"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Ausspähung",
              "Elementar beschwören"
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
    "origin": "Zauber des Zirkels",
    "name": "Küste",
    "description": ""
  },
  {
    "id": "2014:zauber-des-zirkels-sumpf",
    "slug": "zauber-des-zirkels-sumpf",
    "source": "srd51",
    "edition": "2014",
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
              "Dunkelheit",
              "Säurepfeil"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Auf Wasser gehen",
              "Stinkende Wolke"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Bewegungsfreiheit",
              "Kreatur aufspüren"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Ausspähung",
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
    "origin": "Zauber des Zirkels",
    "name": "Sumpf",
    "description": ""
  },
  {
    "id": "2014:zauber-des-zirkels-wald",
    "slug": "zauber-des-zirkels-wald",
    "source": "srd51",
    "edition": "2014",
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
              "Rindenhaut",
              "Spinnenklettern"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Blitze herbeirufen",
              "Pflanzenwachstum"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Bewegungsfreiheit",
              "Weissagung"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Einswerden mit der Natur",
              "Hölzerner Weg"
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
    "origin": "Zauber des Zirkels",
    "name": "Wald",
    "description": ""
  },
  {
    "id": "2014:zauber-des-zirkels-wueste",
    "slug": "zauber-des-zirkels-wueste",
    "source": "srd51",
    "edition": "2014",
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
              "Stille",
              "Verschwimmen"
            ]
          },
          {
            "minLevel": 5,
            "names": [
              "Nahrung und Wasser erschaffen",
              "Schutz vor Energie"
            ]
          },
          {
            "minLevel": 7,
            "names": [
              "Plage",
              "Scheingelände"
            ]
          },
          {
            "minLevel": 9,
            "names": [
              "Insektenplage",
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
    "origin": "Zauber des Zirkels",
    "name": "Wüste",
    "description": ""
  },
  {
    "id": "2014:defensive-taktiken-der-horde-entkommen",
    "slug": "defensive-taktiken-der-horde-entkommen",
    "source": "srd51",
    "edition": "2014",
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
    "origin": "Defensive Taktiken",
    "name": "Der Horde entkommen",
    "description": "Gelegenheitsangriffe gegen dich sind im Nachteil."
  },
  {
    "id": "2014:defensive-taktiken-eiserner-wille",
    "slug": "defensive-taktiken-eiserner-wille",
    "source": "srd51",
    "edition": "2014",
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
    "kind": "subclassFeature",
    "origin": "Defensive Taktiken",
    "name": "Eiserner Wille",
    "description": "Du bist bei Rettungswürfen gegen Verängstigt im Vorteil."
  },
  {
    "id": "2014:defensive-taktiken-verteidigung-gegen-mehrfachangriffe",
    "slug": "defensive-taktiken-verteidigung-gegen-mehrfachangriffe",
    "source": "srd51",
    "edition": "2014",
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
    "origin": "Defensive Taktiken",
    "name": "Verteidigung gegen Mehrfachangriffe",
    "description": "Wenn dich eine Kreatur mit einem Angriff trifft, erhältst du für den Rest des Zuges einen Bonus von +4 auf deine RK gegen alle nachfolgenden Angriffe dieser Kreatur."
  },
  {
    "id": "2014:drakonische-abstammung-schwarz",
    "slug": "drakonische-abstammung-schwarz",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Schwarzer Drache: Schadensart Säure; Odemwaffe und Schadensresistenz richten sich nach dieser Art."
  },
  {
    "id": "2014:drakonische-abstammung-blau",
    "slug": "drakonische-abstammung-blau",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Blauer Drache: Schadensart Blitz; Odemwaffe und Schadensresistenz richten sich nach dieser Art."
  },
  {
    "id": "2014:drakonische-abstammung-messing",
    "slug": "drakonische-abstammung-messing",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Messinger Drache: Schadensart Feuer; Odemwaffe und Schadensresistenz richten sich nach dieser Art."
  },
  {
    "id": "2014:drakonische-abstammung-bronze",
    "slug": "drakonische-abstammung-bronze",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Bronzeer Drache: Schadensart Blitz; Odemwaffe und Schadensresistenz richten sich nach dieser Art."
  },
  {
    "id": "2014:drakonische-abstammung-kupfer",
    "slug": "drakonische-abstammung-kupfer",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Kupferer Drache: Schadensart Säure; Odemwaffe und Schadensresistenz richten sich nach dieser Art."
  },
  {
    "id": "2014:drakonische-abstammung-gold",
    "slug": "drakonische-abstammung-gold",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Golder Drache: Schadensart Feuer; Odemwaffe und Schadensresistenz richten sich nach dieser Art."
  },
  {
    "id": "2014:drakonische-abstammung-gruen",
    "slug": "drakonische-abstammung-gruen",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Grüner Drache: Schadensart Gift; Odemwaffe und Schadensresistenz richten sich nach dieser Art."
  },
  {
    "id": "2014:drakonische-abstammung-rot",
    "slug": "drakonische-abstammung-rot",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Roter Drache: Schadensart Feuer; Odemwaffe und Schadensresistenz richten sich nach dieser Art."
  },
  {
    "id": "2014:drakonische-abstammung-silber",
    "slug": "drakonische-abstammung-silber",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Silberer Drache: Schadensart Kälte; Odemwaffe und Schadensresistenz richten sich nach dieser Art."
  },
  {
    "id": "2014:drakonische-abstammung-weiss",
    "slug": "drakonische-abstammung-weiss",
    "source": "srd51",
    "edition": "2014",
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
    "description": "Weißer Drache: Schadensart Kälte; Odemwaffe und Schadensresistenz richten sich nach dieser Art."
  }
];
