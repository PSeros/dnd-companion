// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.
import type { ClassDescription } from '@dnd/domain';

export const SRD521_CLASSES: readonly ClassDescription[] = [
  {
    "id": "srd521:barbar",
    "slug": "barbar",
    "source": "srd521",
    "edition": "2024",
    "key": "barbarian",
    "name": "Barbar",
    "hitDie": 12,
    "primaryAbilities": [
      "strength"
    ],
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
    "armorTraining": "Leichte und mittelschwere Rüstungen und Schilde",
    "weaponProficiencies": "Einfache Waffen und Kriegswaffen",
    "toolProficiencies": null,
    "startingEquipment": "Wähle A oder B aus: (A) Zweihandaxt, vier Beile, Entdeckerausrüstung und 15 GM oder (B) 75 GM",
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
            "on": "shortRest",
            "amount": 1
          },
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
        "grant": "epicBoon"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Klassenmerkmale",
        "Kampfrausch-Anzahl",
        "Kampfrausch-Schaden",
        "Waffenbeherrschung"
      ],
      "rows": [
        [
          "+2",
          "Kampfrausch, Ungerüstete Verteidigung, Waffenbeherrschung",
          "2",
          "+2",
          "2"
        ],
        [
          "+2",
          "Gefahrengespür, Rücksichtsloser Angriff",
          "2",
          "+2",
          "2"
        ],
        [
          "+2",
          "Barbaren-Unterklasse, Urwissen",
          "3",
          "+2",
          "2"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "3",
          "+2",
          "3"
        ],
        [
          "+3",
          "Zusätzlicher Angriff, Schnelle Bewegung",
          "3",
          "+2",
          "3"
        ],
        [
          "+3",
          "Unterklassenmerkmal",
          "4",
          "+2",
          "3"
        ],
        [
          "+3",
          "Instinktiver Sprung, Wilder Instinkt",
          "4",
          "+2",
          "3"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "4",
          "+2",
          "3"
        ],
        [
          "+4",
          "Brutaler Hieb",
          "4",
          "+3",
          "3"
        ],
        [
          "+4",
          "Unterklassenmerkmal",
          "4",
          "+3",
          "4"
        ],
        [
          "+4",
          "Unerbittlicher Kampfrausch",
          "4",
          "+3",
          "4"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "5",
          "+3",
          "4"
        ],
        [
          "+5",
          "Verbesserter Brutaler Hieb",
          "5",
          "+3",
          "4"
        ],
        [
          "+5",
          "Unterklassenmerkmal",
          "5",
          "+3",
          "4"
        ],
        [
          "+5",
          "Anhaltender Kampfrausch",
          "5",
          "+3",
          "4"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "5",
          "+4",
          "4"
        ],
        [
          "+6",
          "Verbesserter Brutaler Hieb",
          "6",
          "+4",
          "4"
        ],
        [
          "+6",
          "Unbändige Stärke",
          "6",
          "+4",
          "4"
        ],
        [
          "+6",
          "Epische Gabe",
          "6",
          "+4",
          "4"
        ],
        [
          "+6",
          "Meister der Wildnis",
          "6",
          "+4",
          "4"
        ]
      ]
    },
    "subclassLevel": 3
  },
  {
    "id": "srd521:barde",
    "slug": "barde",
    "source": "srd521",
    "edition": "2024",
    "key": "bard",
    "name": "Barde",
    "hitDie": 8,
    "primaryAbilities": [
      "charisma"
    ],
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
    "weaponProficiencies": "Einfache Waffen",
    "toolProficiencies": "Dire Musikinstrumente deiner Wahl",
    "startingEquipment": "Wähle A oder B aus: (A) Lederrüstung, zwei Dolche, Musikinstrument deiner Wahl, Unterhaltungskünstler-Ausrüstung und 19 GM oder (B) 90 GM",
    "spellcasting": {
      "ability": "charisma",
      "progression": "full"
    },
    "spellPreparation": {
      "mode": "prepared",
      "spells": {
        "kind": "column",
        "column": "Vorbereitete Zauber"
      },
      "cantripsColumn": "Zaubertricks"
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
        "grant": "epicBoon"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Klassenmerkmale",
        "Bardenwürfel",
        "Zaubertricks",
        "Vorbereitete Zauber",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9"
      ],
      "rows": [
        [
          "+2",
          "Bardische Inspiration, Zauberwirken",
          "W6",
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
          "Alleskönner, Expertise",
          "W6",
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
          "Barden-Unterklasse",
          "W6",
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
          "W6",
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
          "Quelle der Inspiration",
          "W8",
          "3",
          "9",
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
          "Unterklassenmerkmal",
          "W8",
          "3",
          "10",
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
          "Bannlied",
          "W8",
          "3",
          "11",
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
          "W8",
          "3",
          "12",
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
          "Expertise",
          "W8",
          "3",
          "14",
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
          "Magische Geheimnisse",
          "W10",
          "4",
          "15",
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
          "W10",
          "4",
          "16",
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
          "W10",
          "4",
          "16",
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
          "W10",
          "4",
          "17",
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
          "Unterklassenmerkmal",
          "W10",
          "4",
          "17",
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
          "W12",
          "4",
          "18",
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
          "W12",
          "4",
          "18",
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
          "W12",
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
          "1"
        ],
        [
          "+6",
          "Überlegene Inspiration",
          "W12",
          "4",
          "20",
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
          "Epische Gabe",
          "W12",
          "4",
          "21",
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
          "Worte der Schöpfung",
          "W12",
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
    "subclassLevel": 3
  },
  {
    "id": "srd521:kleriker",
    "slug": "kleriker",
    "source": "srd521",
    "edition": "2024",
    "key": "cleric",
    "name": "Kleriker",
    "hitDie": 8,
    "primaryAbilities": [
      "wisdom"
    ],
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
    "armorTraining": "Leichte und mittelschwere Rüstungen und Schilde",
    "weaponProficiencies": "Einfache Waffen",
    "toolProficiencies": null,
    "startingEquipment": "Wähle A oder B aus: (A) Kettenhemd, Schild, Streitkolben, Heiliges Symbol, Priesterausrüstung und 7 GM oder (B) 110 GM",
    "spellcasting": {
      "ability": "wisdom",
      "progression": "full"
    },
    "spellPreparation": {
      "mode": "prepared",
      "spells": {
        "kind": "column",
        "column": "Vorbereitete Zauber"
      },
      "cantripsColumn": "Zaubertricks"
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
          "kind": "column",
          "column": "Göttliche Macht fokussieren"
        },
        "recharges": [
          {
            "on": "shortRest",
            "amount": 1
          },
          {
            "on": "longRest",
            "amount": "all"
          }
        ]
      },
      {
        "id": "cleric.divineIntervention",
        "name": "Göttliche Intervention",
        "levels": {
          "from": 10,
          "to": 20
        },
        "uses": {
          "kind": "steps",
          "steps": [
            [
              10,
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
        "grant": "epicBoon"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Klassenmerkmale",
        "Göttliche Macht fokussieren",
        "Zaubertricks",
        "Vorbereitete Zauber",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9"
      ],
      "rows": [
        [
          "+2",
          "Zauberwirken, Göttliche Ordnung",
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
          "−",
          "−"
        ],
        [
          "+2",
          "Göttliche Macht fokussieren",
          "2",
          "3",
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
          "Kleriker-Unterklasse",
          "2",
          "3",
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
          "2",
          "4",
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
          "Untote versengen",
          "2",
          "4",
          "9",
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
          "Unterklassenmerkmal",
          "3",
          "4",
          "10",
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
          "Gesegnete Schläge",
          "3",
          "4",
          "11",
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
          "4",
          "12",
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
          "14",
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
          "3",
          "5",
          "15",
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
          "3",
          "5",
          "16",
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
          "3",
          "5",
          "16",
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
          "3",
          "5",
          "17",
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
          "Verbesserte Gesegnete Schläge",
          "3",
          "5",
          "17",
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
          "3",
          "5",
          "18",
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
          "3",
          "5",
          "18",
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
          "Unterklassenmerkmal",
          "3",
          "5",
          "19",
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
          "−",
          "4",
          "5",
          "20",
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
          "Epische Gabe",
          "4",
          "5",
          "21",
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
          "Mächtige Göttliche Intervention",
          "4",
          "5",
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
    "subclassLevel": 3
  },
  {
    "id": "srd521:druide",
    "slug": "druide",
    "source": "srd521",
    "edition": "2024",
    "key": "druid",
    "name": "Druide",
    "hitDie": 8,
    "primaryAbilities": [
      "wisdom"
    ],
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
    "armorTraining": "Leichte Rüstung und Schilde",
    "weaponProficiencies": "Einfache Waffen",
    "toolProficiencies": "Kräuterkundeausrüstung",
    "startingEquipment": "Wähle A oder B aus: (A) Lederrüstung, Schild, Sichel, Druidischer Fokus (Kampfstab), Entdeckerausrüstung, Kräuterkundeausrüstung und 9 GM oder (B) 50 GM",
    "spellcasting": {
      "ability": "wisdom",
      "progression": "full"
    },
    "spellPreparation": {
      "mode": "prepared",
      "spells": {
        "kind": "column",
        "column": "Vorbereitete Zauber"
      },
      "cantripsColumn": "Zaubertricks"
    },
    "resources": [
      {
        "id": "druid.wildShape",
        "name": "Tiergestalt",
        "levels": {
          "from": 2,
          "to": 20
        },
        "uses": {
          "kind": "column",
          "column": "Tiergestalt"
        },
        "recharges": [
          {
            "on": "shortRest",
            "amount": 1
          },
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
        "grant": "epicBoon"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Klassenmerkmale",
        "Tiergestalt",
        "Zaubertricks",
        "Vorbereitete Zauber",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9"
      ],
      "rows": [
        [
          "+2",
          "Zauberwirken, Druidisch, Urtümliche Ordnung",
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
          "−",
          "−"
        ],
        [
          "+2",
          "Tiergestalt, Wilder Gefährte",
          "2",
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
          "Druiden-Unterklasse",
          "2",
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
          "2",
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
          "Wilde Wiederkehr",
          "2",
          "3",
          "9",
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
          "Unterklassenmerkmal",
          "3",
          "3",
          "10",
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
          "Elementare Wut",
          "3",
          "3",
          "11",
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
          "3",
          "12",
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
          "3",
          "14",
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
          "Unterklassenmerkmal",
          "3",
          "4",
          "15",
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
          "3",
          "4",
          "16",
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
          "3",
          "4",
          "16",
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
          "3",
          "4",
          "17",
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
          "Unterklassenmerkmal",
          "3",
          "4",
          "17",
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
          "Verbesserte Elementare Wut",
          "3",
          "4",
          "18",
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
          "3",
          "4",
          "18",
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
          "4",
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
          "1"
        ],
        [
          "+6",
          "In Tiergestalt zaubern",
          "4",
          "4",
          "20",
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
          "Epische Gabe",
          "4",
          "4",
          "21",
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
    "subclassLevel": 3
  },
  {
    "id": "srd521:kaempfer",
    "slug": "kaempfer",
    "source": "srd521",
    "edition": "2024",
    "key": "fighter",
    "name": "Kämpfer",
    "hitDie": 10,
    "primaryAbilities": [
      "strength",
      "dexterity"
    ],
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
        "persuasion",
        "survival"
      ]
    },
    "armorTraining": "Leichte, mittelschwere und schwere Rüstung sowie Schilde",
    "weaponProficiencies": "Einfache Waffen und Kriegswaffen",
    "toolProficiencies": null,
    "startingEquipment": "Wähle A, B oder C aus: (A) Kettenpanzer, Zweihands chwert, Flegel, acht Wurfspeere, Gewölbeforscherausrüstung und 4 GM oder (B) Beschlagene Lederrüstung, Krummsäbel, Kurzschwert, Langbogen, 20 Pfeile, Köcher, Gewölbeforscherausrüstung und 11 GM oder (C) 155 GM",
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
          "kind": "column",
          "column": "Durchschnaufen"
        },
        "recharges": [
          {
            "on": "shortRest",
            "amount": 1
          },
          {
            "on": "longRest",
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
        "grant": "epicBoon"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Klassenmerkmale",
        "Durchschnaufen",
        "Waffenbeherrschung"
      ],
      "rows": [
        [
          "+2",
          "Kampfstil, Durchschnaufen, Waffenbeherrschung",
          "2",
          "3"
        ],
        [
          "+2",
          "Taktisches Verständnis, Tatendrang (einmalig)",
          "2",
          "3"
        ],
        [
          "+2",
          "Kämpfer-Unterklasse",
          "2",
          "3"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "3",
          "4"
        ],
        [
          "+3",
          "Taktikwechsel, Zusätzlicher Angriff",
          "3",
          "4"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "3",
          "4"
        ],
        [
          "+3",
          "Unterklassenmerkmal",
          "3",
          "4"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "3",
          "4"
        ],
        [
          "+4",
          "Taktischer Meister, Unbeugsamkeit (eine Anwendung)",
          "3",
          "4"
        ],
        [
          "+4",
          "Unterklassenmerkmal",
          "4",
          "5"
        ],
        [
          "+4",
          "Zwei zusätzliche Angriffe",
          "4",
          "5"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "4",
          "5"
        ],
        [
          "+5",
          "Angriffsstudien, Unbeugsamkeit (zwei Anwendungen)",
          "4",
          "5"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "4",
          "5"
        ],
        [
          "+5",
          "Unterklassenmerkmal",
          "4",
          "5"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "4",
          "6"
        ],
        [
          "+6",
          "Tatendrang (zwei Anwendungen), Unbeugsamkeit (drei Anwendungen)",
          "4",
          "6"
        ],
        [
          "+6",
          "Unterklassenmerkmal",
          "4",
          "6"
        ],
        [
          "+6",
          "Epische Gabe",
          "4",
          "6"
        ],
        [
          "+6",
          "Drei zusätzliche Angriffe",
          "4",
          "6"
        ]
      ]
    },
    "subclassLevel": 3
  },
  {
    "id": "srd521:moench",
    "slug": "moench",
    "source": "srd521",
    "edition": "2024",
    "key": "monk",
    "name": "Mönch",
    "hitDie": 8,
    "primaryAbilities": [
      "dexterity",
      "wisdom"
    ],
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
    "weaponProficiencies": "Einfache Waffen und Kriegswaffen mit der Eigenschaft Leicht",
    "toolProficiencies": "Wähle eine Art von Handwerkszeug oder ein Musikinstrument aus",
    "startingEquipment": "Wähle A oder B aus: (A) Speer, fünf Dolche, Handwerkszeug oder Musikinstrument (im Rahmen von „Übung im Umgang mit Werkzeug“ oben ausgewählt), Entdeckerausrüstung und 11 GM oder (B) 50 GM",
    "spellcasting": null,
    "spellPreparation": null,
    "resources": [
      {
        "id": "monk.focus",
        "name": "Fokuspunkte",
        "levels": {
          "from": 2,
          "to": 20
        },
        "uses": {
          "kind": "column",
          "column": "Fokuspunkte"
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
        "grant": "epicBoon"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Klassenmerkmale",
        "Kampfkünste",
        "Fokuspunkte",
        "Ungerüstete Bewegung"
      ],
      "rows": [
        [
          "+2",
          "Kampfkünste, Ungerüstete Verteidigung",
          "1W6",
          "−",
          "−"
        ],
        [
          "+2",
          "Mönchsfokus, Ungerüstete Bewegung, Unglaublicher Stoffwechsel",
          "1W6",
          "2",
          "+3 m"
        ],
        [
          "+2",
          "Angriffe umleiten, Mönch-Unterklasse",
          "1W6",
          "3",
          "+3 m"
        ],
        [
          "+2",
          "Attributswerterhöhung, Sturz abfedern",
          "1W6",
          "4",
          "+3 m"
        ],
        [
          "+3",
          "Betäubender Schlag, Zusätzlicher Angriff",
          "1W8",
          "5",
          "+3 m"
        ],
        [
          "+3",
          "Mächtige Schläge, Unterklassenmerkmal",
          "1W8",
          "6",
          "+4,5 m"
        ],
        [
          "+3",
          "Entrinnen",
          "1W8",
          "7",
          "+4,5 m"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "1W8",
          "8",
          "+4,5 m"
        ],
        [
          "+4",
          "Akrobatische Bewegung",
          "1W8",
          "9",
          "+4,5 m"
        ],
        [
          "+4",
          "Erhöhter Fokus, Selbstwiederherstellung",
          "1W8",
          "10",
          "+6 m"
        ],
        [
          "+4",
          "Unterklassenmerkmal",
          "1W10",
          "11",
          "+6 m"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "1W10",
          "12",
          "+6 m"
        ],
        [
          "+5",
          "Energie umleiten",
          "1W10",
          "13",
          "+6 m"
        ],
        [
          "+5",
          "Der disziplinierte Überlebende",
          "1W10",
          "14",
          "+7,5 m"
        ],
        [
          "+5",
          "Perfekter Fokus",
          "1W10",
          "15",
          "+7,5 m"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "1W10",
          "16",
          "+7,5 m"
        ],
        [
          "+6",
          "Unterklassenmerkmal",
          "1W12",
          "17",
          "+7,5 m"
        ],
        [
          "+6",
          "Überlegene Verteidigung",
          "1W12",
          "18",
          "+9 m"
        ],
        [
          "+6",
          "Epische Gabe",
          "1W12",
          "19",
          "+9 m"
        ],
        [
          "+6",
          "Körper und Geist",
          "1W12",
          "20",
          "+9 m"
        ]
      ]
    },
    "subclassLevel": 3
  },
  {
    "id": "srd521:paladin",
    "slug": "paladin",
    "source": "srd521",
    "edition": "2024",
    "key": "paladin",
    "name": "Paladin",
    "hitDie": 10,
    "primaryAbilities": [
      "strength",
      "charisma"
    ],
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
    "armorTraining": "Leichte, mittelschwere und schwere Rüstung sowie Schilde",
    "weaponProficiencies": "Einfache Waffen und Kriegswaffen",
    "toolProficiencies": null,
    "startingEquipment": "Wähle A oder B aus: (A) Kettenpanzer, Schild, Langschwert, sechs Wurfspeere, Heiliges Symbol, Priesterausrüstung und 9 GM oder (B) 150 GM",
    "spellcasting": {
      "ability": "charisma",
      "progression": "half"
    },
    "spellPreparation": {
      "mode": "prepared",
      "spells": {
        "kind": "column",
        "column": "Vorbereitete Zauber"
      },
      "cantripsColumn": null
    },
    "resources": [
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
          "kind": "column",
          "column": "Göttliche Macht fokussieren"
        },
        "recharges": [
          {
            "on": "shortRest",
            "amount": 1
          },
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
        "grant": "epicBoon"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Klassenmerkmale",
        "Göttliche Macht fokussieren",
        "Vorbereitete Zauber",
        "1",
        "2",
        "3",
        "4",
        "5"
      ],
      "rows": [
        [
          "+2",
          "Handauflegen, Waffenbeherrschung, Zauberwirken",
          "−",
          "2",
          "2",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Kampfstil, Paladin-Niederstrecken",
          "−",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Göttliche Macht fokussieren, Paladin-Unterklasse",
          "2",
          "4",
          "3",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "2",
          "5",
          "3",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Treues Reittier, Zusätzlicher Angriff",
          "2",
          "6",
          "4",
          "2",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Aura des Schutzes",
          "2",
          "6",
          "4",
          "2",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Unterklassenmerkmal",
          "2",
          "7",
          "4",
          "3",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "2",
          "7",
          "4",
          "3",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "Gegner verdammen",
          "2",
          "9",
          "4",
          "3",
          "2",
          "−",
          "−"
        ],
        [
          "+4",
          "Aura der Tapferkeit",
          "2",
          "9",
          "4",
          "3",
          "2",
          "−",
          "−"
        ],
        [
          "+4",
          "Gleißende Schläge",
          "3",
          "10",
          "4",
          "3",
          "3",
          "−",
          "−"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "3",
          "10",
          "4",
          "3",
          "3",
          "−",
          "−"
        ],
        [
          "+5",
          "−",
          "3",
          "11",
          "4",
          "3",
          "3",
          "1",
          "−"
        ],
        [
          "+5",
          "Erquickende Berührung",
          "3",
          "11",
          "4",
          "3",
          "3",
          "1",
          "−"
        ],
        [
          "+5",
          "Unterklassenmerkmal",
          "3",
          "12",
          "4",
          "3",
          "3",
          "2",
          "−"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "3",
          "12",
          "4",
          "3",
          "3",
          "2",
          "−"
        ],
        [
          "+6",
          "−",
          "3",
          "14",
          "4",
          "3",
          "3",
          "3",
          "1"
        ],
        [
          "+6",
          "Aura-Ausdehnung",
          "3",
          "14",
          "4",
          "3",
          "3",
          "3",
          "1"
        ],
        [
          "+6",
          "Epische Gabe",
          "3",
          "15",
          "4",
          "3",
          "3",
          "3",
          "2"
        ],
        [
          "+6",
          "Unterklassenmerkmal",
          "3",
          "15",
          "4",
          "3",
          "3",
          "3",
          "2"
        ]
      ]
    },
    "subclassLevel": 3
  },
  {
    "id": "srd521:waldlaeufer",
    "slug": "waldlaeufer",
    "source": "srd521",
    "edition": "2024",
    "key": "ranger",
    "name": "Waldläufer",
    "hitDie": 10,
    "primaryAbilities": [
      "dexterity",
      "wisdom"
    ],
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
    "armorTraining": "Leichte und mittelschwere Rüstungen und Schilde",
    "weaponProficiencies": "Einfache Waffen und Kriegswaffen",
    "toolProficiencies": null,
    "startingEquipment": "Wähle A oder B aus: (A) Beschlagene Lederrüstung, Krummsäbel, Kurzschwert, Langbogen, 20 Pfeile, Köcher, Druidischer Fokus (Mistelzweig), Entdeckerausrüstung und 7 GM oder (B) 150 GM",
    "spellcasting": {
      "ability": "wisdom",
      "progression": "half"
    },
    "spellPreparation": {
      "mode": "prepared",
      "spells": {
        "kind": "column",
        "column": "Vorbereitete Zauber"
      },
      "cantripsColumn": null
    },
    "resources": [
      {
        "id": "ranger.favoredEnemy",
        "name": "Erzfeind",
        "levels": {
          "from": 1,
          "to": 20
        },
        "uses": {
          "kind": "column",
          "column": "Erzfeind"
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
        "grant": "epicBoon"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Klassenmerkmale",
        "Erzfeind",
        "Vorbereitete Zauber",
        "1",
        "2",
        "3",
        "4",
        "5"
      ],
      "rows": [
        [
          "+2",
          "Erzfeind, Waffenbeherrschung, Zauberwirken",
          "2",
          "2",
          "2",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Geschickte Erkundung, Kampfstil",
          "2",
          "3",
          "2",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Waldläufer-Unterklasse",
          "2",
          "4",
          "3",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "2",
          "5",
          "3",
          "−",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Zusätzlicher Angriff",
          "3",
          "6",
          "4",
          "2",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Vagabund",
          "3",
          "6",
          "4",
          "2",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Unterklassenmerkmal",
          "3",
          "7",
          "4",
          "3",
          "−",
          "−",
          "−"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "3",
          "7",
          "4",
          "3",
          "−",
          "−",
          "−"
        ],
        [
          "+4",
          "Expertise",
          "4",
          "9",
          "4",
          "3",
          "2",
          "−",
          "−"
        ],
        [
          "+4",
          "Unermüdlichkeit",
          "4",
          "9",
          "4",
          "3",
          "2",
          "−",
          "−"
        ],
        [
          "+4",
          "Unterklassenmerkmal",
          "4",
          "10",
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
          "10",
          "4",
          "3",
          "3",
          "−",
          "−"
        ],
        [
          "+5",
          "Unermüdlicher Jäger",
          "5",
          "11",
          "4",
          "3",
          "3",
          "1",
          "−"
        ],
        [
          "+5",
          "Naturschleier",
          "5",
          "11",
          "4",
          "3",
          "3",
          "1",
          "−"
        ],
        [
          "+5",
          "Unterklassenmerkmal",
          "5",
          "12",
          "4",
          "3",
          "3",
          "2",
          "−"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "5",
          "12",
          "4",
          "3",
          "3",
          "2",
          "−"
        ],
        [
          "+6",
          "Präziser Jäger",
          "6",
          "14",
          "4",
          "3",
          "3",
          "3",
          "1"
        ],
        [
          "+6",
          "Wildes Gespür",
          "6",
          "14",
          "4",
          "3",
          "3",
          "3",
          "1"
        ],
        [
          "+6",
          "Epische Gabe",
          "6",
          "15",
          "4",
          "3",
          "3",
          "3",
          "2"
        ],
        [
          "+6",
          "Feindestöter",
          "6",
          "15",
          "4",
          "3",
          "3",
          "3",
          "2"
        ]
      ]
    },
    "subclassLevel": 3
  },
  {
    "id": "srd521:schurke",
    "slug": "schurke",
    "source": "srd521",
    "edition": "2024",
    "key": "rogue",
    "name": "Schurke",
    "hitDie": 8,
    "primaryAbilities": [
      "dexterity"
    ],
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
        "persuasion",
        "sleightOfHand",
        "stealth"
      ]
    },
    "armorTraining": "Leichte Rüstung",
    "weaponProficiencies": "Einfache Waffen und Kriegswaffen mit der Eigenschaft Finesse oder Leicht",
    "toolProficiencies": "Diebeswerkzeug",
    "startingEquipment": "Wähle A oder B aus: (A) Lederrüstung, zwei Dolche, Kurzschwert, Kurzbogen, 20 Pfeile, Köcher, Diebeswerkzeug, Einbrecherausrüstung und 8 GM oder (B) 100 GM",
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
        "grant": "epicBoon"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Klassenmerkmale",
        "Hinterhältiger Angriff"
      ],
      "rows": [
        [
          "+2",
          "Diebessprache, Expertise, Hinterhältiger Angriff, Waffenbeherrschung",
          "1W6"
        ],
        [
          "+2",
          "Raffinierte Aktion",
          "1W6"
        ],
        [
          "+2",
          "Schurken-Unterklasse, Zielsicher",
          "2W6"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "2W6"
        ],
        [
          "+3",
          "Raffinierter Schlag, Unglaubliches Ausweichen",
          "3W6"
        ],
        [
          "+3",
          "Expertise",
          "3W6"
        ],
        [
          "+3",
          "Entrinnen, Verlässliches Talent",
          "4W6"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "4W6"
        ],
        [
          "+4",
          "Unterklassenmerkmal",
          "5W6"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "5W6"
        ],
        [
          "+4",
          "Verbesserter Raffinierter Schlag",
          "6W6"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "6W6"
        ],
        [
          "+5",
          "Unterklassenmerkmal",
          "7W6"
        ],
        [
          "+5",
          "Hinterhältige Schläge",
          "7W6"
        ],
        [
          "+5",
          "Entschlüpfender Geist",
          "8W6"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "8W6"
        ],
        [
          "+6",
          "Unterklassenmerkmal",
          "9W6"
        ],
        [
          "+6",
          "Schwer zu fassen",
          "9W6"
        ],
        [
          "+6",
          "Epische Gabe",
          "10W6"
        ],
        [
          "+6",
          "Glückstreffer",
          "10W6"
        ]
      ]
    },
    "subclassLevel": 3
  },
  {
    "id": "srd521:zauberer",
    "slug": "zauberer",
    "source": "srd521",
    "edition": "2024",
    "key": "sorcerer",
    "name": "Zauberer",
    "hitDie": 6,
    "primaryAbilities": [
      "charisma"
    ],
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
    "weaponProficiencies": "Einfache Waffen",
    "toolProficiencies": null,
    "startingEquipment": "Wähle A oder B aus: (A) Speer, zwei Dolche, Arkaner Fokus (Kristall), Gewölbeforscherausrüstung und 28 GM oder (B) 50 GM",
    "spellcasting": {
      "ability": "charisma",
      "progression": "full"
    },
    "spellPreparation": {
      "mode": "prepared",
      "spells": {
        "kind": "column",
        "column": "Vorbereitete Zauber"
      },
      "cantripsColumn": "Zaubertricks"
    },
    "resources": [
      {
        "id": "sorcerer.innateSorcery",
        "name": "Intuitive Zauberei",
        "levels": {
          "from": 1,
          "to": 20
        },
        "uses": {
          "kind": "steps",
          "steps": [
            [
              1,
              2
            ]
          ]
        },
        "recharges": [
          {
            "on": "longRest",
            "amount": "all"
          }
        ]
      },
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
        "grant": "epicBoon"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Klassenmerkmale",
        "Zaubereipunkte",
        "Zaubertricks",
        "Vorbereitete Zauber",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9"
      ],
      "rows": [
        [
          "+2",
          "Zauberwirken, Intuitive Zauberei",
          "−",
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
          "Metamagie, Quelle der Magie",
          "2",
          "4",
          "4",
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
          "Zauberer-Unterklasse",
          "3",
          "4",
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
          "4",
          "5",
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
          "Zaubereiauffrischung",
          "5",
          "5",
          "9",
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
          "Unterklassenmerkmal",
          "6",
          "5",
          "10",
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
          "Zauberei-Inkarnat",
          "7",
          "5",
          "11",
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
          "8",
          "5",
          "12",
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
          "9",
          "5",
          "14",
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
          "Metamagie",
          "10",
          "6",
          "15",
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
          "11",
          "6",
          "16",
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
          "12",
          "6",
          "16",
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
          "13",
          "6",
          "17",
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
          "Unterklassenmerkmal",
          "14",
          "6",
          "17",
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
          "15",
          "6",
          "18",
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
          "16",
          "6",
          "18",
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
          "Metamagie",
          "17",
          "6",
          "19",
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
          "Unterklassenmerkmal",
          "18",
          "6",
          "20",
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
          "Epische Gabe",
          "19",
          "6",
          "21",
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
          "Arkane Vergöttlichung",
          "20",
          "6",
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
    "subclassLevel": 3
  },
  {
    "id": "srd521:hexenmeister",
    "slug": "hexenmeister",
    "source": "srd521",
    "edition": "2024",
    "key": "warlock",
    "name": "Hexenmeister",
    "hitDie": 8,
    "primaryAbilities": [
      "charisma"
    ],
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
    "startingEquipment": "Wähle A oder B aus: (A) Lederrüstung, Sichel, zwei Dolche, Arkaner Fokus (Kugel), Buch (okkulte Überlieferungen), Gelehrtenausrüstung und 15 GM oder (B) 100 GM",
    "spellcasting": {
      "ability": "charisma",
      "progression": "pact"
    },
    "spellPreparation": {
      "mode": "prepared",
      "spells": {
        "kind": "column",
        "column": "Vorbereitete Zauber"
      },
      "cantripsColumn": "Zaubertricks"
    },
    "resources": [
      {
        "id": "warlock.magicalCunning",
        "name": "Magische Raffinesse",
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
        "grant": "epicBoon"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Klassenmerkmale",
        "Schauerliche Anrufungen",
        "Zaubertricks",
        "Vorbereitete Zauber",
        "Zauberplätze",
        "Grad der Plätze"
      ],
      "rows": [
        [
          "+2",
          "Paktmagie, Schauerliche Anrufungen",
          "1",
          "2",
          "2",
          "1",
          "1"
        ],
        [
          "+2",
          "Magische Raffinesse",
          "3",
          "2",
          "3",
          "2",
          "1"
        ],
        [
          "+2",
          "Hexenmeister-Unterklasse",
          "3",
          "2",
          "4",
          "2",
          "2"
        ],
        [
          "+2",
          "Attributswerterhöhung",
          "3",
          "3",
          "5",
          "2",
          "2"
        ],
        [
          "+3",
          "−",
          "5",
          "3",
          "6",
          "2",
          "3"
        ],
        [
          "+3",
          "Unterklassenmerkmal",
          "5",
          "3",
          "7",
          "2",
          "3"
        ],
        [
          "+3",
          "−",
          "6",
          "3",
          "8",
          "2",
          "4"
        ],
        [
          "+3",
          "Attributswerterhöhung",
          "6",
          "3",
          "9",
          "2",
          "4"
        ],
        [
          "+4",
          "Schutzherrn kontaktieren",
          "7",
          "3",
          "10",
          "2",
          "5"
        ],
        [
          "+4",
          "Unterklassenmerkmal",
          "7",
          "4",
          "10",
          "2",
          "5"
        ],
        [
          "+4",
          "Mystisches Arkanum (Zauber des 6. Grades)",
          "7",
          "4",
          "11",
          "3",
          "5"
        ],
        [
          "+4",
          "Attributswerterhöhung",
          "8",
          "4",
          "11",
          "3",
          "5"
        ],
        [
          "+5",
          "Mystisches Arkanum (Zauber des 7. Grades)",
          "8",
          "4",
          "12",
          "3",
          "5"
        ],
        [
          "+5",
          "Unterklassenmerkmal",
          "8",
          "4",
          "12",
          "3",
          "5"
        ],
        [
          "+5",
          "Mystisches Arkanum (Zauber des 8. Grades)",
          "9",
          "4",
          "13",
          "3",
          "5"
        ],
        [
          "+5",
          "Attributswerterhöhung",
          "9",
          "4",
          "13",
          "3",
          "5"
        ],
        [
          "+6",
          "Mystisches Arkanum (Zauber des 9. Grades)",
          "9",
          "4",
          "14",
          "4",
          "5"
        ],
        [
          "+6",
          "−",
          "10",
          "4",
          "14",
          "4",
          "5"
        ],
        [
          "+6",
          "Epische Gabe",
          "10",
          "4",
          "15",
          "4",
          "5"
        ],
        [
          "+6",
          "Mystischer Meister",
          "10",
          "4",
          "15",
          "4",
          "5"
        ]
      ]
    },
    "subclassLevel": 3
  },
  {
    "id": "srd521:magier",
    "slug": "magier",
    "source": "srd521",
    "edition": "2024",
    "key": "wizard",
    "name": "Magier",
    "hitDie": 6,
    "primaryAbilities": [
      "intelligence"
    ],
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
        "nature",
        "religion"
      ]
    },
    "armorTraining": null,
    "weaponProficiencies": "Einfache Waffen",
    "toolProficiencies": null,
    "startingEquipment": "Wähle A oder B aus: (A) Zwei Dolche, Arkaner Fokus (Kampfstab), Robe, Zauberbuch, Gelehrtenausrüstung und 5 GM oder (B) 55 GM",
    "spellcasting": {
      "ability": "intelligence",
      "progression": "full"
    },
    "spellPreparation": {
      "mode": "spellbook",
      "spells": {
        "kind": "column",
        "column": "Vorbereitete Zauber"
      },
      "cantripsColumn": "Zaubertricks"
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
        "grant": "epicBoon"
      }
    ],
    "table": {
      "columns": [
        "Übungsbonus",
        "Klassenmerkmale",
        "Zaubertricks",
        "Vorbereitete Zauber",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9"
      ],
      "rows": [
        [
          "+2",
          "Zauberwirken, Ritual-Adept, Arkane Erholung",
          "3",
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
          "Gelehrter",
          "3",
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
          "Magier-Unterklasse",
          "3",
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
          "4",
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
          "Zauber auswendig lernen",
          "4",
          "9",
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
          "Unterklassenmerkmal",
          "4",
          "10",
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
          "11",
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
          "12",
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
          "14",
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
          "Unterklassenmerkmal",
          "5",
          "15",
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
          "16",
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
          "16",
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
          "17",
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
          "Unterklassenmerkmal",
          "5",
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
          "−",
          "5",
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
          "5",
          "21",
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
          "22",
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
          "23",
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
          "Epische Gabe",
          "5",
          "24",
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
          "25",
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
    "subclassLevel": 3
  }
];
