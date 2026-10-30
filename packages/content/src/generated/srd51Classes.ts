// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.
import type { ClassDescription } from '@dnd/domain';

export const SRD51_CLASSES: readonly ClassDescription[] = [
  {
    "id": "srd51:barbar",
    "slug": "barbar",
    "source": "srd51",
    "edition": "2014",
    "key": "barbarian",
    "name": "Barbar",
    "hitDie": 12,
    "savingThrows": [
      "strength",
      "constitution"
    ],
    "skillChoice": {
      "count": 2,
      "options": [
        "animalHandling",
        "athletics",
        "intimidation",
        "nature",
        "perception",
        "survival"
      ]
    },
    "armorTraining": "Leichte und mittelschwere Rüstung, Schilde",
    "weaponProficiencies": "Einfache Waffen, Kriegswaffen",
    "toolProficiencies": null,
    "startingEquipment": "Du beginnst mit folgender Ausrüstung, zuzüglich zur Ausrüstung, die du über deinen Hintergrund erhältst:\n\n- (a) eine Zweihandaxt oder (b) eine beliebige Nahkampf-Kriegswaffe\n- (a) zwei Beile oder (b) eine beliebige einfache Waffe\n- Eine Entdeckerausrüstung und vier Wurfspeere",
    "spellcasting": null,
    "spellPreparation": null,
    "resources": [
      {
        "id": "barbarian.rage",
        "name": "Kampfrausch",
        "levels": {
          "from": 1,
          "to": 20
        },
        "uses": {
          "kind": "column",
          "column": "Kampfrausch-Anzahl"
        },
        "recharges": [
          {
            "on": "longRest",
            "amount": "all"
          }
        ]
      }
    ],
    "featLevels": [
      {
        "level": 4,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 8,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 12,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 16,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 19,
        "grant": "abilityScoreImprovement"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Merkmale",
        "Kampfrausch-Anzahl",
        "Kampfrausch-Schaden"
      ],
      "rows": [
        [
          "+2",
          "Kampfrausch, Ungerüstete Verteidigung",
          "2",
          "+2"
        ],
        [
          "+2",
          "Rücksichtsloser Angriff, Gefahrengespür",
          "2",
          "+2"
        ],
        [
          "+2",
          "Urtümlicher Pfad",
          "3",
          "+2"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "3",
          "+2"
        ],
        [
          "+3",
          "Zusätzlicher Angriff, Schnelle Bewegung",
          "3",
          "+2"
        ],
        [
          "+3",
          "Merkmal: Pfad",
          "4",
          "+2"
        ],
        [
          "+3",
          "Wilder Instinkt",
          "4",
          "+2"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "4",
          "+2"
        ],
        [
          "+4",
          "Brutaler kritischer Treffer (1 Würfel)",
          "4",
          "+3"
        ],
        [
          "+4",
          "Merkmal: Pfad",
          "4",
          "+3"
        ],
        [
          "+4",
          "Unerbittlicher Kampfrausch",
          "4",
          "+3"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "5",
          "+3"
        ],
        [
          "+5",
          "Brutaler kritischer Treffer (2 Würfel)",
          "5",
          "+3"
        ],
        [
          "+5",
          "Merkmal: Pfad",
          "5",
          "+3"
        ],
        [
          "+5",
          "Anhaltender Kampfrausch",
          "5",
          "+3"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "5",
          "+4"
        ],
        [
          "+6",
          "Brutaler kritischer Treffer (3 Würfel)",
          "6",
          "+4"
        ],
        [
          "+6",
          "Unbändige Stärke",
          "6",
          "+4"
        ],
        [
          "+6",
          "Attributswerterhöhung",
          "6",
          "+4"
        ],
        [
          "+6",
          "Meister der Wildnis",
          "Unbegrenzt",
          "+4"
        ]
      ]
    },
    "primaryAbilities": [
      "strength"
    ],
    "subclassLevel": 3
  },
  {
    "id": "srd51:barde",
    "slug": "barde",
    "source": "srd51",
    "edition": "2014",
    "key": "bard",
    "name": "Barde",
    "hitDie": 8,
    "savingThrows": [
      "dexterity",
      "charisma"
    ],
    "skillChoice": {
      "count": 3,
      "options": [
        "acrobatics",
        "animalHandling",
        "arcana",
        "athletics",
        "deception",
        "history",
        "insight",
        "intimidation",
        "investigation",
        "medicine",
        "nature",
        "perception",
        "performance",
        "persuasion",
        "religion",
        "sleightOfHand",
        "stealth",
        "survival"
      ]
    },
    "armorTraining": "Leichte Rüstung",
    "weaponProficiencies": "Einfache Waffen, Handarmbrüste, Langschwerter, Rapiere, Kurzschwerter",
    "toolProficiencies": "Drei Musikinstrumente deiner Wahl",
    "startingEquipment": "Du beginnst mit folgender Ausrüstung, zuzüglich zur Ausrüstung, die du über deinen Hintergrund erhältst:\n\n- (a) ein Rapier, (b) ein Langschwert oder (c) eine beliebige einfache Waffe\n- (a) eine Diplomatenausrüstung oder (b) eine Unterhaltungskünstler-Ausrüstung\n- (a) eine Laute oder (b) ein beliebiges anderes Musikinstrument\n- Lederrüstung und ein Dolch",
    "spellcasting": {
      "ability": "charisma",
      "progression": "full"
    },
    "spellPreparation": {
      "mode": "known",
      "spells": {
        "kind": "column",
        "column": "Bekannte Zauber"
      },
      "cantripsColumn": "Bekannte Zaubertricks"
    },
    "resources": [
      {
        "id": "bard.inspiration",
        "name": "Bardische Inspiration",
        "levels": {
          "from": 1,
          "to": 4
        },
        "uses": {
          "kind": "abilityModifier",
          "ability": "charisma",
          "bonus": 0,
          "minimum": 1
        },
        "recharges": [
          {
            "on": "longRest",
            "amount": "all"
          }
        ]
      },
      {
        "id": "bard.inspiration",
        "name": "Bardische Inspiration",
        "levels": {
          "from": 5,
          "to": 20
        },
        "uses": {
          "kind": "abilityModifier",
          "ability": "charisma",
          "bonus": 0,
          "minimum": 1
        },
        "recharges": [
          {
            "on": "shortRest",
            "amount": "all"
          }
        ]
      }
    ],
    "featLevels": [
      {
        "level": 4,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 8,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 12,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 16,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 19,
        "grant": "abilityScoreImprovement"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Merkmale",
        "Bekannte Zaubertricks",
        "Bekannte Zauber",
        "1.",
        "2.",
        "3.",
        "4.",
        "5.",
        "6.",
        "7.",
        "8.",
        "9."
      ],
      "rows": [
        [
          "+2",
          "Zauberwirken, Bardische Inspiration (W6)",
          "2",
          "4",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Alleskönner, Lied der Erholung (W6)",
          "2",
          "5",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Bardenschule, Expertise",
          "2",
          "6",
          "4",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "3",
          "7",
          "4",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Bardische Inspiration (W8), Quelle der Inspiration",
          "3",
          "8",
          "4",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Bannlied, Merkmal: Bardenschule",
          "3",
          "9",
          "4",
          "3",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "−",
          "3",
          "10",
          "4",
          "3",
          "3",
          "1",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "3",
          "11",
          "4",
          "3",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "Lied der Erholung (W8)",
          "3",
          "12",
          "4",
          "3",
          "3",
          "3",
          "1",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "Bardische Inspiration (W10), Expertise, Magische Geheimnisse",
          "4",
          "14",
          "4",
          "3",
          "3",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "−",
          "4",
          "15",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "4",
          "15",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "−",
          "−",
          "−"
        ],
        [
          "+5",
          "Lied der Erholung (W10)",
          "4",
          "16",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "−",
          "−"
        ],
        [
          "+5",
          "Magische Geheimnisse, Merkmal: Bardenschule",
          "4",
          "18",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "−",
          "−"
        ],
        [
          "+5",
          "Bardische Inspiration (W12)",
          "4",
          "19",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "−"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "4",
          "19",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "−"
        ],
        [
          "+6",
          "Lied der Erholung (W12)",
          "4",
          "20",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "Magische Geheimnisse",
          "4",
          "22",
          "4",
          "3",
          "3",
          "3",
          "3",
          "1",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "Attributswerterhöhung",
          "4",
          "22",
          "4",
          "3",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "Überlegene Inspiration",
          "4",
          "22",
          "4",
          "3",
          "3",
          "3",
          "3",
          "2",
          "2",
          "1",
          "1"
        ]
      ]
    },
    "primaryAbilities": [
      "charisma"
    ],
    "subclassLevel": 3
  },
  {
    "id": "srd51:kleriker",
    "slug": "kleriker",
    "source": "srd51",
    "edition": "2014",
    "key": "cleric",
    "name": "Kleriker",
    "hitDie": 8,
    "savingThrows": [
      "wisdom",
      "charisma"
    ],
    "skillChoice": {
      "count": 2,
      "options": [
        "history",
        "insight",
        "medicine",
        "persuasion",
        "religion"
      ]
    },
    "armorTraining": "Leichte und mittelschwere Rüstung, Schilde",
    "weaponProficiencies": "Einfache Waffen",
    "toolProficiencies": null,
    "startingEquipment": "Du beginnst mit folgender Ausrüstung, zuzüglich zur Ausrüstung, die du über deinen Hintergrund erhältst:\n\n- (a) ein Streitkolben oder (b) ein Kriegshammer (falls im Umgang geübt)\n- (a) Schuppenpanzer, (b) Lederrüstung oder (c)\n\nKettenpanzer (falls im Umgang geübt)\n\n- (a) eine leichte Armbrust und 20 Bolzen oder (b) eine beliebige einfache Waffe\n- (a) eine Priesterausrüstung oder (b) eine Entdeckerausrüstung\n- Ein Schild und ein heiliges Symbol",
    "spellcasting": {
      "ability": "wisdom",
      "progression": "full"
    },
    "spellPreparation": {
      "mode": "prepared",
      "spells": {
        "kind": "levelPlusModifier",
        "divisor": 1
      },
      "cantripsColumn": "Bekannte Zaubertricks"
    },
    "resources": [
      {
        "id": "cleric.channelDivinity",
        "name": "Göttliche Macht fokussieren",
        "levels": {
          "from": 2,
          "to": 20
        },
        "uses": {
          "kind": "steps",
          "steps": [
            [
              2,
              1
            ],
            [
              6,
              2
            ],
            [
              18,
              3
            ]
          ]
        },
        "recharges": [
          {
            "on": "shortRest",
            "amount": "all"
          }
        ]
      }
    ],
    "featLevels": [
      {
        "level": 4,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 8,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 12,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 16,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 19,
        "grant": "abilityScoreImprovement"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Merkmale",
        "Bekannte Zaubertricks",
        "1.",
        "2.",
        "3.",
        "4.",
        "5.",
        "6.",
        "7.",
        "8.",
        "9."
      ],
      "rows": [
        [
          "+2",
          "Zauberwirken, Göttliche Domäne",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Göttliche Macht fokussieren (1/Rast), Merkmal: Göttliche Domäne",
          "3",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "−",
          "3",
          "4",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "4",
          "4",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Untote zerstören (HG 1/2)",
          "4",
          "4",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Göttliche Macht fokussieren (2/Rast), Merkmal: Göttliche Domäne",
          "4",
          "4",
          "3",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "−",
          "4",
          "4",
          "3",
          "3",
          "1",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Attributswerterhöhung, Untote zerstören (HG 1), Merkmal: Göttliche Domäne",
          "4",
          "4",
          "3",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "−",
          "4",
          "4",
          "3",
          "3",
          "3",
          "1",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "Göttliche Intervention",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "Untote zerstören (HG 2)",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "−",
          "−",
          "−"
        ],
        [
          "+5",
          "−",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "−",
          "−"
        ],
        [
          "+5",
          "Untote zerstören (HG 3)",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "−",
          "−"
        ],
        [
          "+5",
          "−",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "−"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "−"
        ],
        [
          "+6",
          "Untote zerstören (HG 4), Merkmal: Göttliche Domäne",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "Göttliche Macht fokussieren (3/Rast)",
          "5",
          "4",
          "3",
          "3",
          "3",
          "3",
          "1",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "Attributswerterhöhung",
          "5",
          "4",
          "3",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "Verbesserte Göttliche Intervention",
          "5",
          "4",
          "3",
          "3",
          "3",
          "3",
          "2",
          "2",
          "1",
          "1"
        ]
      ]
    },
    "primaryAbilities": [
      "wisdom"
    ],
    "subclassLevel": 1
  },
  {
    "id": "srd51:druide",
    "slug": "druide",
    "source": "srd51",
    "edition": "2014",
    "key": "druid",
    "name": "Druide",
    "hitDie": 8,
    "savingThrows": [
      "intelligence",
      "wisdom"
    ],
    "skillChoice": {
      "count": 2,
      "options": [
        "animalHandling",
        "arcana",
        "insight",
        "medicine",
        "nature",
        "perception",
        "religion",
        "survival"
      ]
    },
    "armorTraining": "Leichte und mittelschwere Rüstung, Schilde (Druiden tragen keine Rüstungen oder Schilde aus Metall)",
    "weaponProficiencies": "Dolche, Kampfstäbe, Knüppel, Krummsäbel, Schleudern, Sicheln, Speere, Streitkolben, Wurfpfeile und Wurfspeere",
    "toolProficiencies": "Kräuterkundeausrüstung",
    "startingEquipment": "Du beginnst mit folgender Ausrüstung, zuzüglich zur Ausrüstung, die du über deinen Hintergrund erhältst:\n\n- (a) ein Holzschild oder (b) eine beliebige einfache Waffe\n- (a) ein Krummsäbel oder (b) eine beliebige Nahkampfwaffe\n- Lederrüstung, eine Entdeckerausrüstung und ein druidischer Fokus",
    "spellcasting": {
      "ability": "wisdom",
      "progression": "full"
    },
    "spellPreparation": {
      "mode": "prepared",
      "spells": {
        "kind": "levelPlusModifier",
        "divisor": 1
      },
      "cantripsColumn": "Bekannte Zaubertricks"
    },
    "resources": [
      {
        "id": "druid.wildShape",
        "name": "Tiergestalt",
        "levels": {
          "from": 2,
          "to": 19
        },
        "uses": {
          "kind": "steps",
          "steps": [
            [
              2,
              2
            ]
          ]
        },
        "recharges": [
          {
            "on": "shortRest",
            "amount": "all"
          }
        ]
      }
    ],
    "featLevels": [
      {
        "level": 4,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 8,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 12,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 16,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 19,
        "grant": "abilityScoreImprovement"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Merkmale",
        "Bekannte Zaubertricks",
        "1.",
        "2.",
        "3.",
        "4.",
        "5.",
        "6.",
        "7.",
        "8.",
        "9."
      ],
      "rows": [
        [
          "+2",
          "Druidisch, Zauberwirken",
          "2",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Tiergestalt, Druidenzirkel",
          "2",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "−",
          "2",
          "4",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Verbesserung: Tiergestalt, Attributswerterhöhung",
          "3",
          "4",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "−",
          "3",
          "4",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Merkmal: Druidenzirkel",
          "3",
          "4",
          "3",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "−",
          "3",
          "4",
          "3",
          "3",
          "1",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Verbesserung: Tiergestalt, Attributswerterhöhung",
          "3",
          "4",
          "3",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "−",
          "3",
          "4",
          "3",
          "3",
          "3",
          "1",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "Merkmal: Druidenzirkel",
          "4",
          "4",
          "3",
          "3",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "−",
          "4",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "4",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "−",
          "−",
          "−"
        ],
        [
          "+5",
          "−",
          "4",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1 1",
          "",
          "−",
          "−"
        ],
        [
          "+5",
          "Merkmal: Druidenzirkel",
          "4",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1 1",
          "",
          "−",
          "−"
        ],
        [
          "+5",
          "−",
          "4",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1 1",
          "",
          "−"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "4",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1 1",
          "",
          "−"
        ],
        [
          "+6",
          "−",
          "4",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "Zeitloser Körper, In Tiergestalt zaubern",
          "4",
          "4",
          "3",
          "3",
          "3",
          "3",
          "1",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "Attributswerterhöhung",
          "4",
          "4",
          "3",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "Erzdruide",
          "4",
          "4",
          "3",
          "3",
          "3",
          "3",
          "2",
          "2",
          "1",
          "1"
        ]
      ]
    },
    "primaryAbilities": [
      "wisdom"
    ],
    "subclassLevel": 2
  },
  {
    "id": "srd51:kaempfer",
    "slug": "kaempfer",
    "source": "srd51",
    "edition": "2014",
    "key": "fighter",
    "name": "Kämpfer",
    "hitDie": 10,
    "savingThrows": [
      "strength",
      "constitution"
    ],
    "skillChoice": {
      "count": 2,
      "options": [
        "acrobatics",
        "animalHandling",
        "athletics",
        "history",
        "insight",
        "intimidation",
        "perception",
        "survival"
      ]
    },
    "armorTraining": "Alle Rüstungen, Schilde",
    "weaponProficiencies": "Einfache Waffen, Kriegswaffen",
    "toolProficiencies": null,
    "startingEquipment": "Du beginnst mit folgender Ausrüstung, zuzüglich zur Ausrüstung, die du über deinen Hintergrund erhältst:\n\n- (a) Kettenpanzer oder (b) Lederrüstung und Langbogen mit 20 Pfeilen\n- (a) eine Kriegswaffe und ein Schild oder (b) zwei Kriegswaffen\n- (a) eine leichte Armbrust mit 20 Bolzen oder (b) zwei Beile\n- (a) eine Gewölbeforscherausrüstung oder (b) eine Entdeckerausrüstung",
    "spellcasting": null,
    "spellPreparation": null,
    "resources": [
      {
        "id": "fighter.secondWind",
        "name": "Durchschnaufen",
        "levels": {
          "from": 1,
          "to": 20
        },
        "uses": {
          "kind": "steps",
          "steps": [
            [
              1,
              1
            ]
          ]
        },
        "recharges": [
          {
            "on": "shortRest",
            "amount": "all"
          }
        ]
      },
      {
        "id": "fighter.actionSurge",
        "name": "Tatendrang",
        "levels": {
          "from": 2,
          "to": 20
        },
        "uses": {
          "kind": "steps",
          "steps": [
            [
              2,
              1
            ],
            [
              17,
              2
            ]
          ]
        },
        "recharges": [
          {
            "on": "shortRest",
            "amount": "all"
          }
        ]
      },
      {
        "id": "fighter.indomitable",
        "name": "Unbeugsamkeit",
        "levels": {
          "from": 9,
          "to": 20
        },
        "uses": {
          "kind": "steps",
          "steps": [
            [
              9,
              1
            ],
            [
              13,
              2
            ],
            [
              17,
              3
            ]
          ]
        },
        "recharges": [
          {
            "on": "longRest",
            "amount": "all"
          }
        ]
      }
    ],
    "featLevels": [
      {
        "level": 4,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 6,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 8,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 12,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 14,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 16,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 19,
        "grant": "abilityScoreImprovement"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Merkmale"
      ],
      "rows": [
        [
          "+2",
          "Kampfstil, Durchschnaufen"
        ],
        [
          "+2",
          "Tatendrang (einmalig)"
        ],
        [
          "+2",
          "Kampfarchetypen"
        ],
        [
          "+2",
          "Attributswerterhöhung"
        ],
        [
          "+3",
          "Zusätzlicher Angriff"
        ],
        [
          "+3",
          "Attributswerterhöhung"
        ],
        [
          "+3",
          "Merkmal: Kampfarchetyp"
        ],
        [
          "+3",
          "Attributswerterhöhung"
        ],
        [
          "+4",
          "Unbeugsamkeit (eine Anwendung)"
        ],
        [
          "+4",
          "Merkmal: Kampfarchetyp"
        ],
        [
          "+4",
          "Zusätzlicher Angriff (2)"
        ],
        [
          "+4",
          "Attributswerterhöhung"
        ],
        [
          "+5",
          "Unbeugsamkeit (zwei Anwendungen)"
        ],
        [
          "+5",
          "Attributswerterhöhung"
        ],
        [
          "+5",
          "Merkmal: Kampfarchetyp"
        ],
        [
          "+5",
          "Attributswerterhöhung"
        ],
        [
          "+6",
          "Tatendrang (zwei Anwendungen), Unbeugsamkeit (drei Anwendungen)"
        ],
        [
          "+6",
          "Merkmal: Kampfarchetyp"
        ],
        [
          "+6",
          "Attributswerterhöhung"
        ],
        [
          "+6",
          "Zusätzlicher Angriff (3)"
        ]
      ]
    },
    "primaryAbilities": [
      "strength",
      "dexterity"
    ],
    "subclassLevel": 3
  },
  {
    "id": "srd51:moench",
    "slug": "moench",
    "source": "srd51",
    "edition": "2014",
    "key": "monk",
    "name": "Mönch",
    "hitDie": 8,
    "savingThrows": [
      "strength",
      "dexterity"
    ],
    "skillChoice": {
      "count": 2,
      "options": [
        "acrobatics",
        "athletics",
        "history",
        "insight",
        "religion",
        "stealth"
      ]
    },
    "armorTraining": null,
    "weaponProficiencies": "Einfache Waffen, Kurzschwerter",
    "toolProficiencies": "Wähle ein Handwerkszeug oder ein Musikinstrument",
    "startingEquipment": "Du beginnst mit folgender Ausrüstung, zuzüglich zur Ausrüstung, die du über deinen Hintergrund erhältst:\n\n- (a) ein Kurzschwert oder (b) eine beliebige einfache Waffe\n- (a) eine Gewölbeforscherausrüstung oder (b) eine Entdeckerausrüstung\n- 10 Wurfpfeile",
    "spellcasting": null,
    "spellPreparation": null,
    "resources": [
      {
        "id": "monk.ki",
        "name": "Ki-Punkte",
        "levels": {
          "from": 2,
          "to": 20
        },
        "uses": {
          "kind": "column",
          "column": "Ki-Punkte"
        },
        "recharges": [
          {
            "on": "shortRest",
            "amount": "all"
          }
        ]
      }
    ],
    "featLevels": [
      {
        "level": 4,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 8,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 12,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 16,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 19,
        "grant": "abilityScoreImprovement"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Kampfkünste",
        "Ki-Punkte",
        "Ungerüstete Bewegung",
        "Merkmale"
      ],
      "rows": [
        [
          "+2",
          "1W4",
          "−",
          "−",
          "Ungerüstete Verteidigung, Kampfkünste"
        ],
        [
          "+2",
          "1W4",
          "2",
          "+3 Meter",
          "Ki, Ungerüstete Bewegung"
        ],
        [
          "+2",
          "1W4",
          "3",
          "+3 Meter",
          "Klostertradition, Geschosse abwehren"
        ],
        [
          "+2",
          "1W4",
          "4",
          "+3 Meter",
          "Attributswerterhöhung, Sturz abfedern"
        ],
        [
          "+3",
          "1W6",
          "5",
          "+3 Meter",
          "Zusätzlicher Angriff, Betäubender Schlag"
        ],
        [
          "+3",
          "1W6",
          "6",
          "+4,5 m",
          "Ki-Schläge, Merkmal: Klostertradition"
        ],
        [
          "+3",
          "1W6",
          "7",
          "+4,5 m",
          "Entrinnen, Ruhiger Geist"
        ],
        [
          "+3",
          "1W6",
          "8",
          "+4,5 m",
          "Attributswerterhöhung"
        ],
        [
          "+4",
          "1W6",
          "9",
          "+4,5 m",
          "Verbesserte ungerüstete Bewegung"
        ],
        [
          "+4",
          "1W6",
          "10",
          "+6 Meter",
          "Reinheit des Körpers"
        ],
        [
          "+4",
          "1W8",
          "11",
          "+6 Meter",
          "Merkmal: Klostertradition"
        ],
        [
          "+4",
          "1W8",
          "12",
          "+6 Meter",
          "Attributswerterhöhung"
        ],
        [
          "+5",
          "1W8",
          "13",
          "+6 Meter",
          "Sprache von Sonne und Mond"
        ],
        [
          "+5",
          "1W8",
          "14",
          "+7,5 Meter",
          "Diamantseele"
        ],
        [
          "+5",
          "1W8",
          "15",
          "+7,5 Meter",
          "Zeitloser Körper"
        ],
        [
          "+5",
          "1W8",
          "16",
          "+7,5 Meter",
          "Attributswerterhöhung"
        ],
        [
          "+6",
          "1W10",
          "17",
          "+7,5 Meter",
          "Merkmal: Klostertradition"
        ],
        [
          "+6",
          "1W10",
          "18",
          "+9 m",
          "Geist über Körper"
        ],
        [
          "+6",
          "1W10",
          "19",
          "+9 m",
          "Attributswerterhöhung"
        ],
        [
          "+6",
          "1W10",
          "20",
          "+9 m",
          "Perfektes Selbst"
        ]
      ]
    },
    "primaryAbilities": [
      "dexterity",
      "wisdom"
    ],
    "subclassLevel": 3
  },
  {
    "id": "srd51:paladin",
    "slug": "paladin",
    "source": "srd51",
    "edition": "2014",
    "key": "paladin",
    "name": "Paladin",
    "hitDie": 10,
    "savingThrows": [
      "wisdom",
      "charisma"
    ],
    "skillChoice": {
      "count": 2,
      "options": [
        "athletics",
        "insight",
        "intimidation",
        "medicine",
        "persuasion",
        "religion"
      ]
    },
    "armorTraining": "Alle Rüstungen, Schilde",
    "weaponProficiencies": "Einfache Waffen, Kriegswaffen",
    "toolProficiencies": null,
    "startingEquipment": "Du beginnst mit folgender Ausrüstung, zuzüglich zur Ausrüstung, die du über deinen Hintergrund erhältst:\n\n- (a) eine Kriegswaffe und ein Schild oder (b) zwei Kriegswaffen\n- (a) fünf Wurfspeere oder (b) eine beliebige einfache Nahkampfwaffe\n- (a) eine Priesterausrüstung oder (b) eine Entdeckerausrüstung\n- Ein Kettenpanzer und ein heiliges Symbol",
    "spellcasting": {
      "ability": "charisma",
      "progression": "half"
    },
    "spellPreparation": {
      "mode": "prepared",
      "spells": {
        "kind": "levelPlusModifier",
        "divisor": 2
      },
      "cantripsColumn": null
    },
    "resources": [
      {
        "id": "paladin.divineSense",
        "name": "Göttliches Gespür",
        "levels": {
          "from": 1,
          "to": 20
        },
        "uses": {
          "kind": "abilityModifier",
          "ability": "charisma",
          "bonus": 1,
          "minimum": 1
        },
        "recharges": [
          {
            "on": "longRest",
            "amount": "all"
          }
        ]
      },
      {
        "id": "paladin.layOnHands",
        "name": "Handauflegen",
        "levels": {
          "from": 1,
          "to": 20
        },
        "uses": {
          "kind": "perLevel",
          "factor": 5
        },
        "recharges": [
          {
            "on": "longRest",
            "amount": "all"
          }
        ]
      },
      {
        "id": "paladin.channelDivinity",
        "name": "Göttliche Macht fokussieren",
        "levels": {
          "from": 3,
          "to": 20
        },
        "uses": {
          "kind": "steps",
          "steps": [
            [
              3,
              1
            ]
          ]
        },
        "recharges": [
          {
            "on": "shortRest",
            "amount": "all"
          }
        ]
      }
    ],
    "featLevels": [
      {
        "level": 4,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 8,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 12,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 16,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 19,
        "grant": "abilityScoreImprovement"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Merkmale",
        "1.",
        "2.",
        "3.",
        "4.",
        "5."
      ],
      "rows": [
        [
          "+2",
          "Göttliches Gespür, Handauflegen",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Kampfstil, Zauberwirken, Göttliches Niederstrecken",
          "2",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Göttliche Gesundheit, Heiliger Schwur",
          "3",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "3",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Zusätzlicher Angriff",
          "4",
          "2",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Aura des Schutzes",
          "4",
          "2",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Merkmal: Heiliger Schwur",
          "4",
          "3",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "4",
          "3",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "−",
          "4",
          "3",
          "2",
          "−",
          "−"
        ],
        [
          "+4",
          "Aura der Tapferkeit",
          "4",
          "3",
          "2",
          "−",
          "−"
        ],
        [
          "+4",
          "Verbessertes Göttliches Niederstrecken",
          "4",
          "3",
          "3",
          "−",
          "−"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "4",
          "3",
          "3",
          "−",
          "−"
        ],
        [
          "+5",
          "−",
          "4",
          "3",
          "3",
          "1",
          "−"
        ],
        [
          "+5",
          "Reinigende Berührung",
          "4",
          "3",
          "3",
          "1",
          "−"
        ],
        [
          "+5",
          "Merkmal: Heiliger Schwur",
          "4",
          "3",
          "3",
          "2",
          "−"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "4",
          "3",
          "3",
          "2",
          "−"
        ],
        [
          "+6",
          "−",
          "4",
          "3",
          "3",
          "3",
          "1"
        ],
        [
          "+6",
          "Auraverbesserungen",
          "4",
          "3",
          "3",
          "3",
          "1"
        ],
        [
          "+6",
          "Attributswerterhöhung",
          "4",
          "3",
          "3",
          "3",
          "2"
        ],
        [
          "+6",
          "Merkmal: Heiliger Schwur",
          "4",
          "3",
          "3",
          "3",
          "2"
        ]
      ]
    },
    "primaryAbilities": [
      "strength",
      "charisma"
    ],
    "subclassLevel": 3
  },
  {
    "id": "srd51:waldlaeufer",
    "slug": "waldlaeufer",
    "source": "srd51",
    "edition": "2014",
    "key": "ranger",
    "name": "Waldläufer",
    "hitDie": 10,
    "savingThrows": [
      "strength",
      "dexterity"
    ],
    "skillChoice": {
      "count": 3,
      "options": [
        "animalHandling",
        "athletics",
        "insight",
        "investigation",
        "nature",
        "perception",
        "stealth",
        "survival"
      ]
    },
    "armorTraining": "Leichte und mittelschwere Rüstung, Schilde",
    "weaponProficiencies": "Einfache Waffen, Kriegswaffen",
    "toolProficiencies": null,
    "startingEquipment": "Du beginnst mit folgender Ausrüstung, zuzüglich zur Ausrüstung, die du über deinen Hintergrund erhältst:\n\n- (a) Schuppenpanzer oder (b) Lederrüstung\n- (a) zwei Kurzschwerter oder (b) zwei einfache Nahkampfwaffen\n- (a) eine Gewölbeforscherausrüstung oder (b) eine Entdeckerausrüstung\n- Ein Langbogen und ein Köcher mit 20 Pfeilen",
    "spellcasting": {
      "ability": "wisdom",
      "progression": "half"
    },
    "spellPreparation": {
      "mode": "known",
      "spells": {
        "kind": "column",
        "column": "Bekannte Zauber"
      },
      "cantripsColumn": null
    },
    "resources": [],
    "featLevels": [
      {
        "level": 4,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 8,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 12,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 16,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 19,
        "grant": "abilityScoreImprovement"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Merkmale",
        "Bekannte Zauber",
        "1.",
        "2.",
        "3.",
        "4.",
        "5."
      ],
      "rows": [
        [
          "+2",
          "Erzfeind, Bevorzugtes Gelände",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Kampfstil, Zauberwirken",
          "2",
          "2",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Waldläuferarchetyp, Urtümliche Wahrnehmung",
          "3",
          "3",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "3",
          "3",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Zusätzlicher Angriff",
          "4",
          "4",
          "2",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Verbesserungen: Erzfeind und Bevorzugtes Gelände",
          "4",
          "4",
          "2",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Merkmal: Waldläuferarchetyp",
          "5",
          "4",
          "3",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Attributswerterhöhung, Sicherer Schritt",
          "5",
          "4",
          "3",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "−",
          "6",
          "4",
          "3",
          "2",
          "−",
          "−"
        ],
        [
          "+4",
          "Verbesserung: Bevorzugtes Gelände, Tarnung",
          "6",
          "4",
          "3",
          "2",
          "−",
          "−"
        ],
        [
          "+4",
          "Merkmal: Waldläuferarchetyp",
          "7",
          "4",
          "3",
          "3",
          "−",
          "−"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "7",
          "4",
          "3",
          "3",
          "−",
          "−"
        ],
        [
          "+5",
          "−",
          "8",
          "4",
          "3",
          "3",
          "1",
          "−"
        ],
        [
          "+5",
          "Verbesserung: Erzfeind, Verschwinden",
          "8",
          "4",
          "3",
          "3",
          "1",
          "−"
        ],
        [
          "+5",
          "Merkmal: Waldläuferarchetyp",
          "9",
          "4",
          "3",
          "3",
          "2",
          "−"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "9",
          "4",
          "3",
          "3",
          "2",
          "−"
        ],
        [
          "+6",
          "−",
          "10",
          "4",
          "3",
          "3",
          "3",
          "1"
        ],
        [
          "+6",
          "Wildes Gespür",
          "10",
          "4",
          "3",
          "3",
          "3",
          "1"
        ],
        [
          "+6",
          "Attributswerterhöhung",
          "11",
          "4",
          "3",
          "3",
          "3",
          "2"
        ],
        [
          "+6",
          "Feindestöter",
          "11",
          "4",
          "3",
          "3",
          "3",
          "2"
        ]
      ]
    },
    "primaryAbilities": [
      "dexterity",
      "wisdom"
    ],
    "subclassLevel": 3
  },
  {
    "id": "srd51:schurke",
    "slug": "schurke",
    "source": "srd51",
    "edition": "2014",
    "key": "rogue",
    "name": "Schurke",
    "hitDie": 8,
    "savingThrows": [
      "dexterity",
      "intelligence"
    ],
    "skillChoice": {
      "count": 4,
      "options": [
        "acrobatics",
        "athletics",
        "deception",
        "insight",
        "intimidation",
        "investigation",
        "perception",
        "performance",
        "persuasion",
        "sleightOfHand",
        "stealth"
      ]
    },
    "armorTraining": "Leichte Rüstung",
    "weaponProficiencies": "Einfache Waffen, Handarmbrüste, Langschwerter, Rapiere, Kurzschwerter",
    "toolProficiencies": "Diebeswerkzeug",
    "startingEquipment": "Du beginnst mit folgender Ausrüstung, zuzüglich zur Ausrüstung, die du über deinen Hintergrund erhältst:\n\n- (a) ein Rapier oder (b) ein Kurzschwert\n- (a) ein Kurzbogen mit Köcher und 20 Pfeilen oder (b) ein Kurzschwert\n- (a) eine Einbrecherausrüstung, (b)\n\nGewölbeforscherausrüstung oder (c) eine\n\nEntdeckerausrüstung\n\n- (a) Lederrüstung, zwei Dolche und Diebeswerkzeug",
    "spellcasting": null,
    "spellPreparation": null,
    "resources": [
      {
        "id": "rogue.strokeOfLuck",
        "name": "Glückstreffer",
        "levels": {
          "from": 20,
          "to": 20
        },
        "uses": {
          "kind": "steps",
          "steps": [
            [
              20,
              1
            ]
          ]
        },
        "recharges": [
          {
            "on": "shortRest",
            "amount": "all"
          }
        ]
      }
    ],
    "featLevels": [
      {
        "level": 4,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 8,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 10,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 12,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 16,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 19,
        "grant": "abilityScoreImprovement"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Hinterhältiger Angriff",
        "Merkmale"
      ],
      "rows": [
        [
          "+2",
          "1W6",
          "Diebessprache, Expertise, Hinterhältiger Angriff"
        ],
        [
          "+2",
          "1W6",
          "Raffinierte Aktion"
        ],
        [
          "+2",
          "2W6",
          "Schurkenarchetyp"
        ],
        [
          "+2",
          "2W6",
          "Attributswerterhöhung"
        ],
        [
          "+3",
          "3W6",
          "Unglaubliches Ausweichen"
        ],
        [
          "+3",
          "3W6",
          "Expertise"
        ],
        [
          "+3",
          "4W6",
          "Entrinnen"
        ],
        [
          "+3",
          "4W6",
          "Attributswerterhöhung"
        ],
        [
          "+4",
          "5W6",
          "Merkmal: Schurkenarchetyp"
        ],
        [
          "+4",
          "5W6",
          "Attributswerterhöhung"
        ],
        [
          "+4",
          "6W6",
          "Verlässliches Talent"
        ],
        [
          "+4",
          "6W6",
          "Attributswerterhöhung"
        ],
        [
          "+5",
          "7W6",
          "Merkmal: Schurkenarchetyp"
        ],
        [
          "+5",
          "7W6",
          "Blindgespür"
        ],
        [
          "+5",
          "8W6",
          "Entschlüpfender Geist"
        ],
        [
          "+5",
          "8W6",
          "Attributswerterhöhung"
        ],
        [
          "+6",
          "9W6",
          "Merkmal: Schurkenarchetyp"
        ],
        [
          "+6",
          "9W6",
          "Schwer zu fassen"
        ],
        [
          "+6",
          "10W6",
          "Attributswerterhöhung"
        ],
        [
          "+6",
          "10W6",
          "Glückstreffer"
        ]
      ]
    },
    "primaryAbilities": [
      "dexterity"
    ],
    "subclassLevel": 3
  },
  {
    "id": "srd51:zauberer",
    "slug": "zauberer",
    "source": "srd51",
    "edition": "2014",
    "key": "sorcerer",
    "name": "Zauberer",
    "hitDie": 6,
    "savingThrows": [
      "constitution",
      "charisma"
    ],
    "skillChoice": {
      "count": 2,
      "options": [
        "arcana",
        "deception",
        "insight",
        "intimidation",
        "persuasion",
        "religion"
      ]
    },
    "armorTraining": null,
    "weaponProficiencies": "Dolche, Kampfstab, leichte Armbrüste, Pfeile, Schlingen",
    "toolProficiencies": null,
    "startingEquipment": "Du beginnst mit folgender Ausrüstung, zuzüglich zur Ausrüstung, die du über deinen Hintergrund erhältst:\n\n- (a) eine leichte Armbrust und 20 Bolzen oder (b) eine beliebige einfache Waffe\n- (a) ein Materialkomponentenbeutel oder (b) ein arkaner Fokus\n- (a) eine Gewölbeforscherausrüstung oder (b) eine Entdeckerausrüstung\n- Zwei Dolche",
    "spellcasting": {
      "ability": "charisma",
      "progression": "full"
    },
    "spellPreparation": {
      "mode": "known",
      "spells": {
        "kind": "column",
        "column": "Bekannte Zauber"
      },
      "cantripsColumn": "Bekannte Zaubertricks"
    },
    "resources": [
      {
        "id": "sorcerer.sorceryPoints",
        "name": "Zaubereipunkte",
        "levels": {
          "from": 2,
          "to": 20
        },
        "uses": {
          "kind": "column",
          "column": "Zaubereipunkte"
        },
        "recharges": [
          {
            "on": "longRest",
            "amount": "all"
          }
        ]
      }
    ],
    "featLevels": [
      {
        "level": 4,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 8,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 12,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 16,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 19,
        "grant": "abilityScoreImprovement"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Zaubereipunkte",
        "Merkmale",
        "Bekannte Zaubertricks",
        "Bekannte Zauber",
        "1.",
        "2.",
        "3.",
        "4.",
        "5.",
        "6.",
        "7.",
        "8.",
        "9."
      ],
      "rows": [
        [
          "+2",
          "−",
          "Zauberwirken, Ursprung der Zauberei",
          "4",
          "2",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "2",
          "Quelle der Magie",
          "4",
          "3",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "3",
          "Metamagie",
          "4",
          "4",
          "4",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "4",
          "Attributswerterhöhung",
          "5",
          "5",
          "4",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "5",
          "−",
          "5",
          "6",
          "4",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "6",
          "Merkmal: Ursprung der Zauberei",
          "5",
          "7",
          "4",
          "3",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "7",
          "−",
          "5",
          "8",
          "4",
          "3",
          "3",
          "1",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "8",
          "Attributswerterhöhung",
          "5",
          "9",
          "4",
          "3",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "9",
          "−",
          "5",
          "10",
          "4",
          "3",
          "3",
          "3",
          "1",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "10",
          "Metamagie",
          "6",
          "11",
          "4",
          "3",
          "3",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "11",
          "−",
          "6",
          "12",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "12",
          "Attributswerterhöhung",
          "6",
          "12",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "−",
          "−",
          "−"
        ],
        [
          "+5",
          "13",
          "−",
          "6",
          "13",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "−",
          "−"
        ],
        [
          "+5",
          "14",
          "Merkmal: Ursprung der Zauberei",
          "6",
          "13",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "−",
          "−"
        ],
        [
          "+5",
          "15",
          "−",
          "6",
          "14",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "−"
        ],
        [
          "+5",
          "16",
          "Attributswerterhöhung",
          "6",
          "14",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "−"
        ],
        [
          "+6",
          "17",
          "Metamagie",
          "6",
          "15",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "18",
          "Merkmal: Ursprung der Zauberei",
          "6",
          "15",
          "4",
          "3",
          "3",
          "3",
          "3",
          "1",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "19",
          "Attributswerterhöhung",
          "6",
          "15",
          "4",
          "3",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "20",
          "Zaubereiauffrischung",
          "6",
          "15",
          "4",
          "3",
          "3",
          "3",
          "3",
          "2",
          "2",
          "1",
          "1"
        ]
      ]
    },
    "primaryAbilities": [
      "charisma"
    ],
    "subclassLevel": 1
  },
  {
    "id": "srd51:hexenmeister",
    "slug": "hexenmeister",
    "source": "srd51",
    "edition": "2014",
    "key": "warlock",
    "name": "Hexenmeister",
    "hitDie": 8,
    "savingThrows": [
      "wisdom",
      "charisma"
    ],
    "skillChoice": {
      "count": 2,
      "options": [
        "arcana",
        "deception",
        "history",
        "intimidation",
        "investigation",
        "nature",
        "religion"
      ]
    },
    "armorTraining": "Leichte Rüstung",
    "weaponProficiencies": "Einfache Waffen",
    "toolProficiencies": null,
    "startingEquipment": "Du beginnst mit folgender Ausrüstung, zuzüglich zur Ausrüstung, die du über deinen Hintergrund erhältst:\n\n- (a) eine leichte Armbrust und 20 Bolzen oder (b) eine beliebige einfache Waffe\n- (a) ein Materialkomponentenbeutel oder (b) ein arkaner Fokus\n- (a) eine Gelehrtenausrüstung oder (b) eine Gewölbeforscherausrüstung\n- Eine Lederrüstung, eine beliebige einfache Waffe und zwei Dolche",
    "spellcasting": {
      "ability": "charisma",
      "progression": "pact"
    },
    "spellPreparation": {
      "mode": "known",
      "spells": {
        "kind": "column",
        "column": "Bekannte Zauber"
      },
      "cantripsColumn": "Bekannte Zaubertricks"
    },
    "resources": [],
    "featLevels": [
      {
        "level": 4,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 8,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 12,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 16,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 19,
        "grant": "abilityScoreImprovement"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Merkmale",
        "Bekannte Zaubertricks",
        "Bekannte Zauber",
        "Zauberplätze",
        "Grad der Plätze",
        "Bekannte Anrufungen"
      ],
      "rows": [
        [
          "+2",
          "Außerweltlicher Schutzherr, Paktmagie",
          "2",
          "2",
          "1",
          "1.",
          "−"
        ],
        [
          "+2",
          "Schauerliche Anrufungen",
          "2",
          "3",
          "2",
          "1.",
          "2"
        ],
        [
          "+2",
          "Segen des Pakts",
          "2",
          "4",
          "2",
          "2.",
          "2"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "3",
          "5",
          "2",
          "2.",
          "2"
        ],
        [
          "+3",
          "−",
          "3",
          "6",
          "2",
          "3.",
          "3"
        ],
        [
          "+3",
          "Merkmal: Außerweltlicher Schutzherr",
          "3",
          "7",
          "2",
          "3.",
          "3"
        ],
        [
          "+3",
          "−",
          "3",
          "8",
          "2",
          "4.",
          "4"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "3",
          "9",
          "2",
          "4.",
          "4"
        ],
        [
          "+4",
          "−",
          "3",
          "10",
          "2",
          "5.",
          "5"
        ],
        [
          "+4",
          "Merkmal: Außerweltlicher Schutzherr",
          "4",
          "10",
          "2",
          "5.",
          "5"
        ],
        [
          "+4",
          "Mystisches Arkanum (6. Grad)",
          "4",
          "11",
          "3",
          "5.",
          "5"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "4",
          "11",
          "3",
          "5.",
          "6"
        ],
        [
          "+5",
          "Mystisches Arkanum (7. Grad)",
          "4",
          "12",
          "3",
          "5.",
          "6"
        ],
        [
          "+5",
          "Merkmal: Außerweltlicher Schutzherr",
          "4",
          "12",
          "3",
          "5.",
          "6"
        ],
        [
          "+5",
          "Mystisches Arkanum (8. Grad)",
          "4",
          "13",
          "3",
          "5.",
          "7"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "4",
          "13",
          "3",
          "5.",
          "7"
        ],
        [
          "+6",
          "Mystisches Arkanum (9. Grad)",
          "4",
          "14",
          "4",
          "5.",
          "7"
        ],
        [
          "+6",
          "−",
          "4",
          "14",
          "4",
          "5.",
          "8"
        ],
        [
          "+6",
          "Attributswerterhöhung",
          "4",
          "15",
          "4",
          "5.",
          "8"
        ],
        [
          "+6",
          "Mystischer Meister",
          "4",
          "15",
          "4",
          "5.",
          "8"
        ]
      ]
    },
    "primaryAbilities": [
      "charisma"
    ],
    "subclassLevel": 1
  },
  {
    "id": "srd51:magier",
    "slug": "magier",
    "source": "srd51",
    "edition": "2014",
    "key": "wizard",
    "name": "Magier",
    "hitDie": 6,
    "savingThrows": [
      "intelligence",
      "wisdom"
    ],
    "skillChoice": {
      "count": 2,
      "options": [
        "arcana",
        "history",
        "insight",
        "investigation",
        "medicine",
        "religion"
      ]
    },
    "armorTraining": null,
    "weaponProficiencies": "Dolche, Kampfstäbe, leichte Armbrüste, Schleudern, Wurfpfeile",
    "toolProficiencies": null,
    "startingEquipment": "Du beginnst mit folgender Ausrüstung, zuzüglich zur Ausrüstung, die du über deinen Hintergrund erhältst:\n\n- (a) ein Kampfstab oder (b) ein Dolch\n- (a) ein Materialkomponentenbeutel oder (b) ein arkaner Fokus\n- (a) eine Gelehrtenausrüstung oder (b) eine Entdeckerausrüstung\n- Ein Zauberbuch",
    "spellcasting": {
      "ability": "intelligence",
      "progression": "full"
    },
    "spellPreparation": {
      "mode": "spellbook",
      "spells": {
        "kind": "levelPlusModifier",
        "divisor": 1
      },
      "cantripsColumn": "Bekannte Zaubertricks"
    },
    "resources": [
      {
        "id": "wizard.arcaneRecovery",
        "name": "Arkane Erholung",
        "levels": {
          "from": 1,
          "to": 20
        },
        "uses": {
          "kind": "steps",
          "steps": [
            [
              1,
              1
            ]
          ]
        },
        "recharges": [
          {
            "on": "longRest",
            "amount": "all"
          }
        ]
      }
    ],
    "featLevels": [
      {
        "level": 4,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 8,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 12,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 16,
        "grant": "abilityScoreImprovement"
      },
      {
        "level": 19,
        "grant": "abilityScoreImprovement"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Merkmale",
        "Bekannte Zaubertricks",
        "1.",
        "2.",
        "3.",
        "4.",
        "5.",
        "6.",
        "7.",
        "8.",
        "9."
      ],
      "rows": [
        [
          "+2",
          "Zauberwirken, Arkane Erholung",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Arkane Tradition",
          "3",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "−",
          "3",
          "4",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "4",
          "4",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "−",
          "4",
          "4",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Merkmal: Arkane Tradition",
          "4",
          "4",
          "3",
          "3",
          "−",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "−",
          "4",
          "4",
          "3",
          "3",
          "1",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "4",
          "4",
          "3",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "−",
          "4",
          "4",
          "3",
          "3",
          "3",
          "1",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "Merkmal: Arkane Tradition",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "−",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "−",
          "−",
          "−"
        ],
        [
          "+5",
          "−",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "−",
          "−"
        ],
        [
          "+5",
          "Merkmal: Arkane Tradition",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "−",
          "−"
        ],
        [
          "+5",
          "−",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "−"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "−"
        ],
        [
          "+6",
          "−",
          "5",
          "4",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "Zaubermeisterschaft",
          "5",
          "4",
          "3",
          "3",
          "3",
          "3",
          "1",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "Attributswerterhöhung",
          "5",
          "4",
          "3",
          "3",
          "3",
          "3",
          "2",
          "1",
          "1",
          "1"
        ],
        [
          "+6",
          "Lieblingszauber",
          "5",
          "4",
          "3",
          "3",
          "3",
          "3",
          "2",
          "2",
          "1",
          "1"
        ]
      ]
    },
    "primaryAbilities": [
      "intelligence"
    ],
    "subclassLevel": 2
  }
];
