// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.
import type { Monster } from '@dnd/domain';

export const SRD521_MONSTERS: readonly Monster[] = [
  {
    "id": "srd521:aboleth",
    "slug": "aboleth",
    "source": "srd521",
    "edition": "2024",
    "name": "Aboleth",
    "typeText": "Große Aberration",
    "sizes": [
      "large"
    ],
    "type": "aberration",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 150,
    "hitDice": "20W10+40",
    "speeds": {
      "walk": 3,
      "swim": 12
    },
    "hover": false,
    "speedText": "3 m, Schwimmen 12 m",
    "abilities": {
      "strength": 21,
      "dexterity": 9,
      "constitution": 15,
      "intelligence": 18,
      "wisdom": 15,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 3,
      "constitution": 6,
      "intelligence": 8,
      "wisdom": 6,
      "charisma": 4
    },
    "skills": [
      {
        "skill": "history",
        "bonus": 12
      },
      {
        "skill": "perception",
        "bonus": 10
      }
    ],
    "initiative": 7,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 20,
    "languages": "Tiefensprache; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 10,
    "experience": 5900,
    "lairExperience": 7200,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Aboleth kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn der Aboleth bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      },
      {
        "name": "Schauerliche Genesung",
        "description": "Wenn der Aboleth zerstört wird, erhält er nach 5W10 Tagen einen neuen Körper, der mit allen Trefferpunkten im Fernen Reich oder an einem anderen Ort nach Wahl des SL aufersteht.",
        "attack": null
      },
      {
        "name": "Schleimwolke",
        "description": "Unter Wasser ist der Aboleth von Schleim umgeben. Konstitutionsrettungswurf: SG 14; jede Kreatur in einer Ausströmung von 1,5 Metern, die am Ende seines Zugs vom Abolethen ausgeht. Misserfolg: Das Ziel wird verflucht. Bis der Fluch endet, ist die Haut des Ziels schleimig, das Ziel kann Luft und Wasser atmen und nur unter Wasser Trefferpunkte zurückerhalten.\n\nWenn die verfluchte Kreatur sich nicht im Wasser befindet, erleidet sie nach jeweils zehn Minuten 6 (1W12) Säureschaden, sofern ihre Haut nicht befeuchtet wird, bevor zehn Minuten vergangen sind.",
        "attack": null
      },
      {
        "name": "Sondierende Telepathie",
        "description": "Wenn eine Kreatur, die der Aboleth sehen kann, telepathisch mit dem Abolethen kommuniziert, erfährt er die tiefsten Wünsche der Kreatur.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Aboleth führt zwei Tentakelangriffe aus und setzt entweder Erinnerungen verzehren oder Gedanken beherrschen ein, sofern verfügbar.",
        "attack": null
      },
      {
        "name": "Tentakel",
        "description": "Nahkampfangriffswurf: +9, Reichweite 4,5 m. Treffer: 12 (2W6+5) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es von einem der vier Tentakel gepackt (Flucht-SG 14).",
        "attack": {
          "kind": "melee",
          "attackBonus": 9,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W6+5",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Erinnerungen verzehren",
        "description": "Intelligenzrettungswurf: SG 16; eine Kreatur im Abstand von bis zu neun Metern, die vom Abolethen bezaubert ist oder gepackt wurde. Misserfolg: 10 (3W6) psychischer Schaden. Erfolg: Halber Schaden. Erfolg oder Misserfolg: Wenn das Ziel ein Humanoide ist und seine Trefferpunkte durch diese Aktion auf 0 sinken, erhält der Aboleth die Erinnerungen des Ziels.",
        "attack": null
      },
      {
        "name": "Gedanken beherrschen (2-mal täglich)",
        "description": "Weisheitsrettungswurf: SG 16; eine Kreatur im Abstand von bis zu neun Metern vom Abolethen, die er sehen kann. Misserfolg: Das Ziel ist bezaubert, bis der Aboleth stirbt oder sich auf eine andere Existenzebene als das Ziel begibt. Das bezauberte Ziel handelt als Verbündeter des Abolethen und steht unter seiner Kontrolle, sofern es sich im Abstand von bis zu 18 Metern von ihm befindet. Außerdem können der Aboleth und das Ziel auf beliebige Distanz telepathisch miteinander kommunizieren.\n\nDas Ziel wiederholt den Rettungswurf, wann immer es Schaden erleidet, außerdem nach jeweils 24 Stunden, die es mindestens 1,6 Kilometer weit vom Abolethen entfernt verbracht hat. Bei einem Erfolg endet der Effekt bei ihm.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Aboleth eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Aboleth wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Peitschenhieb",
        "description": "Der Aboleth führt einen Tentakelangriff aus.",
        "attack": null
      },
      {
        "name": "Psychische Absaugung",
        "description": "Wenn der Aboleth mindestens eine Kreatur bezaubert hat oder gepackt hält, setzt er Erinnerungen verzehren ein und erhält 5 (1W10) Trefferpunkte zurück.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:adeliger",
    "slug": "adeliger",
    "source": "srd521",
    "edition": "2024",
    "name": "Adeliger",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 9,
    "hitDice": "2W8",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 11,
      "dexterity": 12,
      "constitution": 11,
      "intelligence": 12,
      "wisdom": 14,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 1,
      "constitution": 0,
      "intelligence": 1,
      "wisdom": 2,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "insight",
        "bonus": 4
      },
      {
        "skill": "deception",
        "bonus": 5
      },
      {
        "skill": "persuasion",
        "bonus": 5
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 12,
    "languages": "Gemeinsprache und zwei weitere Sprachen",
    "gear": "Brustplatte, Rapier",
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Rapier",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 5 (1W8+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W8+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Parieren",
        "description": "Auslöser: Der Adelige wird von einem Nahkampfangriffswurf getroffen, während er eine Waffe hält. Antwort: Der Adelige fügt seiner RK gegen diesen Angriff 2 hinzu, sodass der Angriff möglicherweise misslingt.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ankheg",
    "slug": "ankheg",
    "source": "srd521",
    "edition": "2024",
    "name": "Ankheg",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 45,
    "hitDice": "6W10+12",
    "speeds": {
      "walk": 9,
      "burrow": 3
    },
    "hover": false,
    "speedText": "9 m, Graben 3 m",
    "abilities": {
      "strength": 17,
      "dexterity": 11,
      "constitution": 14,
      "intelligence": 1,
      "wisdom": 13,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 0,
      "constitution": 2,
      "intelligence": -5,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m, Erschütterungssinn 18 m",
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Tunnelbauer",
        "description": "Der Ankheg kann sich mit halber Grabbewegungsrate durch massiven Fels graben. Dabei hinterlässt er einen Tunnel von drei Metern Durchmesser.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5 (im Vorteil, wenn das Ziel vom Ankheg gepackt wurde), Reichweite 1,5 m. Treffer: 10 (2W6+3) Hiebschaden plus 3 (1W6) Säureschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es gepackt (Flucht-SG 13).",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "slashing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "acid"
            }
          ]
        }
      },
      {
        "name": "Säure versprühen (Aufladung 6)",
        "description": "Geschicklichkeitsrettungswurf: SG 12; jede Kreatur in einer neun Meter langen, 1,5 Meter breiten Linie. Misserfolg: 14 (4W6) Säureschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:assassine",
    "slug": "assassine",
    "source": "srd521",
    "edition": "2024",
    "name": "Assassine",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 97,
    "hitDice": "15W8+30",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 11,
      "dexterity": 18,
      "constitution": 14,
      "intelligence": 16,
      "wisdom": 11,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 7,
      "constitution": 2,
      "intelligence": 6,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "acrobatics",
        "bonus": 7
      },
      {
        "skill": "stealth",
        "bonus": 10
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 10,
    "vulnerabilities": null,
    "resistances": "Gift",
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 16,
    "languages": "Diebessprache, Gemeinsprache",
    "gear": "Beschlagene Lederrüstung, Kurzschwert, Leichte Armbrust",
    "challengeRating": 8,
    "experience": 3900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Entrinnen",
        "description": "Wenn ein Effekt auf den Assassinen wirkt, der ihm einen Geschicklichkeitsrettungswurf ermöglicht, damit er nur den halben Schaden erleidet, so erleidet er stattdessen bei einem Erfolg gar keinen Schaden und bei Misserfolg nur den halben Schaden. Sie kann dieses Merkmal nicht verwenden, wenn sie kampfunfähig ist.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Assassine führt drei Angriffe mit dem Kurzschwert oder der leichten Armbrust in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Kurzschwert",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 7 (1W6+4) Stichschaden plus 17 (5W6) Giftschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Assassinen vergiftet.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W6+4",
              "type": "piercing"
            },
            {
              "average": 17,
              "dice": "5W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Leichte Armbrust",
        "description": "Fernkampfangriffswurf: +7, Reichweite 24/96 m. Treffer: 8 (1W8+4) Stichschaden plus 21 (6W6) Giftschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 7,
          "reach": "24/96 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W8+4",
              "type": "piercing"
            },
            {
              "average": 21,
              "dice": "6W6",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Raffinierte Aktion",
        "description": "Der Assassine führt die Rückzug-, die Spurt- oder die Verstecken-Aktion aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:atterkopp",
    "slug": "atterkopp",
    "source": "srd521",
    "edition": "2024",
    "name": "Atterkopp",
    "typeText": "Mittelgroße Monstrosität",
    "sizes": [
      "medium"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 44,
    "hitDice": "8W8+8",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 14,
      "dexterity": 15,
      "constitution": 13,
      "intelligence": 7,
      "wisdom": 12,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -2,
      "wisdom": 1,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "survival",
        "bonus": 3
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Netzwandler",
        "description": "Der Atterkopp ignoriert Bewegungseinschränkungen durch Netze und weiß genau, wo sich andere Kreaturen aufhalten, die in Kontakt mit demselben Netz sind.",
        "attack": null
      },
      {
        "name": "Spinnenklettern",
        "description": "Der Atterkopp kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Atterkopp führt einen Bissangriff und einen Klauenangriff aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Stichschaden plus 2 (1W4) Giftschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Atterkopps vergiftet.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 7 (2W4+2) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "2W4+2",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Netzfaden (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 12; eine Kreatur von höchstens großer Größe im Abstand von bis zu neun Metern vom Atterkopp, die er sehen kann. Misserfolg: Das Ziel ist festgesetzt, bis das Netz zerstört wird (RK 10, 5 TP, anfällig für Feuerschaden, gegen Gift-, psychischen und Wuchtschaden immun).",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Einholen",
        "description": "Der Atterkopp zieht eine Kreatur im Abstand von bis zu neun Metern von sich, die von seinem Netzfaden festgesetzt ist, bis zu 7,5 Meter weit in gerader Linie auf sich zu.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:axtschnabel",
    "slug": "axtschnabel",
    "source": "srd521",
    "edition": "2024",
    "name": "Axtschnabel",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 19,
    "hitDice": "3W10+3",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 14,
      "dexterity": 12,
      "constitution": 12,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Schnabel",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 6 (1W8+2) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:azer-waechter",
    "slug": "azer-waechter",
    "source": "srd521",
    "edition": "2024",
    "name": "Azer-Wächter",
    "typeText": "Mittelgroßer Elementar",
    "sizes": [
      "medium"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen neutral",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 39,
    "hitDice": "6W8+12",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 17,
      "dexterity": 12,
      "constitution": 15,
      "intelligence": 12,
      "wisdom": 13,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 4,
      "intelligence": 1,
      "wisdom": 1,
      "charisma": 0
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Vergiftet",
    "senses": null,
    "passivePerception": 11,
    "languages": "Urtümlich (Ignal)",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Beleuchtung",
        "description": "Der Azer spendet in einem Radius von drei Metern helles Licht und in einem Radius von weiteren drei Metern dämmriges Licht.",
        "attack": null
      },
      {
        "name": "Feueraura",
        "description": "Am Ende jedes Zugs des Azers erleidet jede Kreatur seiner Wahl in einer Ausströmung von 1,5 Metern, die vom Azer ausgeht, 5 (1W10) Feuerschaden, sofern der Azer nicht kampfunfähig ist.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Brennender Hammer",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 8 (1W10+3) Wuchtschaden plus 3 (1W6) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W10+3",
              "type": "bludgeoning"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "fire"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:balor",
    "slug": "balor",
    "source": "srd521",
    "edition": "2024",
    "name": "Balor",
    "typeText": "Riesiger Unhold (Dämon)",
    "sizes": [
      "huge"
    ],
    "type": "fiend",
    "tags": [
      "Dämon"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 287,
    "hitDice": "23W12+161",
    "speeds": {
      "walk": 12,
      "fly": 24
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m",
    "abilities": {
      "strength": 26,
      "dexterity": 15,
      "constitution": 22,
      "intelligence": 20,
      "wisdom": 16,
      "charisma": 22
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 2,
      "constitution": 12,
      "intelligence": 5,
      "wisdom": 9,
      "charisma": 6
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 9
      }
    ],
    "initiative": 14,
    "vulnerabilities": null,
    "resistances": "Blitz, Kälte",
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Bezaubert, Verängstigt, Vergiftet",
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 19,
    "languages": "Abyssisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 19,
    "experience": 22000,
    "lairExperience": null,
    "proficiencyBonus": 6,
    "traits": [
      {
        "name": "Feueraura",
        "description": "Am Ende jedes Zugs des Balors erleidet jede Kreatur in einer Ausströmung von 1,5 Metern, die vom Balor ausgeht, 13 (3W8) Feuerschaden.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (3-mal täglich)",
        "description": "Wenn der Balor bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Balor ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Todeszuckungen",
        "description": "Der Balor explodiert, wenn er stirbt. Geschicklichkeitsrettungswurf: SG 20; jede Kreatur in einer Ausströmung von neun Metern, die vom Balor ausgeht. Misserfolg: 31 (9W6) Feuerschaden plus 31 (9W6) Energieschaden. Erfolg: Halber Schaden. Erfolg oder Misserfolg: Wenn der Balor außerhalb des Abyss stirbt, erhält er sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo im Abyss aufersteht.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Balor führt einen Blitzklinge- und einen Flammenpeitsche-Angriff aus.",
        "attack": null
      },
      {
        "name": "Blitzklinge",
        "description": "Nahkampfangriffswurf: +14, Reichweite 3 m. Treffer: 21 (3W8+8) Energieschaden plus 22 (4W10) Blitzschaden, und das Ziel kann bis zum Beginn des nächsten Zugs des Balors keine Reaktionen ausführen.",
        "attack": {
          "kind": "melee",
          "attackBonus": 14,
          "reach": "3 m",
          "damage": [
            {
              "average": 21,
              "dice": "3W8+8",
              "type": "force"
            },
            {
              "average": 22,
              "dice": "4W10",
              "type": "lightning"
            }
          ]
        }
      },
      {
        "name": "Flammenpeitsche",
        "description": "Nahkampfangriffswurf: +14, Reichweite 9 m. Treffer: 18 (3W6+8) Energieschaden plus 17 (5W6) Feuerschaden. Wenn das Ziel eine Kreatur von höchstens riesiger Größe ist, zieht der Balor es bis zu 7,5 Meter weit in gerader Linie auf sich zu, und das Ziel wird umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 14,
          "reach": "9 m",
          "damage": [
            {
              "average": 18,
              "dice": "3W6+8",
              "type": "force"
            },
            {
              "average": 17,
              "dice": "5W6",
              "type": "fire"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Teleportieren",
        "description": "Der Balor teleportiert sich oder einen bereitwilligen Dämon im Abstand von bis zu drei Metern von sich bis zu 18 Meter weit in einen freien Bereich, den der Balor sehen kann.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:bandit",
    "slug": "bandit",
    "source": "srd521",
    "edition": "2024",
    "name": "Bandit",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W8+2",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 11,
      "dexterity": 12,
      "constitution": 12,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": "Diebessprache, Gemeinsprache",
    "gear": "Lederrüstung, Leichte Armbrust, Krummsäbel",
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Krummsäbel",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 4 (1W6+1) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W6+1",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Leichte Armbrust",
        "description": "Fernkampfangriffswurf: +3, Reichweite 24/96 m. Treffer: 5 (1W8+1) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 3,
          "reach": "24/96 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W8+1",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:banditenhauptmann",
    "slug": "banditenhauptmann",
    "source": "srd521",
    "edition": "2024",
    "name": "Banditenhauptmann",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 52,
    "hitDice": "8W8+16",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 16,
      "constitution": 14,
      "intelligence": 14,
      "wisdom": 11,
      "charisma": 14
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 5,
      "constitution": 2,
      "intelligence": 2,
      "wisdom": 2,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "athletics",
        "bonus": 4
      },
      {
        "skill": "deception",
        "bonus": 4
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": "Diebessprache, Gemeinsprache",
    "gear": "Beschlagene Lederrüstung, Krummsäbel, Pistole",
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Bandit führt zwei Angriffe mit Krummsäbel oder Pistole in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Krummsäbel",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Pistole",
        "description": "Fernkampfangriffswurf: +5, Reichweite 9/27 m. Treffer: 8 (1W10+3) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 5,
          "reach": "9/27 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W10+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Parieren",
        "description": "Auslöser: Der Bandit wird von einem Nahkampfangriffswurf getroffen, während er eine Waffe hält. Antwort: Der Bandit fügt seiner RK gegen diesen Angriff 2 hinzu, sodass der Angriff möglicherweise misslingt.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:bartteufel",
    "slug": "bartteufel",
    "source": "srd521",
    "edition": "2024",
    "name": "Bartteufel",
    "typeText": "Mittelgroßer Unhold (Teufel)",
    "sizes": [
      "medium"
    ],
    "type": "fiend",
    "tags": [
      "Teufel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 58,
    "hitDice": "9W8+18",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 15,
      "constitution": 15,
      "intelligence": 9,
      "wisdom": 11,
      "charisma": 14
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 2,
      "constitution": 4,
      "intelligence": -1,
      "wisdom": 0,
      "charisma": 4
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": "Kälte",
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Verängstigt, Vergiftet",
    "senses": "Dunkelsicht 36 m (wird nicht durch magische Dunkelheit beeinträchtigt)",
    "passivePerception": 10,
    "languages": "Infernalisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Magieresistenz",
        "description": "Der Teufel ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Teufel führt einen Bartangriff und einen Infernalische-Glefe-Angriff aus.",
        "attack": null
      },
      {
        "name": "Bart",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Stichschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Teufels vergiftet. Solange das Ziel vergiftet ist, kann es keine Trefferpunkte zurückerhalten.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Infernalische Glefe",
        "description": "Nahkampfangriffswurf: +5, Reichweite 3 m. Treffer: 8 (1W10+3) Hiebschaden. Wenn das Ziel eine Kreatur ist und noch keine infernalische Wunde hat, wirkt bei ihm der folgende Effekt: Konstitutionsrettungswurf: SG 12. Misserfolg: Das Ziel erhält eine infernalische Wunde. Solange das Ziel eine solche Wunde hat, verliert es zu Beginn jedes seiner Züge 5 (1W10) Trefferpunkte. Die Wunde schließt sich, wenn eine Minute vergangen ist, ein Zauber Trefferpunkte beim Ziel wiederherstellt oder wenn das Ziel oder eine Kreatur im Abstand von bis zu 1,5 Metern von ihm eine Aktion ausführt, um die Wunde abzubinden (dies gelingt, wenn die Kreatur einen SG-12-Weisheitswurf (Heilkunde) besteht).",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "3 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W10+3",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:basilisk",
    "slug": "basilisk",
    "source": "srd521",
    "edition": "2024",
    "name": "Basilisk",
    "typeText": "Mittelgroße Monstrosität",
    "sizes": [
      "medium"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 52,
    "hitDice": "8W8+16",
    "speeds": {
      "walk": 6
    },
    "hover": false,
    "speedText": "6 m",
    "abilities": {
      "strength": 16,
      "dexterity": 8,
      "constitution": 15,
      "intelligence": 2,
      "wisdom": 8,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": -1,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": -1,
      "charisma": -2
    },
    "skills": [],
    "initiative": -1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 9,
    "languages": null,
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 10 (2W6+3) Stichschaden plus 7 (2W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "piercing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Versteinernder Blick (Aufladung 4–6)",
        "description": "Konstitutionsrettungswurf: SG 12; jede Kreatur in einem Kegel von neun Metern. Wenn der Basilisk im Kegel seine Reflexion sieht, muss er selbst den Rettungswurf ausführen. Erster Misserfolg: Das Ziel ist festgesetzt und wiederholt den Rettungswurf am Ende seines nächsten Zugs, sofern es auch dann noch festgesetzt ist. Bei einem Erfolg endet der Effekt bei ihm. Zweiter Misserfolg: Das Ziel ist nicht mehr festgesetzt, sondern versteinert.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:baumhirte",
    "slug": "baumhirte",
    "source": "srd521",
    "edition": "2024",
    "name": "Baumhirte",
    "typeText": "Riesige Pflanze",
    "sizes": [
      "huge"
    ],
    "type": "plant",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch gut",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 138,
    "hitDice": "12W12+60",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 23,
      "dexterity": 8,
      "constitution": 21,
      "intelligence": 12,
      "wisdom": 16,
      "charisma": 12
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": -1,
      "constitution": 5,
      "intelligence": 1,
      "wisdom": 3,
      "charisma": 1
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": "Feuer",
    "resistances": "Stich, Wucht",
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 13,
    "languages": "Druidisch, Elfisch, Gemeinsprache, Sylvanisch",
    "gear": null,
    "challengeRating": 9,
    "experience": 5000,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Belagerungsmonster",
        "description": "Der Baumhirte fügt Gegenständen und Gebäuden doppelten Schaden zu.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Baumhirte führt zwei Hiebangriffe aus.",
        "attack": null
      },
      {
        "name": "Hieb",
        "description": "Nahkampfangriffswurf: +10, Reichweite 1,5 m. Treffer: 16 (3W6+6) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 16,
              "dice": "3W6+6",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Rindenhagel",
        "description": "Fernkampfangriffswurf: +10, Reichweite 54 m. Treffer: 28 (4W10+6) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 10,
          "reach": "54 m",
          "damage": [
            {
              "average": 28,
              "dice": "4W10+6",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Bäume beleben (1-mal täglich)",
        "description": "Der Baumhirte belebt auf magische Art bis zu zwei Bäume im Abstand von bis zu 18 Metern von sich, die er sehen kann. Jeder Baum verwendet den Wertekasten des Baumhirten, hat allerdings einen Intelligenz- und einen Charismawert von 1, kann nicht sprechen, und diese Aktion steht ihm nicht zur Verfügung. Der Baum ist unmittelbar nach dem Baumhirten beim selben Initiativewert am Zug und gehorcht dem Baumhirten. Ein Baum bleibt belebt, bis ein Tag vergangen ist, bis er stirbt, bis er weiter als 36 Meter vom Baumhirten entfernt ist oder bis der Baumhirte stirbt. In diesem Fall versucht er, sich wieder zu verwurzeln.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:behir",
    "slug": "behir",
    "source": "srd521",
    "edition": "2024",
    "name": "Behir",
    "typeText": "Riesige Monstrosität",
    "sizes": [
      "huge"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 168,
    "hitDice": "16W12+64",
    "speeds": {
      "walk": 15,
      "climb": 15
    },
    "hover": false,
    "speedText": "15 m, Klettern 15 m",
    "abilities": {
      "strength": 23,
      "dexterity": 16,
      "constitution": 18,
      "intelligence": 7,
      "wisdom": 14,
      "charisma": 12
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 3,
      "constitution": 4,
      "intelligence": -2,
      "wisdom": 2,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz",
    "conditionImmunities": null,
    "senses": "Dunkelsicht 27 m",
    "passivePerception": 16,
    "languages": "Drakonisch",
    "gear": null,
    "challengeRating": 11,
    "experience": 7200,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Behir führt einen Bissangriff aus und setzt Umschlingen ein.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +10, Reichweite 3 m. Treffer: 19 (2W12+6) Stichschaden plus 11 (2W10) Blitzschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "3 m",
          "damage": [
            {
              "average": 19,
              "dice": "2W12+6",
              "type": "piercing"
            },
            {
              "average": 11,
              "dice": "2W10",
              "type": "lightning"
            }
          ]
        }
      },
      {
        "name": "Blitzodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 16; jede Kreatur in einer 27 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 66 (12W10) Blitzschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Umschlingen",
        "description": "Stärkerettungswurf: SG 18; eine Kreatur von höchstens großer Größe im Abstand von bis zu 1,5 Metern vom Behir, die er sehen kann. Misserfolg: 28 (5W8+6) Wuchtschaden. Das Ziel wird gepackt (Flucht-SG 16). Solange es gepackt bleibt, ist es außerdem festgesetzt.",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Verschlucken",
        "description": "Geschicklichkeitsrettungswurf: SG 18; eine Kreatur von höchstens großer Größe, die vom Behir gepackt wurde (der Behir kann nur jeweils eine Kreatur verschlucken). Misserfolg: Der Behir verschluckt das Ziel, das daraufhin nicht mehr gepackt ist. Eine verschluckte Kreatur ist blind und festgesetzt, hat vollständige Deckung gegen Angriffe und andere Effekte von außerhalb des Behirs und erleidet zu Beginn jedes Zugs des Behirs 21 (6W6) Säureschaden.\n\nErleidet der Behir durch die verschluckte Kreatur in einem einzigen Zug mindestens 30 Schaden, so muss er am Ende des Zugs einen SG-14-Konstitutions rettungswurf bestehen, oder er würgt die verschluckte Kreatur wieder aus. Diese fällt in einen Bereich im Abstand von bis zu drei Metern vom Behir und hat den Zustand Liegend. Wenn der Behir stirbt, ist die verschluckte Kreatur nicht mehr festgesetzt und kann aus dem Kadaver entkommen. Sie verbraucht dabei 4,5 Meter Bewegung und hat danach den Zustand Liegend.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:belebte-ruestung",
    "slug": "belebte-ruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Belebte Rüstung",
    "typeText": "Mittelgroßes Konstrukt",
    "sizes": [
      "medium"
    ],
    "type": "construct",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 33,
    "hitDice": "6W8+6",
    "speeds": {
      "walk": 7.5
    },
    "hover": false,
    "speedText": "7,5 m",
    "abilities": {
      "strength": 14,
      "dexterity": 11,
      "constitution": 13,
      "intelligence": 1,
      "wisdom": 3,
      "charisma": 1
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 0,
      "constitution": 1,
      "intelligence": -5,
      "wisdom": -4,
      "charisma": -5
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift, Psychisch",
    "conditionImmunities": "Bezaubert, Erschöpft, Gelähmt, Taub, Verängstigt, Vergiftet, Versteinert",
    "senses": "Blindsicht 18 m",
    "passivePerception": 6,
    "languages": null,
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Rüstung führt zwei Hiebangriffe aus.",
        "attack": null
      },
      {
        "name": "Hieb",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:belebtes-fliegendes-schwert",
    "slug": "belebtes-fliegendes-schwert",
    "source": "srd521",
    "edition": "2024",
    "name": "Belebtes fliegendes Schwert",
    "typeText": "Kleines Konstrukt",
    "sizes": [
      "small"
    ],
    "type": "construct",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 14,
    "hitDice": "4W6",
    "speeds": {
      "walk": 1.5,
      "fly": 15
    },
    "hover": true,
    "speedText": "1,5 m, Fliegen 15 m (Schweben)",
    "abilities": {
      "strength": 12,
      "dexterity": 15,
      "constitution": 11,
      "intelligence": 1,
      "wisdom": 5,
      "charisma": 1
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 4,
      "constitution": 0,
      "intelligence": -5,
      "wisdom": -3,
      "charisma": -5
    },
    "skills": [],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift, Psychisch",
    "conditionImmunities": "Bezaubert, Erschöpft, Gelähmt, Taub, Verängstigt, Vergiftet, Versteinert",
    "senses": "Blindsicht 18 m",
    "passivePerception": 7,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Schlitzen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 6 (1W8+2) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:belebter-teppich-des-erstickens",
    "slug": "belebter-teppich-des-erstickens",
    "source": "srd521",
    "edition": "2024",
    "name": "Belebter Teppich des Erstickens",
    "typeText": "Großes Konstrukt",
    "sizes": [
      "large"
    ],
    "type": "construct",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 27,
    "hitDice": "5W10",
    "speeds": {
      "walk": 3
    },
    "hover": false,
    "speedText": "3 m",
    "abilities": {
      "strength": 17,
      "dexterity": 14,
      "constitution": 10,
      "intelligence": 1,
      "wisdom": 3,
      "charisma": 1
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -5,
      "wisdom": -4,
      "charisma": -5
    },
    "skills": [],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift, Psychisch",
    "conditionImmunities": "Bezaubert, Erschöpft, Gelähmt, Taub, Verängstigt, Vergiftet, Versteinert",
    "senses": "Blindsicht 18 m",
    "passivePerception": 6,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Ersticken",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 10 (2W6+3) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, kann der Teppich es packen (Flucht-SG 13), statt ihm Schaden zuzufügen. Das gepackte Ziel ist blind und festgesetzt. Es beginnt zu ersticken und erleidet zu Beginn jedes seiner Züge 10 (2W6+3) Wuchtschaden. Der Teppich kann nur jeweils eine Kreatur ersticken.\n\nSolange der Teppich ein Ziel gepackt hält, kann er diese Aktion nicht erneut ausführen, halbiert jedoch jeden Schaden, den er erleidet (abgerundet), und das Ziel erleidet die gleiche Menge an Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:berserker",
    "slug": "berserker",
    "source": "srd521",
    "edition": "2024",
    "name": "Berserker",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 67,
    "hitDice": "9W8+27",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 12,
      "constitution": 17,
      "intelligence": 9,
      "wisdom": 11,
      "charisma": 9
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 3,
      "intelligence": -1,
      "wisdom": 0,
      "charisma": -1
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": "Gemeinsprache",
    "gear": "Fellrüstung, Zweihandaxt",
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Blutige Raserei",
        "description": "Wenn der Berserker blutig ist, ist er bei Angriffswürfen und Rettungswürfen im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Zweihandaxt",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 9 (1W12+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "1W12+3",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:blauer-drachennestling",
    "slug": "blauer-drachennestling",
    "source": "srd521",
    "edition": "2024",
    "name": "Blauer Drachennestling",
    "typeText": "Mittelgroßer Drache (chromatisch)",
    "sizes": [
      "medium"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 65,
    "hitDice": "10W8+20",
    "speeds": {
      "walk": 9,
      "fly": 18,
      "burrow": 4.5
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m, Graben 4,5 m",
    "abilities": {
      "strength": 17,
      "dexterity": 10,
      "constitution": 15,
      "intelligence": 12,
      "wisdom": 11,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": 1,
      "wisdom": 2,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 2
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz",
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Drakonisch",
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 8 (1W10+3) Hiebschaden plus 3 (1W6) Blitzschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W10+3",
              "type": "slashing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "lightning"
            }
          ]
        }
      },
      {
        "name": "Blitzodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 12; jede Kreatur in einer neun Meter langen, 1,5 Meter breiten Linie. Misserfolg: 21 (6W6) Blitzschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:junger-blauer-drache",
    "slug": "junger-blauer-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Junger blauer Drache",
    "typeText": "Großer Drache (chromatisch)",
    "sizes": [
      "large"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 152,
    "hitDice": "16W10+64",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "burrow": 6
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Graben 6 m",
    "abilities": {
      "strength": 21,
      "dexterity": 10,
      "constitution": 19,
      "intelligence": 14,
      "wisdom": 13,
      "charisma": 17
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 4,
      "constitution": 4,
      "intelligence": 2,
      "wisdom": 5,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 9
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz",
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m, Dunkelsicht 36 m",
    "passivePerception": 19,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 9,
    "experience": 5000,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +9, Reichweite 3 m. Treffer: 12 (2W6+5) Hiebschaden plus 5 (1W10) Blitzschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 9,
          "reach": "3 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W6+5",
              "type": "slashing"
            },
            {
              "average": 5,
              "dice": "1W10",
              "type": "lightning"
            }
          ]
        }
      },
      {
        "name": "Blitzodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 16; jede Kreatur in einer 18 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 55 (10W10) Blitzschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ausgewachsener-blauer-drache",
    "slug": "ausgewachsener-blauer-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Ausgewachsener blauer Drache",
    "typeText": "Riesiger Drache (chromatisch)",
    "sizes": [
      "huge"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 212,
    "hitDice": "17W12+102",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "burrow": 9
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Graben 9 m",
    "abilities": {
      "strength": 25,
      "dexterity": 10,
      "constitution": 23,
      "intelligence": 16,
      "wisdom": 15,
      "charisma": 20
    },
    "savingThrows": {
      "strength": 7,
      "dexterity": 5,
      "constitution": 6,
      "intelligence": 3,
      "wisdom": 7,
      "charisma": 5
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 12
      }
    ],
    "initiative": 10,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 22,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 16,
    "experience": 15000,
    "lairExperience": 18000,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Zauberwirken ersetzen, um den Zauber Zerbersten zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +12, Reichweite 3 m. Treffer: 16 (2W8+7) Hiebschaden plus 5 (1W10) Blitzschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 12,
          "reach": "3 m",
          "damage": [
            {
              "average": 16,
              "dice": "2W8+7",
              "type": "slashing"
            },
            {
              "average": 5,
              "dice": "1W10",
              "type": "lightning"
            }
          ]
        }
      },
      {
        "name": "Blitzodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 19; jede Kreatur in einer 27 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 60 (11W10) Blitzschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 18):\n\n- **Beliebig oft:** Magie entdecken, Magierhand, Unsichtbarkeit, Zerbersten\n- **Je 1-mal täglich:** Ausspähung, Verständigung",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Getarnter Flug",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Unsichtbarkeit auf sich selbst zu wirken, und er kann bis zur Hälfte seiner Flugbewegungsrate verwenden. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Schallknall",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Zerbersten zu wirken. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Schwanzstreich",
        "description": "Der Drache führt einen Zerfetzen-Angriff aus.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:uralter-blauer-drache",
    "slug": "uralter-blauer-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Uralter blauer Drache",
    "typeText": "Gigantischer Drache (chromatisch)",
    "sizes": [
      "gargantuan"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 22,
    "armorClassNote": null,
    "hitPoints": 481,
    "hitDice": "26W20+208",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "burrow": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Graben 12 m",
    "abilities": {
      "strength": 29,
      "dexterity": 10,
      "constitution": 27,
      "intelligence": 18,
      "wisdom": 17,
      "charisma": 25
    },
    "savingThrows": {
      "strength": 9,
      "dexterity": 7,
      "constitution": 8,
      "intelligence": 4,
      "wisdom": 10,
      "charisma": 7
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 17
      }
    ],
    "initiative": 14,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 27,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 23,
    "experience": 50000,
    "lairExperience": 62000,
    "proficiencyBonus": 7,
    "traits": [
      {
        "name": "Legendäre Resistenz (4-mal täglich, im Hort 5-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Zauberwirken ersetzen, um den Zauber Zerbersten (Version des 3. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +16, Reichweite 4,5 m. Treffer: 18 (2W8+9) Hiebschaden plus 11 (2W10) Blitzschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 16,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 18,
              "dice": "2W8+9",
              "type": "slashing"
            },
            {
              "average": 11,
              "dice": "2W10",
              "type": "lightning"
            }
          ]
        }
      },
      {
        "name": "Blitzodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 23; jede Kreatur in einer 36 Meter langen, drei Meter breiten Linie. Misserfolg: 88 (16W10) Blitzschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 22):\n\n- **Beliebig oft:** Magie entdecken, Magierhand, Unsichtbarkeit, Zerbersten (Version des 3. Grades)\n- **Je 1-mal täglich:** Ausspähung, Verständigung",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Getarnter Flug",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Unsichtbarkeit auf sich selbst zu wirken, und er kann bis zur Hälfte seiner Flugbewegungsrate verwenden. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Schallknall",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Zerbersten (Version des 3. Grades) zu wirken. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Schwanzstreich",
        "description": "Der Drache führt einen Zerfetzen-Angriff aus.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:blutmuecke",
    "slug": "blutmuecke",
    "source": "srd521",
    "edition": "2024",
    "name": "Blutmücke",
    "typeText": "Winzige Monstrosität",
    "sizes": [
      "tiny"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 5,
    "hitDice": "2W4",
    "speeds": {
      "walk": 3,
      "fly": 12
    },
    "hover": false,
    "speedText": "3 m, Fliegen 12 m",
    "abilities": {
      "strength": 4,
      "dexterity": 16,
      "constitution": 11,
      "intelligence": 2,
      "wisdom": 8,
      "charisma": 6
    },
    "savingThrows": {
      "strength": -3,
      "dexterity": 3,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": -1,
      "charisma": -2
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 9,
    "languages": null,
    "gear": null,
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Saugrüssel",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Stichschaden, und die Blutmücke heftet sich an das Ziel an. Die angeheftete Blutmücke kann keine Saugrüsselangriffe ausführen, und das Ziel erleidet zu Beginn jedes Zugs der Blutmücke 5 (2W4) nekrotischen Schaden.\n\nDie Blutmücke kann sich lösen, indem sie 1,5 Meter ihrer Bewegungsrate verbraucht. Das Ziel oder eine Kreatur im Abstand von bis zu 1,5 Metern von ihm kann die Blutmücke als Aktion lösen.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:bronzedrachennestling",
    "slug": "bronzedrachennestling",
    "source": "srd521",
    "edition": "2024",
    "name": "Bronzedrachennestling",
    "typeText": "Mittelgroßer Drache (metallisch)",
    "sizes": [
      "medium"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 39,
    "hitDice": "6W8+12",
    "speeds": {
      "walk": 9,
      "fly": 18,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m, Schwimmen 9 m",
    "abilities": {
      "strength": 17,
      "dexterity": 10,
      "constitution": 15,
      "intelligence": 12,
      "wisdom": 11,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": 1,
      "wisdom": 2,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 2
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz",
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Drakonisch",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 8 (1W10+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W10+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Blitzodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 12; jede Kreatur in einer 12 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 16 (3W10) Blitzschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Odem der Abstoßung",
        "description": "Stärkerettungswurf: SG 12; jede Kreatur in einem Kegel von neun Metern. Misserfolg: Das Ziel wird bis zu neun Meter weit in gerader Linie vom Drachen weg- und umgestoßen, sodass es den Zustand Liegend hat.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:junger-bronzedrache",
    "slug": "junger-bronzedrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Junger Bronzedrache",
    "typeText": "Großer Drache (metallisch)",
    "sizes": [
      "large"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 142,
    "hitDice": "15W10+60",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Schwimmen 12 m",
    "abilities": {
      "strength": 21,
      "dexterity": 10,
      "constitution": 19,
      "intelligence": 14,
      "wisdom": 13,
      "charisma": 17
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 3,
      "constitution": 4,
      "intelligence": 2,
      "wisdom": 4,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 3
      },
      {
        "skill": "insight",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 7
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz",
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m, Dunkelsicht 36 m",
    "passivePerception": 17,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 8,
    "experience": 3900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Odem der Abstoßung ersetzen.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +8, Reichweite 3 m. Treffer: 16 (2W10+5) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "3 m",
          "damage": [
            {
              "average": 16,
              "dice": "2W10+5",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Blitzodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 15; jede Kreatur in einer 18 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 49 (9W10) Blitzschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Odem der Abstoßung",
        "description": "Stärkerettungswurf: SG 15; jede Kreatur in einem Kegel von neun Metern. Misserfolg: Das Ziel wird bis zu zwölf Meter weit in gerader Linie vom Drachen weg- und umgestoßen, sodass es den Zustand Liegend hat.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ausgewachsener-bronzedrache",
    "slug": "ausgewachsener-bronzedrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Ausgewachsener Bronzedrache",
    "typeText": "Riesiger Drache (metallisch)",
    "sizes": [
      "huge"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 212,
    "hitDice": "17W12+102",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Schwimmen 12 m",
    "abilities": {
      "strength": 25,
      "dexterity": 10,
      "constitution": 23,
      "intelligence": 16,
      "wisdom": 15,
      "charisma": 20
    },
    "savingThrows": {
      "strength": 7,
      "dexterity": 5,
      "constitution": 6,
      "intelligence": 3,
      "wisdom": 7,
      "charisma": 5
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "insight",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 12
      }
    ],
    "initiative": 10,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 22,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 15,
    "experience": 13000,
    "lairExperience": 15000,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von (A) Odem der Abstoßung oder (B) Zauberwirken ersetzen, um den Zauber Lenkendes Geschoss (Version des 2. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +12, Reichweite 3 m. Treffer: 16 (2W8+7) Hiebschaden plus 5 (1W10) Blitzschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 12,
          "reach": "3 m",
          "damage": [
            {
              "average": 16,
              "dice": "2W8+7",
              "type": "slashing"
            },
            {
              "average": 5,
              "dice": "1W10",
              "type": "lightning"
            }
          ]
        }
      },
      {
        "name": "Blitzodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 19; jede Kreatur in einer 27 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 55 (10W10) Blitzschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Odem der Abstoßung",
        "description": "Stärkerettungswurf: SG 19; jede Kreatur in einem Kegel von neun Metern. Misserfolg: Das Ziel wird bis zu 18 Meter weit in gerader Linie vom Drachen weg- und umgestoßen, sodass es den Zustand Liegend hat.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 17, +10 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Gestaltwandel (nur in Tier- oder humanoider Gestalt; durch den Zauber werden keine temporären Trefferpunkte erhalten, und zum Aufrechterhalten des Zaubers sind weder Konzentration noch temporäre Trefferpunkte erforderlich), Lenkendes Geschoss (Version des 2. Grades), Magie entdecken, Mit Tieren sprechen, Thaumaturgie\n- **Je 1-mal täglich:** Gedanken wahrnehmen, Wasser atmen",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Donnerschlag",
        "description": "Konstitutionsrettungswurf: SG 17; jede Kreatur in einer Kugel mit einem Radius von sechs Metern um einen Punkt im Abstand von bis zu 27 Metern vom Drachen, den er sehen kann. Misserfolg: 10 (3W6) Schallschaden, und das Ziel ist bis zum Ende seines nächsten Zugs taub.",
        "attack": null
      },
      {
        "name": "Lenkendes Licht",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Lenkendes Geschoss (Version des 2. Grades) zu wirken.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:uralter-bronzedrache",
    "slug": "uralter-bronzedrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Uralter Bronzedrache",
    "typeText": "Gigantischer Drache (metallisch)",
    "sizes": [
      "gargantuan"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 22,
    "armorClassNote": null,
    "hitPoints": 444,
    "hitDice": "24W20+192",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Schwimmen 12 m",
    "abilities": {
      "strength": 29,
      "dexterity": 10,
      "constitution": 27,
      "intelligence": 18,
      "wisdom": 17,
      "charisma": 25
    },
    "savingThrows": {
      "strength": 9,
      "dexterity": 7,
      "constitution": 8,
      "intelligence": 4,
      "wisdom": 10,
      "charisma": 7
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "insight",
        "bonus": 10
      },
      {
        "skill": "perception",
        "bonus": 17
      }
    ],
    "initiative": 14,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 27,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 22,
    "experience": 41000,
    "lairExperience": 50000,
    "proficiencyBonus": 7,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (4-mal täglich, im Hort 5-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von (A) Odem der Abstoßung oder (B) Zauberwirken ersetzen, um den Zauber Lenkendes Geschoss (Version des 2. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +16, Reichweite 4,5 m. Treffer: 18 (2W8+9) Hiebschaden plus 9 (2W8) Blitzschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 16,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 18,
              "dice": "2W8+9",
              "type": "slashing"
            },
            {
              "average": 9,
              "dice": "2W8",
              "type": "lightning"
            }
          ]
        }
      },
      {
        "name": "Blitzodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 23; jede Kreatur in einer 36 Meter langen, drei Meter breiten Linie. Misserfolg: 82 (15W10) Blitzschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Odem der Abstoßung",
        "description": "Stärkerettungswurf: SG 23; jede Kreatur in einem Kegel von neun Metern. Misserfolg: Das Ziel wird bis zu 18 Meter weit in gerader Linie vom Drachen weg- und umgestoßen, sodass es den Zustand Liegend hat.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 22, +14 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Gestaltwandel (nur in Tier- oder humanoider Gestalt; durch den Zauber werden keine temporären Trefferpunkte erhalten, und zum Aufrechterhalten des Zaubers sind weder Konzentration noch temporäre Trefferpunkte erforderlich), Lenkendes Geschoss (Version des 2. Grades), Magie entdecken, Mit Tieren sprechen, Thaumaturgie\n- **Je 1-mal täglich:** Ausspähung, Gedanken wahrnehmen, Wasser atmen, Wasser kontrollieren",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Donnerschlag",
        "description": "Konstitutionsrettungswurf: SG 22; jede Kreatur in einer Kugel mit einem Radius von sechs Metern um einen Punkt im Abstand von bis zu 36 Metern vom Drachen, den er sehen kann. Misserfolg: 13 (3W8) Schallschaden, und das Ziel ist bis zum Ende seines nächsten Zugs taub.",
        "attack": null
      },
      {
        "name": "Lenkendes Licht",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Lenkendes Geschoss (Version des 2. Grades) zu wirken.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:chimaere",
    "slug": "chimaere",
    "source": "srd521",
    "edition": "2024",
    "name": "Chimäre",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 114,
    "hitDice": "12W10+48",
    "speeds": {
      "walk": 9,
      "fly": 18
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m",
    "abilities": {
      "strength": 19,
      "dexterity": 11,
      "constitution": 19,
      "intelligence": 3,
      "wisdom": 14,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 0,
      "constitution": 4,
      "intelligence": -4,
      "wisdom": 2,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 8
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 18,
    "languages": "Versteht Drakonisch, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 6,
    "experience": 2300,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Chimäre führt einen Bissangriff, einen Klauenangriff und einen Rammen-Angriff aus. Sie kann den Klauenangriff durch einen Einsatz von Feuerodem ersetzen, sofern verfügbar.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 11 (2W6+4) Stichschaden oder 18 (4W6+4) Stichschaden, wenn die Chimäre beim Angriffswurf im Vorteil war.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 7 (1W6+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W6+4",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Rammen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 10 (1W12+4) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "1W12+4",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 15; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: 31 (7W8) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:chuul",
    "slug": "chuul",
    "source": "srd521",
    "edition": "2024",
    "name": "Chuul",
    "typeText": "Große Aberration",
    "sizes": [
      "large"
    ],
    "type": "aberration",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 76,
    "hitDice": "9W10+27",
    "speeds": {
      "walk": 9,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 9 m",
    "abilities": {
      "strength": 19,
      "dexterity": 10,
      "constitution": 16,
      "intelligence": 5,
      "wisdom": 11,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 0,
      "constitution": 3,
      "intelligence": -3,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Versteht Tiefensprache, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Chuul kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Magie spüren",
        "description": "Der Chuul spürt Magie im Abstand von bis zu 36 Metern von sich. Dieses Merkmal ist selbst nicht magisch, funktioniert aber ansonsten wie der Zauber Magie entdecken.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Chuul führt zwei Zangenangriffe aus und setzt Lähmende Tentakel ein.",
        "attack": null
      },
      {
        "name": "Zange",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 9 (1W10+4) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es von einer der zwei Zangen gepackt (Flucht-SG 14).",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 9,
              "dice": "1W10+4",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Lähmende Tentakel",
        "description": "Konstitutionsrettungswurf: SG 13; eine Kreatur, die vom Chuul gepackt wurde. Misserfolg: Das Ziel ist vergiftet und wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Nach einer Minute besteht es den Rettungswurf automatisch. Solange das Ziel vergiftet ist, ist es außerdem gelähmt.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:couatl",
    "slug": "couatl",
    "source": "srd521",
    "edition": "2024",
    "name": "Couatl",
    "typeText": "Mittelgroßes celestisches Wesen",
    "sizes": [
      "medium"
    ],
    "type": "celestial",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 60,
    "hitDice": "8W8+24",
    "speeds": {
      "walk": 9,
      "fly": 27
    },
    "hover": false,
    "speedText": "9 m, Fliegen 27 m",
    "abilities": {
      "strength": 16,
      "dexterity": 20,
      "constitution": 17,
      "intelligence": 18,
      "wisdom": 20,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 5,
      "constitution": 5,
      "intelligence": 4,
      "wisdom": 7,
      "charisma": 4
    },
    "skills": [],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": "Hieb, Stich, Wucht",
    "immunities": "Gleißend, Psychisch",
    "conditionImmunities": null,
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 15,
    "languages": "Alle; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Abgeschirmter Geist",
        "description": "Die Gedanken des Couatls können mit keinen Methoden gelesen werden, und andere Kreaturen können nur dann telepathisch mit ihm kommunizieren, wenn er es gestattet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 11 (1W12+5) Stichschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Couatls vergiftet.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 11,
              "dice": "1W12+5",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Umschlingen",
        "description": "Stärkerettungswurf: SG 15; eine Kreatur von höchstens mittelgroßer Größe im Abstand von bis zu 1,5 Metern vom Couatl, die er sehen kann. Misserfolg: 8 (1W6+5) Wuchtschaden. Das Ziel wird gepackt (Flucht-SG 13). Solange es gepackt bleibt, ist es außerdem festgesetzt.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Couatl wirkt einen der folgenden Zauber mit Weisheit als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen (Zauberrettungswurf-SG 15):\n\n- **Beliebig oft:** Gedanken wahrnehmen, Gestaltwandel (nur in Tier- oder humanoider Gestalt; durch den Zauber werden keine temporären Trefferpunkte erhalten, und zum Aufrechterhalten des Zaubers sind weder Kon zentration noch temporäre Trefferpunkte erforderlich), Gutes und Böses entdecken, Magie entdecken\n- **Je 1-mal täglich:** Ausspähung, Nahrung und Wasser erschaffen, Schlaf, Traum, Vollständige Genesung",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Göttlicher Beistand (2-mal täglich)",
        "description": "Der Couatl wirkt einen der Zauber Heiligtum, Schwache Genesung oder Segnen, ohne Zauberkomponenten zu benötigen. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:deva",
    "slug": "deva",
    "source": "srd521",
    "edition": "2024",
    "name": "Deva",
    "typeText": "Mittelgroßes celestisches Wesen (Engel)",
    "sizes": [
      "medium"
    ],
    "type": "celestial",
    "tags": [
      "Engel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 229,
    "hitDice": "27W8+108",
    "speeds": {
      "walk": 9,
      "fly": 27
    },
    "hover": true,
    "speedText": "9 m, Fliegen 27 m (Schweben)",
    "abilities": {
      "strength": 18,
      "dexterity": 18,
      "constitution": 18,
      "intelligence": 17,
      "wisdom": 20,
      "charisma": 20
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 4,
      "constitution": 4,
      "intelligence": 3,
      "wisdom": 9,
      "charisma": 9
    },
    "skills": [
      {
        "skill": "insight",
        "bonus": 9
      },
      {
        "skill": "perception",
        "bonus": 9
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": "Gleißend",
    "immunities": null,
    "conditionImmunities": "Bezaubert, Erschöpft, Verängstigt",
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 19,
    "languages": "Alle; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 10,
    "experience": 5900,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Erhabene Genesung",
        "description": "Wenn der Deva außerhalb des Bergs Celestia stirbt, verschwindet sein Körper. Der Deva erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo am Berg Celestia aufersteht.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Deva ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Deva führt zwei Heiliger-Streitkolben-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Heiliger Streitkolben",
        "description": "Nahkampfangriffswurf: +8, Reichweite 1,5 m. Treffer: 7 (1W6+4) Wuchtschaden plus 18 (4W8) gleißender Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W6+4",
              "type": "bludgeoning"
            },
            {
              "average": 18,
              "dice": "4W8",
              "type": "radiant"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Der Deva wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 17):\n\n- **Beliebig oft:** Gestaltwandel (nur in Tier- oder humanoider Gestalt; durch den Zauber werden keine temporären Trefferpunkte erhalten, und zum Aufrechterhalten des Zaubers sind weder Konzentration noch temporäre Trefferpunkte erforderlich), Gutes und Böses entdecken\n- **Je 1-mal täglich:** Heiliges Gespräch, Tote erwecken",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Göttlicher Beistand (2-mal täglich)",
        "description": "Der Deva wirkt einen der Zauber Fluch brechen, Schwache Genesung oder Wunden heilen. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:doppelgaenger",
    "slug": "doppelgaenger",
    "source": "srd521",
    "edition": "2024",
    "name": "Doppelgänger",
    "typeText": "Mittelgroße Monstrosität",
    "sizes": [
      "medium"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 52,
    "hitDice": "8W8+16",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 11,
      "dexterity": 18,
      "constitution": 14,
      "intelligence": 11,
      "wisdom": 12,
      "charisma": 14
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 4,
      "constitution": 2,
      "intelligence": 0,
      "wisdom": 1,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "insight",
        "bonus": 3
      },
      {
        "skill": "deception",
        "bonus": 6
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": "Bezaubert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 11,
    "languages": "Gemeinsprache und drei weitere Sprachen",
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Doppelgänger führt zwei Hiebangriffe aus und setzt Verstörendes Antlitz ein, sofern verfügbar.",
        "attack": null
      },
      {
        "name": "Hieb",
        "description": "Nahkampfangriffswurf: +6 (in der ersten Runde jedes Kampfs im Vorteil), Reichweite 1,5 m. Treffer: 11 (2W6+4) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Gedanken lesen",
        "description": "Der Doppelgänger wirkt den Zauber Gedanken wahrnehmen mit Charisma als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen (Zauberrettungswurf-SG 12).",
        "attack": null
      },
      {
        "name": "Verstörendes Antlitz (Aufladung 6)",
        "description": "Weisheitsrettungswurf: SG 12; jede Kreatur, die den Doppelgänger sehen kann und sich in einer Ausströmung von 4,5 Metern befindet, die vom Doppelgänger ausgeht. Misserfolg: Das Ziel ist verängstigt und wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Nach einer Minute besteht es den Rettungswurf automatisch.",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Gestaltwandeln",
        "description": "Der Doppelgänger nimmt die Gestalt eines Humanoiden von höchstens mittelgroßer Größe oder wieder seine wahre Gestalt an. Seine Spielwerte sind abgesehen von der Größe in jeder Gestalt gleich. Ausrüstung, die er trägt oder hält, wird nicht verwandelt.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:drachenschildkroete",
    "slug": "drachenschildkroete",
    "source": "srd521",
    "edition": "2024",
    "name": "Drachenschildkröte",
    "typeText": "Gigantischer Drache",
    "sizes": [
      "gargantuan"
    ],
    "type": "dragon",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 20,
    "armorClassNote": null,
    "hitPoints": 356,
    "hitDice": "23W20+115",
    "speeds": {
      "walk": 6,
      "swim": 15
    },
    "hover": false,
    "speedText": "6 m, Schwimmen 15 m",
    "abilities": {
      "strength": 25,
      "dexterity": 10,
      "constitution": 20,
      "intelligence": 10,
      "wisdom": 12,
      "charisma": 12
    },
    "savingThrows": {
      "strength": 7,
      "dexterity": 0,
      "constitution": 11,
      "intelligence": 0,
      "wisdom": 7,
      "charisma": 1
    },
    "skills": [],
    "initiative": 6,
    "vulnerabilities": null,
    "resistances": "Feuer",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 11,
    "languages": "Drakonisch, Urtümlich (Aqual)",
    "gear": null,
    "challengeRating": 17,
    "experience": 18000,
    "lairExperience": null,
    "proficiencyBonus": 6,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Bissangriffe aus. Er kann einen Angriff durch einen Schwanzangriff ersetzen.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +13, Reichweite 4,5 m. Treffer: 23 (3W10+7) Stichschaden plus 7 (2W6) Feuerschaden. Unter Wasser zu sein gewährt keine Resistenz gegen diesen Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 13,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 23,
              "dice": "3W10+7",
              "type": "piercing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Schwanz",
        "description": "Nahkampfangriffswurf: +13, Reichweite 4,5 m. Treffer: 18 (2W10+7) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens riesiger Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 13,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 18,
              "dice": "2W10+7",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Dampfodem (Aufladung 5–6)",
        "description": "Konstitutions rettungswurf: SG 19; jede Kreatur in einem Kegel von 18 Metern. Misserfolg: 56 (16W6) Feuerschaden. Erfolg: Halber Schaden. Erfolg oder Misserfolg: Unter Wasser zu sein gewährt keine Resistenz gegen diesen Feuerschaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:dretch",
    "slug": "dretch",
    "source": "srd521",
    "edition": "2024",
    "name": "Dretch",
    "typeText": "Kleiner Unhold (Dämon)",
    "sizes": [
      "small"
    ],
    "type": "fiend",
    "tags": [
      "Dämon"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 18,
    "hitDice": "4W6+4",
    "speeds": {
      "walk": 6
    },
    "hover": false,
    "speedText": "6 m",
    "abilities": {
      "strength": 12,
      "dexterity": 11,
      "constitution": 12,
      "intelligence": 5,
      "wisdom": 8,
      "charisma": 3
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 0,
      "constitution": 1,
      "intelligence": -3,
      "wisdom": -1,
      "charisma": -4
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": "Blitz, Feuer, Kälte",
    "immunities": "Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 9,
    "languages": "Abyssisch; Telepathie auf 18 m (nur mit Kreaturen, die Abyssisch verstehen)",
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 4 (1W6+1) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W6+1",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Stinkwolke (1-mal täglich)",
        "description": "Konstitutionsrettungswurf: SG 11; jede Kreatur in einer Ausströmung von drei Metern, die vom Dretch ausgeht. Misserfolg: Das Ziel ist bis zum Ende seines nächsten Zugs vergiftet. Eine vergiftete Kreatur kann keine Reaktionen ausführen. Außerdem kann sie in ihrem Zug entweder eine Aktion oder eine Bonusaktion ausführen, aber nicht beides.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:drinne",
    "slug": "drinne",
    "source": "srd521",
    "edition": "2024",
    "name": "Drinne",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 123,
    "hitDice": "13W10+52",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 19,
      "constitution": 18,
      "intelligence": 13,
      "wisdom": 16,
      "charisma": 12
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 4,
      "constitution": 4,
      "intelligence": 1,
      "wisdom": 3,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 10
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 16,
    "languages": "Elfisch, Gemeinsprache der Unterreiche",
    "gear": null,
    "challengeRating": 6,
    "experience": 2300,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Empfindlich gegenüber Sonnenlicht",
        "description": "Im Sonnenlicht ist der Drinne bei Angriffs- und Attributswürfen im Nachteil.",
        "attack": null
      },
      {
        "name": "Netzwandler",
        "description": "Der Drinne ignoriert Bewegungseinschränkungen durch Netze und weiß genau, wo sich andere Kreaturen aufhalten, die in Kontakt mit demselben Netz sind.",
        "attack": null
      },
      {
        "name": "Spinnenklettern",
        "description": "Der Drinne kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drinne führt drei Angriffe mit Vorderbein oder Giftexplosion in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Vorderbein",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 13 (2W8+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Giftexplosion",
        "description": "Fernkampfangriffswurf: +6, Reichweite 36 m. Treffer: 13 (3W6+3) Giftschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 6,
          "reach": "36 m",
          "damage": [
            {
              "average": 13,
              "dice": "3W6+3",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Magie der Spinnenkönigin (Aufladung 5–6)",
        "description": "Der Drinne wirkt einen der Zauber Dunkelheit, Feenfeuer oder Spinnennetz mit Weisheit als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauber rettungswurf-SG 14).",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:druide",
    "slug": "druide",
    "source": "srd521",
    "edition": "2024",
    "name": "Druide",
    "typeText": "Kleiner oder mittelgroßer Humanoide (Druide)",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [
      "Druide"
    ],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 44,
    "hitDice": "8W8+8",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 10,
      "dexterity": 12,
      "constitution": 13,
      "intelligence": 12,
      "wisdom": 16,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": 1,
      "wisdom": 3,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "medicine",
        "bonus": 5
      },
      {
        "skill": "nature",
        "bonus": 3
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 15,
    "languages": "Druidisch, Gemeinsprache, Sylvanisch",
    "gear": "Beschlagene Lederrüstung",
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Druide führt zwei Angriffe mit Rankenstab oder Grüner Funke in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Rankenstab",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Wuchtschaden plus 2 (1W4) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "bludgeoning"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Grüner Funke",
        "description": "Fernkampfangriffswurf: +5, Reichweite 27 m. Treffer: 10 (3W6) gleißender Schaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 5,
          "reach": "27 m",
          "damage": [
            {
              "average": 10,
              "dice": "3W6",
              "type": "radiant"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Der Druide wirkt einen der folgenden Zauber mit Weisheit als Attribut zum Zauberwirken (Zauberrettungswurf-SG 13):\n\n- **Beliebig oft:** Druidenkunst, Mit Tieren sprechen\n- **Je 2-mal täglich:** Donnerwoge, Verstricken\n- **Je 1-mal täglich:** Lange Schritte, Mondstrahl, Tierbote",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:dryade",
    "slug": "dryade",
    "source": "srd521",
    "edition": "2024",
    "name": "Dryade",
    "typeText": "Mittelgroßes Feenwesen",
    "sizes": [
      "medium"
    ],
    "type": "fey",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "5W8",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 10,
      "dexterity": 12,
      "constitution": 11,
      "intelligence": 14,
      "wisdom": 15,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 1,
      "constitution": 0,
      "intelligence": 2,
      "wisdom": 2,
      "charisma": 4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Elfisch, Sylvanisch",
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Magieresistenz",
        "description": "Die Dryade ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Mit Tieren und Pflanzen sprechen",
        "description": "Die Dryade kann sich mit Tieren und Pflanzen verständigen, als sprächen sie ihre Sprache.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Dryade führt einen Rankenhieb- oder einen Dornenexplosion-Angriff aus und kann Zauberwirken einsetzen, um den Zauber Monster bezaubern zu wirken.",
        "attack": null
      },
      {
        "name": "Rankenhieb",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 8 (1W8+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W8+4",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Dornenexplosion",
        "description": "Fernkampfangriffswurf: +6, Reichweite 18 m. Treffer: 7 (1W6+4) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 6,
          "reach": "18 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W6+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Die Dryade wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 14):\n\n- **Beliebig oft:** Druidenkunst, Monster bezaubern (wirkt 24 Stunden lang; endet vorzeitig, wenn die Dryade den Zauber erneut wirkt), Tierfreundschaft\n- **Je 1-mal täglich:** Spurloses Gehen, Verstricken",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Baumwandeln",
        "description": "Wenn die Dryade sich im Abstand von bis zu 1,5 Metern von einem Baum von mindestens großer Größe befindet, teleportiert sie sich in einen freien Bereich im Abstand von bis zu 1,5 Metern eines zweiten Baums von mindestens großer Größe, der sich im Abstand von bis zu 18 Metern vom ersten Baum befindet.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:dschinni",
    "slug": "dschinni",
    "source": "srd521",
    "edition": "2024",
    "name": "Dschinni",
    "typeText": "Großer Elementar (Dschinn)",
    "sizes": [
      "large"
    ],
    "type": "elemental",
    "tags": [
      "Dschinn"
    ],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 218,
    "hitDice": "19W10+114",
    "speeds": {
      "walk": 9,
      "fly": 27
    },
    "hover": true,
    "speedText": "9 m, Fliegen 27 m (Schweben)",
    "abilities": {
      "strength": 21,
      "dexterity": 15,
      "constitution": 22,
      "intelligence": 15,
      "wisdom": 16,
      "charisma": 20
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 6,
      "constitution": 6,
      "intelligence": 2,
      "wisdom": 7,
      "charisma": 5
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz, Schall",
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 13,
    "languages": "Urtümlich (Aural)",
    "gear": null,
    "challengeRating": 11,
    "experience": 7200,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Elementare Genesung",
        "description": "Wenn der Dschinni außerhalb der Elementarebene der Luft stirbt, löst sein Körper sich in Nebel auf. Der Dschinni erhält nach 1W4 Tagen einen neuen Körper, der mit allen Trefferpunkten irgendwo auf der Elementarebene der Luft aufersteht.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Dschinni ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Wünsche",
        "description": "Der Dschinni kennt mit 30-prozentiger Wahrscheinlichkeit den Zauber Wunsch. Wenn er ihn kennt, kann er ihn nur für eine Kreatur wirken, die kein Dschinn ist und die einen Wunsch auf eine Weise kommuniziert, die der Dschinni verstehen kann. Wirkt der Dschinni den Zauber für diese Kreatur, so belastet ihn der Zauber in keiner Weise. Wenn er den Zauber dreimal gewirkt hat, kann er dies erst nach 365 Tagen erneut tun.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Dschinni führt drei Angriffe mit Sturmklinge oder Sturmblitz in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Sturmklinge",
        "description": "Nahkampfangriffswurf: +9, Reichweite 1,5 m. Treffer: 12 (2W6+5) Hiebschaden plus 7 (2W6) Blitzschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 9,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W6+5",
              "type": "slashing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "lightning"
            }
          ]
        }
      },
      {
        "name": "Sturmblitz",
        "description": "Fernkampfangriffswurf: +9, Reichweite 36 m. Treffer: 13 (3W8) Schallschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 9,
          "reach": "36 m",
          "damage": [
            {
              "average": 13,
              "dice": "3W8",
              "type": "thunder"
            }
          ]
        }
      },
      {
        "name": "Wirbelwind erzeugen",
        "description": "Der Dschinni beschwört einen Wirbelwind an einem Punkt im Abstand von bis zu 36 Metern von sich, den er sehen kann. Der Wirbelwind füllt einen 18 Meter hohen Zylinder mit einem Radius von sechs Metern um diesen Punkt. Er bleibt bestehen, bis die Konzentration des Dschinni auf ihn endet. Der Dschinni kann den Wirbelwind zu Beginn jedes seiner Züge bis zu sechs Meter weit bewegen.\n\nWann immer der Wirbelwind in den Bereich einer Kreatur eindringt oder eine Kreatur in den Wirbelwind gerät, wirkt der folgende Effekt auf die Kreatur: Stärkerettungswurf: SG 17 (eine Kreatur führt diesen Rettungswurf nur einmal pro Zug aus, und der Dschinni ist nicht betroffen). Misserfolg: Solange das Ziel sich im Wirbelwind befindet, ist es festgesetzt und bewegt sich mit dem Wirbelwind. Zu Beginn jedes seiner Züge erleidet das festgesetzte Ziel 21 (6W6) Schallschaden. Das Ziel wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Dschinni wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 17):\n\n- **Beliebig oft:** Gutes und Böses entdecken, Magie entdecken\n- **Je 2-mal täglich:** Nahrung und Wasser erschaffen (kann Wein statt Wasser erschaffen), Windwandeln, Zungen\n- **Je 1-mal täglich:** Ebenenwechsel, Erschaffung, Gasförmige Gestalt, Mächtiges Trugbild, Unsichtbarkeit",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:duestermantel",
    "slug": "duestermantel",
    "source": "srd521",
    "edition": "2024",
    "name": "Düstermantel",
    "typeText": "Kleine Aberration",
    "sizes": [
      "small"
    ],
    "type": "aberration",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "5W6+5",
    "speeds": {
      "walk": 3,
      "fly": 9
    },
    "hover": false,
    "speedText": "3 m, Fliegen 9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 12,
      "constitution": 13,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 3
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Zermalmen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Wuchtschaden, und der Düstermantel heftet sich an das Ziel an. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist und der Düstermantel beim Angriffswurf im Vorteil war, bedeckt der Düstermantel das Ziel. Dieses ist dann blind und beginnt zu ersticken.\n\nWährend der Düstermantel an das Ziel angeheftet ist, kann er nur das Ziel angreifen, ist bei seinen Angriffswürfen jedoch im Vorteil. Seine Bewegungsrate wird zu 0, und Boni auf seine Bewegungsrate bringen ihm keinen Vorzug. Der Düstermantel bewegt sich mit dem Ziel.\n\nDie Kreatur kann eine Aktion ausführen und versuchen, den Düstermantel von sich zu lösen. Dies gelingt mit einem erfolgreichen SG-13-Stärkewurf (Athletik). In seinem Zug kann der Düstermantel sich lösen, indem er 1,5 Meter Bewegung verbraucht.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Aura der Dunkelheit (1-mal täglich)",
        "description": "Magische Dunkelheit füllt eine Ausströmung von 4,5 Metern, die vom Düstermantel ausgeht. Dieser Effekt bleibt bis zu zehn Minuten lang bestehen, sofern der Düstermantel sich konzentriert. Dunkelsicht kann diesen Bereich nicht durchdringen, und kein Licht kann ihn erhellen.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:einhorn",
    "slug": "einhorn",
    "source": "srd521",
    "edition": "2024",
    "name": "Einhorn",
    "typeText": "Großes celestisches Wesen",
    "sizes": [
      "large"
    ],
    "type": "celestial",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 97,
    "hitDice": "13W10+26",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 18,
      "dexterity": 14,
      "constitution": 15,
      "intelligence": 11,
      "wisdom": 17,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": 0,
      "wisdom": 3,
      "charisma": 3
    },
    "skills": [],
    "initiative": 8,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Bezaubert, Gelähmt, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": "Celestisch, Elfisch, Sylvanisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Legendäre Resistenz (3-mal täglich)",
        "description": "Wenn das Einhorn bei einem Rettungswurf scheitert, kann es beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Das Einhorn ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Das Einhorn führt einen Gleißendes-Horn-Angriff und einen Hufeangriff aus.",
        "attack": null
      },
      {
        "name": "Gleißendes Horn",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 9 (1W10+4) gleißender Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "1W10+4",
              "type": "radiant"
            }
          ]
        }
      },
      {
        "name": "Hufe",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 11 (2W6+4) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Das Einhorn wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen (Zauberrettungswurf-SG 14):\n\n- **Beliebig oft:** Druidenkunst, Gutes und Böses entdecken\n- **Je 1-mal täglich:** Gefühle besänftigen, Gutes und Böses bannen, Spurloses Gehen, Verstricken, Wort des Rückrufs",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Segen des Einhorns (3-mal täglich)",
        "description": "Das Einhorn berührt eine andere Kreatur mit seinem Horn und wirkt einen der Zauber Schwache Genesung oder Wunden heilen auf diese Kreatur. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3. Unmittelbar nach dem Zug einer anderen Kreatur kann das Einhorn eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Einhorn wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Schimmernder Schild",
        "description": "Das Einhorn zielt auf eine Kreatur im Abstand von bis zu 18 Metern von sich, die es sehen kann. Das Ziel erhält bis zum Ende des nächsten Zugs des Einhorns 10 (3W6) temporäre Trefferpunkte und einen Bonus von +2 auf seine RK. Das Einhorn kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Stürmendes Horn",
        "description": "Das Einhorn nutzt bis zur Hälfte seiner Bewegungsrate, ohne Gelegenheitsangriffe zu provozieren, und führt einen Gleißendes-Horn-Angriff aus.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:eisengolem",
    "slug": "eisengolem",
    "source": "srd521",
    "edition": "2024",
    "name": "Eisengolem",
    "typeText": "Großes Konstrukt",
    "sizes": [
      "large"
    ],
    "type": "construct",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 20,
    "armorClassNote": null,
    "hitPoints": 252,
    "hitDice": "24W10+120",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 24,
      "dexterity": 9,
      "constitution": 20,
      "intelligence": 3,
      "wisdom": 11,
      "charisma": 1
    },
    "savingThrows": {
      "strength": 7,
      "dexterity": -1,
      "constitution": 5,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -5
    },
    "skills": [],
    "initiative": 9,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer, Gift, Psychisch",
    "conditionImmunities": "Bezaubert, Erschöpft, Gelähmt, Verängstigt, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 10,
    "languages": "Versteht Gemeinsprache und zwei weitere Sprachen, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 16,
    "experience": 15000,
    "lairExperience": null,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Feuerabsorption",
        "description": "Der Golem erleidet durch Feuer keinen Schaden, sondern erhält Trefferpunkte in Höhe des Feuerschadens zurück.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Golem ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Unveränderliche Gestalt",
        "description": "Der Golem kann keine andere Gestalt annehmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Golem führt zwei Angriffe mit Klingenarm oder Feuerbolzen in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Klingenarm",
        "description": "Nahkampfangriffswurf: +12, Reichweite 3 m. Treffer: 20 (3W8+7) Hiebschaden plus 10 (3W6) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 12,
          "reach": "3 m",
          "damage": [
            {
              "average": 20,
              "dice": "3W8+7",
              "type": "slashing"
            },
            {
              "average": 10,
              "dice": "3W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Feuerbolzen",
        "description": "Fernkampfangriffswurf: +10, Reichweite 36 m. Treffer: 36 (8W8) Feuerschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 10,
          "reach": "36 m",
          "damage": [
            {
              "average": 36,
              "dice": "8W8",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Giftodem (Aufladung 6)",
        "description": "Konstitutionsrettungswurf: SG 18; jede Kreatur in einem Kegel von 18 Metern. Misserfolg: 55 (10W10) Giftschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:eisteufel",
    "slug": "eisteufel",
    "source": "srd521",
    "edition": "2024",
    "name": "Eisteufel",
    "typeText": "Großer Unhold (Teufel)",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [
      "Teufel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 228,
    "hitDice": "24W10+96",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 21,
      "dexterity": 14,
      "constitution": 18,
      "intelligence": 18,
      "wisdom": 15,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 7,
      "constitution": 9,
      "intelligence": 4,
      "wisdom": 7,
      "charisma": 9
    },
    "skills": [
      {
        "skill": "insight",
        "bonus": 7
      },
      {
        "skill": "persuasion",
        "bonus": 9
      },
      {
        "skill": "perception",
        "bonus": 7
      }
    ],
    "initiative": 7,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer, Gift, Kälte",
    "conditionImmunities": "Vergiftet",
    "senses": "Blindsicht 36 m",
    "passivePerception": 17,
    "languages": "Infernalisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 14,
    "experience": 11500,
    "lairExperience": null,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Diabolische Genesung",
        "description": "Wenn der Teufel außerhalb der Neun Höllen stirbt, löst sein Körper sich in Schwefeldampf auf. Der Teufel erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo in den Neun Höllen aufersteht.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Teufel ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Teufel führt drei Eisspeer-Angriffe aus. Er kann einen Angriff durch einen Schwanzangriff ersetzen.",
        "attack": null
      },
      {
        "name": "Eisspeer",
        "description": "Nah- oder Fernkampfangriffswurf: +10, Reichweite 1,5 m oder Reichweite 9/36 m. Treffer: 14 (2W8+5) Stichschaden plus 10 (3W6) Kälteschaden. Das Ziel kann bis zum Ende seines nächsten Zugs weder Bonusaktionen noch Reaktionen ausführen, und seine Bewegungsrate ist um drei Meter verringert. Außerdem kann es sich in seinem Zug entweder bewegen oder eine Aktion ausführen, aber nicht beides. Treffer oder Fehlschlag: Unmittelbar nach einem Fernkampfangriff kehrt der Speer auf magische Art in die Hand des Teufels zurück.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 10,
          "reach": "1,5 m oder Reichweite 9/36 m",
          "damage": [
            {
              "average": 14,
              "dice": "2W8+5",
              "type": "piercing"
            },
            {
              "average": 10,
              "dice": "3W6",
              "type": "cold"
            }
          ]
        }
      },
      {
        "name": "Schwanz",
        "description": "Nahkampfangriffswurf: +10, Reichweite 3 m. Treffer: 15 (3W6+5) Wuchtschaden plus 18 (4W8) Kälteschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "3 m",
          "damage": [
            {
              "average": 15,
              "dice": "3W6+5",
              "type": "bludgeoning"
            },
            {
              "average": 18,
              "dice": "4W8",
              "type": "cold"
            }
          ]
        }
      },
      {
        "name": "Eiswand (Aufladung 6)",
        "description": "Der Teufel wirkt den Zauber Eiswand (Version des 8. Grades) mit Intelligenz als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen (Zauberrettungswurf-SG 17).",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:erdelementar",
    "slug": "erdelementar",
    "source": "srd521",
    "edition": "2024",
    "name": "Erdelementar",
    "typeText": "Großer Elementar",
    "sizes": [
      "large"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 147,
    "hitDice": "14W10+70",
    "speeds": {
      "walk": 9,
      "burrow": 9
    },
    "hover": false,
    "speedText": "9 m, Graben 9 m",
    "abilities": {
      "strength": 20,
      "dexterity": 8,
      "constitution": 20,
      "intelligence": 5,
      "wisdom": 10,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": -1,
      "constitution": 5,
      "intelligence": -3,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [],
    "initiative": -1,
    "vulnerabilities": "Schall",
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Bewusstlos, Erschöpft, Gelähmt, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m, Erschütterungssinn 18 m",
    "passivePerception": 10,
    "languages": "Urtümlich (Terral)",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Belagerungsmonster",
        "description": "Der Elementar fügt Gegenständen und Gebäuden doppelten Schaden zu.",
        "attack": null
      },
      {
        "name": "Erdgleiten",
        "description": "Der Elementar kann sich durch nichtmagisches, unbearbeitetes Erd- und Steinmaterial graben. Dabei beeinträchtigt er das Material nicht, durch das er sich bewegt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Elementar führt zwei Angriffe mit Hieb oder Steinwurf in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Hieb",
        "description": "Nahkampfangriffswurf: +8, Reichweite 3 m. Treffer: 14 (2W8+5) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "3 m",
          "damage": [
            {
              "average": 14,
              "dice": "2W8+5",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Steinwurf",
        "description": "Fernkampfangriffswurf: +8, Reichweite 18 m. Treffer: 8 (1W6+5) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 8,
          "reach": "18 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W6+5",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:erinnye",
    "slug": "erinnye",
    "source": "srd521",
    "edition": "2024",
    "name": "Erinnye",
    "typeText": "Mittelgroßer Unhold (Teufel)",
    "sizes": [
      "medium"
    ],
    "type": "fiend",
    "tags": [
      "Teufel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 178,
    "hitDice": "21W8+84",
    "speeds": {
      "walk": 9,
      "fly": 18
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m",
    "abilities": {
      "strength": 18,
      "dexterity": 16,
      "constitution": 18,
      "intelligence": 14,
      "wisdom": 14,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 7,
      "constitution": 8,
      "intelligence": 2,
      "wisdom": 2,
      "charisma": 8
    },
    "skills": [
      {
        "skill": "persuasion",
        "bonus": 8
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 7,
    "vulnerabilities": null,
    "resistances": "Kälte",
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 16,
    "languages": "Infernalisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 12,
    "experience": 8400,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Diabolische Genesung",
        "description": "Wenn die Erinnye außerhalb der Neun Höllen stirbt, löst ihr Körper sich in Schwefeldampf auf. Die Erinnye erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo in den Neun Höllen aufersteht.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Die Erinnye ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Magisches Seil",
        "description": "Die Erinnye hat ein magisches Seil. Solange sie es mitführt, kann sie die Fesselndes-Seil-Aktion ausführen. Das Seil besitzt eine RK von 20, 90 Trefferpunkte und ist gegen Gift- und psychischen Schaden immun. Es zerfällt zu Staub, wenn seine Trefferpunkte auf 0 sinken, wenn es mindestens eine Stunde lang weiter als 1,5 Meter von der Erinnye entfernt ist oder wenn die Erinnye stirbt. Wird das Seil beschädigt oder zerstört, so kann die Erinnye es vollständig wiederherstellen, wenn sie eine kurze oder lange Rast beendet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Erinnye führt drei Vernichtendes-Schwert-Angriffe aus und kann Fesselndes Seil einsetzen.",
        "attack": null
      },
      {
        "name": "Vernichtendes Schwert",
        "description": "Nahkampfangriffswurf: +8, Reichweite 1,5 m. Treffer: 13 (2W8+4) Hiebschaden plus 11 (2W10) nekrotischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+4",
              "type": "slashing"
            },
            {
              "average": 11,
              "dice": "2W10",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Fesselndes Seil (erfordert magisches Seil)",
        "description": "Stärkerettungswurf: SG 16; eine Kreatur im Abstand von bis zu 36 Metern von der Erinnye, die von der Erinnye gesehen werden kann. Misserfolg: 14 (4W6) Energieschaden, und das Ziel ist festgesetzt, bis das Seil zerstört wird, bis die Erinnye das Ziel mit einer Bonusaktion befreit oder bis die Erinnye Fesselndes Seil erneut einsetzt.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Parieren",
        "description": "Auslöser: Die Erinnye wird von einem Nahkampfangriffswurf getroffen, während sie eine Waffe hält. Antwort: Die Erinnye fügt ihrer RK gegen diesen Angriff 4 hinzu, sodass der Angriff möglicherweise misslingt.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:erwachter-baum",
    "slug": "erwachter-baum",
    "source": "srd521",
    "edition": "2024",
    "name": "Erwachter Baum",
    "typeText": "Riesige Pflanze",
    "sizes": [
      "huge"
    ],
    "type": "plant",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 59,
    "hitDice": "7W12+14",
    "speeds": {
      "walk": 6
    },
    "hover": false,
    "speedText": "6 m",
    "abilities": {
      "strength": 19,
      "dexterity": 6,
      "constitution": 15,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": -2,
      "constitution": 2,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [],
    "initiative": -2,
    "vulnerabilities": "Feuer",
    "resistances": "Stich, Wucht",
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Hieb",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 14 (3W6+4) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 14,
              "dice": "3W6+4",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:erwachter-busch",
    "slug": "erwachter-busch",
    "source": "srd521",
    "edition": "2024",
    "name": "Erwachter Busch",
    "typeText": "Kleine Pflanze",
    "sizes": [
      "small"
    ],
    "type": "plant",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 9,
    "armorClassNote": null,
    "hitPoints": 10,
    "hitDice": "3W6",
    "speeds": {
      "walk": 6
    },
    "hover": false,
    "speedText": "6 m",
    "abilities": {
      "strength": 3,
      "dexterity": 8,
      "constitution": 11,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 6
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": -1,
      "constitution": 0,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [],
    "initiative": -1,
    "vulnerabilities": "Feuer",
    "resistances": "Stich",
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Harken",
        "description": "Nahkampfangriffswurf: +1, Reichweite 1,5 m. Treffer: 1 Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 1,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ettin",
    "slug": "ettin",
    "source": "srd521",
    "edition": "2024",
    "name": "Ettin",
    "typeText": "Großer Riese",
    "sizes": [
      "large"
    ],
    "type": "giant",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 85,
    "hitDice": "10W10+30",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 21,
      "dexterity": 8,
      "constitution": 17,
      "intelligence": 6,
      "wisdom": 10,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": -1,
      "constitution": 3,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": -1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": "Betäubt, Bewusstlos, Bezaubert, Blind, Taub, Verängstigt",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Riesisch",
    "gear": "Morgenstern, Streitaxt",
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Ettin führt einen Morgenstern-Angriff und einen Streitaxt-Angriff aus.",
        "attack": null
      },
      {
        "name": "Morgenstern",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 14 (2W8+5) Stichschaden, und das Ziel ist bei seinem nächsten Angriffswurf vor Ende seines nächsten Zugs im Nachteil.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 14,
              "dice": "2W8+5",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Streitaxt",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 14 (2W8+5) Hiebschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 14,
              "dice": "2W8+5",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:eulenbaer",
    "slug": "eulenbaer",
    "source": "srd521",
    "edition": "2024",
    "name": "Eulenbär",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 59,
    "hitDice": "7W10+21",
    "speeds": {
      "walk": 12,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Klettern 12 m",
    "abilities": {
      "strength": 20,
      "dexterity": 12,
      "constitution": 17,
      "intelligence": 3,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 1,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Eulenbär führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 14 (2W8+5) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 14,
              "dice": "2W8+5",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:feengeist",
    "slug": "feengeist",
    "source": "srd521",
    "edition": "2024",
    "name": "Feengeist",
    "typeText": "Winziges Feenwesen",
    "sizes": [
      "tiny"
    ],
    "type": "fey",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral gut",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 10,
    "hitDice": "4W4",
    "speeds": {
      "walk": 3,
      "fly": 12
    },
    "hover": false,
    "speedText": "3 m, Fliegen 12 m",
    "abilities": {
      "strength": 3,
      "dexterity": 18,
      "constitution": 10,
      "intelligence": 14,
      "wisdom": 13,
      "charisma": 11
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 4,
      "constitution": 0,
      "intelligence": 2,
      "wisdom": 1,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 8
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 13,
    "languages": "Elfisch, Gemeinsprache, Sylvanisch",
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Nadelschwert",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 6 (1W4+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W4+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Bezaubernder Bogen",
        "description": "Fernkampfangriffswurf: +6, Reichweite 12/48 m. Treffer: 1 Stichschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Feengeists bezaubert.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 6,
          "reach": "12/48 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Herzsicht",
        "description": "Charismarettungswurf: SG 10; eine Kreatur im Abstand von bis zu 1,5 Metern vom Feengeist, die er sehen kann (celestische Wesen, Unholde und Unholde scheitern automatisch). Misserfolg: Der Feengeist erkennt die Emotionen und die Gesinnung des Ziels.",
        "attack": null
      },
      {
        "name": "Unsichtbarkeit",
        "description": "Der Feengeist wirkt den Zauber Unsichtbarkeit auf sich selbst mit Charisma als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:feuerelementar",
    "slug": "feuerelementar",
    "source": "srd521",
    "edition": "2024",
    "name": "Feuerelementar",
    "typeText": "Großer Elementar",
    "sizes": [
      "large"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 93,
    "hitDice": "11W10+33",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 10,
      "dexterity": 17,
      "constitution": 16,
      "intelligence": 6,
      "wisdom": 10,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 3,
      "constitution": 3,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Hieb, Stich, Wucht",
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Bewusstlos, Erschöpft, Festgesetzt, Gelähmt, Gepackt, Liegend, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Urtümlich (Ignal)",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Beleuchtung",
        "description": "Der Elementar spendet in einem Radius von neun Metern helles Licht und in einem Radius von weiteren neun Metern dämmriges Licht.",
        "attack": null
      },
      {
        "name": "Feueraura",
        "description": "Am Ende jedes Zugs des Elementars erleidet jede Kreatur in einer Ausströmung von drei Metern, die vom Elementar ausgeht, 5 (1W10) Feuerschaden. Kreaturen und brennbare Gegenstände in der Ausströmung beginnen zu brennen.",
        "attack": null
      },
      {
        "name": "Feuergestalt",
        "description": "Der Elementar kann sich durch enge Bereiche von nur 2,5 Zentimetern Durchmesser bewegen, ohne zusätzliche Bewegung aufzuwenden. Außerdem kann er in den Bereich einer anderen Kreatur eindringen und dort stoppen. Wenn er in einem Zug erstmals in den Bereich einer Kreatur gelangt, erleidet die Kreatur 5 (1W10) Feuerschaden.",
        "attack": null
      },
      {
        "name": "Wasserempfindlichkeit",
        "description": "Je 1,5 Meter, die der Elementar sich in Wasser bewegt, oder je vier Liter Wasser, die auf ihn gegossen werden, erleidet der Elementar 3 (1W6) Kälteschaden.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Elementar führt zwei Brand-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Brand",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 10 (2W6+3) Feuerschaden. Wenn das Ziel eine Kreatur oder ein brennbarer Gegenstand ist, beginnt es zu brennen.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "fire"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:feuerriese",
    "slug": "feuerriese",
    "source": "srd521",
    "edition": "2024",
    "name": "Feuerriese",
    "typeText": "Riesiger Riese",
    "sizes": [
      "huge"
    ],
    "type": "giant",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 162,
    "hitDice": "13W12+78",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 25,
      "dexterity": 9,
      "constitution": 23,
      "intelligence": 10,
      "wisdom": 14,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 7,
      "dexterity": 3,
      "constitution": 10,
      "intelligence": 0,
      "wisdom": 2,
      "charisma": 5
    },
    "skills": [
      {
        "skill": "athletics",
        "bonus": 11
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 16,
    "languages": "Riesisch",
    "gear": null,
    "challengeRating": 9,
    "experience": 5000,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Riese führt zwei Angriffe mit Flammenschwert oder Hammerwurf in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Flammenschwert",
        "description": "Nahkampfangriffswurf: +11, Reichweite 3 m. Treffer: 21 (4W6+7) Hiebschaden plus 10 (3W6) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 11,
          "reach": "3 m",
          "damage": [
            {
              "average": 21,
              "dice": "4W6+7",
              "type": "slashing"
            },
            {
              "average": 10,
              "dice": "3W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Hammerwurf",
        "description": "Fernkampfangriffswurf: +11, Reichweite 18/72 m. Treffer: 23 (3W10+7) Wuchtschaden plus 4 (1W8) Feuerschaden; das Ziel wird bis zu 4,5 Meter weit in gerader Linie vom Riesen weggestoßen und ist beim nächsten Angriffswurf, den es vor Ende seines nächsten Zugs ausführt, im Nachteil.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 11,
          "reach": "18/72 m",
          "damage": [
            {
              "average": 23,
              "dice": "3W10+7",
              "type": "bludgeoning"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "fire"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:fleischgolem",
    "slug": "fleischgolem",
    "source": "srd521",
    "edition": "2024",
    "name": "Fleischgolem",
    "typeText": "Mittelgroßes Konstrukt",
    "sizes": [
      "medium"
    ],
    "type": "construct",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 9,
    "armorClassNote": null,
    "hitPoints": 127,
    "hitDice": "15W8+60",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 19,
      "dexterity": 9,
      "constitution": 18,
      "intelligence": 6,
      "wisdom": 10,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": -1,
      "constitution": 4,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [],
    "initiative": -1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz, Gift",
    "conditionImmunities": "Bezaubert, Erschöpft, Gelähmt, Verängstigt, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Versteht Gemeinsprache und eine weitere Sprache, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Abneigung gegen Feuer",
        "description": "Wenn der Golem Feuerschaden erleidet, ist er bis zum Ende seines nächsten Zugs bei Angriffs- und Attributswürfen im Nachteil.",
        "attack": null
      },
      {
        "name": "Berserker",
        "description": "Wann immer der Golem seinen Zug blutig beginnt, würfle mit 1W6. Bei einer 6 gerät der Golem in Kampfrausch. Im Kampfrausch greift der Golem die Kreatur an, die ihm am nächsten ist und die er sehen kann. Wenn sich keine Kreatur in Angriffsreichweite befindet, greift der Golem einen Gegenstand an. Der Kampfrausch hält an, bis der Golem zerstört wird oder nicht mehr blutig ist.\n\nDer Schöpfer des Golems kann versuchen, ihn zu besänftigen, sofern er sich im Abstand von bis zu 18 Metern von ihm befindet. Dazu muss der Schöpfer eine Aktion und einen SG-15-Charismawurf (Überzeugen) ausführen, und der Golem muss seinen Schöpfer hören können. Bei einem Erfolg ist der Golem bis zum Beginn seines nächsten Zugs nicht mehr im Kampfrausch. Wenn er dann noch blutig ist, würfelt er sein Berserker-Merkmal erneut aus.",
        "attack": null
      },
      {
        "name": "Blitzabsorption",
        "description": "Der Golem erleidet keinen Schaden durch Blitze, sondern erhält Trefferpunkte in Höhe des Blitzschadens zurück.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Golem ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Unveränderliche Gestalt",
        "description": "Der Golem kann keine andere Gestalt annehmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Golem führt zwei Hiebangriffe aus.",
        "attack": null
      },
      {
        "name": "Hieb",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 13 (2W8+4) Wuchtschaden plus 4 (1W8) Blitzschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+4",
              "type": "bludgeoning"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "lightning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:flimmerhund",
    "slug": "flimmerhund",
    "source": "srd521",
    "edition": "2024",
    "name": "Flimmerhund",
    "typeText": "Mittelgroßes Feenwesen",
    "sizes": [
      "medium"
    ],
    "type": "fey",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "4W8+4",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 12,
      "dexterity": 17,
      "constitution": 12,
      "intelligence": 10,
      "wisdom": 13,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 1,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": "Flimmerhundisch; versteht Elfisch und Sylvanisch, kann sie jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 5 (1W4+3) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Teleportieren (Aufladung 4–6)",
        "description": "Der Hund teleportiert sich bis zu zwölf Meter weit in einen freien Bereich, den er sehen kann.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:frostriese",
    "slug": "frostriese",
    "source": "srd521",
    "edition": "2024",
    "name": "Frostriese",
    "typeText": "Riesiger Riese",
    "sizes": [
      "huge"
    ],
    "type": "giant",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 149,
    "hitDice": "13W12+65",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 23,
      "dexterity": 9,
      "constitution": 21,
      "intelligence": 9,
      "wisdom": 10,
      "charisma": 12
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": -1,
      "constitution": 8,
      "intelligence": -1,
      "wisdom": 3,
      "charisma": 4
    },
    "skills": [
      {
        "skill": "athletics",
        "bonus": 9
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Kälte",
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 13,
    "languages": "Riesisch",
    "gear": null,
    "challengeRating": 8,
    "experience": 3900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Riese führt zwei Angriffe mit Frostaxt oder Großbogen in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Frostaxt",
        "description": "Nahkampfangriffswurf: +9, Reichweite 3 m. Treffer: 19 (2W12+6) Hiebschaden plus 9 (2W8) Kälteschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 9,
          "reach": "3 m",
          "damage": [
            {
              "average": 19,
              "dice": "2W12+6",
              "type": "slashing"
            },
            {
              "average": 9,
              "dice": "2W8",
              "type": "cold"
            }
          ]
        }
      },
      {
        "name": "Großbogen",
        "description": "Fernkampfangriffswurf: +9, Reichweite 45/180 m. Treffer: 17 (2W10+6) Stichschaden plus 7 (2W6) Kälteschaden, und die Bewegungsrate des Ziels ist bis zum Ende seines nächsten Zugs um drei Meter verringert.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 9,
          "reach": "45/180 m",
          "damage": [
            {
              "average": 17,
              "dice": "2W10+6",
              "type": "piercing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "cold"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Kriegsschrei (Aufladung 5–6)",
        "description": "Der Riese oder eine Kreatur seiner Wahl, die er hören oder sehen kann, erhält 16 (2W10+5) temporäre Trefferpunkte und ist bis zum Beginn des nächsten Zugs des Riesen bei Angriffswürfen im Vorteil.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:gallertwuerfel",
    "slug": "gallertwuerfel",
    "source": "srd521",
    "edition": "2024",
    "name": "Gallertwürfel",
    "typeText": "Großer Schlick",
    "sizes": [
      "large"
    ],
    "type": "ooze",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 6,
    "armorClassNote": null,
    "hitPoints": 63,
    "hitDice": "6W10+30",
    "speeds": {
      "walk": 4.5
    },
    "hover": false,
    "speedText": "4,5 m",
    "abilities": {
      "strength": 14,
      "dexterity": 3,
      "constitution": 20,
      "intelligence": 1,
      "wisdom": 6,
      "charisma": 1
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": -4,
      "constitution": 5,
      "intelligence": -5,
      "wisdom": -2,
      "charisma": -5
    },
    "skills": [],
    "initiative": -4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Säure",
    "conditionImmunities": "Bezaubert, Blind, Erschöpft, Liegend, Taub, Verängstigt",
    "senses": "Blindsicht 18 m",
    "passivePerception": 8,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Durchsichtig",
        "description": "Selbst wenn der Würfel sich in direkter Sichtlinie befindet, muss eine Kreatur einen SG-15-Weisheitswurf (Wahrnehmung) bestehen, um ihn zu bemerken, sofern sie nicht beobachtet hat, dass der Würfel sich bewegt oder anderweitig handelt.",
        "attack": null
      },
      {
        "name": "Schlickwürfel",
        "description": "Der Würfel nimmt seinen gesamten Bereich ein und ist durchsichtig. Andere Kreaturen können in diesen Bereich gelangen, werden dabei jedoch vom Würfel eingehüllt und sind beim Rettungswurf im Nachteil.\n\nKreaturen im Würfel haben vollständige Deckung. Der Würfel kann jeweils eine Kreatur von großer Größe oder bis zu vier Kreaturen von kleiner oder mittelgroßer Größe enthalten.\n\nEine Kreatur im Abstand von bis zu 1,5 Metern vom Würfel kann als Aktion eine Kreatur oder einen Gegenstand aus dem Würfel ziehen, sofern sie einen SG-12-Stärkewurf (Athletik) besteht. Die ziehende Kreatur erleidet dabei 10 (3W6) Säureschaden.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Scheinfuß",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 12 (3W6+2) Säureschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 12,
              "dice": "3W6+2",
              "type": "acid"
            }
          ]
        }
      },
      {
        "name": "Einhüllen",
        "description": "Der Würfel nutzt seine Bewegungsrate, ohne Gelegenheitsangriffe zu provozieren. Er kann sich durch die Bereiche bewegen, in denen sich Kreaturen von höchstens großer Größe befinden, sofern der Würfel in sich genügend Platz hat, um diese Kreaturen aufzunehmen (siehe Merkmal Schlickwürfel). Geschicklichkeitsrettungswurf: SG 12; jede Kreatur, in deren Bereich der Würfel während dieser Bewegung erstmals gelangt. Misserfolg: 10 (3W6) Säureschaden, und das Ziel wird eingehüllt. Ein eingehülltes Ziel beginnt zu ersticken, kann keine Zauber mit Verbalkomponente wirken, ist festgesetzt und erleidet zu Beginn jedes Zugs des Würfels 10 (3W6) Säureschaden. Bewegt sich der Würfel, so bewegt sich das eingehüllte Ziel mit ihm. Das eingehüllte Ziel kann sich mit einer Aktion und einem SG-12-Stärkewurf (Athletik) zu befreien versuchen. Bei einem Erfolg entkommt das Ziel und gelangt in den nächsten freien Bereich. Erfolg: Halber Schaden, und das Ziel gelangt in einen freien Bereich im Abstand von bis zu 1,5 Metern vom Würfel. Ist kein freier Bereich verfügbar, so misslingt der Rettungswurf stattdessen.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:gargyl",
    "slug": "gargyl",
    "source": "srd521",
    "edition": "2024",
    "name": "Gargyl",
    "typeText": "Mittelgroßer Elementar",
    "sizes": [
      "medium"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 67,
    "hitDice": "9W8+27",
    "speeds": {
      "walk": 9,
      "fly": 18
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m",
    "abilities": {
      "strength": 15,
      "dexterity": 11,
      "constitution": 16,
      "intelligence": 6,
      "wisdom": 11,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 0,
      "constitution": 3,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Erschöpft, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Urtümlich (Terral)",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Vorbeifliegen",
        "description": "Der Gargyl provoziert keine Gelegenheitsangriffe, wenn er aus der Reichweite eines Gegners fliegt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Gargyl führt zwei Klauenangriffe aus.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 7 (2W4+2) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "2W4+2",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:geist",
    "slug": "geist",
    "source": "srd521",
    "edition": "2024",
    "name": "Geist",
    "typeText": "Mittelgroßer Untoter",
    "sizes": [
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 45,
    "hitDice": "10W8",
    "speeds": {
      "walk": 1.5,
      "fly": 12
    },
    "hover": true,
    "speedText": "1,5 m, Fliegen 12 m (Schweben)",
    "abilities": {
      "strength": 7,
      "dexterity": 13,
      "constitution": 10,
      "intelligence": 10,
      "wisdom": 12,
      "charisma": 17
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 1,
      "constitution": 0,
      "intelligence": 0,
      "wisdom": 1,
      "charisma": 3
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": "Blitz, Feuer, Hieb, Kälte, Säure, Schall, Stich, Wucht",
    "immunities": "Nekrotisch, Gift",
    "conditionImmunities": "Bezaubert, Erschöpft, Festgesetzt, Gelähmt, Gepackt, Liegend, Verängstigt, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 11,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": null,
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Ätherische Sicht",
        "description": "Der Geist kann 18 Meter weit in die Ätherebene blicken, wenn er sich auf der materiellen Ebene befindet.",
        "attack": null
      },
      {
        "name": "Körperlose Bewegung",
        "description": "Der Geist kann sich durch andere Kreaturen und Gegenstände bewegen, als wären sie schwieriges Gelände. Er erleidet 5 (1W10) Energieschaden, wenn er den Zug in einem Gegenstand beendet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Geist führt zwei Vernichtende-Berührung-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Vernichtende Berührung",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 19 (3W10+3) nekrotischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 19,
              "dice": "3W10+3",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Ätherische Gestalten",
        "description": "Der Geist wirkt den Zauber Körperlosigkeit mit Charisma als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen. Er ist auf der materiellen Ebene sichtbar, solange er sich an der Äthergrenze befindet, sowie umgekehrt, aber er kann weder etwas auf der anderen Ebene beeinflussen noch von etwas auf der anderen Ebene beeinflusst werden.",
        "attack": null
      },
      {
        "name": "Grauenhaftes Antlitz",
        "description": "Weisheitsrettungswurf: SG 13; jede Kreatur in einem Kegel von 18 Metern, die den Geist sehen kann und kein Untoter ist. Misserfolg: 10 (2W6+3) psychischer Schaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Geists verängstigt. Erfolg: Das Ziel ist 24 Stunden lang gegen den Zauber Grauenhaftes Antlitz dieses Geists immun.",
        "attack": null
      },
      {
        "name": "Inbesitznahme (Aufladung 6)",
        "description": "Charismarettungswurf: SG 13; ein Humanoide im Abstand von bis zu 1,5 Metern vom Geist, die er sehen kann. Misserfolg: Der Geist verschwindet und ergreift Besitz vom Ziel. Das Ziel ist kampfunfähig und verliert die Kontrolle über seinen Körper. Dieser wird nun vom Geist kontrolliert. Das Ziel behält jedoch sein Bewusstsein. Der Geist kann nicht zum Ziel von Angriffen, Zaubern oder anderen Effekten werden – außer solchen, die ausdrücklich auf Untote zielen. Die Spielwerte des Geists bleiben unverändert mit folgenden Ausnahmen: Der Geist verwendet die Bewegungsrate sowie die Modifikatoren für Stärke, Geschicklichkeit und Konstitution des Ziels.\n\nDie Besessenheit bleibt bestehen, bis die Trefferpunkte des besessenen Körpers auf 0 sinken oder der Geist ihn als Bonusaktion verlässt. Wenn die Besessenheit endet, erscheint der Geist in einem freien Bereich im Abstand von bis zu 1,5 Metern vom Ziel, und das Ziel ist 24 Stunden lang gegen den Zauber Inbesitznahme dieses Geists immun.\n\nErfolg: Das Ziel ist 24 Stunden lang gegen den Zauber Inbesitznahme dieses Geists immun.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:geisternaga",
    "slug": "geisternaga",
    "source": "srd521",
    "edition": "2024",
    "name": "Geisternaga",
    "typeText": "Großer Unhold",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 135,
    "hitDice": "18W10+36",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 18,
      "dexterity": 17,
      "constitution": 14,
      "intelligence": 16,
      "wisdom": 15,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 6,
      "constitution": 5,
      "intelligence": 3,
      "wisdom": 5,
      "charisma": 6
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Bezaubert, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 12,
    "languages": "Abyssisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 8,
    "experience": 3900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Unholdische Genesung",
        "description": "Wenn der Naga stirbt, wird er nach 1W6 Tagen wieder lebendig und erhält all seine Trefferpunkte zurück. Nur der Zauber Wunsch kann verhindern, dass dieses Merkmal wirkt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Naga führt drei Angriffe mit Biss oder Nekrotischer Strahl in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 7 (1W6+4) Stichschaden plus 14 (4W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W6+4",
              "type": "piercing"
            },
            {
              "average": 14,
              "dice": "4W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Nekrotischer Strahl",
        "description": "Fernkampfangriffswurf: +6, Reichweite 18 m. Treffer: 21 (6W6) nekrotischer Schaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 6,
          "reach": "18 m",
          "damage": [
            {
              "average": 21,
              "dice": "6W6",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Der Naga wirkt einen der folgenden Zauber mit Intelligenz als Attribut zum Zauberwirken, ohne Gesten- oder Materialkomponenten zu benötigen (Zauberrettungswurf-SG 14):\n\n- **Beliebig oft:** Einfache Illusion, Magie entdecken, Magierhand, Wasser atmen\n- **Je 2-mal täglich:** Blitz (Version des 4. Grades), Dimensionstür, Gedanken wahrnehmen, Person festhalten (Version des 3. Grades)",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:gemeiner",
    "slug": "gemeiner",
    "source": "srd521",
    "edition": "2024",
    "name": "Gemeiner",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 10,
    "armorClassNote": null,
    "hitPoints": 4,
    "hitDice": "1W8",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 10,
      "dexterity": 10,
      "constitution": 10,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 0,
      "constitution": 0,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": "Gemeinsprache",
    "gear": "Knüppel",
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Ausbildung",
        "description": "Der Gemeine hat Übung in einer Fertigkeit nach Wahl des SL und ist im Vorteil, wann immer er einen Attributswurf mit dieser Fertigkeit ausführt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Knüppel",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 2 (1W4) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 2,
              "dice": "1W4",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ghul",
    "slug": "ghul",
    "source": "srd521",
    "edition": "2024",
    "name": "Ghul",
    "typeText": "Mittelgroßer Untoter",
    "sizes": [
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "5W8",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 13,
      "dexterity": 15,
      "constitution": 10,
      "intelligence": 7,
      "wisdom": 10,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Bezaubert, Erschöpft, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Gemeinsprache",
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Ghul führt zwei Bissangriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Stichschaden plus 3 (1W6) nekrotischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 4 (1W4+2) Hiebschaden. Wenn das Ziel eine Kreatur, jedoch kein Untoter und kein Elf ist, erleidet es den folgenden Effekt: Konstitutionsrettungswurf: SG 10. Misserfolg: Das Ziel ist bis zum Ende seines nächsten Zugs gelähmt.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:glabrezu",
    "slug": "glabrezu",
    "source": "srd521",
    "edition": "2024",
    "name": "Glabrezu",
    "typeText": "Großer Unhold (Dämon)",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [
      "Dämon"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 189,
    "hitDice": "18W10+90",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 20,
      "dexterity": 15,
      "constitution": 21,
      "intelligence": 19,
      "wisdom": 17,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 9,
      "dexterity": 2,
      "constitution": 9,
      "intelligence": 4,
      "wisdom": 7,
      "charisma": 7
    },
    "skills": [
      {
        "skill": "deception",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 7
      }
    ],
    "initiative": 6,
    "vulnerabilities": null,
    "resistances": "Blitz, Feuer, Kälte",
    "immunities": "Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 17,
    "languages": "Abyssisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 9,
    "experience": 5000,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Dämonische Genesung",
        "description": "Wenn der Glabrezu außerhalb des Abyss stirbt, löst sein Körper sich zu einer widerlichen Flüssigkeit auf. Der Glabrezu erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo im Abyss aufersteht.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Glabrezu ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Glabrezu führt zwei Zangenangriffe aus und setzt Prügeln oder Zauberwirken ein.",
        "attack": null
      },
      {
        "name": "Zange",
        "description": "Nahkampfangriffswurf: +9, Reichweite 3 m. Treffer: 16 (2W10+5) Hiebschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es von einem der zwei Zangen gepackt (Flucht-SG 15).",
        "attack": {
          "kind": "melee",
          "attackBonus": 9,
          "reach": "3 m",
          "damage": [
            {
              "average": 16,
              "dice": "2W10+5",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Prügeln",
        "description": "Geschicklichkeitsrettungswurf: SG 17; eine Kreatur, die vom Glabrezu gepackt wurde. Misserfolg: 15 (3W6+5) Wuchtschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Glabrezu wirkt einen der folgenden Zauber mit Intelligenz als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 16):\n\n- **Beliebig oft:** Dunkelheit, Magie bannen, Magie entdecken\n- **Je 1-mal täglich:** Fliegen, Verwirrung, Wort der Macht:\n\nBetäubung",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:gladiator",
    "slug": "gladiator",
    "source": "srd521",
    "edition": "2024",
    "name": "Gladiator",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 112,
    "hitDice": "15W8+45",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 18,
      "dexterity": 15,
      "constitution": 16,
      "intelligence": 10,
      "wisdom": 12,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 7,
      "dexterity": 5,
      "constitution": 6,
      "intelligence": 0,
      "wisdom": 4,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "athletics",
        "bonus": 10
      },
      {
        "skill": "performance",
        "bonus": 5
      }
    ],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 11,
    "languages": "Gemeinsprache",
    "gear": "Beschlagene Lederrüstung, Schild, Speere (3)",
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Gladiator führt drei Speer-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Schildstoß ersetzen.",
        "attack": null
      },
      {
        "name": "Speer",
        "description": "Nah- oder Fernkampfangriffswurf: +7, Reichweite 1,5 m oder Reichweite 6/18 m. Treffer: 11 (2W6+4) Stichschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 7,
          "reach": "1,5 m oder Reichweite 6/18 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Schildstoß",
        "description": "Stärkerettungswurf: SG 15; eine Kreatur im Abstand von bis zu 1,5 Metern vom Gladiator, die er sehen kann. Misserfolg: 9 (2W4+4) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Parieren",
        "description": "Auslöser: Die Gladiator wird von einem Nahkampfangriffswurf getroffen, während er eine Waffe hält. Antwort: Der Gladiator fügt seiner RK gegen diesen Angriff 3 hinzu, sodass der Angriff möglicherweise misslingt.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:gnollkrieger",
    "slug": "gnollkrieger",
    "source": "srd521",
    "edition": "2024",
    "name": "Gnollkrieger",
    "typeText": "Mittelgroßer Unhold",
    "sizes": [
      "medium"
    ],
    "type": "fiend",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 27,
    "hitDice": "6W8",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 14,
      "dexterity": 12,
      "constitution": 11,
      "intelligence": 6,
      "wisdom": 10,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 1,
      "constitution": 0,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Gnollisch",
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Knochenbogen",
        "description": "Fernkampfangriffswurf: +3, Reichweite 45/180 m. Treffer: 6 (1W10+1) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 3,
          "reach": "45/180 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W10+1",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Wüten (1-mal täglich)",
        "description": "Unmittelbar nachdem der Gnoll einer bereits blutigen Kreatur Schaden zugefügt hat, legt er bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:goblin-scherge",
    "slug": "goblin-scherge",
    "source": "srd521",
    "edition": "2024",
    "name": "Goblin-Scherge",
    "typeText": "Kleines Feenwesen (Goblinoide)",
    "sizes": [
      "small"
    ],
    "type": "fey",
    "tags": [
      "Goblinoide"
    ],
    "swarmOf": null,
    "alignment": "chaotisch neutral",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 7,
    "hitDice": "2W6",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 8,
      "dexterity": 15,
      "constitution": 10,
      "intelligence": 10,
      "wisdom": 8,
      "charisma": 8
    },
    "savingThrows": {
      "strength": -1,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": 0,
      "wisdom": -1,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 9,
    "languages": "Gemeinsprache, Goblinisch",
    "gear": "Dolche (3)",
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Dolch",
        "description": "Nah- oder Fernkampfangriffswurf: +4, Reichweite 1,5 m oder Reichweite 6/18 m. Treffer: 4 (1W4+2) Stichschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 4,
          "reach": "1,5 m oder Reichweite 6/18 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Behändes Entkommen",
        "description": "Der Goblin führt die Rückzug- oder Verstecken-Aktion aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:goblinkrieger",
    "slug": "goblinkrieger",
    "source": "srd521",
    "edition": "2024",
    "name": "Goblinkrieger",
    "typeText": "Kleines Feenwesen (Goblinoide)",
    "sizes": [
      "small"
    ],
    "type": "fey",
    "tags": [
      "Goblinoide"
    ],
    "swarmOf": null,
    "alignment": "chaotisch neutral",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 10,
    "hitDice": "3W6",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 8,
      "dexterity": 15,
      "constitution": 10,
      "intelligence": 10,
      "wisdom": 8,
      "charisma": 8
    },
    "savingThrows": {
      "strength": -1,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": 0,
      "wisdom": -1,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 9,
    "languages": "Gemeinsprache, Goblinisch",
    "gear": "Krummsäbel, Kurzbogen, Lederrüstung, Schild",
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Krummsäbel",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Hiebschaden plus 2 (1W4) Hiebschaden, wenn der Angriffswurf im Vorteil war.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "slashing"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Kurzbogen",
        "description": "Fernkampfangriffswurf: +4, Reichweite 24/96 m. Treffer: 5 (1W6+2) Stichschaden plus 2 (1W4) Stichschaden, wenn der Angriffswurf im Vorteil war.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 4,
          "reach": "24/96 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Behändes Entkommen",
        "description": "Der Goblin führt die Rückzug- oder Verstecken-Aktion aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:goblin-boss",
    "slug": "goblin-boss",
    "source": "srd521",
    "edition": "2024",
    "name": "Goblin-Boss",
    "typeText": "Kleines Feenwesen (Goblinoide)",
    "sizes": [
      "small"
    ],
    "type": "fey",
    "tags": [
      "Goblinoide"
    ],
    "swarmOf": null,
    "alignment": "chaotisch neutral",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 21,
    "hitDice": "6W6",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 10,
      "dexterity": 15,
      "constitution": 10,
      "intelligence": 10,
      "wisdom": 8,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": 0,
      "wisdom": -1,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 9,
    "languages": "Gemeinsprache, Goblinisch",
    "gear": "Kettenhemd, Krummsäbel, Kurzbogen, Schild",
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Goblin führt zwei Angriffe mit Krummsäbel oder Kurzbogen in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Krummsäbel",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Hiebschaden plus 2 (1W4) Hiebschaden, wenn der Angriffswurf im Vorteil war.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "slashing"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Kurzbogen",
        "description": "Fernkampfangriffswurf: +4, Reichweite 24/96 m. Treffer: 5 (1W6+2) Stichschaden plus 2 (1W4) Stichschaden, wenn der Angriffswurf im Vorteil war.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 4,
          "reach": "24/96 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Behändes Entkommen",
        "description": "Der Goblin führt die Rückzug- oder Verstecken-Aktion aus.",
        "attack": null
      }
    ],
    "reactions": [
      {
        "name": "Angriff umlenken",
        "description": "Auslöser: Eine Kreatur, die der Goblin sehen kann, führt einen Angriffswurf gegen ihn aus. Antwort: Der Goblin wählt einen Verbündeten von höchstens mittelgroßer Größe im Abstand von bis zu 1,5 Metern von sich aus. Mit diesem tauscht er die Plätze, und der Verbündete wird statt seiner zum Ziel des Angriffs.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:golddrachennestling",
    "slug": "golddrachennestling",
    "source": "srd521",
    "edition": "2024",
    "name": "Golddrachennestling",
    "typeText": "Mittelgroßer Drache (metallisch)",
    "sizes": [
      "medium"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 60,
    "hitDice": "8W8+24",
    "speeds": {
      "walk": 9,
      "fly": 18,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m, Schwimmen 9 m",
    "abilities": {
      "strength": 19,
      "dexterity": 14,
      "constitution": 17,
      "intelligence": 14,
      "wisdom": 11,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 4,
      "constitution": 3,
      "intelligence": 2,
      "wisdom": 2,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Drakonisch",
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 9 (1W10+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "1W10+4",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungs wurf: SG 13; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: 22 (4W10) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Schwächender Odem",
        "description": "Stärkerettungswurf: SG 13; jede Kreatur in einem Kegel von 4,5 Metern, die derzeit nicht von diesem Odem betroffen ist. Misserfolg: Das Ziel ist bei W20-Prüfungen, die auf Stärke basieren, im Nachteil, und es zieht 2 (1W4) von seinen Schadenswürfen ab. Es wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Nach einer Minute besteht es den Rettungswurf automatisch.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:junger-golddrache",
    "slug": "junger-golddrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Junger Golddrache",
    "typeText": "Großer Drache (metallisch)",
    "sizes": [
      "large"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 178,
    "hitDice": "17W10+85",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Schwimmen 12 m",
    "abilities": {
      "strength": 23,
      "dexterity": 14,
      "constitution": 21,
      "intelligence": 16,
      "wisdom": 13,
      "charisma": 20
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 6,
      "constitution": 5,
      "intelligence": 3,
      "wisdom": 5,
      "charisma": 5
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "insight",
        "bonus": 5
      },
      {
        "skill": "persuasion",
        "bonus": 9
      },
      {
        "skill": "perception",
        "bonus": 9
      }
    ],
    "initiative": 6,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m, Dunkelsicht 36 m",
    "passivePerception": 19,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 10,
    "experience": 5900,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Schwächender Odem ersetzen.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +10, Reichweite 3 m. Treffer: 17 (2W10+6) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "3 m",
          "damage": [
            {
              "average": 17,
              "dice": "2W10+6",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 17; jede Kreatur in einem Kegel von neun Metern. Misserfolg: 55 (10W10) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Schwächender Odem",
        "description": "Stärkerettungswurf: SG 17; jede Kreatur in einem Kegel von neun Metern, die derzeit nicht von diesem Odem betroffen ist. Misserfolg: Das Ziel ist bei W20-Prüfungen, die auf Stärke basieren, im Nachteil, und es zieht 3 (1W6) von seinen Schadenswürfen ab. Es wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Nach einer Minute besteht es den Rettungswurf automatisch.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ausgewachsener-golddrache",
    "slug": "ausgewachsener-golddrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Ausgewachsener Golddrache",
    "typeText": "Riesiger Drache (metallisch)",
    "sizes": [
      "huge"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 243,
    "hitDice": "18W12+126",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Schwimmen 12 m",
    "abilities": {
      "strength": 27,
      "dexterity": 14,
      "constitution": 25,
      "intelligence": 16,
      "wisdom": 15,
      "charisma": 24
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 8,
      "constitution": 7,
      "intelligence": 3,
      "wisdom": 8,
      "charisma": 7
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 8
      },
      {
        "skill": "insight",
        "bonus": 8
      },
      {
        "skill": "persuasion",
        "bonus": 13
      },
      {
        "skill": "perception",
        "bonus": 14
      }
    ],
    "initiative": 14,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 24,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 17,
    "experience": 18000,
    "lairExperience": 20000,
    "proficiencyBonus": 6,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von (A) Zauberwirken ersetzen, um den Zauber Lenkendes Geschoss (Version des 2. Grades) zu wirken, oder (B) Schwächender Odem ersetzen.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +14, Reichweite 3 m. Treffer: 17 (2W8+8) Hiebschaden plus 4 (1W8) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 14,
          "reach": "3 m",
          "damage": [
            {
              "average": 17,
              "dice": "2W8+8",
              "type": "slashing"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 21; jede Kreatur in einem Kegel von 18 Metern. Misserfolg: 66 (12W10) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Schwächender Odem",
        "description": "Stärkerettungswurf: SG 21; jede Kreatur in einem Kegel von 18 Metern, die derzeit nicht von diesem Odem betroffen ist. Misserfolg: Das Ziel ist bei W20-Prüfungen, die auf Stärke basieren, im Nachteil, und es zieht 3 (1W6) von seinen Schadenswürfen ab. Es wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Nach einer Minute besteht es den Rettungswurf automatisch.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 21, +13 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Gestaltwandel (nur in Tier- oder humanoider Gestalt; durch den Zauber werden keine temporären Trefferpunkte erhalten, und zum Aufrechterhalten des Zaubers sind weder Konzentration noch temporäre Trefferpunkte erforderlich), Lenkendes Geschoss (Version des 2. Grades), Magie entdecken\n- **Je 1-mal täglich:** Flammenschlag, Zone der Wahrheit",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Lenkendes Licht",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Lenkendes Geschoss (Version des 2. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Verbannen",
        "description": "Charismarettungswurf: SG 21; eine Kreatur im Abstand von bis zu 36 Metern, die der Drache sehen kann. Misserfolg: 10 (3W6) Energieschaden, und das Ziel ist kampfunfähig und gelangt auf eine harmlose Halbebene, wo es bis zum Beginn des nächsten Zugs des Drachen verbleibt. Dann erscheint es in einem freien Bereich nach Wahl des Drachen im Abstand von bis zu 36 Metern vom Drachen. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:uralter-golddrache",
    "slug": "uralter-golddrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Uralter Golddrache",
    "typeText": "Gigantischer Drache (metallisch)",
    "sizes": [
      "gargantuan"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 22,
    "armorClassNote": null,
    "hitPoints": 546,
    "hitDice": "28W20+252",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Schwimmen 12 m",
    "abilities": {
      "strength": 30,
      "dexterity": 14,
      "constitution": 29,
      "intelligence": 18,
      "wisdom": 17,
      "charisma": 28
    },
    "savingThrows": {
      "strength": 10,
      "dexterity": 9,
      "constitution": 9,
      "intelligence": 4,
      "wisdom": 10,
      "charisma": 9
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 9
      },
      {
        "skill": "insight",
        "bonus": 10
      },
      {
        "skill": "persuasion",
        "bonus": 16
      },
      {
        "skill": "perception",
        "bonus": 17
      }
    ],
    "initiative": 16,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 27,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 24,
    "experience": 62000,
    "lairExperience": 75000,
    "proficiencyBonus": 7,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (4-mal täglich, im Hort 5-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von (A) Zauberwirken ersetzen, um den Zauber Lenkendes Geschoss (Version des 4. Grades) zu wirken, oder (B) Schwächender Odem ersetzen.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +17 auf Treffer, Reichweite 4,5 m. Treffer: 19 (2W8+10) Hiebschaden plus 9 (2W8) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 17,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 19,
              "dice": "2W8+10",
              "type": "slashing"
            },
            {
              "average": 9,
              "dice": "2W8",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungs wurf: SG 24; jede Kreatur in einem Kegel von 27 Metern. Misserfolg: 71 (13W10) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Schwächender Odem",
        "description": "Stärkerettungswurf: SG 24; jede Kreatur in einem Kegel von 27 Metern, die derzeit nicht von diesem Odem betroffen ist. Misserfolg: Das Ziel ist bei W20-Prüfungen, die auf Stärke basieren, im Nachteil, und es zieht 5 (1W10) von seinen Schadenswürfen ab. Es wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Nach einer Minute besteht es den Rettungswurf automatisch.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 24, +16 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Gestaltwandel (nur in Tier- oder humanoider Gestalt; durch den Zauber werden keine temporären Trefferpunkte erhalten, und zum Aufrechterhalten des Zaubers sind weder Konzentration noch temporäre Trefferpunkte erforderlich), Lenkendes Geschoss (Version des 4. Grades), Magie entdecken\n- **Je 1-mal täglich:** Flammenschlag (Version des 6. Grades), Wort des Rückrufs, Zone der Wahrheit",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Lenkendes Licht",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Lenkendes Geschoss (Version des 4. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Verbannen",
        "description": "Charismarettungswurf: SG 24; eine Kreatur im Abstand von bis zu 36 Metern, die der Drache sehen kann. Misserfolg: 24 (7W6) Energieschaden, und das Ziel ist kampfunfähig und gelangt auf eine harmlose Halbebene, wo es bis zum Beginn des nächsten Zugs des Drachen verbleibt. Dann erscheint es in einem freien Bereich nach Wahl des Drachen im Abstand von bis zu 36 Metern vom Drachen. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:gorgone",
    "slug": "gorgone",
    "source": "srd521",
    "edition": "2024",
    "name": "Gorgone",
    "typeText": "Großes Konstrukt",
    "sizes": [
      "large"
    ],
    "type": "construct",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 114,
    "hitDice": "12W10+48",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 20,
      "dexterity": 11,
      "constitution": 18,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 0,
      "constitution": 4,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 7
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": "Erschöpft, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 17,
    "languages": null,
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Zerfleischen",
        "description": "Nahkampfangriffswurf: +8, Reichweite 1,5 m. Treffer: 18 (2W12+5) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist und der Gorgone sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, wird das Ziel umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 18,
              "dice": "2W12+5",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Versteinernder Odem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 15; jede Kreatur in einem Kegel von neun Metern. Erster Misserfolg: Das Ziel ist festgesetzt und wiederholt den Rettungswurf am Ende seines nächsten Zugs, sofern es auch dann noch festgesetzt ist. Bei einem Erfolg endet der Effekt bei ihm. Zweiter Misserfolg: Das Ziel ist nicht mehr festgesetzt, sondern versteinert.",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Zertrampeln",
        "description": "Geschicklichkeitsrettungswurf: SG 16; eine Kreatur im Abstand von bis zu 1,5 Metern, die den Zustand Liegend hat. Misserfolg: 16 (2W10+5) Wuchtschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:grauschlick",
    "slug": "grauschlick",
    "source": "srd521",
    "edition": "2024",
    "name": "Grauschlick",
    "typeText": "Mittelgroßer Schlick",
    "sizes": [
      "medium"
    ],
    "type": "ooze",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 9,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "3W8+9",
    "speeds": {
      "walk": 3,
      "climb": 3
    },
    "hover": false,
    "speedText": "3 m, Klettern 3 m",
    "abilities": {
      "strength": 12,
      "dexterity": 6,
      "constitution": 16,
      "intelligence": 1,
      "wisdom": 6,
      "charisma": 2
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": -2,
      "constitution": 3,
      "intelligence": -5,
      "wisdom": -2,
      "charisma": -4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 2
      }
    ],
    "initiative": -2,
    "vulnerabilities": null,
    "resistances": "Feuer, Kälte, Säure",
    "immunities": null,
    "conditionImmunities": "Bezaubert, Blind, Erschöpft, Festgesetzt, Gepackt, Liegend, Taub, Verängstigt",
    "senses": "Blindsicht 18 m",
    "passivePerception": 8,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amorph",
        "description": "Der Schlick kann sich durch enge Bereiche von nur 2,5 Zentimetern Durchmesser bewegen, ohne zusätzliche Bewegung aufzuwenden.",
        "attack": null
      },
      {
        "name": "Korrosive Form",
        "description": "Nichtmagische Geschosse werden zerstört, sobald sie den Schlick getroffen und Schaden bewirkt haben. Jede nichtmagische Waffe erleidet einen kumulativen Malus von −1 auf Angriffswürfe, sobald sie dem Schlick Schaden zugefügt hat und in Kontakt mit ihm gekommen ist. Wenn der Malus −5 erreicht, wird die Waffe zerstört. Der Malus kann aufgehoben werden, indem der Zauber Ausbessern auf die Waffe gewirkt wird.\n\nDer Schlick kann sich in einer Runde durch fünf Zentimeter starkes nichtmagisches Holz oder Metall fressen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Scheinfuß",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 10 (2W8+1) Säureschaden. Nichtmagische Rüstung, die vom Ziel getragen wird, erhält einen Malus von −1 auf die RK, die sie bietet. Die Rüstung wird zerstört, wenn der Malus ihre RK auf 10 verringert. Der Malus kann aufgehoben werden, indem der Zauber Ausbessern auf die Rüstung gewirkt wird.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W8+1",
              "type": "acid"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:greif",
    "slug": "greif",
    "source": "srd521",
    "edition": "2024",
    "name": "Greif",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 59,
    "hitDice": "7W10+21",
    "speeds": {
      "walk": 9,
      "fly": 24
    },
    "hover": false,
    "speedText": "9 m, Fliegen 24 m",
    "abilities": {
      "strength": 18,
      "dexterity": 15,
      "constitution": 16,
      "intelligence": 2,
      "wisdom": 13,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Greif führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 8 (1W8+4) Stichschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es von beiden Vorderklauen des Greifs gepackt (Flucht-SG 14).",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W8+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:grick",
    "slug": "grick",
    "source": "srd521",
    "edition": "2024",
    "name": "Grick",
    "typeText": "Mittelgroße Aberration",
    "sizes": [
      "medium"
    ],
    "type": "aberration",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 54,
    "hitDice": "12W8",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 14,
      "dexterity": 14,
      "constitution": 11,
      "intelligence": 3,
      "wisdom": 14,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 2,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Grick führt einen Schnabelangriff und einen Tentakelangriff aus.",
        "attack": null
      },
      {
        "name": "Schnabel",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 9 (2W6+2) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "2W6+2",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Tentakel",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 7 (1W10+2) Hiebschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es von allen vier Tentakeln gepackt (Flucht-SG 12).",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W10+2",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:grimlock",
    "slug": "grimlock",
    "source": "srd521",
    "edition": "2024",
    "name": "Grimlock",
    "typeText": "Mittelgroße Aberration",
    "sizes": [
      "medium"
    ],
    "type": "aberration",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W8+2",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 12,
      "constitution": 12,
      "intelligence": 9,
      "wisdom": 8,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -1,
      "wisdom": -1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "athletics",
        "bonus": 5
      },
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Knochenkeule",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Wuchtschaden plus 2 (1W4) psychischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "bludgeoning"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "psychic"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:grottenschratkrieger",
    "slug": "grottenschratkrieger",
    "source": "srd521",
    "edition": "2024",
    "name": "Grottenschratkrieger",
    "typeText": "Mittelgroßes Feenwesen (Goblinoide)",
    "sizes": [
      "medium"
    ],
    "type": "fey",
    "tags": [
      "Goblinoide"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 33,
    "hitDice": "6W8+6",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 14,
      "constitution": 13,
      "intelligence": 8,
      "wisdom": 11,
      "charisma": 9
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -1,
      "wisdom": 0,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "survival",
        "bonus": 2
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Gemeinsprache, Goblinisch",
    "gear": "Fellrüstung, Leichte Hämmer (3)",
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Entführen",
        "description": "Der Grottenschrat muss keine zusätzliche Bewegung verbrauchen, um eine Kreatur zu bewegen, die er gepackt hält.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Leichter Hammer",
        "description": "Nah- oder Fernkampfangriffswurf: +4 (im Vorteil, wenn das Ziel vom Grottenschrat gepackt wurde), Reichweite 3 m oder Reichweite 6/18 m. Treffer: 9 (3W4+2) Wuchtschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 4,
          "reach": "3 m oder Reichweite 6/18 m",
          "damage": [
            {
              "average": 9,
              "dice": "3W4+2",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Packen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 3 m. Treffer: 9 (2W6+2) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es gepackt (Flucht-SG 12).",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "3 m",
          "damage": [
            {
              "average": 9,
              "dice": "2W6+2",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:grottenschratpirscher",
    "slug": "grottenschratpirscher",
    "source": "srd521",
    "edition": "2024",
    "name": "Grottenschratpirscher",
    "typeText": "Mittelgroßes Feenwesen (Goblinoide)",
    "sizes": [
      "medium"
    ],
    "type": "fey",
    "tags": [
      "Goblinoide"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 65,
    "hitDice": "10W8+20",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 17,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 11,
      "wisdom": 12,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 2,
      "constitution": 4,
      "intelligence": 0,
      "wisdom": 3,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "survival",
        "bonus": 3
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 11,
    "languages": "Gemeinsprache, Goblinisch",
    "gear": "Kettenhemd, Morgenstern, Wurfspeere (6)",
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Entführen",
        "description": "Der Grottenschrat muss keine zusätzliche Bewegung verbrauchen, um eine Kreatur zu bewegen, die er gepackt hält.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Grottenschrat führt zwei Morgenstern- oder Wurfspeer-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Morgenstern",
        "description": "Nahkampfangriffswurf: +5 (im Vorteil, wenn das Ziel vom Grottenschrat gepackt wurde), Reichweite 3 m. Treffer: 12 (2W8+3) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "3 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W8+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Wurfspeer",
        "description": "Nah- oder Fernkampfangriffswurf: +5, Reichweite 3 m oder Reichweite 9/36 m. Treffer: 13 (3W6+3) Stichschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 5,
          "reach": "3 m oder Reichweite 9/36 m",
          "damage": [
            {
              "average": 13,
              "dice": "3W6+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Schnelles Packen",
        "description": "Geschicklichkeitsrettungswurf: SG 13; eine Kreatur von höchstens mittelgroßer Größe im Abstand von bis zu drei Metern vom Grottenschrat, die er sehen kann. Misserfolg: Das Ziel wird gepackt (Flucht-SG 13).",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:gruftschrecken",
    "slug": "gruftschrecken",
    "source": "srd521",
    "edition": "2024",
    "name": "Gruftschrecken",
    "typeText": "Mittelgroßer Untoter",
    "sizes": [
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 82,
    "hitDice": "11W8+33",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 14,
      "constitution": 16,
      "intelligence": 10,
      "wisdom": 13,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 2,
      "constitution": 3,
      "intelligence": 0,
      "wisdom": 1,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": "Nekrotisch",
    "immunities": "Gift",
    "conditionImmunities": "Erschöpft, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": "Beschlagene Lederrüstung",
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Empfindlich gegenüber Sonnenlicht",
        "description": "Im Sonnenlicht ist der Gruftschrecken bei Angriffs- und Attributswürfen im Nachteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Gruftschrecken führt zwei Angriffe mit Nekrotisches Schwert oder Nekrotischer Bogen in beliebiger Kombination aus. Er kann einen Angriff durch einen Einsatz von Lebensentzug ersetzen.",
        "attack": null
      },
      {
        "name": "Nekrotisches Schwert",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 6 (1W8+2) Hiebschaden plus 4 (1W8) nekrotischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "slashing"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Nekrotischer Bogen",
        "description": "Fernkampfangriffswurf: +4, Reichweite 45/180 m. Treffer: 6 (1W8+2) Stichschaden plus 4 (1W8) nekrotischer Schaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 4,
          "reach": "45/180 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "piercing"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Lebensentzug",
        "description": "Konstitutionsrettungswurf: SG 13; eine Kreatur im Abstand von bis zu 1,5 Metern. Misserfolg: 6 (1W8+2) nekrotischer Schaden, und das Trefferpunktemaximum des Ziels wird um eine Anzahl in Höhe des erlittenen Schadens verringert.\n\nHumanoide, die durch diesen Angriff getötet werden, erheben sich 24 Stunden später als Zombies unter Kontrolle des Gruftschrecken, sofern sie nicht zuvor wiederbelebt oder ihre Leichen zerstört werden. Der Gruftschrecken kann höchstens zwölf Zombies zugleich unter seiner Kontrolle haben.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:grul",
    "slug": "grul",
    "source": "srd521",
    "edition": "2024",
    "name": "Grul",
    "typeText": "Mittelgroßer Untoter",
    "sizes": [
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 36,
    "hitDice": "8W8",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 17,
      "constitution": 10,
      "intelligence": 11,
      "wisdom": 10,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 3,
      "constitution": 0,
      "intelligence": 0,
      "wisdom": 2,
      "charisma": -1
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Nekrotisch",
    "immunities": "Gift",
    "conditionImmunities": "Bezaubert, Erschöpft, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Gemeinsprache",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Gestank",
        "description": "Konstitutionsrettungswurf: SG 10; jede Kreatur, die ihren Zug in einer Ausströmung von 1,5 Metern beginnt, die vom Grul ausgeht. Misserfolg: Das Ziel ist bis zum Beginn seines nächsten Zugs vergiftet. Erfolg: Das Ziel ist 24 Stunden lang gegen den Gestank dieses Gruls immun.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Stichschaden plus 9 (2W8) nekrotischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "piercing"
            },
            {
              "average": 9,
              "dice": "2W8",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 10 (2W6+3) Hiebschaden. Wenn das Ziel kein Untoter ist, erleidet es den folgenden Effekt: Konstitutionsrettungswurf: SG 10. Misserfolg: Das Ziel ist bis zum Ende seines nächsten Zugs gelähmt.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:gruener-drachennestling",
    "slug": "gruener-drachennestling",
    "source": "srd521",
    "edition": "2024",
    "name": "Grüner Drachennestling",
    "typeText": "Mittelgroßer Drache (chromatisch)",
    "sizes": [
      "medium"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 38,
    "hitDice": "7W8+7",
    "speeds": {
      "walk": 9,
      "fly": 18,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m, Schwimmen 9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 12,
      "constitution": 13,
      "intelligence": 14,
      "wisdom": 11,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": 2,
      "wisdom": 2,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 3
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Drakonisch",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 7 (1W10+2) Hiebschaden plus 3 (1W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W10+2",
              "type": "slashing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Giftodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 11; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: 21 (6W6) Giftschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:junger-gruener-drache",
    "slug": "junger-gruener-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Junger grüner Drache",
    "typeText": "Großer Drache (chromatisch)",
    "sizes": [
      "large"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 136,
    "hitDice": "16W10+48",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Schwimmen 12 m",
    "abilities": {
      "strength": 19,
      "dexterity": 12,
      "constitution": 17,
      "intelligence": 16,
      "wisdom": 13,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 4,
      "constitution": 3,
      "intelligence": 3,
      "wisdom": 4,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "deception",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 7
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Blindsicht 9 m, Dunkelsicht 36 m",
    "passivePerception": 17,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 8,
    "experience": 3900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 11 (2W6+4) Hiebschaden plus 7 (2W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "slashing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Giftodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 14; jede Kreatur in einem Kegel von neun Metern. Misserfolg: 42 (12W6) Giftschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ausgewachsener-gruener-drache",
    "slug": "ausgewachsener-gruener-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Ausgewachsener grüner Drache",
    "typeText": "Riesiger Drache (chromatisch)",
    "sizes": [
      "huge"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 207,
    "hitDice": "18W12+90",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Schwimmen 12 m",
    "abilities": {
      "strength": 23,
      "dexterity": 12,
      "constitution": 21,
      "intelligence": 18,
      "wisdom": 15,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 6,
      "constitution": 5,
      "intelligence": 4,
      "wisdom": 7,
      "charisma": 4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "deception",
        "bonus": 9
      },
      {
        "skill": "persuasion",
        "bonus": 9
      },
      {
        "skill": "perception",
        "bonus": 12
      }
    ],
    "initiative": 11,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 22,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 15,
    "experience": 13000,
    "lairExperience": 15000,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Zauberwirken ersetzen, um den Zauber Gedankendorn (Version des 3. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +11, Reichweite 3 m. Treffer: 15 (2W8+6) Hiebschaden plus 7 (2W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 11,
          "reach": "3 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W8+6",
              "type": "slashing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Giftodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 18; jede Kreatur in einem Kegel von 18 Metern. Misserfolg: 56 (16W6) Giftschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 17):\n\n- **Beliebig oft:** Gedankendorn (Version des 3. Grades), Magie entdecken\n- **Je 1-mal täglich:** Geas",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Gedankeninvasion",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Gedankendorn (Version des 3. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Vergiftendes Miasma",
        "description": "Konstitutionsrettungswurf: SG 17; jede Kreatur in einer Kugel mit einem Radius von sechs Metern um einen Punkt im Abstand von bis zu 27 Metern vom Drachen, den er sehen kann. Misserfolg: 7 (2W6) Giftschaden, und das Ziel erhält bis zum Ende seines nächsten Zugs einen Malus von −2 auf seine RK. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:uralter-gruener-drache",
    "slug": "uralter-gruener-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Uralter grüner Drache",
    "typeText": "Gigantischer Drache (chromatisch)",
    "sizes": [
      "gargantuan"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 21,
    "armorClassNote": null,
    "hitPoints": 402,
    "hitDice": "23W20+161",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Schwimmen 12 m",
    "abilities": {
      "strength": 27,
      "dexterity": 12,
      "constitution": 25,
      "intelligence": 20,
      "wisdom": 17,
      "charisma": 22
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 8,
      "constitution": 7,
      "intelligence": 5,
      "wisdom": 10,
      "charisma": 6
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 8
      },
      {
        "skill": "deception",
        "bonus": 13
      },
      {
        "skill": "persuasion",
        "bonus": 13
      },
      {
        "skill": "perception",
        "bonus": 17
      }
    ],
    "initiative": 15,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 27,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 22,
    "experience": 41000,
    "lairExperience": 50000,
    "proficiencyBonus": 7,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (4-mal täglich, im Hort 5-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Zauberwirken ersetzen, um den Zauber Gedankendorn (Version des 5. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +15, Reichweite 4,5 m. Treffer: 17 (2W8+8) Hiebschaden plus 10 (3W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 15,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 17,
              "dice": "2W8+8",
              "type": "slashing"
            },
            {
              "average": 10,
              "dice": "3W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Giftodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 22; jede Kreatur in einem Kegel von 27 Metern. Misserfolg: 77 (22W6) Giftschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 21):\n\n- **Beliebig oft:** Gedankendorn (Version des 5. Grades), Magie entdecken\n- **Je 1-mal täglich:** Erinnerung verändern, Geas",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Gedankeninvasion",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Gedankendorn (Version des 5. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Vergiftendes Miasma",
        "description": "Konstitutionsrettungswurf: SG 21; jede Kreatur in einer Kugel mit einem Radius von neun Metern um einen Punkt im Abstand von bis zu 27 Metern vom Drachen, den er sehen kann. Misserfolg: 17 (5W6) Giftschaden, und das Ziel erhält bis zum Ende seines nächsten Zugs einen Malus von −2 auf seine RK. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:gruene-vettel",
    "slug": "gruene-vettel",
    "source": "srd521",
    "edition": "2024",
    "name": "Grüne Vettel",
    "typeText": "Mittelgroßes Feenwesen",
    "sizes": [
      "medium"
    ],
    "type": "fey",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 82,
    "hitDice": "11W8+33",
    "speeds": {
      "walk": 9,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 9 m",
    "abilities": {
      "strength": 18,
      "dexterity": 12,
      "constitution": 16,
      "intelligence": 13,
      "wisdom": 14,
      "charisma": 14
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 1,
      "constitution": 3,
      "intelligence": 1,
      "wisdom": 2,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "arcana",
        "bonus": 5
      },
      {
        "skill": "stealth",
        "bonus": 3
      },
      {
        "skill": "deception",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Elfisch, Gemeinsprache, Sylvanisch",
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Die Vettel kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Stimmen nachahmen",
        "description": "Die Vettel kann Tierlaute und menschliche Stimmen nachahmen. Eine Kreatur, die diese Laute hört, erkennt sie nur dann als Imitation, wenn sie einen SG-14-Weisheitswurf (Motiv erkennen) besteht.",
        "attack": null
      },
      {
        "name": "Zirkelmagie",
        "description": "Wenn die Vettel sich im Abstand von bis zu neun Metern von mindestens zwei Vettel-Verbündeten befindet, kann sie einen der folgenden Zauber mit dem normalen Zeitaufwand und Intelligenz als Attribut zum Zauberwirken wirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 11): Ausspähung, Gegenstand aufspüren, Identifizieren, Unsichtbarer Diener, Vertrauten finden oder Vorahnung. Die Vettel muss eine lange Rast beenden, ehe sie dieses Merkmal erneut verwenden kann, um den Zauber zu wirken.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Vettel führt zwei Klauenangriffe aus.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 8 (1W8+4) Hiebschaden plus 3 (1W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W8+4",
              "type": "slashing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Die Vettel wirkt einen der folgenden Zauber mit Weisheit als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 12, +4 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Einfache Illusion, Selbstverkleidung (Wirkungsdauer: 24 Stunden), Strahl der Übelkeit (Version des 3. Grades), Tanzende Lichter, Unsichtbarkeit (nur auf sich selbst; die Vettel hinterlässt keine Spuren, wenn sie unsichtbar ist)",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:halbdrache",
    "slug": "halbdrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Halbdrache",
    "typeText": "Mittelgroßer Drache",
    "sizes": [
      "medium"
    ],
    "type": "dragon",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 105,
    "hitDice": "14W8+42",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 19,
      "dexterity": 14,
      "constitution": 16,
      "intelligence": 10,
      "wisdom": 15,
      "charisma": 14
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 5,
      "constitution": 3,
      "intelligence": 0,
      "wisdom": 5,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "athletics",
        "bonus": 7
      },
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": "Schaden der Art, die für das Merkmal Drakonischer Ursprung (siehe unten) ausgewählt wurde.",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Drakonischer Ursprung",
        "description": "Der Halbdrache ist mit einer Drachenart verwandt, die mit einer der folgenden Schadensarten (nach Wahl des SL) assoziiert ist: Blitz, Feuer, Gift, Kälte oder Säure. Diese Entscheidung beeinflusst andere Aspekte des Wertekastens.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Halbdrache führt zwei Klauenangriffe aus.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 6 (1W4+4) Hiebschaden plus 7 (2W6) Schaden der Art, die für das Merkmal Drakonischer Ursprung ausgewählt wurde.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W4+4",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Drachenodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 14; jede Kreatur in einem Kegel von neun Metern. Misserfolg: 28 (8W6) Schaden der Art, die für das Merkmal Drakonischer Ursprung ausgewählt wurde. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Sprung",
        "description": "Der Halbdrache springt bis zu neun Meter weit und verbraucht dabei nur drei Meter Bewegung.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:harpyie",
    "slug": "harpyie",
    "source": "srd521",
    "edition": "2024",
    "name": "Harpyie",
    "typeText": "Mittelgroße Monstrosität",
    "sizes": [
      "medium"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 38,
    "hitDice": "7W8+7",
    "speeds": {
      "walk": 6,
      "fly": 12
    },
    "hover": false,
    "speedText": "6 m, Fliegen 12 m",
    "abilities": {
      "strength": 12,
      "dexterity": 13,
      "constitution": 12,
      "intelligence": 7,
      "wisdom": 10,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": 1
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": "Gemeinsprache",
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 6 (2W4+1) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "2W4+1",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Verlockender Gesang",
        "description": "Die Harpyie singt eine magische Melodie, die erhalten bleibt, bis die Konzentration der Harpyie darauf endet. Weisheitsrettungswurf: SG 11; alle Humanoiden und Riesen in einer Ausströmung von 90 Metern, die von der Harpyie ausgeht, wenn der Gesang beginnt. Misserfolg: Das Ziel ist bezaubert, bis der Gesang endet, und wiederholt den Rettungswurf am Ende jedes seiner Züge. Das bezauberte Ziel ist kampfunfähig und ignoriert den Verlockenden Gesang anderer Harpyien. Wenn das Ziel weiter als 1,5 Meter von der Harpyie entfernt ist, bewegt es sich in seinem Zug auf dem direktesten Weg auf die Harpyie zu, um sich im Abstand von bis zu 1,5 Metern von ihr aufzuhalten. Es vermeidet dabei keine Gelegenheitsangriffe. Bevor das Ziel sich jedoch auf schädigendes Gelände (wie in Lava oder eine Grube) bewegt und wann immer es Schaden durch eine Quelle außer der Harpyie erleidet, kann es den Rettungswurf wiederholen. Erfolg: Das Ziel ist 24 Stunden lang gegen den Verlockenden Gesang dieser Harpyie immun.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:hezrou",
    "slug": "hezrou",
    "source": "srd521",
    "edition": "2024",
    "name": "Hezrou",
    "typeText": "Großer Unhold (Dämon)",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [
      "Dämon"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 157,
    "hitDice": "15W10+75",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 19,
      "dexterity": 17,
      "constitution": 20,
      "intelligence": 5,
      "wisdom": 12,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 7,
      "dexterity": 3,
      "constitution": 8,
      "intelligence": -3,
      "wisdom": 4,
      "charisma": 1
    },
    "skills": [],
    "initiative": 6,
    "vulnerabilities": null,
    "resistances": "Blitz, Feuer, Kälte",
    "immunities": "Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 11,
    "languages": "Abyssisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 8,
    "experience": 3900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Dämonische Genesung",
        "description": "Wenn der Hezrou außerhalb des Abyss stirbt, löst sein Körper sich zu einer widerlichen Flüssigkeit auf. Der Hezrou erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo im Abyss aufersteht.",
        "attack": null
      },
      {
        "name": "Gestank",
        "description": "Konstitutionsrettungswurf: SG 16; jede Kreatur, die ihren Zug in einer Ausströmung von drei Metern beginnt, die vom Hezrou ausgeht. Misserfolg: Das Ziel ist bis zum Beginn seines nächsten Zugs vergiftet.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Hezrou ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Hezrou führt drei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 6 (1W4+4) Hiebschaden plus 9 (2W8) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W4+4",
              "type": "slashing"
            },
            {
              "average": 9,
              "dice": "2W8",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Sprung",
        "description": "Der Hezrou springt bis zu neun Meter weit und verbraucht dabei nur drei Meter Bewegung.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:hobgoblin-krieger",
    "slug": "hobgoblin-krieger",
    "source": "srd521",
    "edition": "2024",
    "name": "Hobgoblin-Krieger",
    "typeText": "Mittelgroßes Feenwesen (Goblinoide)",
    "sizes": [
      "medium"
    ],
    "type": "fey",
    "tags": [
      "Goblinoide"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W8+2",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 13,
      "dexterity": 12,
      "constitution": 12,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 9
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": -1
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Gemeinsprache, Goblinisch",
    "gear": "Langbogen, Langschwert, Plattenpanzer, Schild",
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Hobgoblin ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Langschwert",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 12 (2W10+1) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W10+1",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Langbogen",
        "description": "Fernkampfangriffswurf: +3, Reichweite 45/180 m. Treffer: 5 (1W8+1) Stichschaden plus 7 (3W4) Giftschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 3,
          "reach": "45/180 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W8+1",
              "type": "piercing"
            },
            {
              "average": 7,
              "dice": "3W4",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:hobgoblin-hauptmann",
    "slug": "hobgoblin-hauptmann",
    "source": "srd521",
    "edition": "2024",
    "name": "Hobgoblin-Hauptmann",
    "typeText": "Mittelgroßes Feenwesen (Goblinoide)",
    "sizes": [
      "medium"
    ],
    "type": "fey",
    "tags": [
      "Goblinoide"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 58,
    "hitDice": "9W8+18",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 12,
      "wisdom": 10,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": 1,
      "wisdom": 0,
      "charisma": 1
    },
    "skills": [],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Gemeinsprache, Goblinisch",
    "gear": "Langbogen, Plattenpanzer, Zweihandschwert",
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Aura der Autorität",
        "description": "In einer Ausströmung von drei Metern, die vom Hobgoblin ausgeht, sind der Hobgoblin und seine Verbündeten bei Angriffswürfen und Rettungswürfen im Vorteil, solange der Hobgoblin nicht kampfunfähig ist.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Hobgoblin führt zwei Angriffe mit Zweihandschwert oder Langbogen in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Zweihandschwert",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 9 (2W6+2) Hiebschaden plus 3 (1W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "2W6+2",
              "type": "slashing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Langbogen",
        "description": "Fernkampfangriffswurf: +4, Reichweite 45/180 m. Treffer: 6 (1W8+2) Stichschaden plus 5 (2W4) Giftschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 4,
          "reach": "45/180 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "piercing"
            },
            {
              "average": 5,
              "dice": "2W4",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:hoellenhund",
    "slug": "hoellenhund",
    "source": "srd521",
    "edition": "2024",
    "name": "Höllenhund",
    "typeText": "Mittelgroßer Unhold",
    "sizes": [
      "medium"
    ],
    "type": "fiend",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 58,
    "hitDice": "9W8+18",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 17,
      "dexterity": 12,
      "constitution": 14,
      "intelligence": 6,
      "wisdom": 13,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 2,
      "intelligence": -2,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": "Versteht Infernalisch, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Hund ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Hund führt zwei Bissangriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Stichschaden plus 3 (1W6) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "piercing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeits rettungswurf: SG 12; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: 17 (5W6) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:hoellenschlundteufel",
    "slug": "hoellenschlundteufel",
    "source": "srd521",
    "edition": "2024",
    "name": "Höllenschlundteufel",
    "typeText": "Großer Unhold (Teufel)",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [
      "Teufel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 21,
    "armorClassNote": null,
    "hitPoints": 337,
    "hitDice": "27W10+189",
    "speeds": {
      "walk": 9,
      "fly": 18
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m",
    "abilities": {
      "strength": 26,
      "dexterity": 14,
      "constitution": 24,
      "intelligence": 22,
      "wisdom": 18,
      "charisma": 24
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 8,
      "constitution": 7,
      "intelligence": 6,
      "wisdom": 10,
      "charisma": 7
    },
    "skills": [
      {
        "skill": "persuasion",
        "bonus": 19
      },
      {
        "skill": "perception",
        "bonus": 10
      }
    ],
    "initiative": 14,
    "vulnerabilities": null,
    "resistances": "Kälte",
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 20,
    "languages": "Infernalisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 20,
    "experience": 25000,
    "lairExperience": null,
    "proficiencyBonus": 6,
    "traits": [
      {
        "name": "Aura der Furcht",
        "description": "Vom Höllenschlundteufel geht eine Aura in einer Ausströmung von sechs Metern aus, solange er nicht kampfunfähig ist. Weisheitsrettungswurf: SG 21; jeder Gegner, der seinen Zug in der Aura beginnt. Misserfolg: Das Ziel ist bis zum Beginn seines nächsten Zugs verängstigt. Erfolg: Das Ziel ist 24 Stunden lang gegen die Aura dieses Höllenschlundteufels immun.",
        "attack": null
      },
      {
        "name": "Diabolische Genesung",
        "description": "Wenn der Höllenschlundteufel außerhalb der Neun Höllen stirbt, löst sein Körper sich in Schwefeldampf auf. Der Höllenschlundteufel erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo in den Neun Höllen aufersteht.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (4-mal täglich)",
        "description": "Wenn der Höllenschlundteufel bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Höllenschlundteufel ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Höllenschlundteufel führt einen Bissangriff, einen Feuriger-Streitkolben-Angriff und zwei Teuflische-Klauen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +14, Reichweite 3 m. Treffer: 18 (3W6+8) Stichschaden. Wenn das Ziel eine Kreatur ist, muss es den folgenden Rettungswurf ausführen: Konstitutionsrettungswurf: SG 21. Misserfolg: Das Ziel ist vergiftet. Das vergiftete Ziel kann keine Trefferpunkte zurückerhalten und erleidet zu Beginn jedes seiner Züge 21 (6W6) Giftschaden. Es wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Nach einer Minute besteht sie den Rettungswurf automatisch.",
        "attack": {
          "kind": "melee",
          "attackBonus": 14,
          "reach": "3 m",
          "damage": [
            {
              "average": 18,
              "dice": "3W6+8",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Feuriger Streitkolben",
        "description": "Nahkampfangriffswurf: +14, Reichweite 3 m. Treffer: 22 (4W6+8) Energieschaden plus 21 (6W6) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 14,
          "reach": "3 m",
          "damage": [
            {
              "average": 22,
              "dice": "4W6+8",
              "type": "force"
            },
            {
              "average": 21,
              "dice": "6W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Teuflische Klauen",
        "description": "Nahkampfangriffswurf: +14, Reichweite 3 m. Treffer: 26 (4W8+8) nekrotischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 14,
          "reach": "3 m",
          "damage": [
            {
              "average": 26,
              "dice": "4W8+8",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Höllenfeuer-Zauberwirken (Aufladung 4–6)",
        "description": "Der Höllenschlundteufel wirkt zweimal den Zauber Feuerball (Version des 5. Grades) mit Charisma als Attribut zum Zauberwirken, ohne Material komponenten zu benötigen (Zauber rettungswurf-SG 21). Er kann einen Einsatz von Feuerball mit Monster festhalten (Version des 7. Grades) oder Feuerwand ersetzen.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:homunkulus",
    "slug": "homunkulus",
    "source": "srd521",
    "edition": "2024",
    "name": "Homunkulus",
    "typeText": "Winziges Konstrukt",
    "sizes": [
      "tiny"
    ],
    "type": "construct",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 4,
    "hitDice": "1W4+2",
    "speeds": {
      "walk": 6,
      "fly": 12
    },
    "hover": false,
    "speedText": "6 m, Fliegen 12 m",
    "abilities": {
      "strength": 4,
      "dexterity": 15,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 7
    },
    "savingThrows": {
      "strength": -3,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": 0,
      "wisdom": 2,
      "charisma": 0
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Bezaubert, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Versteht Gemeinsprache und eine weitere Sprache, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Telepathische Bindung",
        "description": "Wenn sich der Homunkulus auf derselben Existenzebene wie sein Meister befindet, können die beiden telepathisch miteinander kommunizieren.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 1 Stichschaden, und das Ziel erleidet den folgenden Effekt: Konstitutionsrettungswurf: SG 12. Misserfolg: Das Ziel ist bis zum Ende des nächsten Zugs des Homunkulus vergiftet. Misserfolg um mindestens 5: Das Ziel ist eine Minute lang vergiftet. Solange es vergiftet ist, ist das Ziel außerdem bewusstlos. Die Bewusstlosigkeit endet frühzeitig, wenn das Ziel Schaden erleidet.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:hornteufel",
    "slug": "hornteufel",
    "source": "srd521",
    "edition": "2024",
    "name": "Hornteufel",
    "typeText": "Großer Unhold (Teufel)",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [
      "Teufel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 199,
    "hitDice": "19W10+95",
    "speeds": {
      "walk": 9,
      "fly": 18
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m",
    "abilities": {
      "strength": 22,
      "dexterity": 17,
      "constitution": 21,
      "intelligence": 12,
      "wisdom": 16,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 10,
      "dexterity": 7,
      "constitution": 5,
      "intelligence": 1,
      "wisdom": 7,
      "charisma": 8
    },
    "skills": [],
    "initiative": 7,
    "vulnerabilities": null,
    "resistances": "Kälte",
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Dunkelsicht 45 m (wird nicht durch magische Dunkelheit beeinträchtigt)",
    "passivePerception": 13,
    "languages": "Infernalisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 11,
    "experience": 7200,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Diabolische Genesung",
        "description": "Wenn der Teufel außerhalb der Neun Höllen stirbt, löst sein Körper sich in Schwefeldampf auf. Der Teufel erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo in den Neun Höllen aufersteht.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Teufel ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Teufel führt drei Angriffe mit Sengende Forke oder Flamme schleudern in beliebiger Kombination aus. Er kann einen Angriff durch einen Einsatz von Infernalischer Schwanz ersetzen.",
        "attack": null
      },
      {
        "name": "Sengende Forke",
        "description": "Nahkampfangriffswurf: +10, Reichweite 3 m. Treffer: 15 (2W8+6) Stichschaden plus 9 (2W8) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "3 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W8+6",
              "type": "piercing"
            },
            {
              "average": 9,
              "dice": "2W8",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Flamme schleudern",
        "description": "Fernkampfangriffswurf: +8, Reichweite 45 m. Treffer: 26 (5W8+4) Feuerschaden. Wenn das Ziel ein brennbarer Gegenstand ist, der nicht getragen oder gehalten wird, fängt es Feuer.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 8,
          "reach": "45 m",
          "damage": [
            {
              "average": 26,
              "dice": "5W8+4",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Infernalischer Schwanz",
        "description": "Geschicklichkeitsrettungswurf: SG 17; eine Kreatur im Abstand von bis zu drei Metern vom Teufel, die er sehen kann. Misserfolg: 10 (1W8+6) nekrotischer Schaden, und das Ziel erhält eine infernalische Wunde, sofern es noch keine hat. Solange das Ziel eine solche Wunde hat, verliert es zu Beginn jedes seiner Züge 10 (3W6) Trefferpunkte. Die Wunde schließt sich, wenn eine Minute vergangen ist, ein Zauber Trefferpunkte beim Ziel wiederherstellt oder wenn das Ziel oder eine Kreatur im Abstand von bis zu 1,5 Metern von ihm eine Aktion ausführt, um die Wunde abzubinden (dies gelingt, wenn die Kreatur einen SG-17-Weisheitswurf (Heilkunde) besteht).",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:huegelriese",
    "slug": "huegelriese",
    "source": "srd521",
    "edition": "2024",
    "name": "Hügelriese",
    "typeText": "Riesiger Riese",
    "sizes": [
      "huge"
    ],
    "type": "giant",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 105,
    "hitDice": "10W12+40",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 21,
      "dexterity": 8,
      "constitution": 19,
      "intelligence": 5,
      "wisdom": 9,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": -1,
      "constitution": 4,
      "intelligence": -3,
      "wisdom": -1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 12,
    "languages": "Riesisch",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Riese führt zwei Angriffe mit Baumknüppel oder Müllwurf in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Baumknüppel",
        "description": "Nahkampfangriffswurf: +8, Reichweite 3 m. Treffer: 18 (3W8+5) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "3 m",
          "damage": [
            {
              "average": 18,
              "dice": "3W8+5",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Müllwurf",
        "description": "Fernkampfangriffswurf: +8, Reichweite 18/72 m. Treffer: 16 (2W10+5) Wuchtschaden, und das Ziel ist bis zum Ende seines nächsten Zugs vergiftet.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 8,
          "reach": "18/72 m",
          "damage": [
            {
              "average": 16,
              "dice": "2W10+5",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:hydra",
    "slug": "hydra",
    "source": "srd521",
    "edition": "2024",
    "name": "Hydra",
    "typeText": "Riesige Monstrosität",
    "sizes": [
      "huge"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 184,
    "hitDice": "16W12+80",
    "speeds": {
      "walk": 12,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Schwimmen 12 m",
    "abilities": {
      "strength": 20,
      "dexterity": 12,
      "constitution": 20,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 1,
      "constitution": 5,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": "Betäubt, Bewusstlos, Bezaubert, Blind, Taub, Verängstigt",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 16,
    "languages": null,
    "gear": null,
    "challengeRating": 8,
    "experience": 3900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Atem anhalten",
        "description": "Die Hydra kann eine Stunde lang den Atem anhalten.",
        "attack": null
      },
      {
        "name": "Mehrere Köpfe",
        "description": "Die Hydra hat fünf Köpfe. Wann immer die Hydra mindestens 25 Schaden in einem einzigen Zug erleidet, stirbt einer ihrer Köpfe. Sind alle Köpfe tot, so stirbt die Hydra. Bis dahin gilt: Am Ende jedes ihrer Züge wachsen der Hydra für jeden Kopf, der seit ihrem letzten Zug zerstört wurde, jeweils zwei Köpfe nach, sofern die Hydra seitdem keinen Feuerschaden erlitten hat. Die Hydra erhält zwölf Trefferpunkte zurück, wann immer ihr ein neuer Kopf wächst.",
        "attack": null
      },
      {
        "name": "Reaktive Köpfe",
        "description": "Für jeden Kopf über einen hinaus bekommt die Hydra eine zusätzliche Reaktion, die sie nur zu Gelegenheitsangriffen einsetzen kann.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Hydra führt so viele Bissangriffe aus, wie sie Köpfe hat.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +8, Reichweite 3 m. Treffer: 10 (1W10+5) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "3 m",
          "damage": [
            {
              "average": 10,
              "dice": "1W10+5",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ifrit",
    "slug": "ifrit",
    "source": "srd521",
    "edition": "2024",
    "name": "Ifrit",
    "typeText": "Großer Elementar (Dschinn)",
    "sizes": [
      "large"
    ],
    "type": "elemental",
    "tags": [
      "Dschinn"
    ],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 212,
    "hitDice": "17W10+119",
    "speeds": {
      "walk": 12,
      "fly": 18
    },
    "hover": true,
    "speedText": "12 m, Fliegen 18 m (Schweben)",
    "abilities": {
      "strength": 22,
      "dexterity": 12,
      "constitution": 24,
      "intelligence": 16,
      "wisdom": 15,
      "charisma": 19
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 1,
      "constitution": 7,
      "intelligence": 3,
      "wisdom": 6,
      "charisma": 8
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 12,
    "languages": "Urtümlich (Ignal)",
    "gear": null,
    "challengeRating": 11,
    "experience": 7200,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Elementare Genesung",
        "description": "Wenn der Ifrit außerhalb der Elementarebene des Feuers stirbt, zerfällt sein Körper zu Asche. Der Ifrit erhält nach 1W4 Tagen einen neuen Körper, der mit allen Trefferpunkten irgendwo auf der Elementarebene des Feuers aufersteht.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Ifrit ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Wünsche",
        "description": "Der Ifrit kennt mit 30-prozentiger Wahrscheinlichkeit den Zauber Wunsch. Wenn er ihn kennt, kann er ihn nur für eine Kreatur wirken, die kein Dschinn ist und die einen Wunsch auf eine Weise kommuniziert, die der Ifrit verstehen kann. Wirkt der Ifrit den Zauber für diese Kreatur, so belastet ihn der Zauber in keiner Weise. Wenn er den Zauber dreimal gewirkt hat, kann er dies erst nach 365 Tagen erneut tun.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Ifrit führt drei Angriffe mit Heiße Klinge oder Flamme schleudern in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Heiße Klinge",
        "description": "Nahkampfangriffswurf: +10, Reichweite 1,5 m. Treffer: 13 (2W6+6) Hiebschaden plus 13 (2W12) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W6+6",
              "type": "slashing"
            },
            {
              "average": 13,
              "dice": "2W12",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Flamme schleudern",
        "description": "Fernkampfangriffswurf: +8, Reichweite 36 m. Treffer: 24 (7W6) Feuerschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 8,
          "reach": "36 m",
          "damage": [
            {
              "average": 24,
              "dice": "7W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Der Ifrit wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 16):\n\n- **Beliebig oft:** Elementalismus, Magie entdecken\n- **Je 1-mal täglich:** Ebenenwechsel, Feuerwand (Version des 7. Grades), Gasförmige Gestalt, Mächtiges Trugbild, Unsichtbarkeit, Zungen",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:inkubus",
    "slug": "inkubus",
    "source": "srd521",
    "edition": "2024",
    "name": "Inkubus",
    "typeText": "Mittelgroßer Unhold",
    "sizes": [
      "medium"
    ],
    "type": "fiend",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 66,
    "hitDice": "12W8+12",
    "speeds": {
      "walk": 9,
      "fly": 18
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m",
    "abilities": {
      "strength": 8,
      "dexterity": 17,
      "constitution": 13,
      "intelligence": 15,
      "wisdom": 12,
      "charisma": 20
    },
    "savingThrows": {
      "strength": -1,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": 2,
      "wisdom": 1,
      "charisma": 5
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "insight",
        "bonus": 5
      },
      {
        "skill": "deception",
        "bonus": 9
      },
      {
        "skill": "persuasion",
        "bonus": 9
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Feuer, Gift, Kälte, Psychisch",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": "Abyssisch, Gemeinsprache, Infernalisch; Telepathie auf 18 m",
    "gear": null,
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Sukkubus-Gestalt",
        "description": "Wenn der Inkubus eine lange Rast beendet, kann er sich in einen Sukkubus verwandeln und verwendet dann dessen Wertekasten statt diesen. Ausrüstung, die er trägt oder hält, wird nicht verwandelt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Inkubus führt zwei Angriffe mit Berührung der Rastlosigkeit aus.",
        "attack": null
      },
      {
        "name": "Berührung der Rastlosigkeit",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 15 (3W6+5) psychischer Schaden, und das Ziel ist verflucht, bis 24 Stunden vergangen sind oder der Inkubus stirbt. Das verfluchte Ziel erhält durch kurze Rasten keinen Vorzug.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 15,
              "dice": "3W6+5",
              "type": "psychic"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Der Inkubus wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 15):\n\n- **Beliebig oft:** Körperlosigkeit, Selbstverkleidung\n- **Je 1-mal täglich:** Hypnotisches Muster, Traum",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Albtraum (Aufladung 6)",
        "description": "Weisheitsrettungswurf: SG 15; eine Kreatur im Abstand von bis zu 18 Metern vom Inkubus, die er sehen kann. Misserfolg: Wenn das Ziel höchstens 20 Trefferpunkte hat, ist es bewusstlos, bis eine Stunde vergangen ist, bis es Schaden erleidet oder bis eine Kreatur im Abstand von bis zu 1,5 Metern von ihm eine Aktion ausführt, um es zu wecken. Anderenfalls erleidet das Ziel 18 (4W8) psychischen Schaden.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:irrlicht",
    "slug": "irrlicht",
    "source": "srd521",
    "edition": "2024",
    "name": "Irrlicht",
    "typeText": "Winziger Untoter",
    "sizes": [
      "tiny"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 27,
    "hitDice": "11W4",
    "speeds": {
      "walk": 1.5,
      "fly": 15
    },
    "hover": true,
    "speedText": "1,5 m, Fliegen 15 m (Schweben)",
    "abilities": {
      "strength": 1,
      "dexterity": 28,
      "constitution": 10,
      "intelligence": 13,
      "wisdom": 14,
      "charisma": 11
    },
    "savingThrows": {
      "strength": -5,
      "dexterity": 9,
      "constitution": 0,
      "intelligence": 1,
      "wisdom": 2,
      "charisma": 0
    },
    "skills": [],
    "initiative": 9,
    "vulnerabilities": null,
    "resistances": "Feuer, Hieb, Kälte, Nekrotisch, Säure, Stich, Wucht",
    "immunities": "Blitz, Gift",
    "conditionImmunities": "Bewusstlos, Erschöpft, Festgesetzt, Gelähmt, Gepackt, Liegend, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 12,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Beleuchtung",
        "description": "Das Irrlicht spendet in einem Radius von sechs Metern helles Licht und in einem Radius von weiteren sechs Metern dämmriges Licht.",
        "attack": null
      },
      {
        "name": "Flüchtig",
        "description": "Das Irrlicht kann nichts tragen oder in der Hand halten.",
        "attack": null
      },
      {
        "name": "Körperlose Bewegung",
        "description": "Das Irrlicht kann sich durch andere Kreaturen und Gegenstände bewegen, als wären sie schwieriges Gelände. Es erleidet 5 (1W10) Energieschaden, wenn es den Zug in einem Gegenstand beendet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Schock",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 11 (2W8+2) Blitzschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W8+2",
              "type": "lightning"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Leben verzehren",
        "description": "Konstitutionsrettungswurf: SG 10; eine lebendige Kreatur im Abstand von bis zu 1,5 Metern vom Irrlicht, die 0 Trefferpunkte hat und die vom Irrlicht gesehen werden kann. Misserfolg: Das Ziel stirbt, und das Irrlicht erhält 10 (3W6) Trefferpunkte zurück.",
        "attack": null
      },
      {
        "name": "Verschwinden",
        "description": "Das Irrlicht und sein Licht haben den Zustand Unsichtbar, bis die Konzentration des Irrlichts auf diesen Effekt endet. Sie endet unmittelbar, wenn das Irrlicht einen Angriffswurf oder Leben verzehren ausführt.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:kettenteufel",
    "slug": "kettenteufel",
    "source": "srd521",
    "edition": "2024",
    "name": "Kettenteufel",
    "typeText": "Mittelgroßer Unhold (Teufel)",
    "sizes": [
      "medium"
    ],
    "type": "fiend",
    "tags": [
      "Teufel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 85,
    "hitDice": "10W8+40",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 18,
      "dexterity": 15,
      "constitution": 18,
      "intelligence": 11,
      "wisdom": 12,
      "charisma": 14
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 7,
      "intelligence": 0,
      "wisdom": 4,
      "charisma": 2
    },
    "skills": [],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": "Hieb, Kälte, Stich, Wucht",
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Dunkelsicht 36 m (wird nicht durch magische Dunkelheit beeinträchtigt)",
    "passivePerception": 11,
    "languages": "Infernalisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 8,
    "experience": 3900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Diabolische Genesung",
        "description": "Wenn der Teufel außerhalb der Neun Höllen stirbt, löst sein Körper sich in Schwefeldampf auf. Der Teufel erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo in den Neun Höllen aufersteht.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Teufel ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Teufel führt zwei Kettenangriffe aus und setzt Infernalische Kette beschwören ein.",
        "attack": null
      },
      {
        "name": "Kette",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 11 (2W6+4) Hiebschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es von einer der beiden Ketten gepackt (Flucht-SG 14). Solange es gepackt bleibt, ist es außerdem festgesetzt.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Infernalische Kette beschwören",
        "description": "Der Teufel beschwört eine feurige Kette, um eine Kreatur zu fesseln. Geschicklichkeitsrettungswurf: SG 15; eine Kreatur im Abstand von bis zu 18 Metern vom Teufel, die er sehen kann. Misserfolg: 9 (2W4+4) Feuerschaden, und das Ziel ist bis zum Ende des nächsten Zugs des Teufels festgesetzt. Dann verschwindet die Kette. Wenn das Ziel von höchstens großer Größe ist, zieht der Teufel es bis zu neun Meter weit in gerader Linie auf sich zu. Erfolg: Die Kette verschwindet.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Entnervender Blick",
        "description": "Auslöser: Eine Kreatur, die der Teufel sehen kann, beginnt ihren Zug im Abstand von bis zu neun Metern vom Teufel und kann den Teufel sehen. Antwort – Weisheitsrettungswurf: SG 15; die auslösende Kreatur. Misserfolg: Das Ziel ist bis zum Ende seines Zugs verängstigt. Erfolg: Das Ziel ist 24 Stunden lang gegen den Entnervenden Blick dieses Teufels immun.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:klingenteufel",
    "slug": "klingenteufel",
    "source": "srd521",
    "edition": "2024",
    "name": "Klingenteufel",
    "typeText": "Mittelgroßer Unhold (Teufel)",
    "sizes": [
      "medium"
    ],
    "type": "fiend",
    "tags": [
      "Teufel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 110,
    "hitDice": "13W8+52",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 17,
      "constitution": 18,
      "intelligence": 12,
      "wisdom": 14,
      "charisma": 14
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 3,
      "constitution": 7,
      "intelligence": 1,
      "wisdom": 5,
      "charisma": 5
    },
    "skills": [
      {
        "skill": "insight",
        "bonus": 5
      },
      {
        "skill": "deception",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 8
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Kälte",
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Dunkelsicht 36 m (wird nicht durch magische Dunkelheit beeinträchtigt)",
    "passivePerception": 18,
    "languages": "Infernalisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Diabolische Genesung",
        "description": "Wenn der Teufel außerhalb der Neun Höllen stirbt, löst sein Körper sich in Schwefeldampf auf. Der Teufel erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo in den Neun Höllen aufersteht.",
        "attack": null
      },
      {
        "name": "Klingenhaut",
        "description": "Der Teufel fügt zu Beginn jedes seiner Züge jeder Kreatur, die er gepackt hält oder die ihn gepackt hält, 5 (1W10) Stichschaden zu.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Teufel ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Teufel führt einen Klauenangriff und einen Schwanzangriff aus, oder er führt zwei Flamme-schleudern-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 10 (2W6+3) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es von beiden Klauen gepackt (Flucht-SG 13).",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Schwanz",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 14 (2W10+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 14,
              "dice": "2W10+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Flamme schleudern",
        "description": "Fernkampfangriffswurf: +5, Reichweite 45 m. Treffer: 17 (5W6) Feuerschaden. Wenn das Ziel ein brennbarer Gegenstand ist, der nicht getragen oder gehalten wird, fängt es Feuer.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 5,
          "reach": "45 m",
          "damage": [
            {
              "average": 17,
              "dice": "5W6",
              "type": "fire"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:knochenteufel",
    "slug": "knochenteufel",
    "source": "srd521",
    "edition": "2024",
    "name": "Knochenteufel",
    "typeText": "Großer Unhold (Teufel)",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [
      "Teufel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 161,
    "hitDice": "17W10+68",
    "speeds": {
      "walk": 12,
      "fly": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 12 m",
    "abilities": {
      "strength": 18,
      "dexterity": 16,
      "constitution": 18,
      "intelligence": 13,
      "wisdom": 14,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 3,
      "constitution": 4,
      "intelligence": 5,
      "wisdom": 6,
      "charisma": 7
    },
    "skills": [
      {
        "skill": "insight",
        "bonus": 6
      },
      {
        "skill": "deception",
        "bonus": 7
      }
    ],
    "initiative": 7,
    "vulnerabilities": null,
    "resistances": "Kälte",
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Dunkelsicht 36 m (wird nicht durch magische Dunkelheit beeinträchtigt)",
    "passivePerception": 12,
    "languages": "Infernalisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 9,
    "experience": 5000,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Diabolische Genesung",
        "description": "Wenn der Teufel außerhalb der Neun Höllen stirbt, löst sein Körper sich in Schwefeldampf auf. Der Teufel erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo in den Neun Höllen aufersteht.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Teufel ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Teufel führt einen Infernalischer-Stachel-Angriff und zwei Klauenangriffe aus.",
        "attack": null
      },
      {
        "name": "Infernalischer Stachel",
        "description": "Nahkampfangriffswurf: +8, Reichweite 3 m. Treffer: 15 (2W10+4) Stichschaden plus 18 (4W8) Giftschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Teufels vergiftet. Solange das Ziel vergiftet ist, kann es keine Trefferpunkte zurückerhalten.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "3 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W10+4",
              "type": "piercing"
            },
            {
              "average": 18,
              "dice": "4W8",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +8, Reichweite 3 m. Treffer: 13 (2W8+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "3 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+4",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:koboldkrieger",
    "slug": "koboldkrieger",
    "source": "srd521",
    "edition": "2024",
    "name": "Koboldkrieger",
    "typeText": "Kleiner Drache",
    "sizes": [
      "small"
    ],
    "type": "dragon",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 7,
    "hitDice": "3W6-3",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 7,
      "dexterity": 15,
      "constitution": 9,
      "intelligence": 8,
      "wisdom": 7,
      "charisma": 8
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 2,
      "constitution": -1,
      "intelligence": -1,
      "wisdom": -2,
      "charisma": -1
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 8,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": "Dolche (3)",
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Empfindlich gegenüber Sonnenlicht",
        "description": "Im Sonnenlicht ist der Kobold bei Angriffs- und Attributswürfen im Nachteil.",
        "attack": null
      },
      {
        "name": "Rudeltaktik",
        "description": "Der Kobold ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Dolch",
        "description": "Nah- oder Fernkampfangriffswurf: +4, Reichweite 1,5 m oder Reichweite 6/18 m. Treffer: 4 (1W4+2) Stichschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 4,
          "reach": "1,5 m oder Reichweite 6/18 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:krabbelnde-klauen-schwarm",
    "slug": "krabbelnde-klauen-schwarm",
    "source": "srd521",
    "edition": "2024",
    "name": "Krabbelnde-Klauen-Schwarm",
    "typeText": "Mittelgroßer Schwarm winziger Untoter",
    "sizes": [
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": "tiny",
    "alignment": "neutral böse",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 49,
    "hitDice": "11W8",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 14,
      "dexterity": 14,
      "constitution": 11,
      "intelligence": 5,
      "wisdom": 10,
      "charisma": 4
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -3,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": "Hieb, Stich, Wucht",
    "immunities": "Gift, Nekrotisch",
    "conditionImmunities": "Betäubt, Bezaubert, Erschöpft, Festgesetzt, Gelähmt, Gepackt, Kampfunfähig, Liegend, Verängstigt, Vergiftet, Versteinert",
    "senses": "Blindsicht 9 m",
    "passivePerception": 10,
    "languages": "Versteht Gemeinsprache, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Schwarm",
        "description": "Der Schwarm kann den Bereich einer anderen Kreatur besetzen und umgekehrt. Er kann sich durch jede Öffnung bewegen, die groß genug für eine Kreatur von winziger Größe ist. Der Schwarm kann weder Trefferpunkte zurückerhalten noch temporäre Trefferpunkte erhalten.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Greifende-Hände-Schwarm",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 20 (4W8+2) nekrotischer Schaden oder 11 (2W8+2) nekrotischer Schaden, wenn der Schwarm blutig ist. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 20,
              "dice": "4W8+2",
              "type": "necrotic"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:krake",
    "slug": "krake",
    "source": "srd521",
    "edition": "2024",
    "name": "Krake",
    "typeText": "Gigantische Monstrosität (Titan)",
    "sizes": [
      "gargantuan"
    ],
    "type": "monstrosity",
    "tags": [
      "Titan"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 481,
    "hitDice": "26W20+208",
    "speeds": {
      "walk": 9,
      "swim": 36
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 36 m",
    "abilities": {
      "strength": 30,
      "dexterity": 11,
      "constitution": 26,
      "intelligence": 22,
      "wisdom": 18,
      "charisma": 20
    },
    "savingThrows": {
      "strength": 17,
      "dexterity": 7,
      "constitution": 15,
      "intelligence": 6,
      "wisdom": 11,
      "charisma": 5
    },
    "skills": [
      {
        "skill": "history",
        "bonus": 13
      },
      {
        "skill": "perception",
        "bonus": 11
      }
    ],
    "initiative": 14,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz, Kälte",
    "conditionImmunities": "Festgesetzt, Gelähmt, Gepackt, Verängstigt",
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 21,
    "languages": "Versteht Abyssisch, Celestisch, Infernalisch und Urtümlich, kann jedoch nicht sprechen; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 23,
    "experience": 50000,
    "lairExperience": 62000,
    "proficiencyBonus": 7,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Krake kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Belagerungsmonster",
        "description": "Der Krake fügt Gegenständen und Gebäuden doppelten Schaden zu.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (4-mal täglich, im Hort 5-mal täglich)",
        "description": "Wenn der Krake bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Krake führt zwei Tentakelangriffe aus und setzt Blitzschlag, Schleudern oder Verschlucken ein.",
        "attack": null
      },
      {
        "name": "Tentakel",
        "description": "Nahkampfangriffswurf: +17, Reichweite 4,5 m. Treffer: 24 (4W6+10) Wuchtschaden. Das Ziel wird von einem der zehn Tenakel gepackt (Flucht-SG 20). Solange es gepackt bleibt, ist es außerdem festgesetzt.",
        "attack": {
          "kind": "melee",
          "attackBonus": 17,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 24,
              "dice": "4W6+10",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Blitzschlag",
        "description": "Geschicklichkeitsrettungswurf: SG 23; eine Kreatur im Abstand von bis zu 36 Metern vom Kraken, die er sehen kann. Misserfolg: 33 (6W10) Blitzschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Schleudern",
        "description": "Der Krake schleudert eine Kreatur von höchstens großer Größe, die er gepackt hält, in einen Bereich im Abstand von bis zu 18 Metern von sich, den er sehen kann und der sich nicht in der Luft befindet. Geschicklichkeitsrettungswurf: SG 25; die geworfene Kreatur und jede Kreatur im Zielbereich. Misserfolg: 18 (4W8) Wuchtschaden, und das Ziel wird umgestoßen und hat den Zustand Liegend. Erfolg: Nur halber Schaden.",
        "attack": null
      },
      {
        "name": "Verschlucken",
        "description": "Geschicklichkeitsrettungswurf: SG 25; eine Kreatur, die vom Kraken gepackt wurde (der Krake kann bis zu vier Kreaturen verschlucken). Misserfolg: 23 (3W8+10) Stichschaden. Wenn das Ziel von höchstens großer Größe ist, wird es verschluckt und ist dann nicht mehr gepackt. Eine verschluckte Kreatur ist festgesetzt, hat vollständige Deckung gegen Angriffe sowie andere Effekte von außerhalb des Kraken und erleidet zu Beginn jedes ihrer Züge 24 (7W6) Säureschaden.\n\nErleidet der Krake durch eine verschluckte Kreatur in einem einzigen Zug mindestens 50 Schaden, so muss er am Ende des Zugs einen SG-25-Konstitutionsrettungswurf bestehen, oder er würgt alle verschluckten Kreaturen wieder aus. Diese fallen in Bereiche im Abstand von bis zu drei Metern vom Kraken und haben den Zustand Liegend. Wenn der Krake stirbt, sind die verschluckten Kreaturen nicht mehr festgesetzt und können aus dem Kadaver entkommen. Sie verbrauchen dabei 4,5 Meter Bewegung und haben danach den Zustand Liegend.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Kraken eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Kraken wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Giftige Tinte",
        "description": "Konstitutionsrettungswurf: SG 23; jede Kreatur in einer Ausströmung von 4,5 Metern, die vom Kraken ausgeht, während er sich unter Wasser befindet. Misserfolg: Das Ziel ist bis zum Ende des nächsten Zugs des Kraken blind und vergiftet. Der Krake nutzt dann seine Bewegungsrate. Erfolg oder Misserfolg: Der Krake kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Sturmblitz",
        "description": "Der Krake setzt Blitzschlag ein.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:kriegerinfanterist",
    "slug": "kriegerinfanterist",
    "source": "srd521",
    "edition": "2024",
    "name": "Kriegerinfanterist",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 9,
    "hitDice": "2W8",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 13,
      "dexterity": 11,
      "constitution": 11,
      "intelligence": 8,
      "wisdom": 11,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 0,
      "constitution": 0,
      "intelligence": -1,
      "wisdom": 0,
      "charisma": -1
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": "Gemeinsprache",
    "gear": "Kettenhemd, Speer",
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Krieger ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Speer",
        "description": "Nah- oder Fernkampfangriffswurf: +3, Reichweite 1,5 m oder Reichweite 6/18 m. Treffer: 4 (1W6+1) Stichschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 3,
          "reach": "1,5 m oder Reichweite 6/18 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W6+1",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:kriegerveteran",
    "slug": "kriegerveteran",
    "source": "srd521",
    "edition": "2024",
    "name": "Kriegerveteran",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 65,
    "hitDice": "10W8+20",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 13,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 11,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 2,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "athletics",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 12,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": "Schienenpanzer, Schwere Armbrust, Zweihandschwert",
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Krieger führt zwei Angriffe mit dem Zweihandschwert oder der schweren Armbrust aus.",
        "attack": null
      },
      {
        "name": "Zweihandschwert",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 10 (2W6+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Schwere Armbrust",
        "description": "Fernkampfangriffswurf: +3, Reichweite 30/120 m. Treffer: 12 (2W10+1) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 3,
          "reach": "30/120 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W10+1",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Parieren",
        "description": "Auslöser: Der Krieger wird von einem Nahkampfangriffswurf getroffen, während er eine Waffe hält. Antwort: Der Krieger fügt seiner RK gegen diesen Angriff 2 hinzu, sodass der Angriff möglicherweise misslingt.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:kultist",
    "slug": "kultist",
    "source": "srd521",
    "edition": "2024",
    "name": "Kultist",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 9,
    "hitDice": "2W8",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 11,
      "dexterity": 12,
      "constitution": 10,
      "intelligence": 10,
      "wisdom": 11,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 1,
      "constitution": 0,
      "intelligence": 0,
      "wisdom": 2,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "religion",
        "bonus": 2
      },
      {
        "skill": "deception",
        "bonus": 2
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": "Gemeinsprache",
    "gear": "Lederrüstung, Sichel",
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Ritualsichel",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 3 (1W4+1) Hiebschaden plus 1 nekrotischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 3,
              "dice": "1W4+1",
              "type": "slashing"
            },
            {
              "average": 1,
              "dice": null,
              "type": "necrotic"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:kultistenfanatiker",
    "slug": "kultistenfanatiker",
    "source": "srd521",
    "edition": "2024",
    "name": "Kultistenfanatiker",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 44,
    "hitDice": "8W8+8",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 11,
      "dexterity": 14,
      "constitution": 12,
      "intelligence": 10,
      "wisdom": 14,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 4,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "religion",
        "bonus": 2
      },
      {
        "skill": "deception",
        "bonus": 3
      },
      {
        "skill": "persuasion",
        "bonus": 3
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 12,
    "languages": "Gemeinsprache",
    "gear": "Heiliges Symbol, Lederrüstung",
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Paktklinge",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 6 (1W8+2) Hiebschaden plus 7 (2W6) nekrotischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "slashing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Der Kultist wirkt einen der folgenden Zauber mit Weisheit als Attribut zum Zauberwirken (Zauberrettungswurf-SG 12, +4 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Licht, Thaumaturgie\n- **Je 2-mal täglich:** Befehl\n- **Je 1-mal täglich:** Person festhalten",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Waffe des Glaubens (2-mal täglich)",
        "description": "Der Kultist wirkt den Zauber Waffe des Glaubens. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:kupferdrachennestling",
    "slug": "kupferdrachennestling",
    "source": "srd521",
    "edition": "2024",
    "name": "Kupferdrachennestling",
    "typeText": "Mittelgroßer Drache (metallisch)",
    "sizes": [
      "medium"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch gut",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "4W8+4",
    "speeds": {
      "walk": 9,
      "fly": 18,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m, Klettern 9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 12,
      "constitution": 13,
      "intelligence": 14,
      "wisdom": 11,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": 2,
      "wisdom": 2,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 3
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Säure",
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Drakonisch",
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 7 (1W10+2) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W10+2",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Bremsender Odem",
        "description": "Konstitutionsrettungswurf: SG 11; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: Das Ziel kann keine Reaktionen ausführen, und seine Bewegungsrate ist halbiert. Außerdem kann es in seinem Zug entweder eine Aktion oder eine Bonusaktion ausführen, aber nicht beides. Dieser Effekt bleibt bis zum Ende seines nächsten Zugs bestehen.",
        "attack": null
      },
      {
        "name": "Säureodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 11; jede Kreatur in einer sechs Meter langen, 1,5 Meter breiten Linie. Misserfolg: 18 (4W8) Säureschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:junger-kupferdrache",
    "slug": "junger-kupferdrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Junger Kupferdrache",
    "typeText": "Großer Drache (metallisch)",
    "sizes": [
      "large"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch gut",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 119,
    "hitDice": "14W10+42",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Klettern 12 m",
    "abilities": {
      "strength": 19,
      "dexterity": 12,
      "constitution": 17,
      "intelligence": 16,
      "wisdom": 13,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 4,
      "constitution": 3,
      "intelligence": 3,
      "wisdom": 4,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "deception",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 7
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Säure",
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m, Dunkelsicht 36 m",
    "passivePerception": 17,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 7,
    "experience": 2900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Bremsender Odem ersetzen.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 15 (2W10+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W10+4",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Bremsender Odem",
        "description": "Konstitutionsrettungswurf: SG 14; jede Kreatur in einem Kegel von neun Metern. Misserfolg: Das Ziel kann keine Reaktionen ausführen, und seine Bewegungsrate ist halbiert. Außerdem kann es in seinem Zug entweder eine Aktion oder eine Bonusaktion ausführen, aber nicht beides. Dieser Effekt bleibt bis zum Ende seines nächsten Zugs bestehen.",
        "attack": null
      },
      {
        "name": "Säureodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 14; jede Kreatur in einer 12 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 40 (9W8) Säureschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ausgewachsener-kupferdrache",
    "slug": "ausgewachsener-kupferdrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Ausgewachsener Kupferdrache",
    "typeText": "Riesiger Drache (metallisch)",
    "sizes": [
      "huge"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch gut",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 184,
    "hitDice": "16W12+80",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Klettern 12 m",
    "abilities": {
      "strength": 23,
      "dexterity": 12,
      "constitution": 21,
      "intelligence": 18,
      "wisdom": 15,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 6,
      "constitution": 5,
      "intelligence": 4,
      "wisdom": 7,
      "charisma": 4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "deception",
        "bonus": 9
      },
      {
        "skill": "perception",
        "bonus": 12
      }
    ],
    "initiative": 11,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Säure",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 22,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 14,
    "experience": 11500,
    "lairExperience": 13000,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von (A) Bremsender Odem oder (B) Zauberwirken ersetzen, um den Zauber Gedankendorn (Version des 4. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +11, Reichweite 3 m. Treffer: 17 (2W10+6) Hiebschaden plus 4 (1W8) Säureschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 11,
          "reach": "3 m",
          "damage": [
            {
              "average": 17,
              "dice": "2W10+6",
              "type": "slashing"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "acid"
            }
          ]
        }
      },
      {
        "name": "Bremsender Odem",
        "description": "Konstitutionsrettungswurf: SG 18; jede Kreatur in einem Kegel von 18 Metern. Misserfolg: Das Ziel kann keine Reaktionen ausführen, und seine Bewegungsrate ist halbiert. Außerdem kann es in seinem Zug entweder eine Aktion oder eine Bonusaktion ausführen, aber nicht beides. Dieser Effekt bleibt bis zum Ende seines nächsten Zugs bestehen.",
        "attack": null
      },
      {
        "name": "Säureodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 18; jede Kreatur in einer 18 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 54 (12W8) Säureschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 17):\n\n- **Beliebig oft:** Einfache Illusion, Gedankendorn (Version des 4. Grades), Gestaltwandel (nur in Tier- oder humanoider Gestalt; durch den Zauber werden keine temporären Trefferpunkte erhalten, und zum Aufrechterhalten des Zaubers sind weder Konzentration noch temporäre Trefferpunkte erforderlich), Magie entdecken\n- **Je 1-mal täglich:** Mächtiges Trugbild, Vollständige Genesung",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Gedankenruck",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Gedankendorn (Version des 4. Grades) zu wirken. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Kichermagie",
        "description": "Charismarettungswurf: SG 17; eine Kreatur im Abstand von bis zu 27 Metern vom Drachen, die er sehen kann. Misserfolg: 24 (7W6) psychischer Schaden. Das Ziel würfelt bis zum Ende seines nächsten Zugs mit 1W6, wann immer es einen Attributs wurf oder Angriffswurf ausführt, und zieht das Ergebnis von der W20-Prüfung ab. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:uralter-kupferdrache",
    "slug": "uralter-kupferdrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Uralter Kupferdrache",
    "typeText": "Gigantischer Drache (metallisch)",
    "sizes": [
      "gargantuan"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch gut",
    "armorClass": 21,
    "armorClassNote": null,
    "hitPoints": 367,
    "hitDice": "21W20+147",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Klettern 12 m",
    "abilities": {
      "strength": 27,
      "dexterity": 12,
      "constitution": 25,
      "intelligence": 20,
      "wisdom": 17,
      "charisma": 22
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 8,
      "constitution": 7,
      "intelligence": 5,
      "wisdom": 10,
      "charisma": 6
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 8
      },
      {
        "skill": "deception",
        "bonus": 13
      },
      {
        "skill": "perception",
        "bonus": 17
      }
    ],
    "initiative": 15,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Säure",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 27,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 21,
    "experience": 33000,
    "lairExperience": 41000,
    "proficiencyBonus": 7,
    "traits": [
      {
        "name": "Legendäre Resistenz (4-mal täglich, im Hort 5-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von (A) Bremsender Odem oder (B) Zauberwirken ersetzen, um den Zauber Gedankendorn (Version des 5. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +15, Reichweite 4,5 m. Treffer: 19 (2W10+8) Hiebschaden plus 9 (2W8) Säureschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 15,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 19,
              "dice": "2W10+8",
              "type": "slashing"
            },
            {
              "average": 9,
              "dice": "2W8",
              "type": "acid"
            }
          ]
        }
      },
      {
        "name": "Bremsender Odem",
        "description": "Konstitutionsrettungswurf: SG 22; jede Kreatur in einem Kegel von 27 Metern. Misserfolg: Das Ziel kann keine Reaktionen ausführen, und seine Bewegungsrate ist halbiert. Außerdem kann es in seinem Zug entweder eine Aktion oder eine Bonusaktion ausführen, aber nicht beides. Dieser Effekt bleibt bis zum Ende seines nächsten Zugs bestehen.",
        "attack": null
      },
      {
        "name": "Säureodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 22; jede Kreatur in einer 27 Meter langen, drei Meter breiten Linie. Misserfolg: 63 (14W8) Säureschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 21):\n\n- **Beliebig oft:** Einfache Illusion, Gedankendorn (Version des 5. Grades), Gestaltwandel (nur in Tier- oder humanoider Gestalt; durch den Zauber werden keine temporären Trefferpunkte erhalten, und zum Aufrechterhalten des Zaubers sind weder Konzentration noch temporäre Trefferpunkte erforderlich), Magie entdecken\n- **Je 1-mal täglich:** Mächtiges Trugbild, Trugbild projizieren, Vollständige Genesung",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Gedankenruck",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Gedankendorn (Version des 5. Grades) zu wirken. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Kichermagie",
        "description": "Charismarettungswurf: SG 21; eine Kreatur im Abstand von bis zu 36 Metern, die der Drache sehen kann. Misserfolg: 31 (9W6) psychischer Schaden. Das Ziel würfelt bis zum Ende seines nächsten Zugs mit 1W8, wann immer es einen Attributswurf oder Angriffswurf ausführt, und zieht das Ergebnis von der W20-Prüfung ab. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:lamia",
    "slug": "lamia",
    "source": "srd521",
    "edition": "2024",
    "name": "Lamia",
    "typeText": "Großer Unhold",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 97,
    "hitDice": "13W10+26",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 16,
      "dexterity": 13,
      "constitution": 15,
      "intelligence": 14,
      "wisdom": 15,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 2,
      "intelligence": 2,
      "wisdom": 2,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "insight",
        "bonus": 4
      },
      {
        "skill": "deception",
        "bonus": 7
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 12,
    "languages": "Abyssisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Lamia führt zwei Klauenangriffe aus. Er kann einen Angriff durch einen Einsatz von Verderbende Berührung ersetzen.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Hiebschaden plus 7 (2W6) psychischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "slashing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "psychic"
            }
          ]
        }
      },
      {
        "name": "Verderbende Berührung",
        "description": "Weisheitsrettungswurf: SG 13; eine Kreatur im Abstand von bis zu 1,5 Metern vom Lamia, die von dem Lamia gesehen werden kann. Misserfolg: 13 (3W8) psychischer Schaden, und das Ziel ist eine Stunde lang verflucht. Bis der Fluch endet, ist das Ziel bezaubert und vergiftet.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Lamia wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 13):\n\n- **Beliebig oft:** Einfache Illusion, Selbstverkleidung (kann als mittelgroßer oder großer Zweibeiner erscheinen)\n- **Je 1-mal täglich:** Ausspähung, Geas, Mächtiges Trugbild",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Sprung",
        "description": "Der Lamia springt bis zu neun Meter weit und verbraucht dabei nur drei Meter Bewegung.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:landhai",
    "slug": "landhai",
    "source": "srd521",
    "edition": "2024",
    "name": "Landhai",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 94,
    "hitDice": "9W10+45",
    "speeds": {
      "walk": 12,
      "burrow": 12
    },
    "hover": false,
    "speedText": "12 m, Graben 12 m",
    "abilities": {
      "strength": 19,
      "dexterity": 11,
      "constitution": 21,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 0,
      "constitution": 5,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m, Erschütterungssinn 36 m",
    "passivePerception": 16,
    "languages": null,
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Landhai führt zwei Bissangriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 17 (2W12+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 17,
              "dice": "2W12+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Tödlicher Sprung",
        "description": "Der Landhai verbraucht 1,5 Meter Bewegung, um in einen Bereich im Abstand von bis zu 4,5 Metern von sich zu springen, in welchem sich mindestens eine Kreatur von höchstens großer Größe befindet. Geschicklichkeitsrettungswurf: SG 15; jede Kreatur im Zielbereich des Landhais. Misserfolg: 19 (3W12) Wuchtschaden, und das Ziel wird umgestoßen und hat den Zustand Liegend. Erfolg: Halber Schaden, und das Ziel wird 1,5 Meter weit in gerader Linie vom Landhai weggestoßen.",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Sprung",
        "description": "Der Landhai springt bis zu neun Meter weit und verbraucht dabei nur drei Meter Bewegung.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:lehmgolem",
    "slug": "lehmgolem",
    "source": "srd521",
    "edition": "2024",
    "name": "Lehmgolem",
    "typeText": "Großes Konstrukt",
    "sizes": [
      "large"
    ],
    "type": "construct",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 123,
    "hitDice": "13W10+52",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 20,
      "dexterity": 9,
      "constitution": 18,
      "intelligence": 3,
      "wisdom": 8,
      "charisma": 1
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": -1,
      "constitution": 4,
      "intelligence": -4,
      "wisdom": -1,
      "charisma": -5
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Hieb, Stich, Wucht",
    "immunities": "Gift, Psychisch, Säure",
    "conditionImmunities": "Bezaubert, Erschöpft, Gelähmt, Verängstigt, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 9,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": null,
    "challengeRating": 9,
    "experience": 5000,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Berserker",
        "description": "Wann immer der Golem seinen Zug blutig beginnt, würfle mit 1W6. Bei einer 6 gerät der Golem in Kampfrausch. Im Kampfrausch greift der Golem die Kreatur an, die ihm am nächsten ist und die er sehen kann. Wenn sich keine Kreatur in Angriffsreichweite befindet, greift der Golem einen Gegenstand an. Der Kampfrausch hält an, bis der Golem zerstört wird oder nicht mehr blutig ist.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Golem ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Säureabsorption",
        "description": "Der Golem erleidet keinen Schaden durch Säure, sondern erhält Trefferpunkte in Höhe des Säureschadens zurück.",
        "attack": null
      },
      {
        "name": "Unveränderliche Gestalt",
        "description": "Der Golem kann keine andere Gestalt annehmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Golem führt zwei Hiebangriffe aus. Wenn er in diesem Zug Hast verwendet hat, führt er drei Hiebangriffe aus.",
        "attack": null
      },
      {
        "name": "Hieb",
        "description": "Nahkampfangriffswurf: +9, Reichweite 4,5 m. Treffer: 10 (1W10+5) Wuchtschaden plus 6 (1W12) Säureschaden, und das Trefferpunktemaximum des Ziels wird um eine Anzahl in Höhe des erlittenen Säureschadens verringert.",
        "attack": {
          "kind": "melee",
          "attackBonus": 9,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "1W10+5",
              "type": "bludgeoning"
            },
            {
              "average": 6,
              "dice": "1W12",
              "type": "acid"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Hast (Aufladung 5–6)",
        "description": "Der Golem führt die Spurt- und die Rückzugaktion aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:lemure",
    "slug": "lemure",
    "source": "srd521",
    "edition": "2024",
    "name": "Lemure",
    "typeText": "Mittelgroßer Unhold (Teufel)",
    "sizes": [
      "medium"
    ],
    "type": "fiend",
    "tags": [
      "Teufel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 9,
    "armorClassNote": null,
    "hitPoints": 9,
    "hitDice": "2W8",
    "speeds": {
      "walk": 6
    },
    "hover": false,
    "speedText": "6 m",
    "abilities": {
      "strength": 10,
      "dexterity": 5,
      "constitution": 11,
      "intelligence": 1,
      "wisdom": 11,
      "charisma": 3
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": -3,
      "constitution": 0,
      "intelligence": -5,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [],
    "initiative": -3,
    "vulnerabilities": null,
    "resistances": "Kälte",
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Bezaubert, Verängstigt, Vergiftet",
    "senses": "Dunkelsicht 36 m (wird nicht durch magische Dunkelheit beeinträchtigt)",
    "passivePerception": 10,
    "languages": "Versteht Infernalisch, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Höllische Genesung",
        "description": "Wenn der Lemure in den Neun Höllen stirbt, ersteht er nach 1W10 Tagen mit allen Trefferpunkten wieder auf, sofern er nicht von einer Kreatur unter den Effekten des Zaubers Segnen getötet wurde oder seine Überreste mit Weihwasser besprenkelt wurden.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Böser Schleim",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 2 (1W4) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 2,
              "dice": "1W4",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:lich",
    "slug": "lich",
    "source": "srd521",
    "edition": "2024",
    "name": "Lich",
    "typeText": "Mittelgroßer Untoter (Magier)",
    "sizes": [
      "medium"
    ],
    "type": "undead",
    "tags": [
      "Magier"
    ],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 20,
    "armorClassNote": null,
    "hitPoints": 315,
    "hitDice": "42W8+126",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 11,
      "dexterity": 16,
      "constitution": 16,
      "intelligence": 21,
      "wisdom": 14,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 10,
      "constitution": 10,
      "intelligence": 12,
      "wisdom": 9,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "arcana",
        "bonus": 19
      },
      {
        "skill": "history",
        "bonus": 12
      },
      {
        "skill": "insight",
        "bonus": 9
      },
      {
        "skill": "perception",
        "bonus": 9
      }
    ],
    "initiative": 17,
    "vulnerabilities": null,
    "resistances": "Blitz, Kälte",
    "immunities": "Gift, Nekrotisch",
    "conditionImmunities": "Bezaubert, Erschöpft, Gelähmt, Verängstigt, Vergiftet",
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 19,
    "languages": "Alle",
    "gear": "Materialkomponentenbeutel",
    "challengeRating": 21,
    "experience": 33000,
    "lairExperience": 41000,
    "proficiencyBonus": 7,
    "traits": [
      {
        "name": "Legendäre Resistenz (4-mal täglich, im Hort 5-mal täglich)",
        "description": "Wenn der Lich bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      },
      {
        "name": "Seelengefäß",
        "description": "Wenn der Lich zerstört wird, ersteht er nach 1W10 Tagen mit allen Trefferpunkten wieder auf, sofern er ein Seelengefäß hat. Der neue Körper erscheint in einem freien Bereich im Hort des Lichs.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Lich führt drei Angriffe mit Lähmende Berührung oder Mystische Explosion in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Lähmende Berührung",
        "description": "Nahkampfangriffswurf: +12, Reichweite 1,5 m. Treffer: 15 (3W6+5) Kälteschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Lichs gelähmt.",
        "attack": {
          "kind": "melee",
          "attackBonus": 12,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 15,
              "dice": "3W6+5",
              "type": "cold"
            }
          ]
        }
      },
      {
        "name": "Mystische Explosion",
        "description": "Nah- oder Fernkampfangriffswurf: +12, Reichweite 1,5 m oder Reichweite 36 m. Treffer: 31 (4W12+5) Energieschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 12,
          "reach": "1,5 m oder Reichweite 36 m",
          "damage": [
            {
              "average": 31,
              "dice": "4W12+5",
              "type": "force"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Der Lich wirkt einen der folgenden Zauber mit Intelligenz als Attribut zum Zauberwirken (Zauberrettungswurf-SG 20):\n\n- **Beliebig oft:** Blitz (Version des 5. Grades), Feuerball (Version des 5. Grades), Gedanken wahrnehmen, Magie bannen, Magie entdecken, Magierhand, Taschenspielerei, Unsichtbarkeit\n- **Je 2-mal täglich:** Dimensionstür, Ebenenwechsel, Tote beleben\n- **Je 1-mal täglich:** Ausspähung, Finger des Todes, Kettenblitz, Wort der Macht: Tod",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Schutzmagie",
        "description": "Der Lich wirkt den Zauber Gegenzauber oder Schild als Antwort auf den Auslöser des Zaubers. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Lich eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Lich wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Furchteinflößender Blick",
        "description": "Der Lich wirkt den Zauber Furcht. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion. Der Lich kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Lebensunterbrechung",
        "description": "Konstitutionsrettungswurf: SG 20; jede Kreatur, die kein Untoter ist und die sich in einer Ausströmung von sechs Metern befindet, die vom Lich ausgeht. Misserfolg: 31 (9W6) nekrotischer Schaden. Erfolg: Halber Schaden. Erfolg oder Misserfolg: Der Lich kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Tödliches Teleportieren",
        "description": "Der Lich teleportiert sich bis zu 18 Meter weit in einen freien Bereich, den er sehen kann, und jede Kreatur im Abstand von bis zu drei Metern vom Bereich, den er verlassen hat, erleidet 11 (2W10) nekrotischen Schaden.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:luftelementar",
    "slug": "luftelementar",
    "source": "srd521",
    "edition": "2024",
    "name": "Luftelementar",
    "typeText": "Großer Elementar",
    "sizes": [
      "large"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 90,
    "hitDice": "12W10+24",
    "speeds": {
      "walk": 3,
      "fly": 27
    },
    "hover": true,
    "speedText": "3 m, Fliegen 27 m (Schweben)",
    "abilities": {
      "strength": 14,
      "dexterity": 20,
      "constitution": 14,
      "intelligence": 6,
      "wisdom": 10,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 5,
      "constitution": 2,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": "Blitz, Hieb, Stich, Wucht",
    "immunities": "Gift, Schall",
    "conditionImmunities": "Bewusstlos, Erschöpft, Festgesetzt, Gelähmt, Gepackt, Liegend, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Urtümlich (Aural)",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Luftgestalt",
        "description": "Der Elementar kann in den Bereich einer anderen Kreatur eindringen und dort stoppen. Er kann sich durch enge Bereiche von nur 2,5 Zentimetern Durchmesser bewegen, ohne zusätzliche Bewegung aufzuwenden.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Elementar führt zwei Donnernder-Hieb-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Donnernder Hieb",
        "description": "Nahkampfangriffswurf: +8, Reichweite 3 m. Treffer: 14 (2W8+5) Schallschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "3 m",
          "damage": [
            {
              "average": 14,
              "dice": "2W8+5",
              "type": "thunder"
            }
          ]
        }
      },
      {
        "name": "Wirbelwind (Aufladung 4–6)",
        "description": "Stärkerettungswurf: SG 13; eine Kreatur von höchstens mittelgroßer Größe im Bereich des Elementars. Misserfolg: 24 (4W10+2) Schallschaden, und das Ziel wird bis zu sechs Meter weit in gerader Linie vom Elementar weg- und umgestoßen und hat den Zustand Liegend. Erfolg: Nur halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:magier",
    "slug": "magier",
    "source": "srd521",
    "edition": "2024",
    "name": "Magier",
    "typeText": "Kleiner oder mittelgroßer Humanoide (Magier)",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [
      "Magier"
    ],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 81,
    "hitDice": "18W8",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 9,
      "dexterity": 14,
      "constitution": 11,
      "intelligence": 17,
      "wisdom": 12,
      "charisma": 11
    },
    "savingThrows": {
      "strength": -1,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": 6,
      "wisdom": 4,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "arcana",
        "bonus": 6
      },
      {
        "skill": "history",
        "bonus": 6
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 14,
    "languages": "Gemeinsprache und drei weitere Sprachen",
    "gear": "Zauberstab",
    "challengeRating": 6,
    "experience": 2300,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Erzmagier führt drei Arkane-Explosion-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Arkane Explosion",
        "description": "Nah- oder Fernkampfangriffswurf: +6, Reichweite 1,5 m oder Reichweite 36 m. Treffer: 16 (3W8+3) Energieschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 6,
          "reach": "1,5 m oder Reichweite 36 m",
          "damage": [
            {
              "average": 16,
              "dice": "3W8+3",
              "type": "force"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Der Magier wirkt einen der folgenden Zauber mit Intelligenz als Attribut zum Zauberwirken (Zauberrettungswurf-SG 14):\n\n- **Beliebig oft:** Licht, Magie entdecken, Magierhand, Magierrüstung (in RK enthalten), Taschenspielerei\n- **Je 2-mal täglich:** Feuerball (Version des 4. Grades), Unsichtbarkeit\n- **Je 1-mal täglich:** Fliegen, Kältekegel",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Nebelschritt (3-mal täglich)",
        "description": "Der Magier wirkt den Zauber Nebelschritt. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "reactions": [
      {
        "name": "Schutzmagie (3-mal täglich)",
        "description": "Der Magier wirkt einen der Zauber Gegenzauber oder Schild als Antwort auf den Auslöser des Zaubers. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:erzmagier",
    "slug": "erzmagier",
    "source": "srd521",
    "edition": "2024",
    "name": "Erzmagier",
    "typeText": "Kleiner oder mittelgroßer Humanoide (Magier)",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [
      "Magier"
    ],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 170,
    "hitDice": "31W8+31",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 10,
      "dexterity": 14,
      "constitution": 12,
      "intelligence": 20,
      "wisdom": 15,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": 9,
      "wisdom": 6,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "arcana",
        "bonus": 13
      },
      {
        "skill": "history",
        "bonus": 9
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 7,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Psychisch",
    "conditionImmunities": "Bezaubert (mit Gedankenleere)",
    "senses": null,
    "passivePerception": 16,
    "languages": "Gemeinsprache und fünf weitere Sprachen",
    "gear": "Zauberstab",
    "challengeRating": 12,
    "experience": 8000,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Magieresistenz",
        "description": "Der Erzmagier ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Erzmagier führt vier Arkane-Explosion-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Arkane Explosion",
        "description": "Nah- oder Fernkampfangriffswurf: +9, Reichweite 1,5 m oder Reichweite 45 m. Treffer: 27 (4W10+5) Energieschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 9,
          "reach": "1,5 m oder Reichweite 45 m",
          "damage": [
            {
              "average": 27,
              "dice": "4W10+5",
              "type": "force"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Der Erzmagier wirkt einen der folgenden Zauber mit Intelligenz als Attribut zum Zauberwirken (Zauberrettungswurf-SG 17):\n\n- **Beliebig oft:** Gedanken wahrnehmen, Licht, Magie entdecken, Magierhand, Magierrüstung (in RK enthalten), Selbstverkleidung, Taschenspielerei, Unsichtbarkeit\n- **Je 2-mal täglich:** Blitz (Version des 7. Grades), Fliegen\n- **Je 1-mal täglich:** Ausspähung, Gedankenleere (wird vor dem Kampf gewirkt), Kältekegel (Version des 9. Grades), Teleportieren",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Nebelschritt (3-mal täglich)",
        "description": "Der Magier wirkt den Zauber Nebelschritt. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "reactions": [
      {
        "name": "Schutzmagie (3-mal täglich)",
        "description": "Der Erzmagier wirkt einen der Zauber Gegenzauber oder Schild als Antwort auf den Auslöser des Zaubers. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:magmin",
    "slug": "magmin",
    "source": "srd521",
    "edition": "2024",
    "name": "Magmin",
    "typeText": "Kleiner Elementar",
    "sizes": [
      "small"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch neutral",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 13,
    "hitDice": "3W6+3",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 7,
      "dexterity": 15,
      "constitution": 12,
      "intelligence": 8,
      "wisdom": 11,
      "charisma": 10
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -1,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Urtümlich (Ignal)",
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Todesexplosion",
        "description": "Der Magmin explodiert, wenn er stirbt. Geschicklichkeitsrettungswurf: SG 11; jede Kreatur in einer Ausströmung von drei Metern, die vom Magmin ausgeht. Misserfolg: 7 (2W6) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Berührung",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 7 (2W4+2) Feuerschaden. Wenn das Ziel eine Kreatur oder ein brennbarer Gegenstand ist, der nicht getragen oder gehalten wird, fängt es Feuer.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "2W4+2",
              "type": "fire"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Entflammte Beleuchtung",
        "description": "Der Magmin lässt sich selbst in Flammen aufgehen, oder er löscht seine Flammen. Brennend spendet der Magmin in einem Radius von drei Metern helles Licht und in einem Radius von weiteren drei Metern dämmriges Licht.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:mantikor",
    "slug": "mantikor",
    "source": "srd521",
    "edition": "2024",
    "name": "Mantikor",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 68,
    "hitDice": "8W10+24",
    "speeds": {
      "walk": 9,
      "fly": 15
    },
    "hover": false,
    "speedText": "9 m, Fliegen 15 m",
    "abilities": {
      "strength": 17,
      "dexterity": 16,
      "constitution": 17,
      "intelligence": 7,
      "wisdom": 12,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 3,
      "constitution": 3,
      "intelligence": -2,
      "wisdom": 1,
      "charisma": -1
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 11,
    "languages": "Gemeinsprache",
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Mantikor führt drei Angriffe mit Zerfetzen oder Schwanzstacheln in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Schwanzstacheln",
        "description": "Fernkampfangriffswurf: +5, Reichweite 30/60 m. Treffer: 7 (1W8+3) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 5,
          "reach": "30/60 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:mantler",
    "slug": "mantler",
    "source": "srd521",
    "edition": "2024",
    "name": "Mantler",
    "typeText": "Große Aberration",
    "sizes": [
      "large"
    ],
    "type": "aberration",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch neutral",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 91,
    "hitDice": "14W10+14",
    "speeds": {
      "walk": 3,
      "fly": 12
    },
    "hover": false,
    "speedText": "3 m, Fliegen 12 m",
    "abilities": {
      "strength": 17,
      "dexterity": 15,
      "constitution": 12,
      "intelligence": 13,
      "wisdom": 14,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": 1,
      "wisdom": 2,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      }
    ],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": "Verängstigt",
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 12,
    "languages": "Gemeinsprache der Unterreiche, Tiefensprache",
    "gear": null,
    "challengeRating": 8,
    "experience": 3900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Lichtempfindlich",
        "description": "Der Mantler ist in hellem Licht bei Angriffswürfen im Nachteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Mantler führt einen Anheften-Angriff und zwei Schwanzangriffe aus.",
        "attack": null
      },
      {
        "name": "Anheften",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 13 (3W6+3) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, heftet der Mantler sich an es an. Wenn der Mantler angeheftet ist, ist das Ziel blind, und der Mantler kann keine Anheften-Angriffe gegen andere Ziele ausführen. Außerdem halbiert der Mantler jeden Schaden, den er erleidet (abgerundet), und das Ziel erleidet die gleiche Menge an Schaden.\n\nDer Mantler kann sich lösen, indem er 1,5 Meter Bewegung verbraucht. Das Ziel oder eine Kreatur im Abstand von bis zu 1,5 Metern von ihm kann eine Aktion ausführen und versuchen, den Mantler zu lösen. Dies gelingt mit einem erfolgreichen SG-14-Stärkewurf (Athletik).",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 13,
              "dice": "3W6+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Schwanz",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 8 (1W10+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W10+3",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Rast)",
        "description": "Der Mantler wirkt den Zauber Spiegelbilder mit Weisheit als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen. Der Zauber endet vorzeitig, wenn der Mantler seinen Zug in hellem Licht beginnt oder beendet.",
        "attack": null
      },
      {
        "name": "Stöhnen",
        "description": "Weisheitsrettungswurf: SG 13; jede Kreatur in einer Ausströmung von 18 Metern, die vom Mantler ausgeht. Misserfolg: Das Ziel ist bis zum Ende des nächsten Zugs des Mantlers verängstigt. Erfolg: Das Ziel ist 24 Stunden lang gegen das Stöhnen dieses Mantlers immun.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:marilith",
    "slug": "marilith",
    "source": "srd521",
    "edition": "2024",
    "name": "Marilith",
    "typeText": "Großer Unhold (Dämon)",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [
      "Dämon"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 220,
    "hitDice": "21W10+105",
    "speeds": {
      "walk": 12,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Klettern 12 m",
    "abilities": {
      "strength": 18,
      "dexterity": 20,
      "constitution": 20,
      "intelligence": 18,
      "wisdom": 16,
      "charisma": 20
    },
    "savingThrows": {
      "strength": 9,
      "dexterity": 5,
      "constitution": 10,
      "intelligence": 4,
      "wisdom": 8,
      "charisma": 10
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 8
      }
    ],
    "initiative": 10,
    "vulnerabilities": null,
    "resistances": "Blitz, Feuer, Kälte",
    "immunities": "Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 18,
    "languages": "Abyssisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 16,
    "experience": 15000,
    "lairExperience": null,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Dämonische Genesung",
        "description": "Wenn der Marilith außerhalb des Abyss stirbt, löst sein Körper sich zu einer widerlichen Flüssigkeit auf. Der Marilith erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo im Abyss aufersteht.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Marilith ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Reaktiv",
        "description": "Der Marilith kann im Kampf in jedem Zug eine Reaktion ausführen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Marilith führt sechs Paktklinge-Angriffe aus und setzt Umschlingen ein.",
        "attack": null
      },
      {
        "name": "Paktklinge",
        "description": "Nahkampfangriffswurf: +10, Reichweite 1,5 m. Treffer: 10 (1W10+5) Hiebschaden plus 7 (2W6) nekrotischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "1W10+5",
              "type": "slashing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Umschlingen",
        "description": "Stärkerettungswurf: SG 17; eine Kreatur von höchstens mittelgroßer Größe im Abstand von bis zu 1,5 Metern vom Marilithen, die er sehen kann. Misserfolg: 15 (2W10+4) Wuchtschaden. Das Ziel wird gepackt (Flucht-SG 14). Solange es gepackt bleibt, ist es außerdem festgesetzt.",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Teleportieren (Aufladung 5–6)",
        "description": "Der Marilith teleportiert sich bis zu 36 Meter weit in einen freien Bereich, den er sehen kann.",
        "attack": null
      }
    ],
    "reactions": [
      {
        "name": "Parieren",
        "description": "Auslöser: Der Marilith wird von einem Nahkampfangriffswurf getroffen, während er eine Waffe hält. Antwort: Der Marilith fügt seiner RK gegen diesen Angriff 5 hinzu, sodass der Angriff möglicherweise misslingt.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:medusa",
    "slug": "medusa",
    "source": "srd521",
    "edition": "2024",
    "name": "Medusa",
    "typeText": "Mittelgroße Monstrosität",
    "sizes": [
      "medium"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 127,
    "hitDice": "17W8+51",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 10,
      "dexterity": 17,
      "constitution": 16,
      "intelligence": 12,
      "wisdom": 13,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 3,
      "constitution": 3,
      "intelligence": 1,
      "wisdom": 4,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "deception",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 6,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 45 m",
    "passivePerception": 14,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": null,
    "challengeRating": 6,
    "experience": 2300,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Medusa führt entweder zwei Klauenangriffe und einen Schlangenhaar-Angriff oder aber drei Giftstrahl-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 10 (2W6+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Schlangenhaar",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 5 (1W4+3) Stichschaden plus 14 (4W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "piercing"
            },
            {
              "average": 14,
              "dice": "4W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Giftstrahl",
        "description": "Fernkampfangriffswurf: +5, Reichweite 45 m. Treffer: 11 (2W8+2) Giftschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 5,
          "reach": "45 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W8+2",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Versteinernder Blick (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 13; jede Kreatur in einem Kegel von neun Metern. Wenn die Medusa im Kegel ihre Reflexion sieht, muss sie selbst den Rettungswurf ausführen. Erster Misserfolg: Das Ziel ist festgesetzt und wiederholt den Rettungswurf am Ende seines nächsten Zugs, sofern es auch dann noch festgesetzt ist. Bei einem Erfolg endet der Effekt bei ihm. Zweiter Misserfolg: Das Ziel ist nicht mehr festgesetzt, sondern versteinert.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:meervolk-scharmuetzler",
    "slug": "meervolk-scharmuetzler",
    "source": "srd521",
    "edition": "2024",
    "name": "Meervolk-Scharmützler",
    "typeText": "Mittelgroßer Elementar",
    "sizes": [
      "medium"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W8+2",
    "speeds": {
      "walk": 3,
      "swim": 12
    },
    "hover": false,
    "speedText": "3 m, Schwimmen 12 m",
    "abilities": {
      "strength": 10,
      "dexterity": 13,
      "constitution": 12,
      "intelligence": 11,
      "wisdom": 14,
      "charisma": 12
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 2,
      "charisma": 1
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 12,
    "languages": "Gemeinsprache, Urtümlich (Aqual)",
    "gear": null,
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Meervolk-Humanoide kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Ozeanischer Speer",
        "description": "Nah- oder Fernkampfangriffswurf: +2, Reichweite 1,5 m oder Reichweite 6/18 m. Treffer: 3 (1W6) Stichschaden plus 2 (1W4) Kälteschaden. Ist das Ziel eine Kreatur, so ist seine Bewegungsrate bis zum Ende seines nächsten Zugs um drei Meter verringert. Treffer oder Fehlschlag: Unmittelbar nach einem Fernkampfangriff kehrt der Speer auf magische Art in die Hand des Meervolk-Humanoiden zurück.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 2,
          "reach": "1,5 m oder Reichweite 6/18 m",
          "damage": [
            {
              "average": 3,
              "dice": "1W6",
              "type": "piercing"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "cold"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:dampf-mephit",
    "slug": "dampf-mephit",
    "source": "srd521",
    "edition": "2024",
    "name": "Dampf-Mephit",
    "typeText": "Kleiner Elementar",
    "sizes": [
      "small"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 10,
    "armorClassNote": null,
    "hitPoints": 17,
    "hitDice": "5W6",
    "speeds": {
      "walk": 9,
      "fly": 9
    },
    "hover": false,
    "speedText": "9 m, Fliegen 9 m",
    "abilities": {
      "strength": 5,
      "dexterity": 11,
      "constitution": 10,
      "intelligence": 11,
      "wisdom": 10,
      "charisma": 12
    },
    "savingThrows": {
      "strength": -3,
      "dexterity": 0,
      "constitution": 0,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 2
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Erschöpft, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Urtümlich (Aqual, Ignal)",
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Todesexplosion",
        "description": "Der Mephit explodiert, wenn er stirbt. Geschicklichkeitsrettungswurf: SG 10; jede Kreatur in einer Ausströmung von 1,5 Metern, die vom Mephiten ausgeht. Misserfolg: 5 (2W4) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Verschwommene Gestalt",
        "description": "Angriffswürfe gegen den Mephiten sind im Nachteil, sofern der Mephit nicht kampfunfähig ist.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 2 (1W4) Hiebschaden plus 2 (1W4) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 2,
              "dice": "1W4",
              "type": "slashing"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Dampfodem (Aufladung 6)",
        "description": "Konstitutionsrettungswurf: SG 10; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: 5 (2W4) Feuerschaden, und die Bewegungsrate des Ziels ist bis zum Ende des nächsten Zugs des Mephiten um drei Meter verringert. Erfolg: Nur halber Schaden. Erfolg oder Misserfolg: Unter Wasser zu sein gewährt keine Resistenz gegen diesen Feuerschaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:eis-mephit",
    "slug": "eis-mephit",
    "source": "srd521",
    "edition": "2024",
    "name": "Eis-Mephit",
    "typeText": "Kleiner Elementar",
    "sizes": [
      "small"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 21,
    "hitDice": "6W6",
    "speeds": {
      "walk": 9,
      "fly": 9
    },
    "hover": false,
    "speedText": "9 m, Fliegen 9 m",
    "abilities": {
      "strength": 7,
      "dexterity": 13,
      "constitution": 10,
      "intelligence": 9,
      "wisdom": 11,
      "charisma": 12
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 1,
      "constitution": 0,
      "intelligence": -1,
      "wisdom": 0,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 3
      },
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 1,
    "vulnerabilities": "Feuer",
    "resistances": null,
    "immunities": "Gift, Kälte",
    "conditionImmunities": "Erschöpft, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 12,
    "languages": "Urtümlich (Aqual, Aural)",
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Todesexplosion",
        "description": "Der Mephit explodiert, wenn er stirbt. Konstitutionsrettungswurf: SG 10; jede Kreatur in einer Ausströmung von 1,5 Metern, die vom Mephiten ausgeht. Misserfolg: 5 (2W4) Kälteschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 3 (1W4+1) Hiebschaden plus 2 (1W4) Kälteschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 3,
              "dice": "1W4+1",
              "type": "slashing"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "cold"
            }
          ]
        }
      },
      {
        "name": "Frostodem (Aufladung 6)",
        "description": "Konstitutionsrettungswurf: SG 10; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: 7 (3W4) Kälteschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Nebelwolke (1-mal täglich)",
        "description": "Der Mephit wirkt den Zauber Nebelwolke mit Charisma als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:magma-mephit",
    "slug": "magma-mephit",
    "source": "srd521",
    "edition": "2024",
    "name": "Magma-Mephit",
    "typeText": "Kleiner Elementar",
    "sizes": [
      "small"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 18,
    "hitDice": "4W6+4",
    "speeds": {
      "walk": 9,
      "fly": 9
    },
    "hover": false,
    "speedText": "9 m, Fliegen 9 m",
    "abilities": {
      "strength": 8,
      "dexterity": 12,
      "constitution": 12,
      "intelligence": 7,
      "wisdom": 10,
      "charisma": 10
    },
    "savingThrows": {
      "strength": -1,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 3
      }
    ],
    "initiative": 1,
    "vulnerabilities": "Kälte",
    "resistances": null,
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Erschöpft, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Urtümlich (Ignal, Terral)",
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Todesexplosion",
        "description": "Der Mephit explodiert, wenn er stirbt. Geschicklichkeitsrettungswurf: SG 11; jede Kreatur in einer Ausströmung von 1,5 Metern, die vom Mephiten ausgeht. Misserfolg: 7 (2W6) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 3 (1W4+1) Hiebschaden plus 3 (1W6) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 3,
              "dice": "1W4+1",
              "type": "slashing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 6)",
        "description": "Geschicklichkeitsrettungswurf: SG 11; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: 7 (2W6) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:staub-mephit",
    "slug": "staub-mephit",
    "source": "srd521",
    "edition": "2024",
    "name": "Staub-Mephit",
    "typeText": "Kleiner Elementar",
    "sizes": [
      "small"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 17,
    "hitDice": "5W6",
    "speeds": {
      "walk": 9,
      "fly": 9
    },
    "hover": false,
    "speedText": "9 m, Fliegen 9 m",
    "abilities": {
      "strength": 5,
      "dexterity": 14,
      "constitution": 10,
      "intelligence": 9,
      "wisdom": 11,
      "charisma": 10
    },
    "savingThrows": {
      "strength": -3,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -1,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 2,
    "vulnerabilities": "Feuer",
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Erschöpft, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 12,
    "languages": "Urtümlich (Aural, Terral)",
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Todesexplosion",
        "description": "Der Mephit explodiert, wenn er stirbt. Geschicklichkeitsrettungswurf: SG 10; jede Kreatur in einer Ausströmung von 1,5 Metern, die vom Mephiten ausgeht. Misserfolg: 5 (2W4) Wuchtschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 4 (1W4+2) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Blendender Odem (Aufladung 6)",
        "description": "Geschicklichkeitsrettungswurf: SG 10; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: Das Ziel ist bis zum Ende des nächsten Zugs des Mephiten blind.",
        "attack": null
      },
      {
        "name": "Schlaf (1-mal täglich)",
        "description": "Der Mephit wirkt den Zauber Schlaf mit Charisma als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen (Zauberrettungswurf-SG 10).",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:messingdrachennestling",
    "slug": "messingdrachennestling",
    "source": "srd521",
    "edition": "2024",
    "name": "Messingdrachennestling",
    "typeText": "Mittelgroßer Drache (metallisch)",
    "sizes": [
      "medium"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch gut",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "4W8+4",
    "speeds": {
      "walk": 9,
      "fly": 18,
      "burrow": 4.5
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m, Graben 4,5 m",
    "abilities": {
      "strength": 15,
      "dexterity": 10,
      "constitution": 13,
      "intelligence": 10,
      "wisdom": 11,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 2,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 2
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Drakonisch",
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 7 (1W10+2) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W10+2",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 11; jede Kreatur in einer sechs Meter langen, 1,5 Meter breiten Linie. Misserfolg: 14 (4W6) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Schlafodem",
        "description": "Konstitutionsrettungswurf: SG 11; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: Das Ziel ist bis zum Ende seines nächsten Zugs kampfunfähig. Dann wiederholt es den Rettungswurf. Zweiter Misserfolg: Das Ziel ist eine Minute lang bewusstlos. Dieser Effekt endet beim Ziel, wenn es Schaden erleidet oder eine Kreatur im Abstand von bis zu 1,5 Metern von ihm eine Aktion ausführt, um es zu wecken.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:junger-messingdrache",
    "slug": "junger-messingdrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Junger Messingdrache",
    "typeText": "Großer Drache (metallisch)",
    "sizes": [
      "large"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch gut",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 110,
    "hitDice": "13W10+39",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "burrow": 6
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Graben 6 m",
    "abilities": {
      "strength": 19,
      "dexterity": 10,
      "constitution": 17,
      "intelligence": 12,
      "wisdom": 11,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 3,
      "constitution": 3,
      "intelligence": 1,
      "wisdom": 3,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 3
      },
      {
        "skill": "persuasion",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m, Dunkelsicht 36 m",
    "passivePerception": 16,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 6,
    "experience": 2300,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann zwei Angriffe durch einen Einsatz von Schlafodem ersetzen.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 15 (2W10+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W10+4",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 14; jede Kreatur in einer 12 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 38 (11W6) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Schlafodem",
        "description": "Konstitutionsrettungswurf: SG 14; jede Kreatur in einem Kegel von neun Metern. Misserfolg: Das Ziel ist bis zum Ende seines nächsten Zugs kampfunfähig. Dann wiederholt es den Rettungswurf. Zweiter Misserfolg: Das Ziel ist eine Minute lang bewusstlos. Dieser Effekt endet beim Ziel, wenn es Schaden erleidet oder eine Kreatur im Abstand von bis zu 1,5 Metern von ihm eine Aktion ausführt, um es zu wecken.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ausgewachsener-messingdrache",
    "slug": "ausgewachsener-messingdrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Ausgewachsener Messingdrache",
    "typeText": "Riesiger Drache (metallisch)",
    "sizes": [
      "huge"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch gut",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 172,
    "hitDice": "15W12+75",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "burrow": 9
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Graben 9 m",
    "abilities": {
      "strength": 23,
      "dexterity": 10,
      "constitution": 21,
      "intelligence": 14,
      "wisdom": 13,
      "charisma": 17
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 5,
      "constitution": 5,
      "intelligence": 2,
      "wisdom": 6,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "history",
        "bonus": 7
      },
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "persuasion",
        "bonus": 8
      },
      {
        "skill": "perception",
        "bonus": 11
      }
    ],
    "initiative": 10,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 21,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 13,
    "experience": 10000,
    "lairExperience": 11500,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von (A) Schlafodem oder (B) Zauberwirken ersetzen, um den Zauber Sengender Strahl zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +11, Reichweite 3 m. Treffer: 17 (2W10+6) Hiebschaden plus 4 (1W8) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 11,
          "reach": "3 m",
          "damage": [
            {
              "average": 17,
              "dice": "2W10+6",
              "type": "slashing"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 18; jede Kreatur in einer 18 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 45 (10W8) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Schlafodem",
        "description": "Konstitutionsrettungswurf: SG 18; jede Kreatur in einem Kegel von 18 Metern. Misserfolg: Das Ziel ist bis zum Ende seines nächsten Zugs kampfunfähig. Dann wiederholt es den Rettungswurf. Zweiter Misserfolg: Das Ziel ist zehn Minuten lang bewusstlos. Dieser Effekt endet beim Ziel, wenn es Schaden erleidet oder eine Kreatur im Abstand von bis zu 1,5 Metern von ihm eine Aktion ausführt, um es zu wecken.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 16):\n\n- **Beliebig oft:** Einfache Illusion, Gestaltwandel (nur in Tier- oder humanoider Gestalt; durch den Zauber werden keine temporären Trefferpunkte erhalten, und zum Aufrechterhalten des Zaubers sind weder Konzentration noch temporäre Trefferpunkte erforderlich), Magie entdecken, Mit Tieren sprechen, Sengender Strahl\n- **Je 1-mal täglich:** Gedanken wahrnehmen, Wetterkontrolle",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Loderndes Licht",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Sengender Strahl zu wirken.",
        "attack": null
      },
      {
        "name": "Sengende Sande",
        "description": "Geschicklichkeitsrettungswurf: SG 16; eine Kreatur im Abstand von bis zu 36 Metern vom Drachen, die er sehen kann. Misserfolg: 27 (6W8) Feuerschaden, und die Bewegungsrate des Ziels ist bis zum Ende seines nächsten Zugs halbiert. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:uralter-messingdrache",
    "slug": "uralter-messingdrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Uralter Messingdrache",
    "typeText": "Gigantischer Drache (metallisch)",
    "sizes": [
      "gargantuan"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch gut",
    "armorClass": 20,
    "armorClassNote": null,
    "hitPoints": 332,
    "hitDice": "19W20+133",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "burrow": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Graben 12 m",
    "abilities": {
      "strength": 27,
      "dexterity": 10,
      "constitution": 25,
      "intelligence": 16,
      "wisdom": 15,
      "charisma": 22
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 6,
      "constitution": 7,
      "intelligence": 3,
      "wisdom": 8,
      "charisma": 6
    },
    "skills": [
      {
        "skill": "history",
        "bonus": 9
      },
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "persuasion",
        "bonus": 12
      },
      {
        "skill": "perception",
        "bonus": 14
      }
    ],
    "initiative": 12,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 24,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 20,
    "experience": 25000,
    "lairExperience": 33000,
    "proficiencyBonus": 6,
    "traits": [
      {
        "name": "Legendäre Resistenz (4-mal täglich, im Hort 5-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von (A) Schlafodem oder (B) Zauberwirken ersetzen, um den Zauber Sengender Strahl (Version des 3. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +14, Reichweite 4,5 m. Treffer: 19 (2W10+8) Hiebschaden plus 7 (2W6) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 14,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 19,
              "dice": "2W10+8",
              "type": "slashing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 21; jede Kreatur in einer 27 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 58 (13W8) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Schlafodem",
        "description": "Konstitutionsrettungswurf: SG 21; jede Kreatur in einem Kegel von 27 Metern. Misserfolg: Das Ziel ist bis zum Ende seines nächsten Zugs kampfunfähig. Dann wiederholt es den Rettungswurf. Zweiter Misserfolg: Das Ziel ist zehn Minuten lang bewusstlos. Dieser Effekt endet beim Ziel, wenn es Schaden erleidet oder eine Kreatur im Abstand von bis zu 1,5 Metern von ihm eine Aktion ausführt, um es zu wecken.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 20):\n\n- **Beliebig oft:** Einfache Illusion, Gestaltwandel (nur in Tier- oder humanoider Gestalt; durch den Zauber werden keine temporären Trefferpunkte erhalten, und zum Aufrechterhalten des Zaubers sind weder Konzentration noch temporäre Trefferpunkte erforderlich), Magie entdecken, Mit Tieren sprechen, Sengender Strahl (Version des 3. Grades)\n- **Je 1-mal täglich:** Gedanken wahrnehmen, Wetterkontrolle",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Loderndes Licht",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Sengender Strahl (Version des 3. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Sengende Sande",
        "description": "Geschicklichkeitsrettungswurf: SG 20; eine Kreatur im Abstand von bis zu 36 Metern vom Drachen, die er sehen kann. Misserfolg: 36 (8W8) Feuerschaden, und die Bewegungsrate des Ziels ist bis zum Ende seines nächsten Zugs halbiert. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:mimik",
    "slug": "mimik",
    "source": "srd521",
    "edition": "2024",
    "name": "Mimik",
    "typeText": "Mittelgroße Monstrosität",
    "sizes": [
      "medium"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 58,
    "hitDice": "9W8+18",
    "speeds": {
      "walk": 6
    },
    "hover": false,
    "speedText": "6 m",
    "abilities": {
      "strength": 17,
      "dexterity": 12,
      "constitution": 15,
      "intelligence": 5,
      "wisdom": 13,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 2,
      "intelligence": -3,
      "wisdom": 1,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Säure",
    "conditionImmunities": "Liegend",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Haftend (nur in Gegenstandgestalt)",
        "description": "Der Mimik bleibt an allem haften, was ihn berührt. Bleibt er an einer Kreatur von höchstens riesiger Größe haften, so wird die Kreatur gepackt (Flucht-SG 13). Attributswürfe zum Entkommen aus diesem Haltegriff sind im Nachteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5 (im Vorteil, wenn das Ziel vom Mimik gepackt wurde), Reichweite 1,5 m. Treffer: 7 (1W8+3) Stichschaden – oder 12 (2W8+3) Stichschaden, wenn das Ziel vom Mimik gepackt wurde – plus 4 (1W8) Säureschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Scheinfuß",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Wuchtschaden plus 4 (1W8) Säureschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es gepackt (Flucht-SG 13). Attributswürfe zum Entkommen aus diesem Haltegriff sind im Nachteil.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "bludgeoning"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "acid"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Gestaltwandeln",
        "description": "Der Mimik nimmt die Gestalt eines Gegenstands von kleiner oder mittelgroßer Größe an, wobei er seine Spielwerte beibehält, oder er nimmt wieder seine wahre Gestalt an. Ausrüstung, die er trägt oder hält, wird nicht verwandelt.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:minotaurus-von-baphomet",
    "slug": "minotaurus-von-baphomet",
    "source": "srd521",
    "edition": "2024",
    "name": "Minotaurus von Baphomet",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 85,
    "hitDice": "10W10+30",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 18,
      "dexterity": 11,
      "constitution": 16,
      "intelligence": 6,
      "wisdom": 16,
      "charisma": 9
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 0,
      "constitution": 3,
      "intelligence": -2,
      "wisdom": 3,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "survival",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 7
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 17,
    "languages": "Abyssisch",
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Abyssische Glefe",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 10 (1W12+4) Hiebschaden plus 10 (3W6) nekrotischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 10,
              "dice": "1W12+4",
              "type": "slashing"
            },
            {
              "average": 10,
              "dice": "3W6",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Zerfleischen (Aufladung 5–6)",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 18 (4W6+4) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist und der Minotaurus sich unmittelbar vor dem Treffer mindestens drei Meter weit in gerader Linie auf das Ziel zubewegt hat, erleidet das Ziel zusätzlich 10 (3W6) Stichschaden, wird umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 18,
              "dice": "4W6+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:modernder-schlurfer",
    "slug": "modernder-schlurfer",
    "source": "srd521",
    "edition": "2024",
    "name": "Modernder Schlurfer",
    "typeText": "Große Pflanze",
    "sizes": [
      "large"
    ],
    "type": "plant",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 110,
    "hitDice": "13W10+39",
    "speeds": {
      "walk": 9,
      "swim": 6
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 6 m",
    "abilities": {
      "strength": 18,
      "dexterity": 8,
      "constitution": 16,
      "intelligence": 5,
      "wisdom": 10,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": -1,
      "constitution": 3,
      "intelligence": -3,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 3
      }
    ],
    "initiative": -1,
    "vulnerabilities": null,
    "resistances": "Feuer, Kälte",
    "immunities": "Blitz",
    "conditionImmunities": "Erschöpft, Taub",
    "senses": "Blindsicht 18 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Blitzabsorption",
        "description": "Der modernde Schlurfer erleidet durch Blitze keinen Schaden, sondern erhält Trefferpunkte in Höhe des Blitzschadens zurück.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der modernde Schlurfer führt drei Geladenes-Tentakel-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Einhüllen ersetzen.",
        "attack": null
      },
      {
        "name": "Geladenes Tentakel",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 7 (1W6+4) Wuchtschaden plus 5 (2W4) Blitzschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, zieht der modernde Schlurfer es 1,5 Meter weit in gerader Linie auf sich zu.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W6+4",
              "type": "bludgeoning"
            },
            {
              "average": 5,
              "dice": "2W4",
              "type": "lightning"
            }
          ]
        }
      },
      {
        "name": "Einhüllen",
        "description": "Stärkerettungswurf: SG 15; eine Kreatur von höchstens mittelgroßer Größe im Abstand von bis zu 1,5 Metern. Misserfolg: Das Ziel wird in den Bereich des modernden Schlurfers gezogen und gepackt (Flucht-SG 14). Das gepackte Ziel ist blind und festgesetzt und erleidet zu Beginn jedes seiner Züge 10 (3W6) Blitzschaden. Bewegt sich der modernde Schlurfer, so bewegt sich das gepackte Ziel mit ihm. Dies verbraucht keine zusätzliche Bewegung. Der modernde Schlurfer kann mit dieser Aktion nur jeweils eine Kreatur gepackt halten.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:mumie",
    "slug": "mumie",
    "source": "srd521",
    "edition": "2024",
    "name": "Mumie",
    "typeText": "Kleiner oder mittelgroßer Untoter",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 58,
    "hitDice": "9W8+18",
    "speeds": {
      "walk": 6
    },
    "hover": false,
    "speedText": "6 m",
    "abilities": {
      "strength": 16,
      "dexterity": 8,
      "constitution": 15,
      "intelligence": 6,
      "wisdom": 12,
      "charisma": 12
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": -1,
      "constitution": 2,
      "intelligence": -2,
      "wisdom": 3,
      "charisma": 1
    },
    "skills": [],
    "initiative": -1,
    "vulnerabilities": "Feuer",
    "resistances": null,
    "immunities": "Gift, Nekrotisch",
    "conditionImmunities": "Bezaubert, Erschöpft, Gelähmt, Verängstigt, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 11,
    "languages": "Gemeinsprache und zwei weitere Sprachen",
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Mumie führt zwei Fäulnisfaust-Angriffe aus und setzt Fürchterliches Starren ein.",
        "attack": null
      },
      {
        "name": "Fäulnisfaust",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 8 (1W10+3) Wuchtschaden plus 10 (3W6) nekrotischer Schaden. Wenn das Ziel eine Kreatur ist, wird es verflucht. Das verfluchte Ziel kann keine Trefferpunkte zurückerhalten. Sein Trefferpunktemaximum normalisiert sich nicht nach einer langen Rast und wird alle 24 Stunden um 10 (3W6) verringert. Wenn die Trefferpunkte einer Kreatur durch diesen Angriff auf 0 sinken, stirbt die Kreatur und zerfällt zu Staub.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W10+3",
              "type": "bludgeoning"
            },
            {
              "average": 10,
              "dice": "3W6",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Fürchterliches Starren",
        "description": "Weisheitsrettungswurf: SG 11; eine Kreatur im Abstand von bis zu 18 Metern von der Mumie, die von der Mumie gesehen werden kann. Misserfolg: Das Ziel ist bis zum Ende des nächsten Zugs der Mumie verängstigt. Erfolg: Das Ziel ist 24 Stunden lang gegen das Fürchterliche Starren dieser Mumie immun.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:mumienfuerst",
    "slug": "mumienfuerst",
    "source": "srd521",
    "edition": "2024",
    "name": "Mumienfürst",
    "typeText": "Kleiner oder mittelgroßer Untoter (Kleriker)",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "undead",
    "tags": [
      "Kleriker"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 187,
    "hitDice": "25W8+75",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 18,
      "dexterity": 10,
      "constitution": 17,
      "intelligence": 11,
      "wisdom": 19,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 0,
      "constitution": 3,
      "intelligence": 5,
      "wisdom": 9,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "history",
        "bonus": 5
      },
      {
        "skill": "religion",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 9
      }
    ],
    "initiative": 10,
    "vulnerabilities": "Feuer",
    "resistances": null,
    "immunities": "Gift, Nekrotisch",
    "conditionImmunities": "Bezaubert, Erschöpft, Gelähmt, Verängstigt, Vergiftet",
    "senses": "Wahrer Blick 18 m",
    "passivePerception": 19,
    "languages": "Gemeinsprache und drei weitere Sprachen",
    "gear": null,
    "challengeRating": 15,
    "experience": 13000,
    "lairExperience": 15000,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn die Mumie bei einem Rettungswurf scheitert, kann sie beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Die Mumie ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Untote Genesung",
        "description": "Wenn die Mumie zerstört wird, ihr Herz jedoch noch intakt ist, erhält sie nach 24 Stunden einen neuen Körper, der mit allen Trefferpunkten aufersteht. Der neue Körper erscheint in einem freien Bereich im Hort der Mumie. Das Herz ist ein winziger Gegenstand, besitzt eine RK von 17, 10 Trefferpunkte und ist gegen alle Schadensarten bis auf Feuerschaden immun.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Mumie führt einen Fäulnisfaust- oder einen Negative-Energie-kanalisieren-Angriff aus und setzt Fürchterliches Starren ein.",
        "attack": null
      },
      {
        "name": "Fäulnisfaust",
        "description": "Nahkampfangriffswurf: +9, Reichweite 1,5 m. Treffer: 15 (2W10+4) Wuchtschaden plus 10 (3W6) nekrotischer Schaden. Wenn das Ziel eine Kreatur ist, wird es verflucht. Das verfluchte Ziel kann keine Trefferpunkte zurückerhalten, es erhält durch eine lange Rast keine Vorzüge, und sein Trefferpunktemaximum wird alle 24 Stunden um 10 (3W6) verringert. Wenn die Trefferpunkte einer Kreatur durch diesen Angriff auf 0 sinken, stirbt die Kreatur und zerfällt zu Staub.",
        "attack": {
          "kind": "melee",
          "attackBonus": 9,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W10+4",
              "type": "bludgeoning"
            },
            {
              "average": 10,
              "dice": "3W6",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Negative Energie kanalisieren",
        "description": "Fernkampfangriffswurf: +9, Reichweite 18 m. Treffer: 25 (6W6+4) nekrotischer Schaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 9,
          "reach": "18 m",
          "damage": [
            {
              "average": 25,
              "dice": "6W6+4",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Fürchterliches Starren",
        "description": "Weisheitsrettungswurf: SG 17; eine Kreatur im Abstand von bis zu 18 Metern von der Mumie, die von der Mumie gesehen werden kann. Misserfolg: 25 (6W6+4) psychischer Schaden, und das Ziel ist bis zum Beginn des nächsten Zugs der Mumie gelähmt.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Die Mumie wirkt einen der folgenden Zauber mit Weisheit als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 17, +9 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Magie bannen, Thaumaturgie\n- **Je 1-mal täglich:** Insektenplage (Version des 7. Grades), Leid, Tote beleben",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Wirbelwind aus Sand",
        "description": "Auslöser: Die Mumie wird von einem Angriffswurf getroffen. Antwort: Die Mumie fügt ihrer RK gegen diesen Angriff 2 hinzu, sodass der Angriff möglicherweise misslingt, und sie teleportiert sich bis zu 18 Meter weit in einen freien Bereich, den sie sehen kann. Jede Kreatur ihrer Wahl im Abstand von bis zu 1,5 Metern von ihrem Zielbereich, die von ihr gesehen werden kann, ist bis zum Ende des nächsten Zugs der Mumie blind.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann die Mumie eine legendäre Aktion ausführen. Zu Beginn jedes ihrer Züge stehen der Mumie wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Nekrotischer Schlag",
        "description": "Die Mumie führt einen Fäulnisfaust- oder einen Negative-Energie-kanalisieren-Angriff aus.",
        "attack": null
      },
      {
        "name": "Schreckensbefehl",
        "description": "Die Mumie wirkt den Zauber Befehl (Version des 2. Grades). Ihr Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion. Die Mumie kann diese Aktion erst nach Beginn ihres nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Starren",
        "description": "Die Mumie setzt Fürchterliches Starren ein. Die Mumie kann diese Aktion erst nach Beginn ihres nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:nachtmahr",
    "slug": "nachtmahr",
    "source": "srd521",
    "edition": "2024",
    "name": "Nachtmahr",
    "typeText": "Großer Unhold",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 68,
    "hitDice": "8W10+24",
    "speeds": {
      "walk": 18,
      "fly": 27
    },
    "hover": true,
    "speedText": "18 m, Fliegen 27 m (Schweben)",
    "abilities": {
      "strength": 18,
      "dexterity": 15,
      "constitution": 16,
      "intelligence": 10,
      "wisdom": 13,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 3,
      "intelligence": 0,
      "wisdom": 1,
      "charisma": 2
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 11,
    "languages": "Versteht Abyssisch, Gemeinsprache und Infernalisch, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Beleuchtung",
        "description": "Der Nachtmahr spendet in einem Radius von drei Metern helles Licht und in einem Radius von weiteren drei Metern dämmriges Licht.",
        "attack": null
      },
      {
        "name": "Feuerresistenz gewähren",
        "description": "Der Nachtmahr kann einem Reiter während des Ritts Resistenz gegen Feuerschaden gewähren.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Hufe",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 13 (2W8+4) Wuchtschaden plus 10 (3W6) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+4",
              "type": "bludgeoning"
            },
            {
              "average": 10,
              "dice": "3W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Ätherischer Schritt",
        "description": "Der Nachtmahr und bis zu drei bereitwillige Kreaturen im Abstand von bis zu 1,5 Metern von ihm teleportieren sich von der materiellen Ebene auf die Ätherebene oder umgekehrt.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:nachtvettel",
    "slug": "nachtvettel",
    "source": "srd521",
    "edition": "2024",
    "name": "Nachtvettel",
    "typeText": "Mittelgroßer Unhold",
    "sizes": [
      "medium"
    ],
    "type": "fiend",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 112,
    "hitDice": "15W8+45",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 18,
      "dexterity": 15,
      "constitution": 16,
      "intelligence": 16,
      "wisdom": 14,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 3,
      "intelligence": 3,
      "wisdom": 2,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "insight",
        "bonus": 5
      },
      {
        "skill": "deception",
        "bonus": 6
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": "Feuer, Kälte",
    "immunities": null,
    "conditionImmunities": "Bezaubert",
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 15,
    "languages": "Abyssisch, Gemeinsprache, Infernalisch, Urtümlich",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Magieresistenz",
        "description": "Die Vettel ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Seelenbeutel",
        "description": "Die Vettel hat einen Seelenbeutel. Wenn sie diesen Beutel bei sich hat, kann sie ihre Albtraumspuk-Aktion ausführen.\n\nDer Beutel besitzt eine RK von 15, 20 TP und ist gegen alle Schadensarten resistent. Wenn seine Trefferpunkte auf 0 sinken, zerfällt der Beutel zu Staub. Wird der Beutel zerstört, so werden alle Seelen befreit, die er enthält. Die Vettel kann nach sieben Tagen einen neuen Beutel erzeugen.",
        "attack": null
      },
      {
        "name": "Zirkelmagie",
        "description": "Wenn die Vettel sich im Abstand von bis zu neun Metern von mindestens zwei Vettel-Verbündeten befindet, kann sie einen der folgenden Zauber mit dem normalen Zeitaufwand und Intelligenz als Attribut zum Zauberwirken wirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 14): Ausspähung, Gegenstand aufspüren, Identifizieren, Unsichtbarer Diener, Vertrauten finden oder Vorahnung. Die Vettel muss eine lange Rast beenden, ehe sie dieses Merkmal erneut verwenden kann, um den Zauber zu wirken.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Vettel führt zwei Klauenangriffe aus.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 13 (2W8+5) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+5",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Albtraumspuk (1-mal täglich; Seelenbeutel erforderlich)",
        "description": "Auf der Ätherebene wirkt die Vettel den Zauber Traum. Ihr Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion. Nur die Vettel kann als Bote des Zaubers fungieren, und das Ziel muss eine Kreatur auf der materiellen Ebene sein, die von der Vettel gesehen werden kann. Der Zauber misslingt und ist vergeudet, wenn das Ziel unter dem Effekt eines der Zauber Schutz vor Gut und Böse oder Schutzkreis steht.\n\nWenn das Ziel durch den Zauber Traum Schaden erleidet, wird das Trefferpunktemaximum des Ziels um eine Anzahl in Höhe dieses Schadens verringert. Tötet der Zauber das Ziel, so wird dessen Seele im Seelenbeutel der Vettel gefangen, und das Ziel kann erst von den Toten auferweckt werden, wenn seine Seele befreit wird.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Die Vettel wirkt einen der folgenden Zauber mit Intelligenz als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 14):\n\n- **Beliebig oft:** Körperlosigkeit, Magie entdecken, Magisches Geschoss (Version des 4. Grades)\n- **Je 2-mal täglich:** Ebenenwechsel (nur auf sich selbst), Tödliches Phantom",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Gestaltwandeln",
        "description": "Die Vettel nimmt die Gestalt eines Humanoiden von höchstens mittelgroßer Größe oder wieder ihre wahre Gestalt an. Seine Spielwerte sind abgesehen von der Größe in allen Gestalten gleich. Ausrüstung, die er trägt oder hält, wird nicht verwandelt.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:nalfeshnee",
    "slug": "nalfeshnee",
    "source": "srd521",
    "edition": "2024",
    "name": "Nalfeshnee",
    "typeText": "Großer Unhold (Dämon)",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [
      "Dämon"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 184,
    "hitDice": "16W10+96",
    "speeds": {
      "walk": 6,
      "fly": 9
    },
    "hover": false,
    "speedText": "6 m, Fliegen 9 m",
    "abilities": {
      "strength": 21,
      "dexterity": 10,
      "constitution": 22,
      "intelligence": 19,
      "wisdom": 12,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 0,
      "constitution": 11,
      "intelligence": 9,
      "wisdom": 6,
      "charisma": 7
    },
    "skills": [],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": "Blitz, Feuer, Kälte",
    "immunities": "Gift",
    "conditionImmunities": "Verängstigt, Vergiftet",
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 11,
    "languages": "Abyssisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 13,
    "experience": 10000,
    "lairExperience": null,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Dämonische Genesung",
        "description": "Wenn der Nalfeshnee außerhalb des Abyss stirbt, löst sein Körper sich zu einer widerlichen Flüssigkeit auf. Der Nalfeshnee erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo im Abyss aufersteht.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Nalfeshnee ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Nalfeshnee führt drei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +10, Reichweite 3 m. Treffer: 16 (2W10+5) Hiebschaden plus 11 (2W10) Energieschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "3 m",
          "damage": [
            {
              "average": 16,
              "dice": "2W10+5",
              "type": "slashing"
            },
            {
              "average": 11,
              "dice": "2W10",
              "type": "force"
            }
          ]
        }
      },
      {
        "name": "Teleportieren",
        "description": "Der Nalfeshnee teleportiert sich bis zu 36 Meter weit in einen freien Bereich, den er sehen kann.",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Schreckensnimbus (Aufladung 5–6)",
        "description": "Weisheitsrettungswurf: SG 15; jede Kreatur in einer Ausströmung von 4,5 Metern, die vom Nalfeshnee ausgeht. Misserfolg: 28 (8W6) psychischer Schaden, und das Ziel ist verängstigt, bis eine Minute vergangen ist, bis das Ziel Schaden erleidet oder bis es seinen Zug beendet, ohne dass der Nalfeshnee in seiner Sichtlinie ist. Erfolg: Das Ziel ist 24 Stunden lang gegen den Schreckensnimbus dieses Nalfeshnees immun.",
        "attack": null
      }
    ],
    "reactions": [
      {
        "name": "Verfolgung",
        "description": "Auslöser: Eine andere Kreatur, die der Nalfeshnee sehen kann, beendet im Abstand von bis zu 36 Metern vom Nalfeshnee ihren Zug. Antwort: Der Nalfeshnee setzt Teleportieren ein, doch der Zielbereich muss sich im Abstand von bis zu drei Metern von der auslösenden Kreatur befinden.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ockergallerte",
    "slug": "ockergallerte",
    "source": "srd521",
    "edition": "2024",
    "name": "Ockergallerte",
    "typeText": "Großer Schlick",
    "sizes": [
      "large"
    ],
    "type": "ooze",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 8,
    "armorClassNote": null,
    "hitPoints": 52,
    "hitDice": "7W10+14",
    "speeds": {
      "walk": 6,
      "climb": 6
    },
    "hover": false,
    "speedText": "6 m, Klettern 6 m",
    "abilities": {
      "strength": 15,
      "dexterity": 6,
      "constitution": 14,
      "intelligence": 2,
      "wisdom": 6,
      "charisma": 1
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": -2,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": -2,
      "charisma": -5
    },
    "skills": [],
    "initiative": -2,
    "vulnerabilities": null,
    "resistances": "Säure",
    "immunities": "Blitz, Hieb",
    "conditionImmunities": "Bezaubert, Erschöpft, Festgesetzt, Gepackt, Liegend, Taub, Verängstigt",
    "senses": "Blindsicht 36 m",
    "passivePerception": 8,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amorph",
        "description": "Die Gallerte kann sich durch enge Bereiche von nur 2,5 Zentimetern Durchmesser bewegen, ohne zusätzliche Bewegung aufzuwenden.",
        "attack": null
      },
      {
        "name": "Spinnenklettern",
        "description": "Die Gallerte kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Scheinfuß",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 12 (3W6+2) Säureschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 12,
              "dice": "3W6+2",
              "type": "acid"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Zerteilen",
        "description": "Auslöser: Die Gallerte ist von mittelgroßer oder großer Größe, hat mindestens 10 Trefferpunkte und wird blutig oder erleidet Blitz- oder Hiebschaden. Antwort: Die Gallerte teilt sich in zwei neue Ockergallerten auf. Jede neue Gallerte ist um eine Größenkategorie kleiner als die ursprüngliche Gallerte und handelt bei ihrer Initiative. Die Trefferpunkte der ursprünglichen Gallerte werden gleichmäßig auf die neuen Gallerten verteilt (abgerundet).",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:oger",
    "slug": "oger",
    "source": "srd521",
    "edition": "2024",
    "name": "Oger",
    "typeText": "Großer Riese",
    "sizes": [
      "large"
    ],
    "type": "giant",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 68,
    "hitDice": "8W10+24",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 19,
      "dexterity": 8,
      "constitution": 16,
      "intelligence": 5,
      "wisdom": 7,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": -1,
      "constitution": 3,
      "intelligence": -3,
      "wisdom": -2,
      "charisma": -2
    },
    "skills": [],
    "initiative": -1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 8,
    "languages": "Gemeinsprache, Riesisch",
    "gear": "Wurfspeere (3), Zweihandknüppel",
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Wurfspeer",
        "description": "Nah- oder Fernkampfangriffswurf: +6, Reichweite 1,5 m oder Reichweite 9/36 m. Treffer: 11 (2W6+4) Stichschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 6,
          "reach": "1,5 m oder Reichweite 9/36 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Zweihandknüppel",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 13 (2W8+4) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+4",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:oni",
    "slug": "oni",
    "source": "srd521",
    "edition": "2024",
    "name": "Oni",
    "typeText": "Großer Unhold",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 119,
    "hitDice": "14W10+42",
    "speeds": {
      "walk": 9,
      "fly": 9
    },
    "hover": true,
    "speedText": "9 m, Fliegen 9 m (Schweben)",
    "abilities": {
      "strength": 19,
      "dexterity": 11,
      "constitution": 16,
      "intelligence": 14,
      "wisdom": 12,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 3,
      "constitution": 6,
      "intelligence": 2,
      "wisdom": 4,
      "charisma": 5
    },
    "skills": [
      {
        "skill": "arcana",
        "bonus": 5
      },
      {
        "skill": "deception",
        "bonus": 8
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": "Kälte",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Gemeinsprache, Riesisch",
    "gear": null,
    "challengeRating": 7,
    "experience": 2900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Regeneration",
        "description": "Der Oni erhält zu Beginn jedes seiner Züge 10 Trefferpunkte zurück, wenn er noch mindestens 1 Trefferpunkt hat.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Oni führt zwei Klauen- oder Albtraumstrahl-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Zauberwirken ersetzen.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 10 (1W12+4) Hiebschaden plus 9 (2W8) nekrotischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 10,
              "dice": "1W12+4",
              "type": "slashing"
            },
            {
              "average": 9,
              "dice": "2W8",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Albtraumstrahl",
        "description": "Fernkampfangriffswurf: +5, Reichweite 18 m. Treffer: 9 (2W6+2) psychischer Schaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Onis verängstigt.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 5,
          "reach": "18 m",
          "damage": [
            {
              "average": 9,
              "dice": "2W6+2",
              "type": "psychic"
            }
          ]
        }
      },
      {
        "name": "Gestaltwandeln",
        "description": "Der Oni nimmt die Gestalt eines Humanoiden von höchstens mittelgroßer Größe, die Gestalt eines großen Riesen oder wieder seine wahre Gestalt an. Seine Spielwerte sind abgesehen von der Größe in allen Gestalten gleich. Ausrüstung, die er trägt oder hält, wird nicht verwandelt.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Oni wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 13):\n\n- **Je 1-mal täglich:** Dunkelheit, Gasförmige Gestalt, Person bezaubern (Version des 2. Grades), Schlaf",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Unsichtbarkeit",
        "description": "Der Oni wirkt den Zauber Unsichtbarkeit auf sich selbst, ohne Zauberkomponenten zu benötigen. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:otyugh",
    "slug": "otyugh",
    "source": "srd521",
    "edition": "2024",
    "name": "Otyugh",
    "typeText": "Große Aberration",
    "sizes": [
      "large"
    ],
    "type": "aberration",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 104,
    "hitDice": "11W10+44",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 11,
      "constitution": 19,
      "intelligence": 6,
      "wisdom": 13,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 0,
      "constitution": 7,
      "intelligence": -2,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 11,
    "languages": "Otyughisch; Telepathie auf 36 m (die Empfängerkreatur kann nicht telepathisch antworten)",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Otyugh führt einen Bissangriff und zwei Tentakelangriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 12 (2W8+3) Stichschaden, und das Ziel ist vergiftet. Wann immer das vergiftete Ziel eine lange Rast beendet, erleidet es den folgenden Effekt: Konstitutionsrettungswurf: SG 15. Misserfolg: Das Trefferpunktemaximum des Ziels wird um 5 (1W10) verringert und normalisiert sich nicht, solange das Ziel vergiftet ist. Erfolg: Das Ziel ist nicht mehr vergiftet.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W8+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Tentakel",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 12 (2W8+3) Stichschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es von einem der beiden Tentakel gepackt (Flucht-SG 13).",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W8+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Tentakelhieb",
        "description": "Konstitutionsrettungswurf: SG 14; jede Kreatur, die vom Otyugh gepackt wurde. Misserfolg: 16 (3W8+3) Wuchtschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Otyughs betäubt. Erfolg: Nur halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:pegasus",
    "slug": "pegasus",
    "source": "srd521",
    "edition": "2024",
    "name": "Pegasus",
    "typeText": "Großes celestisches Wesen",
    "sizes": [
      "large"
    ],
    "type": "celestial",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch gut",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 59,
    "hitDice": "7W10+21",
    "speeds": {
      "walk": 18,
      "fly": 27
    },
    "hover": false,
    "speedText": "18 m, Fliegen 27 m",
    "abilities": {
      "strength": 18,
      "dexterity": 15,
      "constitution": 16,
      "intelligence": 10,
      "wisdom": 15,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 4,
      "constitution": 5,
      "intelligence": 0,
      "wisdom": 4,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 16,
    "languages": "Versteht Celestisch, Elfisch, Gemeinsprache und Sylvanisch, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Hufe",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 7 (1W6+4) Wuchtschaden plus 5 (2W4) gleißender Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W6+4",
              "type": "bludgeoning"
            },
            {
              "average": 5,
              "dice": "2W4",
              "type": "radiant"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:pferdegreif",
    "slug": "pferdegreif",
    "source": "srd521",
    "edition": "2024",
    "name": "Pferdegreif",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 26,
    "hitDice": "4W10+4",
    "speeds": {
      "walk": 12,
      "fly": 18
    },
    "hover": false,
    "speedText": "12 m, Fliegen 18 m",
    "abilities": {
      "strength": 17,
      "dexterity": 13,
      "constitution": 13,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Vorbeifliegen",
        "description": "Der Pferdegreif provoziert keine Gelegenheitsangriffe, wenn er aus der Reichweite eines Gegners fliegt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Pferdegreif führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:phasenspinne",
    "slug": "phasenspinne",
    "source": "srd521",
    "edition": "2024",
    "name": "Phasenspinne",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 45,
    "hitDice": "7W10+7",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 16,
      "constitution": 12,
      "intelligence": 6,
      "wisdom": 10,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Ätherische Sicht",
        "description": "Die Spinne kann 18 Meter weit in die Ätherebene blicken, wenn sie sich auf der materiellen Ebene befindet, sowie umgekehrt.",
        "attack": null
      },
      {
        "name": "Netzwandler",
        "description": "Die Spinne ignoriert Bewegungseinschränkungen durch Netze und weiß genau, wo sich andere Kreaturen aufhalten, die in Kontakt mit demselben Netz sind.",
        "attack": null
      },
      {
        "name": "Spinnenklettern",
        "description": "Die Spinne kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Spinne führt zwei Bissangriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 8 (1W10+3) Stichschaden plus 9 (2W8) Giftschaden. Wenn die Trefferpunkte des Ziels durch diesen Schaden auf 0 sinken, wird das Ziel stabil und ist eine Stunde lang vergiftet. Solange das Ziel vergiftet ist, ist es außerdem gelähmt.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W10+3",
              "type": "piercing"
            },
            {
              "average": 9,
              "dice": "2W8",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Ätherische Bewegung",
        "description": "Die Spinne teleportiert sich von der materiellen Ebene aus auf die Ätherebene oder umgekehrt.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:kreischerpilz",
    "slug": "kreischerpilz",
    "source": "srd521",
    "edition": "2024",
    "name": "Kreischerpilz",
    "typeText": "Mittelgroße Pflanze",
    "sizes": [
      "medium"
    ],
    "type": "plant",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 5,
    "armorClassNote": null,
    "hitPoints": 13,
    "hitDice": "3W8",
    "speeds": {
      "walk": 1.5
    },
    "hover": false,
    "speedText": "1,5 m",
    "abilities": {
      "strength": 1,
      "dexterity": 1,
      "constitution": 10,
      "intelligence": 1,
      "wisdom": 3,
      "charisma": 1
    },
    "savingThrows": {
      "strength": -5,
      "dexterity": -5,
      "constitution": 0,
      "intelligence": -5,
      "wisdom": -4,
      "charisma": -5
    },
    "skills": [],
    "initiative": -5,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": "Bezaubert, Blind, Taub, Verängstigt",
    "senses": "Blindsicht 9 m",
    "passivePerception": 6,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 0,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Kreischen",
        "description": "Auslöser: Eine Kreatur oder eine Quelle hellen Lichts gelangt in den Bereich im Abstand von bis zu neun Metern vom Kreischer. Antwort: Der Kreischer stößt einen Schrei aus, der im Abstand von bis zu 90 Metern von ihm zu hören ist und andauert, bis eine Minute vergangen ist oder der Kreischer stirbt.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:violetter-pilz",
    "slug": "violetter-pilz",
    "source": "srd521",
    "edition": "2024",
    "name": "Violetter Pilz",
    "typeText": "Mittelgroße Pflanze",
    "sizes": [
      "medium"
    ],
    "type": "plant",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 5,
    "armorClassNote": null,
    "hitPoints": 18,
    "hitDice": "4W8",
    "speeds": {
      "walk": 1.5
    },
    "hover": false,
    "speedText": "1,5 m",
    "abilities": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 10,
      "intelligence": 1,
      "wisdom": 3,
      "charisma": 1
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": -5,
      "constitution": 0,
      "intelligence": -5,
      "wisdom": -4,
      "charisma": -5
    },
    "skills": [],
    "initiative": -5,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": "Bezaubert, Blind, Taub, Verängstigt",
    "senses": "Blindsicht 9 m",
    "passivePerception": 6,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Pilz führt zwei Fäulnisberührung-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Fäulnisberührung",
        "description": "Nahkampfangriffswurf: +2, Reichweite 3 m. Treffer: 4 (1W8) nekrotischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "3 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W8",
              "type": "necrotic"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:pirat",
    "slug": "pirat",
    "source": "srd521",
    "edition": "2024",
    "name": "Pirat",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 33,
    "hitDice": "6W8+6",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 10,
      "dexterity": 16,
      "constitution": 12,
      "intelligence": 8,
      "wisdom": 12,
      "charisma": 14
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 5,
      "constitution": 1,
      "intelligence": -1,
      "wisdom": 1,
      "charisma": 4
    },
    "skills": [],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 11,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": "Dolche (6), Lederrüstung",
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Pirat führt zwei Dolchangriffe aus. Er kann einen Angriff durch einen Einsatz von Packender Elan ersetzen.",
        "attack": null
      },
      {
        "name": "Dolch",
        "description": "Nah- oder Fernkampfangriffswurf: +5, Reichweite 1,5 m oder Reichweite 6/18 m. Treffer: 5 (1W4+3) Stichschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 5,
          "reach": "1,5 m oder Reichweite 6/18 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Packender Elan",
        "description": "Weisheitsrettungswurf: SG 12; eine Kreatur im Abstand von bis zu neun Metern vom Piraten, die er sehen kann. Misserfolg: Das Ziel ist bis zum Beginn des nächsten Zugs des Piraten bezaubert.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:piratenkapitaen",
    "slug": "piratenkapitaen",
    "source": "srd521",
    "edition": "2024",
    "name": "Piratenkapitän",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 84,
    "hitDice": "13W8+26",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 10,
      "dexterity": 18,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 14,
      "charisma": 17
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 7,
      "constitution": 2,
      "intelligence": 0,
      "wisdom": 5,
      "charisma": 6
    },
    "skills": [
      {
        "skill": "acrobatics",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 7,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 15,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": "Pistole, Rapier",
    "challengeRating": 6,
    "experience": 2300,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Pirat führt drei Angriffe mit dem Rapier oder der Pistole in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Rapier",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 13 (2W8+4) Stichschaden, und der Pirat ist bei seinem nächsten Angriffswurf vor Ende dieses Zugs im Vorteil.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Pistole",
        "description": "Fernkampfangriffswurf: +7, Reichweite 9/27 m. Treffer: 15 (2W10+4) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 7,
          "reach": "9/27 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W10+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Charme des Kapitäns",
        "description": "Weisheitsrettungswurf: SG 14; eine Kreatur im Abstand von bis zu neun Metern vom Piraten, die er sehen kann. Misserfolg: Das Ziel ist bis zum Beginn des nächsten Zugs des Piraten bezaubert.",
        "attack": null
      }
    ],
    "reactions": [
      {
        "name": "Riposte",
        "description": "Auslöser: Der Pirat wird von einem Nahkampfangriffswurf getroffen, während er eine Waffe hält. Antwort: Der Pirat fügt seiner RK gegen diesen Angriff 3 hinzu, sodass der Angriff möglicherweise misslingt. Bei einem Misserfolg führt der Pirat einen Rapier-Angriff gegen die auslösende Kreatur aus, sofern diese sich in Reichweite befindet.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:planetar",
    "slug": "planetar",
    "source": "srd521",
    "edition": "2024",
    "name": "Planetar",
    "typeText": "Großes celestisches Wesen (Engel)",
    "sizes": [
      "large"
    ],
    "type": "celestial",
    "tags": [
      "Engel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 262,
    "hitDice": "21W10+147",
    "speeds": {
      "walk": 12,
      "fly": 36
    },
    "hover": true,
    "speedText": "12 m, Fliegen 36 m (Schweben)",
    "abilities": {
      "strength": 24,
      "dexterity": 20,
      "constitution": 24,
      "intelligence": 19,
      "wisdom": 22,
      "charisma": 25
    },
    "savingThrows": {
      "strength": 12,
      "dexterity": 5,
      "constitution": 12,
      "intelligence": 4,
      "wisdom": 11,
      "charisma": 12
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 11
      }
    ],
    "initiative": 10,
    "vulnerabilities": null,
    "resistances": "Gleißend",
    "immunities": null,
    "conditionImmunities": "Bezaubert, Erschöpft, Verängstigt",
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 21,
    "languages": "Alle; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 16,
    "experience": 15000,
    "lairExperience": null,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Erhabene Genesung",
        "description": "Wenn der Planetar außerhalb des Bergs Celestia stirbt, verschwindet sein Körper. Der Planetar erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo am Berg Celestia aufersteht.",
        "attack": null
      },
      {
        "name": "Göttliches Bewusstsein",
        "description": "Der Planetar erkennt, wenn er eine Lüge hört.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Planetar ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Planetar führt drei Gleißendes-Schwert-Angriffe aus oder setzt zweimal Heilige Explosion ein.",
        "attack": null
      },
      {
        "name": "Gleißendes Schwert",
        "description": "Nahkampfangriffswurf: +12, Reichweite 3 m. Treffer: 14 (2W6+7) Hiebschaden plus 18 (4W8) gleißender Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 12,
          "reach": "3 m",
          "damage": [
            {
              "average": 14,
              "dice": "2W6+7",
              "type": "slashing"
            },
            {
              "average": 18,
              "dice": "4W8",
              "type": "radiant"
            }
          ]
        }
      },
      {
        "name": "Heilige Explosion",
        "description": "Geschicklichkeitsrettungswurf: SG 20; jeder Gegner in einer Kugel mit einem Radius von sechs Metern um einen Punkt im Abstand von bis zu 36 Metern vom Planetar, den er sehen kann. Misserfolg: 24 (7W6) gleißender Schaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Planetar wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 20):\n\n- **Beliebig oft:** Gutes und Böses entdecken\n- **Je 1-mal täglich:** Gutes und Böses bannen, Heiliges Gespräch, Tote erwecken, Wetterkontrolle",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Göttlicher Beistand (2-mal täglich)",
        "description": "Der Planetar wirkt einen der Zauber Fluch brechen, Schwache Genesung, Unsichtbarkeit oder Wunden heilen. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:plapperndes-hundertmaul",
    "slug": "plapperndes-hundertmaul",
    "source": "srd521",
    "edition": "2024",
    "name": "Plapperndes Hundertmaul",
    "typeText": "Mittelgroße Aberration",
    "sizes": [
      "medium"
    ],
    "type": "aberration",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch neutral",
    "armorClass": 9,
    "armorClassNote": null,
    "hitPoints": 52,
    "hitDice": "7W8+21",
    "speeds": {
      "walk": 6,
      "swim": 6
    },
    "hover": false,
    "speedText": "6 m, Schwimmen 6 m",
    "abilities": {
      "strength": 10,
      "dexterity": 8,
      "constitution": 16,
      "intelligence": 3,
      "wisdom": 10,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": -1,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [],
    "initiative": -1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": "Liegend",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Aberranter Boden",
        "description": "Der Boden ist in einer Ausströmung von drei Metern, die vom Hundertmaul ausgeht, schwieriges Gelände.",
        "attack": null
      },
      {
        "name": "Plappern",
        "description": "Das Hundertmaul plappert unzusammenhängend, solange es nicht kampfunfähig ist. Weisheitsrettungswurf: SG 10; jede Kreatur, die ihren Zug im Abstand von bis zu sechs Metern vom Hundertmaul beginnt, während es plappert. Misserfolg: Das Ziel ermittelt mit 1W8, was es im aktuellen Zug tut:",
        "attack": null
      },
      {
        "name": "1–4",
        "description": "Das Ziel tut nichts.",
        "attack": null
      },
      {
        "name": "5–6",
        "description": "Das Ziel führt weder eine Aktion noch eine Bonusaktion aus und verwendet seine gesamte Bewegungsrate, um sich in eine zufällige Richtung zu bewegen.",
        "attack": null
      },
      {
        "name": "7–8",
        "description": "Das Ziel führt einen Nahkampfangriff gegen eine zufällig ermittelte Kreatur in Reichweite aus. Ist ein solcher Angriff nicht möglich, so tut das Ziel nichts.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 7 (2W6) Stichschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es umgestoßen und hat den Zustand Liegend. Wenn die Trefferpunkte des Ziels durch diesen Angriff auf 0 sinken, stirbt das Ziel. Seine Leiche wird vom Hundertmaul absorbiert, und nur die Ausrüstung bleibt zurück.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "2W6",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Blendender Speichel (Aufladung 5–6)",
        "description": "Geschicklichkeits rettungswurf: SG 10; jede Kreatur in einer Kugel mit einem Radius von drei Metern um einen Punkt im Abstand von bis zu neun Metern. Misserfolg: 7 (2W6) gleißender Schaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Hundertmauls blind.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:priester-akolyth",
    "slug": "priester-akolyth",
    "source": "srd521",
    "edition": "2024",
    "name": "Priester-Akolyth",
    "typeText": "Kleiner oder mittelgroßer Humanoide (Kleriker)",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [
      "Kleriker"
    ],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W8+2",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 14,
      "dexterity": 10,
      "constitution": 12,
      "intelligence": 10,
      "wisdom": 14,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 0,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 2,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "medicine",
        "bonus": 4
      },
      {
        "skill": "religion",
        "bonus": 2
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 12,
    "languages": "Gemeinsprache",
    "gear": "Heiliges Symbol, Kettenhemd, Streitkolben",
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Streitkolben",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Wuchtschaden plus 2 (1W4) gleißender Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "bludgeoning"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "radiant"
            }
          ]
        }
      },
      {
        "name": "Gleißende Flamme",
        "description": "Fernkampfangriffswurf: +4, Reichweite 18 m. Treffer: 7 (2W6) gleißender Schaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 4,
          "reach": "18 m",
          "damage": [
            {
              "average": 7,
              "dice": "2W6",
              "type": "radiant"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Der Priester wirkt einen der folgenden Zauber mit Weisheit als Attribut zum Zauberwirken:\n\n- **Beliebig oft:** Licht, Thaumaturgie",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Göttlicher Beistand (1-mal täglich)",
        "description": "Der Priester wirkt einen der Zauber Heilendes Wort, Heiligtum oder Segnen. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:priester",
    "slug": "priester",
    "source": "srd521",
    "edition": "2024",
    "name": "Priester",
    "typeText": "Kleiner oder mittelgroßer Humanoide (Kleriker)",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [
      "Kleriker"
    ],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 38,
    "hitDice": "7W8+7",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 10,
      "constitution": 12,
      "intelligence": 13,
      "wisdom": 16,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 0,
      "constitution": 1,
      "intelligence": 1,
      "wisdom": 3,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "medicine",
        "bonus": 7
      },
      {
        "skill": "religion",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 15,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": "Heiliges Symbol, Kettenhemd, Streitkolben",
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Priester führt zwei Angriffe mit Streitkolben oder Gleißende Flamme in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Streitkolben",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Wuchtschaden plus 5 (2W4) gleißender Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "bludgeoning"
            },
            {
              "average": 5,
              "dice": "2W4",
              "type": "radiant"
            }
          ]
        }
      },
      {
        "name": "Gleißende Flamme",
        "description": "Fernkampfangriffswurf: +5, Reichweite 18 m. Treffer: 11 (2W10) gleißender Schaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 5,
          "reach": "18 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W10",
              "type": "radiant"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Der Priester wirkt einen der folgenden Zauber mit Weisheit als Attribut zum Zauberwirken (Zauberrettungswurf-SG 13):\n\n- **Beliebig oft:** Licht, Thaumaturgie\n- **Je 1-mal täglich:** Schutzgeister",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Göttlicher Beistand (3-mal täglich)",
        "description": "Der Priester wirkt einen der Zauber Heilendes Wort, Magie bannen, Schwache Genesung oder Segnen. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:pseudodrache",
    "slug": "pseudodrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Pseudodrache",
    "typeText": "Winziger Drache",
    "sizes": [
      "tiny"
    ],
    "type": "dragon",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral gut",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 10,
    "hitDice": "3W4+3",
    "speeds": {
      "walk": 4.5,
      "fly": 18
    },
    "hover": false,
    "speedText": "4,5 m, Fliegen 18 m",
    "abilities": {
      "strength": 6,
      "dexterity": 15,
      "constitution": 13,
      "intelligence": 10,
      "wisdom": 12,
      "charisma": 10
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 1,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": "Versteht Drakonisch und Gemeinsprache, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Magieresistenz",
        "description": "Der Pseudodrache ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Pseudodrache führt zwei Bissangriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 4 (1W4+2) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Stachel",
        "description": "Konstitutionsrettungswurf: SG 12; eine Kreatur im Abstand von bis zu 1,5 Metern vom Pseudodrachen, die er sehen kann. Misserfolg: 5 (2W4) Giftschaden, und das Ziel ist eine Stunde lang vergiftet. Misserfolg um mindestens 5: Das vergiftete Ziel ist auch bewusstlos, bis es Schaden erleidet oder eine Kreatur im Abstand von bis zu 1,5 Metern von ihm eine Aktion ausführt, um es zu wecken.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:purpurwurm",
    "slug": "purpurwurm",
    "source": "srd521",
    "edition": "2024",
    "name": "Purpurwurm",
    "typeText": "Gigantische Monstrosität",
    "sizes": [
      "gargantuan"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 247,
    "hitDice": "15W20+90",
    "speeds": {
      "walk": 15,
      "burrow": 15
    },
    "hover": false,
    "speedText": "15 m, Graben 15 m",
    "abilities": {
      "strength": 28,
      "dexterity": 7,
      "constitution": 22,
      "intelligence": 1,
      "wisdom": 8,
      "charisma": 4
    },
    "savingThrows": {
      "strength": 9,
      "dexterity": -2,
      "constitution": 11,
      "intelligence": -5,
      "wisdom": 4,
      "charisma": -3
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m, Erschütterungssinn 18 m",
    "passivePerception": 9,
    "languages": null,
    "gear": null,
    "challengeRating": 15,
    "experience": 13000,
    "lairExperience": null,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Tunnelbauer",
        "description": "Der Wurm kann sich mit halber Grabbewegungsrate durch massiven Fels graben. Dabei hinterlässt er einen Tunnel mit drei Metern Durchmesser.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Wurm führt einen Bissangriff und einen Schwanzstachelangriff aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +14, Reichweite 3 m. Treffer: 22 (3W8+9) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es gepackt (Flucht-SG 19). Solange es gepackt bleibt, ist es außerdem festgesetzt.",
        "attack": {
          "kind": "melee",
          "attackBonus": 14,
          "reach": "3 m",
          "damage": [
            {
              "average": 22,
              "dice": "3W8+9",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Schwanzstachel",
        "description": "Nahkampfangriffswurf: +14, Reichweite 3 m. Treffer: 16 (2W6+9) Stichschaden plus 35 (10W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 14,
          "reach": "3 m",
          "damage": [
            {
              "average": 16,
              "dice": "2W6+9",
              "type": "piercing"
            },
            {
              "average": 35,
              "dice": "10W6",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Verschlucken",
        "description": "Stärkerettungswurf: SG 19; eine Kreatur von höchstens großer Größe, die vom Wurm gepackt wurde (der Wurm kann bis zu drei Kreaturen verschlucken). Misserfolg: Das Ziel wird vom Wurm verschluckt und ist dann nicht mehr gepackt. Eine verschluckte Kreatur ist blind und festgesetzt, hat vollständige Deckung gegen Angriffe und andere Effekte von außerhalb des Wurms und erleidet zu Beginn jedes Zugs des Wurms 17 (5W6) Säureschaden.\n\nErleidet der Wurm durch eine verschluckte Kreatur in einem einzigen Zug mindestens 30 Schaden, so muss er am Ende des Zugs einen SG-21-Konstitutionsrettungswurf bestehen, oder er würgt alle verschluckten Kreaturen wieder aus. Diese fallen in Bereiche im Abstand von bis zu 1,5 Metern vom Wurm und haben den Zustand Liegend. Wenn der Wurm stirbt, sind die verschluckten Kreaturen nicht mehr festgesetzt und können aus dem Kadaver entkommen. Sie verbrauchen dabei sechs Meter Bewegung und haben danach den Zustand Liegend.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:quasit",
    "slug": "quasit",
    "source": "srd521",
    "edition": "2024",
    "name": "Quasit",
    "typeText": "Winziger Unhold (Dämon)",
    "sizes": [
      "tiny"
    ],
    "type": "fiend",
    "tags": [
      "Dämon"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 25,
    "hitDice": "10W4",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 5,
      "dexterity": 17,
      "constitution": 10,
      "intelligence": 7,
      "wisdom": 10,
      "charisma": 10
    },
    "savingThrows": {
      "strength": -3,
      "dexterity": 3,
      "constitution": 0,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Blitz, Feuer, Kälte",
    "immunities": "Gift, Vergiftet",
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 10,
    "languages": "Abyssisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Magieresistenz",
        "description": "Der Quasit ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 5 (1W4+3) Hiebschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Quasiten vergiftet.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Gestaltwandeln",
        "description": "Der Quasit nimmt die Gestalt einer Fledermaus (Bewegungsrate 3 m, Fliegen 12 m), einer Kröte (12 m, Schwimmen 12 m), eines Tausendfüßlers (12 m, Klettern 12 m) oder wieder seine wahre Gestalt an. Seine Spielwerte sind bis auf die Bewegungsrate in allen Formen gleich. Ausrüstung, die er trägt oder hält, wird nicht verwandelt.",
        "attack": null
      },
      {
        "name": "Unsichtbarkeit",
        "description": "Der Quasit wirkt den Zauber Unsichtbarkeit auf sich selbst mit Charisma als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen.",
        "attack": null
      },
      {
        "name": "Verängstigen (1-mal täglich)",
        "description": "Weisheitsrettungswurf: SG 10; eine Kreatur im Abstand von bis zu sechs Metern. Misserfolg: Das Ziel ist verängstigt. Das Ziel wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt. Nach einer Minute besteht es den Rettungswurf automatisch.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:rakshasa",
    "slug": "rakshasa",
    "source": "srd521",
    "edition": "2024",
    "name": "Rakshasa",
    "typeText": "Mittelgroßer Unhold",
    "sizes": [
      "medium"
    ],
    "type": "fiend",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 221,
    "hitDice": "26W8+104",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 14,
      "dexterity": 17,
      "constitution": 18,
      "intelligence": 13,
      "wisdom": 16,
      "charisma": 20
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 3,
      "constitution": 4,
      "intelligence": 1,
      "wisdom": 3,
      "charisma": 5
    },
    "skills": [
      {
        "skill": "insight",
        "bonus": 8
      },
      {
        "skill": "deception",
        "bonus": 10
      },
      {
        "skill": "perception",
        "bonus": 8
      }
    ],
    "initiative": 8,
    "vulnerabilities": "Stichschaden durch Waffen, die von Kreaturen geführt werden, die unter dem Effekt des Zaubers Segnen stehen",
    "resistances": null,
    "immunities": null,
    "conditionImmunities": "Bezaubert, Verängstigt",
    "senses": "Wahrer Blick 18 m",
    "passivePerception": 18,
    "languages": "Gemeinsprache, Infernalisch",
    "gear": null,
    "challengeRating": 13,
    "experience": 10000,
    "lairExperience": null,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Mächtige Magieresistenz",
        "description": "Der Rakshasa besteht Rettungswürfe gegen Zauber und andere magische Effekte automatisch, und die Angriffswürfe von Zaubern verfehlen ihn automatisch. Ohne seine Erlaubnis kann kein Zauber den Rakshasa aus der Ferne beobachten oder seine Gedanken, seinen Kreaturentyp und seine Gesinnung erkennen.",
        "attack": null
      },
      {
        "name": "Unholdische Genesung",
        "description": "Wenn der Rakshasa außerhalb der Neun Höllen stirbt, löst sein Körper sich zu einer widerlichen Flüssigkeit auf. Der Rakshasa erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo in den Neun Höllen aufersteht.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Rakshasa führt drei Verfluchte-Berührung-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Verfluchte Berührung",
        "description": "Nahkampfangriffswurf: +10, Reichweite 1,5 m. Treffer: 12 (2W6+5) Hiebschaden plus 19 (3W12) nekrotischer Schaden. Wenn das Ziel eine Kreatur ist, wird es verflucht. Das verfluchte Ziel erhält durch kurze oder lange Rasten keinen Vorzug.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W6+5",
              "type": "slashing"
            },
            {
              "average": 19,
              "dice": "3W12",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Unheilvoller Befehl (Aufladung 5–6)",
        "description": "Weisheitsrettungswurf: SG 18; jeder Gegner in einer Ausströmung von neun Metern, die vom Rakshasa ausgeht. Misserfolg: 28 (8W6) psychischer Schaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Rakshasas kampfunfähig und verängstigt.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Rakshasa wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 18):\n\n- **Beliebig oft:** Einfache Illusion, Gedanken wahrnehmen, Magie entdecken, Magierhand, Selbstverkleidung\n- **Je 1-mal täglich:** Ebenenwechsel, Fliegen, Mächtiges Trugbild, Unsichtbarkeit",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:remorhaz",
    "slug": "remorhaz",
    "source": "srd521",
    "edition": "2024",
    "name": "Remorhaz",
    "typeText": "Riesige Monstrosität",
    "sizes": [
      "huge"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 195,
    "hitDice": "17W12+85",
    "speeds": {
      "walk": 12,
      "burrow": 9
    },
    "hover": false,
    "speedText": "12 m, Graben 9 m",
    "abilities": {
      "strength": 24,
      "dexterity": 13,
      "constitution": 21,
      "intelligence": 4,
      "wisdom": 10,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 7,
      "dexterity": 1,
      "constitution": 5,
      "intelligence": -3,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer, Kälte",
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m, Erschütterungssinn 18 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 11,
    "experience": 7200,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Hitzeaura",
        "description": "Am Ende jedes Zugs des Remorhaz erleidet jede Kreatur in einer Ausströmung von 1,5 Metern, die vom Remorhaz ausgeht, 16 (3W10) Feuerschaden.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +11, Reichweite 3 m. Treffer: 18 (2W10+7) Stichschaden plus 14 (4W6) Feuerschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es gepackt (Flucht-SG 17). Solange es gepackt bleibt, ist es außerdem festgesetzt.",
        "attack": {
          "kind": "melee",
          "attackBonus": 11,
          "reach": "3 m",
          "damage": [
            {
              "average": 18,
              "dice": "2W10+7",
              "type": "piercing"
            },
            {
              "average": 14,
              "dice": "4W6",
              "type": "fire"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Verschlucken",
        "description": "Stärkerettungswurf: SG 19; eine Kreatur von höchstens großer Größe, die vom Remorhaz gepackt wurde (der Remorhaz kann bis zu zwei Kreaturen verschlucken). Misserfolg: Das Ziel wird vom Remorhaz verschluckt und ist dann nicht mehr gepackt. Eine verschluckte Kreatur ist blind und festgesetzt, hat vollständige Deckung gegen Angriffe und andere Effekte von außerhalb des Remorhaz und erleidet zu Beginn jedes Zugs des Remorhaz 10 (3W6) Säureschaden plus 10 (3W6) Feuerschaden.\n\nErleidet der Remorhaz durch eine verschluckte Kreatur in einem einzigen Zug mindestens 30 Schaden, so muss er am Ende des Zugs einen SG-15-Konstitutionsrettungswurf bestehen, oder er würgt alle verschluckten Kreaturen wieder aus. Diese fallen in Bereiche im Abstand von bis zu 1,5 Metern vom Remorhaz und haben den Zustand Liegend. Wenn der Remorhaz stirbt, sind die verschluckten Kreaturen nicht mehr festgesetzt und können aus dem Kadaver entkommen. Sie verbrauchen dabei 4,5 Meter Bewegung und haben danach den Zustand Liegend.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ritter",
    "slug": "ritter",
    "source": "srd521",
    "edition": "2024",
    "name": "Ritter",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 52,
    "hitDice": "8W8+16",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 11,
      "constitution": 14,
      "intelligence": 11,
      "wisdom": 11,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 0,
      "constitution": 4,
      "intelligence": 0,
      "wisdom": 2,
      "charisma": 2
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": "Verängstigt",
    "senses": null,
    "passivePerception": 10,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": "Ritterrüstung, Schwere Armbrust, Zweihandschwert",
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Ritter führt zwei Angriffe mit Zweihandschwert oder schwerer Armbrust in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Zweihandschwert",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 10 (2W6+3) Hiebschaden plus 4 (1W8) gleißender Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "slashing"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "radiant"
            }
          ]
        }
      },
      {
        "name": "Schwere Armbrust",
        "description": "Fernkampfangriffswurf: +2, Reichweite 30/120 m. Treffer: 11 (2W10) Stichschaden plus 4 (1W8) gleißender Schaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 2,
          "reach": "30/120 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W10",
              "type": "piercing"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "radiant"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Parieren",
        "description": "Auslöser: Der Ritter wird von einem Nahkampf angriffswurf getroffen, während er eine Waffe hält. Antwort: Der Ritter fügt seiner RK gegen diesen Angriff 2 hinzu, sodass der Angriff möglicherweise misslingt.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:roch",
    "slug": "roch",
    "source": "srd521",
    "edition": "2024",
    "name": "Roch",
    "typeText": "Gigantische Monstrosität",
    "sizes": [
      "gargantuan"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 248,
    "hitDice": "16W20+80",
    "speeds": {
      "walk": 6,
      "fly": 36
    },
    "hover": false,
    "speedText": "6 m, Fliegen 36 m",
    "abilities": {
      "strength": 28,
      "dexterity": 10,
      "constitution": 20,
      "intelligence": 3,
      "wisdom": 10,
      "charisma": 9
    },
    "savingThrows": {
      "strength": 9,
      "dexterity": 4,
      "constitution": 5,
      "intelligence": -4,
      "wisdom": 4,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 8
      }
    ],
    "initiative": 8,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 18,
    "languages": null,
    "gear": null,
    "challengeRating": 11,
    "experience": 7200,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Roch führt zwei Schnabelangriffe aus. Er kann einen Angriff durch einen Krallenangriff ersetzen.",
        "attack": null
      },
      {
        "name": "Krallen",
        "description": "Nahkampfangriffswurf: +13, Reichweite 1,5 m. Treffer: 23 (4W6+9) Hiebschaden. Wenn das Ziel eine Kreatur von höchstens riesiger Größe ist, wird es von beiden Krallen gepackt (Flucht-SG 19). Solange es gepackt bleibt, ist es außerdem festgesetzt.",
        "attack": {
          "kind": "melee",
          "attackBonus": 13,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 23,
              "dice": "4W6+9",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Schnabel",
        "description": "Nahkampfangriffswurf: +13, Reichweite 3 m. Treffer: 28 (3W12+9) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 13,
          "reach": "3 m",
          "damage": [
            {
              "average": 28,
              "dice": "3W12+9",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Herabstoßen (Aufladung 5–6)",
        "description": "Wenn der Roch eine Kreatur gepackt hat, legt er bis zur Hälfte seiner Flugbewegungsrate zurück, ohne Gelegenheitsangriffe zu provozieren, und lässt die Kreatur dann fallen.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:rostmonster",
    "slug": "rostmonster",
    "source": "srd521",
    "edition": "2024",
    "name": "Rostmonster",
    "typeText": "Mittelgroße Monstrosität",
    "sizes": [
      "medium"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 33,
    "hitDice": "6W8+6",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 13,
      "dexterity": 12,
      "constitution": 13,
      "intelligence": 2,
      "wisdom": 13,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Eisenwitterung",
        "description": "Das Rostmonster kann eisenartiges Metall im Abstand von bis zu neun Metern von sich wittern und lokalisieren.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Das Rostmonster führt einen Bissangriff aus und setzt zweimal Antennen ein.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 5 (1W8+1) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W8+1",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Antennen",
        "description": "Das Rostmonster zielt auf einen nichtmagischen metallischen Gegenstand – eine Rüstung oder eine Waffe – der von einer Kreatur im Abstand von bis zu 1,5 Metern von ihm getragen oder gehalten wird. Geschicklichkeitsrettungswurf: SG 11; die Kreatur mit dem Gegenstand. Misserfolg: Der Gegenstand erhält einen Malus von −1 auf die RK, die er bietet (Rüstung), oder auf Angriffswürfe, die mit ihm ausgeführt werden (Waffe). Eine Rüstung wird zerstört, wenn der Malus ihre RK auf 10 verringert. Eine Waffe wird zerstört, wenn der Malus −5 erreicht. Der Malus kann aufgehoben werden, indem der Zauber Ausbessern auf die Rüstung oder die Waffe gewirkt wird.",
        "attack": null
      },
      {
        "name": "Metall zerstören",
        "description": "Das Rostmonster berührt einen nichtmagischen metallischen Gegenstand im Abstand von bis zu 1,5 Metern von sich, der weder getragen noch gehalten wird. Die Berührung zerstört einen Würfel von 30 Zentimetern Kantenlänge des Gegenstands.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Reflexive Antennen",
        "description": "Auslöser: Das Rostmonster wird von einem Angriffswurf getroffen. Antwort: Das Rostmonster setzt Antennen ein.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:roter-drachennestling",
    "slug": "roter-drachennestling",
    "source": "srd521",
    "edition": "2024",
    "name": "Roter Drachennestling",
    "typeText": "Mittelgroßer Drache (chromatisch)",
    "sizes": [
      "medium"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 75,
    "hitDice": "10W8+30",
    "speeds": {
      "walk": 9,
      "fly": 18,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m, Klettern 9 m",
    "abilities": {
      "strength": 19,
      "dexterity": 10,
      "constitution": 17,
      "intelligence": 12,
      "wisdom": 11,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 3,
      "intelligence": 1,
      "wisdom": 2,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 2
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Drakonisch",
    "gear": null,
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 9 (1W10+4) Hiebschaden plus 3 (1W6) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "1W10+4",
              "type": "slashing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 13; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: 24 (7W6) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:junger-roter-drache",
    "slug": "junger-roter-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Junger roter Drache",
    "typeText": "Großer Drache (chromatisch)",
    "sizes": [
      "large"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 178,
    "hitDice": "17W10+85",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Klettern 12 m",
    "abilities": {
      "strength": 23,
      "dexterity": 10,
      "constitution": 21,
      "intelligence": 14,
      "wisdom": 11,
      "charisma": 19
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 4,
      "constitution": 5,
      "intelligence": 2,
      "wisdom": 4,
      "charisma": 4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 8
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 18,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 10,
    "experience": 5900,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +10, Reichweite 3 m. Treffer: 13 (2W6+6) Hiebschaden plus 3 (1W6) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "3 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W6+6",
              "type": "slashing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 17; jede Kreatur in einem Kegel von neun Metern. Misserfolg: 56 (16W6) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ausgewachsener-roter-drache",
    "slug": "ausgewachsener-roter-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Ausgewachsener roter Drache",
    "typeText": "Riesiger Drache (chromatisch)",
    "sizes": [
      "huge"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 256,
    "hitDice": "19W12+133",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Klettern 12 m",
    "abilities": {
      "strength": 27,
      "dexterity": 10,
      "constitution": 25,
      "intelligence": 16,
      "wisdom": 13,
      "charisma": 23
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 6,
      "constitution": 7,
      "intelligence": 3,
      "wisdom": 7,
      "charisma": 6
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "perception",
        "bonus": 13
      }
    ],
    "initiative": 12,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 23,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 17,
    "experience": 18000,
    "lairExperience": 20000,
    "proficiencyBonus": 6,
    "traits": [
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Zauberwirken ersetzen, um den Zauber Sengender Strahl zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +14, Reichweite 3 m. Treffer: 13 (1W10+8) Hiebschaden plus 5 (2W4) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 14,
          "reach": "3 m",
          "damage": [
            {
              "average": 13,
              "dice": "1W10+8",
              "type": "slashing"
            },
            {
              "average": 5,
              "dice": "2W4",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 21; jede Kreatur in einem Kegel von 18 Metern. Misserfolg: 59 (17W6) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 20, +12 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Befehl (Version des 2. Grades), Magie entdecken, Sengender Strahl\n- **Je 1-mal täglich:** Feuerball",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Feurige Strahlen",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Sengender Strahl zu wirken. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Gebieterische Erscheinung",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Befehl (Version des 2. Grades) zu wirken. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:uralter-roter-drache",
    "slug": "uralter-roter-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Uralter roter Drache",
    "typeText": "Gigantischer Drache (chromatisch)",
    "sizes": [
      "gargantuan"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 22,
    "armorClassNote": null,
    "hitPoints": 507,
    "hitDice": "26W20+234",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Klettern 12 m",
    "abilities": {
      "strength": 30,
      "dexterity": 10,
      "constitution": 29,
      "intelligence": 18,
      "wisdom": 15,
      "charisma": 27
    },
    "savingThrows": {
      "strength": 10,
      "dexterity": 7,
      "constitution": 9,
      "intelligence": 4,
      "wisdom": 9,
      "charisma": 8
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 16
      }
    ],
    "initiative": 14,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 26,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 24,
    "experience": 62000,
    "lairExperience": 75000,
    "proficiencyBonus": 7,
    "traits": [
      {
        "name": "Legendäre Resistenz (4-mal täglich, im Hort 5-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Zauberwirken ersetzen, um den Zauber Sengender Strahl (Version des 3. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +17, Reichweite 4,5 m. Treffer: 19 (2W8+10) Hiebschaden plus 10 (3W6) Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 17,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 19,
              "dice": "2W8+10",
              "type": "slashing"
            },
            {
              "average": 10,
              "dice": "3W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Feuerodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 24; jede Kreatur in einem Kegel von 27 Metern. Misserfolg: 91 (26W6) Feuerschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 23, +15 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Befehl (Version des 2. Grades), Magie entdecken, Sengender Strahl (Version des 3. Grades)\n- **Je 1-mal täglich:** Ausspähung, Feuerball (Version des 6. Grades)",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Feurige Strahlen",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Sengender Strahl (Version des 3. Grades) zu wirken. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Gebieterische Erscheinung",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Befehl (Version des 2. Grades) zu wirken. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:sahuagin-krieger",
    "slug": "sahuagin-krieger",
    "source": "srd521",
    "edition": "2024",
    "name": "Sahuagin-Krieger",
    "typeText": "Mittelgroßer Unhold",
    "sizes": [
      "medium"
    ],
    "type": "fiend",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "4W8+4",
    "speeds": {
      "walk": 9,
      "swim": 12
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 12 m",
    "abilities": {
      "strength": 13,
      "dexterity": 11,
      "constitution": 12,
      "intelligence": 12,
      "wisdom": 13,
      "charisma": 9
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 0,
      "constitution": 1,
      "intelligence": 1,
      "wisdom": 1,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": "Kälte, Säure",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 15,
    "languages": "Sahuaginisch",
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Begrenzt amphibisch",
        "description": "Der Sahuagin kann Luft und Wasser atmen, doch er muss sich mindestens einmal alle vier Stunden ganz im Wasser befinden, um nicht zu ersticken.",
        "attack": null
      },
      {
        "name": "Blutrausch",
        "description": "Der Sahuagin ist bei Angriffswürfen gegen jede Kreatur im Vorteil, die nicht alle Trefferpunkte hat.",
        "attack": null
      },
      {
        "name": "Haifischtelepathie",
        "description": "Der Sahuagin kann auf magische Art Haie im Abstand von bis zu 36 Metern von sich kontrollieren, wozu er spezielle Form von Telepathie nutzt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Sahuagin führt zwei Klauenangriffe aus.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 4 (1W6+1) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W6+1",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Aquatischer Sturmangriff",
        "description": "Der Sahuagin nutzt seine Schwimmbewegungsrate und bewegt sich in gerader Linie auf einen Gegner zu, den er sehen kann.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:salamander",
    "slug": "salamander",
    "source": "srd521",
    "edition": "2024",
    "name": "Salamander",
    "typeText": "Großer Elementar",
    "sizes": [
      "large"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 90,
    "hitDice": "12W10+24",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 18,
      "dexterity": 14,
      "constitution": 15,
      "intelligence": 11,
      "wisdom": 10,
      "charisma": 12
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": 1
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": "Kälte",
    "resistances": null,
    "immunities": "Feuer",
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Urtümlich (Ignal)",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Feueraura",
        "description": "Am Ende jedes Zugs des Salamanders erleidet jede Kreatur seiner Wahl in einer Ausströmung von 1,5 Metern, die vom Salamander ausgeht, 7 (2W6) Feuerschaden.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Salamander führt zwei Flammenspeer-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Umschlingen ersetzen.",
        "attack": null
      },
      {
        "name": "Flammenspeer",
        "description": "Nah- oder Fernkampfangriffswurf: +7, Reichweite 1,5 m oder Reichweite 6/18 m. Treffer: 13 (2W8+4) Stichschaden plus 7 (2W6) Feuerschaden. Treffer oder Fehlschlag: Unmittelbar nach einem Fernkampfangriff kehrt der Speer auf magische Art in die Hand des Salamanders zurück.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 7,
          "reach": "1,5 m oder Reichweite 6/18 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+4",
              "type": "piercing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "fire"
            }
          ]
        }
      },
      {
        "name": "Umschlingen",
        "description": "Stärkerettungswurf: SG 15; eine Kreatur von höchstens großer Größe im Abstand von bis zu drei Metern vom Salamander, die er sehen kann. Misserfolg: 11 (2W6+4) Wuchtschaden plus 7 (2W6) Feuerschaden. Das Ziel wird gepackt (Flucht-SG 14). Solange es gepackt bleibt, ist es außerdem festgesetzt.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:satyr",
    "slug": "satyr",
    "source": "srd521",
    "edition": "2024",
    "name": "Satyr",
    "typeText": "Mittelgroßes Feenwesen",
    "sizes": [
      "medium"
    ],
    "type": "fey",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch neutral",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 31,
    "hitDice": "7W8",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 12,
      "dexterity": 16,
      "constitution": 11,
      "intelligence": 12,
      "wisdom": 10,
      "charisma": 14
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 3,
      "constitution": 0,
      "intelligence": 1,
      "wisdom": 0,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "performance",
        "bonus": 6
      },
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 12,
    "languages": "Elfisch, Gemeinsprache, Sylvanisch",
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Magieresistenz",
        "description": "Der Satyr ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Hufe",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 5 (1W4+3) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, stößt der Satyr es bis zu drei Meter weit in gerader Linie von sich weg.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Verspotten",
        "description": "Weisheitsrettungswurf: SG 12; eine Kreatur im Abstand von bis zu 27 Metern vom Satyr, die er sehen kann. Misserfolg: 5 (1W6+2) psychischer Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:schatten",
    "slug": "schatten",
    "source": "srd521",
    "edition": "2024",
    "name": "Schatten",
    "typeText": "Mittelgroßer Untoter",
    "sizes": [
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 27,
    "hitDice": "5W8+5",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 6,
      "dexterity": 14,
      "constitution": 13,
      "intelligence": 6,
      "wisdom": 10,
      "charisma": 8
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      }
    ],
    "initiative": 2,
    "vulnerabilities": "Gleißend",
    "resistances": "Blitz, Feuer, Kälte, Säure, Schall",
    "immunities": "Gift, Nekrotisch",
    "conditionImmunities": "Bewusstlos, Erschöpft, Festgesetzt, Gelähmt, Gepackt, Liegend, Verängstigt, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amorph",
        "description": "Der Schatten kann sich durch enge Bereiche von nur 2,5 Zentimetern Durchmesser bewegen, ohne zusätzliche Bewegung aufzuwenden.",
        "attack": null
      },
      {
        "name": "Schwach im Sonnenlicht",
        "description": "Im Sonnenlicht ist der Schatten bei W20-Prüfungen im Nachteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Zehrender Streich",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) nekrotischer Schaden, und der Stärkewert des Ziels wird um 1W4 verringert. Wenn sein Stärkewert dadurch auf 0 verringert wird, stirbt das Ziel. Stirbt ein Humanoide durch diesen Angriff, so erhebt sich 1W4 Stunden später ein Schatten aus dem Leichnam.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "necrotic"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Heimlicher Schatten",
        "description": "In dämmrigem Licht oder Dunkelheit führt der Schatten die Verstecken-Aktion aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:schildwaechter",
    "slug": "schildwaechter",
    "source": "srd521",
    "edition": "2024",
    "name": "Schildwächter",
    "typeText": "Großes Konstrukt",
    "sizes": [
      "large"
    ],
    "type": "construct",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 17,
    "armorClassNote": "Initiative –1 (9)",
    "hitPoints": 142,
    "hitDice": "15W10+60",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 18,
      "dexterity": 8,
      "constitution": 18,
      "intelligence": 7,
      "wisdom": 10,
      "charisma": 3
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": -1,
      "constitution": 4,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [],
    "initiative": -1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Bezaubert, Erschöpft, Gelähmt, Verängstigt, Vergiftet, Versteinert",
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Versteht Befehle in allen Sprachen, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 7,
    "experience": 2900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Gebunden",
        "description": "Der Wächter ist auf magische Art an ein Amulett gebunden. Solange der Wächter und sein Amulett sich auf derselben Existenzebene befinden, kann der Träger des Amuletts den Wächter telepathisch zu sich rufen, und der Wächter kennt Richtung und Abstand zum Amulett. Wenn der Wächter sich im Abstand von bis zu 18 Metern vom Träger des Amuletts befindet, wird die Hälfte des Schadens, den der Träger erleidet (aufgerundet), an den Wächter übertragen.",
        "attack": null
      },
      {
        "name": "Regeneration",
        "description": "Der Wächter erhält zu Beginn jedes seiner Züge 10 Trefferpunkte zurück, wenn er noch mindestens 1 Trefferpunkt hat.",
        "attack": null
      },
      {
        "name": "Zauberspeicher",
        "description": "Ein Zauberwirker, der das Amulett des Schildwächters trägt, kann einen Zauber des höchstens 4. Grades im Wächter speichern. Dazu muss der Träger den Zauber auf den Wächter wirken, während er sich im Abstand von bis zu 1,5 Metern vom Wächter befindet. Der Zauber hat dabei keinen Effekt, sondern wird im Wächter gespeichert. Jeder zuvor gespeicherte Zauber geht dabei verloren. Der Wächter kann den Zauber mit den Parametern nach Wahl des ursprünglichen Zauberwirkers wirken, ohne Zauberkomponenten zu benötigen. Sein Attribut zum Zauberwirken ist das des Zauberwirkers. Durch dieses Wirken wird der gespeicherte Zauber verbraucht.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Wächter führt zwei Faustangriffe aus.",
        "attack": null
      },
      {
        "name": "Faust",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 11 (2W6+4) Wuchtschaden plus 7 (2W6) Energieschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "bludgeoning"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "force"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Schutz",
        "description": "Auslöser: Ein Angriffswurf trifft den Träger des Amuletts des Wächters, während der Träger sich im Abstand von bis zu 1,5 Metern vom Wächter befindet. Antwort: Der Träger erhält bis zum Beginn des nächsten Zugs des Wächters einen Bonus von +5 auf seine RK, auch gegen den auslösenden Angriff, sodass dieser möglicherweise misslingt.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:schreckgespenst",
    "slug": "schreckgespenst",
    "source": "srd521",
    "edition": "2024",
    "name": "Schreckgespenst",
    "typeText": "Mittelgroßer Untoter",
    "sizes": [
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "5W8",
    "speeds": {
      "walk": 9,
      "fly": 15
    },
    "hover": true,
    "speedText": "9 m, Fliegen 15 m (Schweben)",
    "abilities": {
      "strength": 1,
      "dexterity": 14,
      "constitution": 11,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 11
    },
    "savingThrows": {
      "strength": -5,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": "Blitz, Feuer, Hieb, Kälte, Säure, Schall, Stich, Wucht",
    "immunities": "Gift, Nekrotisch",
    "conditionImmunities": "Bewusstlos, Bezaubert, Erschöpft, Festgesetzt, Gelähmt, Gepackt, Liegend, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Versteht Gemeinsprache und eine weitere Sprache, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Empfindlich gegenüber Sonnenlicht",
        "description": "Im Sonnenlicht ist das Schreckgespenst bei Angriffs- und Attributswürfen im Nachteil.",
        "attack": null
      },
      {
        "name": "Körperlose Bewegung",
        "description": "Das Schreckgespenst kann sich durch andere Kreaturen und Gegenstände bewegen, als wären sie schwieriges Gelände. Es erleidet 5 (1W10) Energieschaden, wenn es den Zug in einem Gegenstand beendet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Lebensentzug",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 7 (2W6) nekrotischer Schaden. Wenn das Ziel eine Kreatur ist, wird sein Trefferpunktemaximum um einen Betrag in Höhe des erlittenen Schadens verringert.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "2W6",
              "type": "necrotic"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:schreckhahn",
    "slug": "schreckhahn",
    "source": "srd521",
    "edition": "2024",
    "name": "Schreckhahn",
    "typeText": "Kleine Monstrosität",
    "sizes": [
      "small"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "5W6+5",
    "speeds": {
      "walk": 6,
      "fly": 12
    },
    "hover": false,
    "speedText": "6 m, Fliegen 12 m",
    "abilities": {
      "strength": 6,
      "dexterity": 12,
      "constitution": 12,
      "intelligence": 2,
      "wisdom": 13,
      "charisma": 5
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": "Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Versteinernder Biss",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 3 (1W4+1) Stichschaden. Wenn das Ziel eine Kreatur ist, erleidet es den folgenden Effekt: Konstitutionsrettungswurf: SG 11. Erster Misserfolg: Das Ziel ist festgesetzt. Es wiederholt den Rettungswurf am Ende seines nächsten Zugs, sofern es auch dann noch festgesetzt ist. Bei einem Erfolg endet der Effekt bei ihm. Zweiter Misserfolg: Das Ziel ist nicht mehr festgesetzt, sondern 24 Stunden lang versteinert.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 3,
              "dice": "1W4+1",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:schwarzer-drachennestling",
    "slug": "schwarzer-drachennestling",
    "source": "srd521",
    "edition": "2024",
    "name": "Schwarzer Drachennestling",
    "typeText": "Mittelgroßer Drache (chromatisch)",
    "sizes": [
      "medium"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 33,
    "hitDice": "6W8+6",
    "speeds": {
      "walk": 9,
      "fly": 18,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m, Schwimmen 9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 14,
      "constitution": 13,
      "intelligence": 10,
      "wisdom": 11,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 4,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 2,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Säure",
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Drakonisch",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Hiebschaden plus 2 (1W4) Säureschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "slashing"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "acid"
            }
          ]
        }
      },
      {
        "name": "Säureodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 11; jede Kreatur in einer 4,5 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 22 (5W8) Säureschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:junger-schwarzer-drache",
    "slug": "junger-schwarzer-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Junger schwarzer Drache",
    "typeText": "Großer Drache (chromatisch)",
    "sizes": [
      "large"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 127,
    "hitDice": "15W10+45",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Schwimmen 12 m",
    "abilities": {
      "strength": 19,
      "dexterity": 14,
      "constitution": 17,
      "intelligence": 12,
      "wisdom": 11,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 5,
      "constitution": 3,
      "intelligence": 1,
      "wisdom": 3,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Säure",
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m, Dunkelsicht 36 m",
    "passivePerception": 16,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 7,
    "experience": 2900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 9 (2W4+4) Hiebschaden plus 3 (1W6) Säureschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 9,
              "dice": "2W4+4",
              "type": "slashing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "acid"
            }
          ]
        }
      },
      {
        "name": "Säureodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 14; jede Kreatur in einer neun Meter langen, 1,5 Meter breiten Linie. Misserfolg: 49 (14W6) Säureschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ausgewachsener-schwarzer-drache",
    "slug": "ausgewachsener-schwarzer-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Ausgewachsener schwarzer Drache",
    "typeText": "Riesiger Drache (chromatisch)",
    "sizes": [
      "huge"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 195,
    "hitDice": "17W12+85",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Schwimmen 12 m",
    "abilities": {
      "strength": 23,
      "dexterity": 14,
      "constitution": 21,
      "intelligence": 14,
      "wisdom": 13,
      "charisma": 19
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 7,
      "constitution": 5,
      "intelligence": 2,
      "wisdom": 6,
      "charisma": 4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 11
      }
    ],
    "initiative": 12,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Säure",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 21,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 14,
    "experience": 11500,
    "lairExperience": 13000,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Zauberwirken ersetzen, um den Zauber Säurepfeil (Version des 3. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +11, Reichweite 3 m. Treffer: 13 (2W6+6) Hiebschaden plus 4 (1W8) Säureschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 11,
          "reach": "3 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W6+6",
              "type": "slashing"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "acid"
            }
          ]
        }
      },
      {
        "name": "Säureodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 18; jede Kreatur in einer 18 Meter langen, 1,5 Meter breiten Linie. Misserfolg: 54 (12W8) Säureschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauber rettungswurf-SG 17, +9 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Furcht, Magie entdecken, Säurepfeil (Version des 3. Grades)\n- **Je 1-mal täglich:** Ätzkugel, Mit Toten sprechen",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Furchterregende Präsenz",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Furcht zu wirken. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Insektenwolke",
        "description": "Geschicklichkeitsrettungswurf: SG 17; eine Kreatur im Abstand von bis zu 36 Metern vom Drachen, die er sehen kann. Misserfolg: 22 (4W10) Giftschaden, und das Ziel ist bis zum Ende seines nächsten Zugs bei Rettungswürfen zum Aufrechterhalten der Konzentration im Nachteil. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:uralter-schwarzer-drache",
    "slug": "uralter-schwarzer-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Uralter schwarzer Drache",
    "typeText": "Gigantischer Drache (chromatisch)",
    "sizes": [
      "gargantuan"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 22,
    "armorClassNote": null,
    "hitPoints": 367,
    "hitDice": "21W20+147",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Schwimmen 12 m",
    "abilities": {
      "strength": 27,
      "dexterity": 14,
      "constitution": 25,
      "intelligence": 16,
      "wisdom": 15,
      "charisma": 22
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 9,
      "constitution": 7,
      "intelligence": 3,
      "wisdom": 9,
      "charisma": 6
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 9
      },
      {
        "skill": "perception",
        "bonus": 16
      }
    ],
    "initiative": 16,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Säure",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 26,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 21,
    "experience": 33000,
    "lairExperience": 41000,
    "proficiencyBonus": 7,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Drache kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (4-mal täglich, im Hort 5-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Zauberwirken ersetzen, um den Zauber Säurepfeil (Version des 4. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +15, Reichweite 4,5 m. Treffer: 17 (2W8+8) Hiebschaden plus 9 (2W8) Säureschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 15,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 17,
              "dice": "2W8+8",
              "type": "slashing"
            },
            {
              "average": 9,
              "dice": "2W8",
              "type": "acid"
            }
          ]
        }
      },
      {
        "name": "Säureodem (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 22; jede Kreatur in einer 27 Meter langen, drei Meter breiten Linie. Misserfolg: 67 (15W8) Säureschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauber rettungswurf-SG 21, +13 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Furcht, Magie entdecken, Säurepfeil (Version des 4. Grades)\n- **Je 1-mal täglich:** Ätzkugel (Version des 5. Grades), Mit Toten sprechen, Untote erschaffen",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Furchterregende Präsenz",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Furcht zu wirken. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Insektenwolke",
        "description": "Geschicklichkeitsrettungswurf: SG 21; eine Kreatur im Abstand von bis zu 36 Metern, die der Drache sehen kann. Misserfolg: 33 (6W10) Giftschaden, und das Ziel ist bis zum Ende seines nächsten Zugs bei Rettungswürfen zum Aufrechterhalten der Konzentration im Nachteil. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:schwarzer-blob",
    "slug": "schwarzer-blob",
    "source": "srd521",
    "edition": "2024",
    "name": "Schwarzer Blob",
    "typeText": "Großer Schlick",
    "sizes": [
      "large"
    ],
    "type": "ooze",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 7,
    "armorClassNote": null,
    "hitPoints": 68,
    "hitDice": "8W10+24",
    "speeds": {
      "walk": 6,
      "climb": 6
    },
    "hover": false,
    "speedText": "6 m, Klettern 6 m",
    "abilities": {
      "strength": 16,
      "dexterity": 5,
      "constitution": 16,
      "intelligence": 1,
      "wisdom": 6,
      "charisma": 1
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": -3,
      "constitution": 3,
      "intelligence": -5,
      "wisdom": -2,
      "charisma": -5
    },
    "skills": [],
    "initiative": -3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Blitz, Hieb, Kälte, Säure",
    "conditionImmunities": "Bezaubert, Erschöpft, Festgesetzt, Gepackt, Liegend, Taub, Verängstigt",
    "senses": "Blindsicht 18 m",
    "passivePerception": 8,
    "languages": null,
    "gear": null,
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amorph",
        "description": "Der Blob kann sich durch enge Bereiche von nur 2,5 Zentimetern Durchmesser bewegen, ohne zusätzliche Bewegung aufzuwenden.",
        "attack": null
      },
      {
        "name": "Korrosive Form",
        "description": "Eine Kreatur, die den Blob mit einem Nahkampfangriffswurf trifft, erleidet 4 (1W8) Säureschaden. Nichtmagische Geschosse werden zerstört, sobald sie den Blob getroffen und Schaden bewirkt haben. Jede nichtmagische Waffe erleidet einen kumulativen Malus von −1 auf Angriffswürfe, sobald sie dem Blob Schaden zugefügt hat und in Kontakt mit ihm gekommen ist. Wenn der Malus −5 erreicht, wird die Waffe zerstört. Der Malus kann aufgehoben werden, indem der Zauber Ausbessern auf die Waffe gewirkt wird.\n\nDer Blob kann sich binnen einer Minute durch 60 Zentimeter starkes nichtmagisches Holz oder Metall fressen.",
        "attack": null
      },
      {
        "name": "Spinnenklettern",
        "description": "Der Blob kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Auflösender Scheinfuß",
        "description": "Nahkampfangriffswurf: +5, Reichweite 3 m. Treffer: 17 (4W6+3) Säureschaden. Nichtmagische Rüstung, die vom Ziel getragen wird, erhält einen Malus von −1 auf die RK, die sie bietet. Die Rüstung wird zerstört, wenn der Malus ihre RK auf 10 verringert. Der Malus kann aufgehoben werden, indem der Zauber Ausbessern auf die Rüstung gewirkt wird.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "3 m",
          "damage": [
            {
              "average": 17,
              "dice": "4W6+3",
              "type": "acid"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Zerteilen",
        "description": "Auslöser: Der Blob ist von mittelgroßer oder großer Größe, hat mindestens 10 Trefferpunkte und wird blutig oder erleidet Blitz- oder Hiebschaden. Antwort: Der Blob teilt sich in zwei neue schwarze Blobs auf. Jeder neue Blob ist um eine Größenkategorie kleiner als der ursprüngliche Blob und handelt bei seiner Initiative. Die Trefferpunkte des ursprünglichen Blobs werden gleichmäßig auf die neuen Blobs verteilt (abgerundet).",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:seeoger",
    "slug": "seeoger",
    "source": "srd521",
    "edition": "2024",
    "name": "Seeoger",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 45,
    "hitDice": "6W10+12",
    "speeds": {
      "walk": 3,
      "swim": 12
    },
    "hover": false,
    "speedText": "3 m, Schwimmen 12 m",
    "abilities": {
      "strength": 18,
      "dexterity": 15,
      "constitution": 15,
      "intelligence": 8,
      "wisdom": 10,
      "charisma": 9
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": -1,
      "wisdom": 0,
      "charisma": -1
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Abyssisch, Urtümlich (Aqual)",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Seeoger kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Seeoger führt zwei Angriffe mit Biss, Harpune und Klauen in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 6 (1W4+4) Stichschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Seeogers vergiftet.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W4+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Harpune",
        "description": "Nah- oder Fernkampfangriffswurf: +6, Reichweite 1,5 m oder Reichweite 6/18 m. Treffer: 11 (2W6+4) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, zieht der Seeoger es bis zu 4,5 Meter weit in gerader Linie auf sich zu.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 6,
          "reach": "1,5 m oder Reichweite 6/18 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 9 (2W4+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "2W4+4",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:seevettel",
    "slug": "seevettel",
    "source": "srd521",
    "edition": "2024",
    "name": "Seevettel",
    "typeText": "Mittelgroßes Feenwesen",
    "sizes": [
      "medium"
    ],
    "type": "fey",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 52,
    "hitDice": "7W8+21",
    "speeds": {
      "walk": 9,
      "swim": 12
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 12 m",
    "abilities": {
      "strength": 16,
      "dexterity": 13,
      "constitution": 16,
      "intelligence": 12,
      "wisdom": 12,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 3,
      "intelligence": 1,
      "wisdom": 1,
      "charisma": 1
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 11,
    "languages": "Gemeinsprache, Riesisch, Urtümlich (Aqual)",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Die Vettel kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Böses Erscheinungsbild",
        "description": "Weisheitsrettungswurf: SG 11; alle Tiere und Humanoiden, die ihren Zug im Abstand von bis zu neun Metern von der Vettel beginnen und die wahre Gestalt der Vettel sehen können. Misserfolg: Das Ziel ist bis zum Beginn seines nächsten Zugs verängstigt. Erfolg: Das Ziel ist 24 Stunden lang gegen das Böse Erscheinungsbild dieser Vettel immun.",
        "attack": null
      },
      {
        "name": "Zirkelmagie",
        "description": "Wenn die Vettel sich im Abstand von bis zu neun Metern von mindestens zwei Vettel-Verbündeten befindet, kann sie einen der folgenden Zauber mit dem normalen Zeitaufwand und Intelligenz als Attribut zum Zauberwirken wirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 11): Ausspähung, Gegenstand aufspüren, Identifizieren, Unsichtbarer Diener, Vertrauten finden oder Vorahnung. Die Vettel muss eine lange Rast beenden, ehe sie dieses Merkmal erneut verwenden kann, um den Zauber zu wirken.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 10 (2W6+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Illusionäres Erscheinungsbild",
        "description": "Die Vettel wirkt den Zauber Selbstverkleidung mit Konstitution als Attribut zum Zauberwirken (Zauberrettungswurf-SG 13). Die Wirkungsdauer des Zaubers beträgt 24 Stunden.",
        "attack": null
      },
      {
        "name": "Todesstarren (Aufladung 5–6)",
        "description": "Weisheitsrettungswurf: SG 11; eine verängstigte Kreatur im Abstand von bis zu neun Metern von der Vettel, die von der Vettel gesehen werden kann. Misserfolg: Wenn das Ziel höchstens 20 Trefferpunkte hat, sinken seine Trefferpunkte auf 0. Anderenfalls erleidet das Ziel 13 (3W8) psychischen Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:seiler",
    "slug": "seiler",
    "source": "srd521",
    "edition": "2024",
    "name": "Seiler",
    "typeText": "Große Aberration",
    "sizes": [
      "large"
    ],
    "type": "aberration",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 20,
    "armorClassNote": null,
    "hitPoints": 93,
    "hitDice": "11W10+33",
    "speeds": {
      "walk": 3,
      "climb": 6
    },
    "hover": false,
    "speedText": "3 m, Klettern 6 m",
    "abilities": {
      "strength": 18,
      "dexterity": 8,
      "constitution": 17,
      "intelligence": 7,
      "wisdom": 16,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": -1,
      "constitution": 3,
      "intelligence": -2,
      "wisdom": 3,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 16,
    "languages": null,
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Spinnenklettern",
        "description": "Der Seiler kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Seiler führt zwei Tentakelangriffe aus, setzt Einholen ein und führt zwei Bissangriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 17 (3W8+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 17,
              "dice": "3W8+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Tentakel",
        "description": "Nahkampfangriffswurf: +7, Reichweite 18 m. Treffer: Das Ziel wird von einem der sechs Tentakel gepackt (Flucht-SG 14). Solange es gepackt bleibt, ist es außerdem vergiftet.\n\nDas Tentakel kann beschädigt werden (er besitzt eine RK von 20, 10 TP und ist gegen Gift- und psychischen Schaden immun). Wird das Tentakel zerstört, so muss er eine gepackte Kreatur loslassen. Wird das Tentakel beschädigt, so erleidet der Seiler dadurch keinen Schaden. Ein zerstörtes Tentakel wächst zu Beginn des nächsten Zugs des Seilers nach.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "18 m",
          "damage": []
        }
      },
      {
        "name": "Einholen",
        "description": "Der Seiler zieht jede Kreatur, die er gepackt hält, bis zu neun Meter weit in gerader Linie auf sich zu.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:silberdrachennestling",
    "slug": "silberdrachennestling",
    "source": "srd521",
    "edition": "2024",
    "name": "Silberdrachennestling",
    "typeText": "Mittelgroßer Drache (metallisch)",
    "sizes": [
      "medium"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 45,
    "hitDice": "6W8+18",
    "speeds": {
      "walk": 9,
      "fly": 18
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m",
    "abilities": {
      "strength": 19,
      "dexterity": 10,
      "constitution": 17,
      "intelligence": 12,
      "wisdom": 11,
      "charisma": 15
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 3,
      "intelligence": 1,
      "wisdom": 2,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 2
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Kälte",
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Drakonisch",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 9 (1W10+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "1W10+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Kälteodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 13; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: 18 (4W8) Kälteschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Lähmender Odem",
        "description": "Konstitutionsrettungswurf: SG 13; jede Kreatur in einem Kegel von 4,5 Metern. Erster Misserfolg: Das Ziel ist bis zum Ende seines nächsten Zugs kampfunfähig. Dann wiederholt es den Rettungswurf. Zweiter Misserfolg: Das Ziel ist gelähmt und wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Nach einer Minute besteht es den Rettungswurf automatisch.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:junger-silberdrache",
    "slug": "junger-silberdrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Junger Silberdrache",
    "typeText": "Großer Drache (metallisch)",
    "sizes": [
      "large"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 168,
    "hitDice": "16W10+80",
    "speeds": {
      "walk": 12,
      "fly": 24
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m",
    "abilities": {
      "strength": 23,
      "dexterity": 10,
      "constitution": 21,
      "intelligence": 14,
      "wisdom": 11,
      "charisma": 19
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 4,
      "constitution": 5,
      "intelligence": 2,
      "wisdom": 4,
      "charisma": 4
    },
    "skills": [
      {
        "skill": "history",
        "bonus": 6
      },
      {
        "skill": "perception",
        "bonus": 8
      },
      {
        "skill": "stealth",
        "bonus": 4
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Kälte",
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 18,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 9,
    "experience": 5000,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Lähmender Odem ersetzen.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +10, Reichweite 3 m. Treffer: 15 (2W8+6) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "3 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W8+6",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Kälteodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 17; jede Kreatur in einem Kegel von neun Metern. Misserfolg: 49 (11W8) Kälteschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Lähmender Odem",
        "description": "Konstitutionsrettungswurf: SG 17; jede Kreatur in einem Kegel von neun Metern. Erster Misserfolg: Das Ziel ist bis zum Ende seines nächsten Zugs kampfunfähig. Dann wiederholt es den Rettungswurf. Zweiter Misserfolg: Das Ziel ist gelähmt und wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Nach einer Minute besteht es den Rettungswurf automatisch.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ausgewachsener-silberdrache",
    "slug": "ausgewachsener-silberdrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Ausgewachsener Silberdrache",
    "typeText": "Riesiger Drache (metallisch)",
    "sizes": [
      "huge"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 216,
    "hitDice": "16W12+112",
    "speeds": {
      "walk": 12,
      "fly": 24
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m",
    "abilities": {
      "strength": 27,
      "dexterity": 10,
      "constitution": 25,
      "intelligence": 16,
      "wisdom": 13,
      "charisma": 22
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 5,
      "constitution": 7,
      "intelligence": 3,
      "wisdom": 6,
      "charisma": 6
    },
    "skills": [
      {
        "skill": "history",
        "bonus": 8
      },
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 11
      }
    ],
    "initiative": 10,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Kälte",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 21,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 16,
    "experience": 15000,
    "lairExperience": 18000,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von (A) Lähmender Odem oder (B) Zauberwirken ersetzen, um den Zauber Eismesser zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +13, Reichweite 3 m. Treffer: 17 (2W8+8) Hiebschaden plus 4 (1W8) Kälteschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 13,
          "reach": "3 m",
          "damage": [
            {
              "average": 17,
              "dice": "2W8+8",
              "type": "slashing"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "cold"
            }
          ]
        }
      },
      {
        "name": "Kälteodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 20; jede Kreatur in einem Kegel von 18 Metern. Misserfolg: 54 (12W8) Kälteschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Lähmender Odem",
        "description": "Konstitutionsrettungswurf: SG 20; jede Kreatur in einem Kegel von 18 Metern. Erster Misserfolg: Das Ziel ist bis zum Ende seines nächsten Zugs kampfunfähig. Dann wiederholt es den Rettungswurf. Zweiter Misserfolg: Das Ziel ist gelähmt und wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Nach einer Minute besteht es den Rettungswurf automatisch.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 19, +11 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Eismesser, Gestaltwandel (nur in Tier- oder humanoider Gestalt; durch den Zauber werden keine temporären Trefferpunkte erhalten, und zum Aufrechterhalten des Zaubers sind weder Konzentration noch temporäre Trefferpunkte erforderlich), Magie entdecken, Monster festhalten\n- **Je 1-mal täglich:** Eissturm (Version des 5. Grades), Zone der Wahrheit",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Kälte",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Monster festhalten zu wirken. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Kältesturm",
        "description": "Geschicklichkeitsrettungswurf: SG 19; jede Kreatur in einer 18 Meter langen, drei Meter breiten Linie. Misserfolg: 14 (4W6) Kälteschaden, und das Ziel wird bis zu neun Meter weit in gerader Linie vom Drachen weggestoßen. Erfolg: Nur halber Schaden. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:uralter-silberdrache",
    "slug": "uralter-silberdrache",
    "source": "srd521",
    "edition": "2024",
    "name": "Uralter Silberdrache",
    "typeText": "Gigantischer Drache (metallisch)",
    "sizes": [
      "gargantuan"
    ],
    "type": "dragon",
    "tags": [
      "metallisch"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 22,
    "armorClassNote": null,
    "hitPoints": 468,
    "hitDice": "24W20+216",
    "speeds": {
      "walk": 12,
      "fly": 24
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m",
    "abilities": {
      "strength": 30,
      "dexterity": 10,
      "constitution": 29,
      "intelligence": 18,
      "wisdom": 15,
      "charisma": 26
    },
    "savingThrows": {
      "strength": 10,
      "dexterity": 7,
      "constitution": 9,
      "intelligence": 4,
      "wisdom": 9,
      "charisma": 8
    },
    "skills": [
      {
        "skill": "history",
        "bonus": 11
      },
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 16
      }
    ],
    "initiative": 14,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Kälte",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 26,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 23,
    "experience": 50000,
    "lairExperience": 62000,
    "proficiencyBonus": 7,
    "traits": [
      {
        "name": "Legendäre Resistenz (4-mal täglich, im Hort 5-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von (A) Lähmender Odem oder (B) Zauberwirken ersetzen, um den Zauber Eismesser (Version des 2. Grades) zu wirken.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +17, Reichweite 4,5 m. Treffer: 19 (2W8+10) Hiebschaden plus 9 (2W8) Kälteschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 17,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 19,
              "dice": "2W8+10",
              "type": "slashing"
            },
            {
              "average": 9,
              "dice": "2W8",
              "type": "cold"
            }
          ]
        }
      },
      {
        "name": "Kälteodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 24; jede Kreatur in einem Kegel von 27 Metern. Misserfolg: 67 (15W8) Kälteschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Lähmender Odem",
        "description": "Konstitutionsrettungswurf: SG 24; jede Kreatur in einem Kegel von 27 Metern. Erster Misserfolg: Das Ziel ist bis zum Ende seines nächsten Zugs kampfunfähig. Dann wiederholt es den Rettungswurf. Zweiter Misserfolg: Das Ziel ist gelähmt und wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Nach einer Minute besteht es den Rettungswurf automatisch.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Drache wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 23, +15 auf Treffer mit Zauberangriffen):\n\n- **Beliebig oft:** Eismesser (Version des 2. Grades), Gestaltwandel (nur in Tier- oder humanoider Gestalt; durch den Zauber werden keine temporären Trefferpunkte erhalten, und zum Aufrechterhalten des Zaubers sind weder Konzentration noch temporäre Trefferpunkte erforderlich), Magie entdecken, Monster festhalten\n- **Je 1-mal täglich:** Eissturm (Version des 7. Grades), Teleportieren, Wetterkontrolle, Zone der Wahrheit",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Kälte",
        "description": "Der Drache setzt Zauberwirken ein, um den Zauber Monster festhalten zu wirken. Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Kältesturm",
        "description": "Geschicklichkeitsrettungswurf: SG 23; jede Kreatur in einer 18 Meter langen, drei Meter breiten Linie. Misserfolg: 14 (4W6) Kälteschaden, und das Ziel wird bis zu neun Meter weit in gerader Linie vom Drachen weggestoßen. Erfolg: Nur halber Schaden. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:skelett",
    "slug": "skelett",
    "source": "srd521",
    "edition": "2024",
    "name": "Skelett",
    "typeText": "Mittelgroßer Untoter",
    "sizes": [
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 13,
    "hitDice": "2W8+4",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 10,
      "dexterity": 16,
      "constitution": 15,
      "intelligence": 6,
      "wisdom": 8,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 3,
      "constitution": 2,
      "intelligence": -2,
      "wisdom": -1,
      "charisma": -3
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": "Wucht",
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Erschöpft, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 9,
    "languages": "Versteht Gemeinsprache und eine weitere Sprache, kann jedoch nicht sprechen",
    "gear": "Kurzbogen, Kurzschwert",
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Kurzschwert",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Kurzbogen",
        "description": "Fernkampfangriffswurf: +5, Reichweite 24/96 m. Treffer: 6 (1W6+3) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 5,
          "reach": "24/96 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:streitross-skelett",
    "slug": "streitross-skelett",
    "source": "srd521",
    "edition": "2024",
    "name": "Streitross-Skelett",
    "typeText": "Großer Untoter",
    "sizes": [
      "large"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "3W10+6",
    "speeds": {
      "walk": 18
    },
    "hover": false,
    "speedText": "18 m",
    "abilities": {
      "strength": 18,
      "dexterity": 12,
      "constitution": 15,
      "intelligence": 2,
      "wisdom": 8,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 1,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": -1,
      "charisma": -3
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": "Wucht",
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Erschöpft, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 9,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Hufe",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 7 (1W6+4) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist und das Skelett sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, wird das Ziel umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W6+4",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:minotaurus-skelett",
    "slug": "minotaurus-skelett",
    "source": "srd521",
    "edition": "2024",
    "name": "Minotaurus-Skelett",
    "typeText": "Großer Untoter",
    "sizes": [
      "large"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 45,
    "hitDice": "6W10+12",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 18,
      "dexterity": 11,
      "constitution": 15,
      "intelligence": 6,
      "wisdom": 8,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 0,
      "constitution": 2,
      "intelligence": -2,
      "wisdom": -1,
      "charisma": -3
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": "Wucht",
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Erschöpft, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 9,
    "languages": "Versteht Abyssisch, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Hieb",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 15 (2W10+4) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W10+4",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Zerfleischen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 11 (2W6+4) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist und das Skelett sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, erleidet das Ziel zusätzlich 9 (2W8) Stichschaden, wird umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:solar",
    "slug": "solar",
    "source": "srd521",
    "edition": "2024",
    "name": "Solar",
    "typeText": "Großes celestisches Wesen (Engel)",
    "sizes": [
      "large"
    ],
    "type": "celestial",
    "tags": [
      "Engel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 21,
    "armorClassNote": null,
    "hitPoints": 297,
    "hitDice": "22W10+176",
    "speeds": {
      "walk": 15,
      "fly": 45
    },
    "hover": true,
    "speedText": "15 m, Fliegen 45 m (Schweben)",
    "abilities": {
      "strength": 26,
      "dexterity": 22,
      "constitution": 26,
      "intelligence": 25,
      "wisdom": 25,
      "charisma": 30
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 6,
      "constitution": 8,
      "intelligence": 7,
      "wisdom": 7,
      "charisma": 10
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 14
      }
    ],
    "initiative": 20,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift, Gleißend",
    "conditionImmunities": "Bezaubert, Erschöpft, Verängstigt, Vergiftet",
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 24,
    "languages": "Alle; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 21,
    "experience": 33000,
    "lairExperience": null,
    "proficiencyBonus": 7,
    "traits": [
      {
        "name": "Göttliches Bewusstsein",
        "description": "Der Solar erkennt, wenn er eine Lüge hört.",
        "attack": null
      },
      {
        "name": "Erhabene Genesung",
        "description": "Wenn der Solar außerhalb des Bergs Celestia stirbt, verschwindet sein Körper. Der Solar erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo am Berg Celestia aufersteht.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (4-mal täglich)",
        "description": "Wenn der Solar bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Solar ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Solar führt zwei Fliegendes-Schwert-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Bogen des Tötens ersetzen.",
        "attack": null
      },
      {
        "name": "Fliegendes Schwert",
        "description": "Nah- oder Fernkampfangriffswurf: +15, Reichweite 3 m oder Reichweite 36 m. Treffer: 22 (4W6+8) Hiebschaden plus 36 (8W8) gleißender Schaden. Treffer oder Fehlschlag: Unmittelbar nach einem Fernkampfangriff kehrt das Schwert auf magische Art in die Hand des Solars zurück oder schwebt im Abstand von bis zu 1,5 Metern von ihm.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 15,
          "reach": "3 m oder Reichweite 36 m",
          "damage": [
            {
              "average": 22,
              "dice": "4W6+8",
              "type": "slashing"
            },
            {
              "average": 36,
              "dice": "8W8",
              "type": "radiant"
            }
          ]
        }
      },
      {
        "name": "Bogen des Tötens",
        "description": "Geschicklichkeitsrettungswurf: SG 21; eine Kreatur im Abstand von bis zu 180 Metern vom Solar, die er sehen kann. Misserfolg: Wenn die Kreatur höchstens 100 Trefferpunkte hat, stirbt sie. Anderenfalls erleidet das Ziel 24 (4W8+6) Stichschaden plus 36 (8W8) gleißenden Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Solar wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 25):\n\n- **Beliebig oft:** Gutes und Böses entdecken\n- **Je 1-mal täglich:** Auferstehung, Gutes und Böses bannen, Heiliges Gespräch, Wetterkontrolle",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Göttlicher Beistand (3-mal täglich)",
        "description": "Der Solar wirkt einen der Zauber Fluch brechen, Schwache Genesung oder Wunden heilen (Version des 2. Grades). Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3. Unmittelbar nach dem Zug einer anderen Kreatur kann der Solar eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Solar wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Blendender Blick",
        "description": "Konstitutionsrettungswurf: SG 25; eine Kreatur im Abstand von bis zu 36 Metern vom Solar, die er sehen kann. Misserfolg: Das Ziel ist eine Minute lang blind. Erfolg oder Misserfolg: Der Solar kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Gleißendes Teleportieren",
        "description": "Der Solar teleportiert sich bis zu 18 Meter weit in einen freien Bereich, den er sehen kann. Geschicklichkeitsrettungswurf: SG 25; jede Kreatur in einer Ausströmung von drei Metern, die vom Solar an seinem Zielbereich ausgeht. Misserfolg: 11 (2W10) gleißender Schaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:spaeher",
    "slug": "spaeher",
    "source": "srd521",
    "edition": "2024",
    "name": "Späher",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 16,
    "hitDice": "3W8+3",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 11,
      "dexterity": 14,
      "constitution": 12,
      "intelligence": 11,
      "wisdom": 13,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 1,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "nature",
        "bonus": 4
      },
      {
        "skill": "survival",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 15,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": "Kurzschwert, Langbogen, Lederrüstung",
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Späher führt zwei Angriffe mit Kurzschwert oder Langbogen in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Kurzschwert",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Langbogen",
        "description": "Fernkampfangriffswurf: +4, Reichweite 45/180 m. Treffer: 6 (1W8+2) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 4,
          "reach": "45/180 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:sphinx-des-wunders",
    "slug": "sphinx-des-wunders",
    "source": "srd521",
    "edition": "2024",
    "name": "Sphinx des Wunders",
    "typeText": "Winziges celestisches Wesen",
    "sizes": [
      "tiny"
    ],
    "type": "celestial",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 24,
    "hitDice": "7W4+7",
    "speeds": {
      "walk": 6,
      "fly": 12
    },
    "hover": false,
    "speedText": "6 m, Fliegen 12 m",
    "abilities": {
      "strength": 6,
      "dexterity": 17,
      "constitution": 13,
      "intelligence": 15,
      "wisdom": 12,
      "charisma": 11
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": 2,
      "wisdom": 1,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "arcana",
        "bonus": 4
      },
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "religion",
        "bonus": 4
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Gleißend, Nekrotisch, Psychisch",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 11,
    "languages": "Celestisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Magieresistenz",
        "description": "Die Sphinx ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 5 (1W4+3) Hiebschaden plus 7 (2W6) gleißender Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "slashing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "radiant"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Ausbruch der Genialität (2-mal täglich)",
        "description": "Auslöser: Die Sphinx oder eine andere Kreatur im Abstand von bis zu neun Metern führt einen Attributswurf oder einen Rettungswurf aus. Antwort: Die Sphinx fügt dem Wurf 2 hinzu.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:sphinx-der-tapferkeit",
    "slug": "sphinx-der-tapferkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Sphinx der Tapferkeit",
    "typeText": "Großes celestisches Wesen",
    "sizes": [
      "large"
    ],
    "type": "celestial",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen neutral",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 199,
    "hitDice": "19W10+95",
    "speeds": {
      "walk": 12,
      "fly": 18
    },
    "hover": false,
    "speedText": "12 m, Fliegen 18 m",
    "abilities": {
      "strength": 22,
      "dexterity": 10,
      "constitution": 20,
      "intelligence": 16,
      "wisdom": 23,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 6,
      "constitution": 11,
      "intelligence": 9,
      "wisdom": 12,
      "charisma": 4
    },
    "skills": [
      {
        "skill": "arcana",
        "bonus": 9
      },
      {
        "skill": "religion",
        "bonus": 15
      },
      {
        "skill": "perception",
        "bonus": 12
      }
    ],
    "initiative": 12,
    "vulnerabilities": null,
    "resistances": "Gleißend, Nekrotisch",
    "immunities": "Psychisch",
    "conditionImmunities": "Bezaubert, Verängstigt",
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 22,
    "languages": "Celestisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 17,
    "experience": 18000,
    "lairExperience": 20000,
    "proficiencyBonus": 6,
    "traits": [
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn die Sphinx bei einem Rettungswurf scheitert, kann sie beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      },
      {
        "name": "Undurchschaubar",
        "description": "Ohne ihre Erlaubnis kann keine Magie die Sphinx aus der Ferne beobachten oder ihre Gedanken erkennen. Weisheitswürfe (Motiv erkennen) zum Ermitteln ihrer Absichten oder ihrer Aufrichtigkeit sind im Nachteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Sphinx führt zwei Klauenangriffe aus und setzt Brüllen ein.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +12, Reichweite 1,5 m. Treffer: 20 (4W6+6) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 12,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 20,
              "dice": "4W6+6",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Brüllen (3-mal täglich)",
        "description": "Die Sphinx stößt ein magisches Brüllen aus. Wann immer sie brüllt, hat das Brüllen einen anderen Effekt, wie unten beschrieben (die Sequenz wird nach einer langen Rast zurückgesetzt):",
        "attack": null
      },
      {
        "name": "Erstes Brüllen",
        "description": "Weisheitsrettungswurf: SG 20; jeder Gegner in einer Ausströmung von 150 Metern, die von der Sphinx ausgeht. Misserfolg: Das Ziel ist eine Minute lang verängstigt.",
        "attack": null
      },
      {
        "name": "Zweites Brüllen",
        "description": "Weisheitsrettungswurf: SG 20; jeder Gegner in einer Ausströmung von 150 Metern, die von der Sphinx ausgeht. Misserfolg: Das Ziel ist gelähmt und wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Nach einer Minute besteht es den Rettungswurf automatisch.",
        "attack": null
      },
      {
        "name": "Drittes Brüllen",
        "description": "Konstitutionsrettungswurf: SG 20; jeder Gegner in einer Ausströmung von 150 Metern, die von der Sphinx ausgeht. Misserfolg: 44 (8W10)\n\nSchallschaden, und das Ziel wird umgestoßen und hat den Zustand Liegend. Erfolg: Nur halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Die Sphinx wirkt einen der folgenden Zauber mit Weisheit als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 20):\n\n- **Beliebig oft:** Gutes und Böses entdecken, Thaumaturgie\n- **Je 1-mal täglich:** Heldenmahl, Magie bannen, Magie entdecken, Vollständige Genesung, Zone der Wahrheit",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann die Sphinx eine legendäre Aktion ausführen. Zu Beginn jedes ihrer Züge stehen der Sphinx wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Arkanes Umherstreifen",
        "description": "Die Sphinx kann sich bis zu neun Meter weit in einen freien Bereich teleportieren, den sie sehen kann, und dort einen Klauenangriff ausführen.",
        "attack": null
      },
      {
        "name": "Gewicht der Jahre",
        "description": "Konstitutionsrettungswurf: SG 16; eine Kreatur im Abstand von bis zu 36 Metern von der Sphinx, die von der Sphinx gesehen werden kann. Misserfolg: Das Ziel erhält eine Erschöpfungsstufe. Solange das Ziel Erschöpfungsstufen hat, erscheint es 3W10 Jahre älter. Erfolg oder Misserfolg: Die Sphinx kann diese Aktion erst nach Beginn ihres nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:sphinx-des-wissens",
    "slug": "sphinx-des-wissens",
    "source": "srd521",
    "edition": "2024",
    "name": "Sphinx des Wissens",
    "typeText": "Großes celestisches Wesen",
    "sizes": [
      "large"
    ],
    "type": "celestial",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen neutral",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 170,
    "hitDice": "20W10+60",
    "speeds": {
      "walk": 12,
      "fly": 18
    },
    "hover": false,
    "speedText": "12 m, Fliegen 18 m",
    "abilities": {
      "strength": 18,
      "dexterity": 15,
      "constitution": 16,
      "intelligence": 18,
      "wisdom": 18,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 3,
      "intelligence": 4,
      "wisdom": 4,
      "charisma": 4
    },
    "skills": [
      {
        "skill": "arcana",
        "bonus": 12
      },
      {
        "skill": "history",
        "bonus": 12
      },
      {
        "skill": "religion",
        "bonus": 12
      },
      {
        "skill": "perception",
        "bonus": 8
      }
    ],
    "initiative": 10,
    "vulnerabilities": null,
    "resistances": "Gleißend, Nekrotisch",
    "immunities": "Psychisch",
    "conditionImmunities": "Bezaubert, Verängstigt",
    "senses": "Wahrer Blick 36 m",
    "passivePerception": 18,
    "languages": "Celestisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 11,
    "experience": 7200,
    "lairExperience": 8400,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn die Sphinx bei einem Rettungswurf scheitert, kann sie beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      },
      {
        "name": "Undurchschaubar",
        "description": "Ohne ihre Erlaubnis kann keine Magie die Sphinx aus der Ferne beobachten oder ihre Gedanken erkennen. Weisheitswürfe (Motiv erkennen) zum Ermitteln ihrer Absichten oder ihrer Aufrichtigkeit sind im Nachteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Sphinx führt drei Klauenangriffe aus.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +8, Reichweite 1,5 m. Treffer: 14 (3W6+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 14,
              "dice": "3W6+4",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Verstand zerfetzendes Brüllen (Aufladung 5–6)",
        "description": "Weisheitsrettungswurf: SG 16; jeder Gegner in einer Ausströmung von 90 Metern, die von der Sphinx ausgeht. Misserfolg: 35 (10W6) psychischer Schaden, und das Ziel ist bis zum Beginn des nächsten Zugs der Sphinx kampfunfähig.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Die Sphinx wirkt einen der folgenden Zauber mit Intelligenz als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 16):\n\n- **Beliebig oft:** Einfache Illusion, Identifizieren, Magie entdecken, Magierhand, Taschenspielerei\n- **Je 1-mal täglich:** Ebenenwechsel, Fluch brechen, Gegenstand aufspüren, Magie bannen, Sagenkunde, Zungen",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann die Sphinx eine legendäre Aktion ausführen. Zu Beginn jedes ihrer Züge stehen der Sphinx wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Arkanes Umherstreifen",
        "description": "Die Sphinx kann sich bis zu neun Meter weit in einen freien Bereich teleportieren, den sie sehen kann, und dort einen Klauenangriff ausführen.",
        "attack": null
      },
      {
        "name": "Gewicht der Jahre",
        "description": "Konstitutionsrettungswurf: SG 16; eine Kreatur im Abstand von bis zu 36 Metern von der Sphinx, die von der Sphinx gesehen werden kann. Misserfolg: Das Ziel erhält eine Erschöpfungsstufe. Solange das Ziel Erschöpfungsstufen hat, erscheint es 3W10 Jahre älter. Erfolg oder Misserfolg: Die Sphinx kann diese Aktion erst nach Beginn ihres nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:spion",
    "slug": "spion",
    "source": "srd521",
    "edition": "2024",
    "name": "Spion",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 27,
    "hitDice": "6W8",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 10,
      "dexterity": 15,
      "constitution": 10,
      "intelligence": 12,
      "wisdom": 14,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": 1,
      "wisdom": 2,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "sleightOfHand",
        "bonus": 4
      },
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "insight",
        "bonus": 4
      },
      {
        "skill": "investigation",
        "bonus": 5
      },
      {
        "skill": "deception",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 16,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": "Diebeswerkzeug, Handarmbrust, Kurzschwert",
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Kurzschwert",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Stichschaden plus 7 (2W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Handarmbrust",
        "description": "Fernkampfangriffswurf: +4, Reichweite 9/36 m. Treffer: 5 (1W6+2) Stichschaden plus 7 (2W6) Giftschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 4,
          "reach": "9/36 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Raffinierte Aktion",
        "description": "Der Spion führt die Rückzug-, die Spurt- oder die Verstecken-Aktion aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:steingolem",
    "slug": "steingolem",
    "source": "srd521",
    "edition": "2024",
    "name": "Steingolem",
    "typeText": "Großes Konstrukt",
    "sizes": [
      "large"
    ],
    "type": "construct",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 220,
    "hitDice": "21W10+105",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 22,
      "dexterity": 9,
      "constitution": 20,
      "intelligence": 3,
      "wisdom": 11,
      "charisma": 1
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": -1,
      "constitution": 5,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -5
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift, Psychisch",
    "conditionImmunities": "Bezaubert, Erschöpft, Gelähmt, Verängstigt, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 10,
    "languages": "Versteht Gemeinsprache und zwei weitere Sprachen, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 10,
    "experience": 5900,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Magieresistenz",
        "description": "Der Golem ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Unveränderliche Gestalt",
        "description": "Der Golem kann keine andere Gestalt annehmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Golem führt zwei Angriffe mit Hieb oder Energiegeschoss in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Hieb",
        "description": "Nahkampfangriffswurf: +10, Reichweite 1,5 m. Treffer: 15 (2W8+6) Wuchtschaden plus 9 (2W8) Energieschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W8+6",
              "type": "bludgeoning"
            },
            {
              "average": 9,
              "dice": "2W8",
              "type": "force"
            }
          ]
        }
      },
      {
        "name": "Energiegeschoss",
        "description": "Fernkampfangriffswurf: +9, Reichweite 36 m. Treffer: 22 (4W10) Energieschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 9,
          "reach": "36 m",
          "damage": [
            {
              "average": 22,
              "dice": "4W10",
              "type": "force"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Verlangsamen (Aufladung 5–6)",
        "description": "Der Golem wirkt den Zauber Verlangsamen mit Konstitution als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen (Zauberrettungswurf-SG 17).",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:steinriese",
    "slug": "steinriese",
    "source": "srd521",
    "edition": "2024",
    "name": "Steinriese",
    "typeText": "Riesiger Riese",
    "sizes": [
      "huge"
    ],
    "type": "giant",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 126,
    "hitDice": "11W12+55",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 23,
      "dexterity": 15,
      "constitution": 20,
      "intelligence": 10,
      "wisdom": 12,
      "charisma": 9
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 5,
      "constitution": 8,
      "intelligence": 0,
      "wisdom": 4,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "athletics",
        "bonus": 12
      },
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Riesisch",
    "gear": null,
    "challengeRating": 7,
    "experience": 2900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Riese führt zwei Angriffe mit Steinknüppel oder Felswurf in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Steinknüppel",
        "description": "Nahkampfangriffswurf: +9, Reichweite 4,5 m. Treffer: 22 (3W10+6) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 9,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 22,
              "dice": "3W10+6",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Felswurf",
        "description": "Fernkampfangriffswurf: +9, Reichweite 18/72 m. Treffer: 15 (2W8+6) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 9,
          "reach": "18/72 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W8+6",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Geschoss umleiten (Aufladung 5–6)",
        "description": "Auslöser: Der Riese wird von einem Fernkampfangriffswurf getroffen, durch den er Hieb-, Stich- oder Wuchtschaden erleidet. Antwort: Der Riese verringert den Schaden, den er durch diesen Angriff erleidet, um 11 (1W10+6). Wenn der Schaden dadurch auf 0 verringert wird, kann der Riese einen Teil der Angriffsenergie umleiten. Geschicklichkeitsrettungswurf: SG 17; eine Kreatur im Abstand von bis zu 18 Metern vom Riesen, die er sehen kann. Misserfolg: 11 (1W10+6) Energieschaden.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:sturmriese",
    "slug": "sturmriese",
    "source": "srd521",
    "edition": "2024",
    "name": "Sturmriese",
    "typeText": "Riesiger Riese",
    "sizes": [
      "huge"
    ],
    "type": "giant",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch gut",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 230,
    "hitDice": "20W12+100",
    "speeds": {
      "walk": 15,
      "fly": 7.5,
      "swim": 15
    },
    "hover": true,
    "speedText": "15 m, Fliegen 7,5 m (Schweben), Schwimmen 15 m",
    "abilities": {
      "strength": 29,
      "dexterity": 14,
      "constitution": 20,
      "intelligence": 16,
      "wisdom": 20,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 14,
      "dexterity": 2,
      "constitution": 10,
      "intelligence": 3,
      "wisdom": 10,
      "charisma": 9
    },
    "skills": [
      {
        "skill": "arcana",
        "bonus": 8
      },
      {
        "skill": "athletics",
        "bonus": 14
      },
      {
        "skill": "history",
        "bonus": 8
      },
      {
        "skill": "perception",
        "bonus": 10
      }
    ],
    "initiative": 7,
    "vulnerabilities": null,
    "resistances": "Kälte",
    "immunities": "Blitz, Schall",
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m, Wahrer Blick 9 m",
    "passivePerception": 20,
    "languages": "Gemeinsprache, Riesisch",
    "gear": null,
    "challengeRating": 13,
    "experience": 10000,
    "lairExperience": null,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Riese kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Riese führt zwei Angriffe mit Sturmschwert oder Donnerkeil in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Sturmschwert",
        "description": "Nahkampfangriffswurf: +14, Reichweite 3 m. Treffer: 23 (4W6+9) Hiebschaden plus 13 (3W8) Blitzschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 14,
          "reach": "3 m",
          "damage": [
            {
              "average": 23,
              "dice": "4W6+9",
              "type": "slashing"
            },
            {
              "average": 13,
              "dice": "3W8",
              "type": "lightning"
            }
          ]
        }
      },
      {
        "name": "Donnerkeil",
        "description": "Fernkampfangriffswurf: +14, Reichweite 150 m. Treffer: 22 (2W12+9) Blitzschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Riesen blind und taub.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 14,
          "reach": "150 m",
          "damage": [
            {
              "average": 22,
              "dice": "2W12+9",
              "type": "lightning"
            }
          ]
        }
      },
      {
        "name": "Gewittersturm (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungswurf: SG 18, jede Kreatur in einem 12 Meter hohen Zylinder mit einem Radius von drei Metern um einen Punkt im Abstand von bis zu 150 Metern vom Riesen, den er sehen kann. Misserfolg: 55 (10W10) Blitzschaden. Erfolg: Halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Riese wirkt einen der folgenden Zauber mit Weisheit als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 18):\n\n- **Beliebig oft:** Licht, Magie entdecken\n- **Je 1-mal täglich:** Wetterkontrolle",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:sukkubus",
    "slug": "sukkubus",
    "source": "srd521",
    "edition": "2024",
    "name": "Sukkubus",
    "typeText": "Mittelgroßer Unhold",
    "sizes": [
      "medium"
    ],
    "type": "fiend",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 71,
    "hitDice": "13W8+13",
    "speeds": {
      "walk": 9,
      "fly": 18
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m",
    "abilities": {
      "strength": 8,
      "dexterity": 17,
      "constitution": 13,
      "intelligence": 15,
      "wisdom": 12,
      "charisma": 20
    },
    "savingThrows": {
      "strength": -1,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": 2,
      "wisdom": 1,
      "charisma": 5
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "insight",
        "bonus": 5
      },
      {
        "skill": "deception",
        "bonus": 9
      },
      {
        "skill": "persuasion",
        "bonus": 9
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Feuer, Gift, Kälte, Psychisch",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": "Abyssisch, Gemeinsprache, Infernalisch; Telepathie auf 18 m",
    "gear": null,
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Inkubus-Gestalt",
        "description": "Wenn der Sukkubus eine lange Rast beendet, kann er sich in einen Inkubus verwandeln und verwendet dann dessen Wertekasten statt diesen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Sukkubus führt einen Unholdische-Berührung-Angriff aus und setzt Bezaubern oder Schwächender Kuss ein.",
        "attack": null
      },
      {
        "name": "Unholdische Berührung",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 16 (2W10+5) psychischer Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 16,
              "dice": "2W10+5",
              "type": "psychic"
            }
          ]
        }
      },
      {
        "name": "Bezaubern",
        "description": "Der Sukkubus wirkt den Zauber Person beherrschen (Version des 8. Grades) mit Charisma als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen (Zauberrettungswurf-SG 15).",
        "attack": null
      },
      {
        "name": "Schwächender Kuss",
        "description": "Konstitutionsrettungswurf: SG 15; eine vom Sukkubus bezauberte Kreatur im Abstand von bis zu 1,5 Metern vom Sukkubus. Misserfolg: 13 (3W8) psychischer Schaden. Erfolg: Halber Schaden. Erfolg oder Misserfolg: Das Trefferpunktemaximum des Ziels wird um eine Anzahl in Höhe des erlittenen Schadens verringert.",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Gestaltwandeln",
        "description": "Der Sukkubus nimmt die Gestalt eines Humanoiden von höchstens mittelgroßer Größe oder wieder seine wahre Gestalt an. Seine Spielwerte sind in allen Formen gleich, allerdings hat er die Flugbewegungsrate nur in seiner wahren Gestalt. Ausrüstung, die er trägt oder hält, wird nicht verwandelt.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:tarraske",
    "slug": "tarraske",
    "source": "srd521",
    "edition": "2024",
    "name": "Tarraske",
    "typeText": "Gigantische Monstrosität (Titan)",
    "sizes": [
      "gargantuan"
    ],
    "type": "monstrosity",
    "tags": [
      "Titan"
    ],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 25,
    "armorClassNote": null,
    "hitPoints": 697,
    "hitDice": "34W20+340",
    "speeds": {
      "walk": 18,
      "burrow": 12,
      "climb": 18
    },
    "hover": false,
    "speedText": "18 m, Graben 12 m, Klettern 18 m",
    "abilities": {
      "strength": 30,
      "dexterity": 11,
      "constitution": 30,
      "intelligence": 3,
      "wisdom": 11,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 10,
      "dexterity": 9,
      "constitution": 10,
      "intelligence": 5,
      "wisdom": 9,
      "charisma": 9
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 9
      }
    ],
    "initiative": 18,
    "vulnerabilities": null,
    "resistances": "Hieb, Stich, Wucht",
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Bezaubert, Gelähmt, Taub, Verängstigt, Vergiftet",
    "senses": "Blindsicht 36 m",
    "passivePerception": 19,
    "languages": null,
    "gear": null,
    "challengeRating": 30,
    "experience": 155000,
    "lairExperience": null,
    "proficiencyBonus": 9,
    "traits": [
      {
        "name": "Belagerungsmonster",
        "description": "Die Tarraske fügt Gegenständen und Gebäuden doppelten Schaden zu.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (6-mal täglich)",
        "description": "Wenn die Tarraske bei einem Rettungswurf scheitert, kann sie beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Die Tarraske ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      },
      {
        "name": "Reflektierender Panzer",
        "description": "Wenn die Tarraske Ziel des Zaubers Magisches Geschoss oder eines Zaubers wird, der einen Fernkampfangriffswurf erfordert, würfle mit 1W6. Bei einer 1–5 ist die Tarraske nicht betroffen. Bei einer 6 ist die Tarraske nicht betroffen und wirft den Zauber zurück, sodass der Zauberwirker zum Ziel wird.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Tarraske führt einen Bissangriff oder drei andere Angriffe aus, wobei sie Klauen oder Schwanz in beliebiger Kombination einsetzt.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +19, Reichweite 4,5 m. Treffer: 36 (4W12+10) Stichschaden, und das Ziel wird gepackt (Flucht-SG 20). Das gepackte Ziel ist festgesetzt und kann sich nicht teleportieren.",
        "attack": {
          "kind": "melee",
          "attackBonus": 19,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 36,
              "dice": "4W12+10",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +19, Reichweite 4,5 m. Treffer: 28 (4W8+10) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 19,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 28,
              "dice": "4W8+10",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Schwanz",
        "description": "Nahkampfangriffswurf: +19, Reichweite 9 m. Treffer: 23 (3W8+10) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens riesiger Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 19,
          "reach": "9 m",
          "damage": [
            {
              "average": 23,
              "dice": "3W8+10",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Donnerndes Brüllen (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 27; alle Kreaturen sowie Gegenstände, die nicht getragen oder gehalten werden, in einem Kegel von 45 Metern. Misserfolg: 78 (12W12) Schallschaden, und das Ziel ist bis zum Ende seines nächsten Zugs taub und verängstigt. Erfolg: Nur halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Verschlucken",
        "description": "Stärkerettungswurf: SG 27; eine Kreatur von höchstens großer Größe, die von der Tarraske gepackt wurde (die Tarraske kann bis zu sechs Kreaturen verschlucken). Misserfolg: Das Ziel wird verschluckt und ist dann nicht mehr gepackt. Eine verschluckte Kreatur ist blind und festgesetzt und kann nicht teleportieren. Sie hat vollständige Deckung gegen Angriffe und andere Effekte von außerhalb der Tarraske und erleidet zu Beginn jedes Zugs der Tarraske 56 (16W6) Säureschaden.\n\nErleidet die Tarraske durch eine verschluckte Kreatur in einem einzigen Zug mindestens 60 Schaden, so muss sie am Ende des Zugs einen SG-20-Konstitutionsrettungswurf bestehen, oder sie würgt alle verschluckten Kreaturen wieder aus. Diese fallen in Bereiche im Abstand von bis zu drei Metern von der Tarraske und haben den Zustand Liegend. Wenn die Tarraske stirbt, sind die verschluckten Kreaturen nicht mehr festgesetzt und können aus dem Kadaver entkommen. Sie verbrauchen dabei sechs Meter Bewegung und haben danach den Zustand Liegend.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3. Unmittelbar nach dem Zug einer anderen Kreatur kann die Tarraske eine legendäre Aktion ausführen. Zu Beginn jedes ihrer Züge stehen der Tarraske wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Ansturm",
        "description": "Die Tarraske legt bis zur Hälfte ihrer Bewegungsrate zurück und führt einen Klauen- oder einen Schwanzangriff aus.",
        "attack": null
      },
      {
        "name": "Weltenerschütternde Bewegung",
        "description": "Die Tarraske nutzt ihre Bewegungsrate. Am Ende dieser Bewegung erzeugt die Tarraske in einer Ausströmung von 18 Metern, die von ihr ausgeht, eine unmittelbare Schockwelle. Kreaturen in diesem Bereich verlieren die Konzentration, und Kreaturen von höchstens mittelgroßer Größe stürzen, sodass sie den Zustand Liegend haben. Die Tarraske kann diese Aktion erst nach Beginn ihres nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:teufelchen",
    "slug": "teufelchen",
    "source": "srd521",
    "edition": "2024",
    "name": "Teufelchen",
    "typeText": "Winziger Unhold (Teufel)",
    "sizes": [
      "tiny"
    ],
    "type": "fiend",
    "tags": [
      "Teufel"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 21,
    "hitDice": "6W4+6",
    "speeds": {
      "walk": 6,
      "fly": 12
    },
    "hover": false,
    "speedText": "6 m, Fliegen 12 m",
    "abilities": {
      "strength": 6,
      "dexterity": 17,
      "constitution": 13,
      "intelligence": 11,
      "wisdom": 12,
      "charisma": 14
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 1,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "insight",
        "bonus": 3
      },
      {
        "skill": "deception",
        "bonus": 4
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Kälte",
    "immunities": "Feuer, Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Dunkelsicht 36 m (wird nicht durch magische Dunkelheit beeinträchtigt)",
    "passivePerception": 11,
    "languages": "Gemeinsprache, Infernalisch",
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Magieresistenz",
        "description": "Das Teufelchen ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Stachel",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Stichschaden plus 7 (2W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "piercing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Gestaltwandeln",
        "description": "Das Teufelchen nimmt die Gestalt eines Raben (6 m, Fliegen 18 m), einer Ratte (Bewegungsrate 6 m), einer Spinne (6 m, Klettern 6 m) oder wieder seine wahre Gestalt an. Seine Spielwerte sind bis auf die Bewegungsrate in allen Formen gleich. Ausrüstung, die er trägt oder hält, wird nicht verwandelt.",
        "attack": null
      },
      {
        "name": "Unsichtbarkeit",
        "description": "Das Teufelchen wirkt den Zauber Unsichtbarkeit auf sich selbst mit Charisma als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:todesalb",
    "slug": "todesalb",
    "source": "srd521",
    "edition": "2024",
    "name": "Todesalb",
    "typeText": "Kleiner oder mittelgroßer Untoter",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 67,
    "hitDice": "9W8+27",
    "speeds": {
      "walk": 1.5,
      "fly": 18
    },
    "hover": true,
    "speedText": "1,5 m, Fliegen 18 m (Schweben)",
    "abilities": {
      "strength": 6,
      "dexterity": 16,
      "constitution": 16,
      "intelligence": 12,
      "wisdom": 14,
      "charisma": 15
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 3,
      "constitution": 3,
      "intelligence": 1,
      "wisdom": 2,
      "charisma": 2
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Feuer, Hieb, Kälte, Säure, Stich, Wucht",
    "immunities": "Gift, Nekrotisch",
    "conditionImmunities": "Bewusstlos, Bezaubert, Erschöpft, Festgesetzt, Gelähmt, Gepackt, Liegend, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 12,
    "languages": "Gemeinsprache und zwei weitere Sprachen",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Empfindlich gegenüber Sonnenlicht",
        "description": "Im Sonnenlicht ist der Todesalb bei Angriffs- und Attributswürfen im Nachteil.",
        "attack": null
      },
      {
        "name": "Körperlose Bewegung",
        "description": "Der Todesalb kann sich durch andere Kreaturen und Gegenstände bewegen, als wären sie schwieriges Gelände. Er erleidet 5 (1W10) Energieschaden, wenn er den Zug in einem Gegenstand beendet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Lebensentzug",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 21 (4W8+3) nekrotischer Schaden. Wenn das Ziel eine Kreatur ist, wird sein Trefferpunktemaximum um einen Betrag in Höhe des erlittenen Schadens verringert.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 21,
              "dice": "4W8+3",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Schreckgespenst erschaffen",
        "description": "Der Todesalb zielt auf einen Humanoiden im Abstand von bis zu drei Metern von ihm, der seit höchstens einer Minute tot ist. Der Geist des Ziels erhebt sich im Bereich seiner Leiche oder im nächsten freien Bereich als Schreckgespenst, Das Schreckgespenst steht unter der Kontrolle des Todesalbs. Der Todesalb kann höchstens sieben Schreckgespenster zugleich unter seiner Kontrolle haben.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:todeshund",
    "slug": "todeshund",
    "source": "srd521",
    "edition": "2024",
    "name": "Todeshund",
    "typeText": "Mittelgroße Monstrosität",
    "sizes": [
      "medium"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 39,
    "hitDice": "6W8+12",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 15,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 3,
      "wisdom": 13,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": "Betäubt, Bewusstlos, Bezaubert, Blind, Taub, Verängstigt",
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Todeshund führt zwei Bissangriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 4 (1W4+2) Stichschaden. Wenn das Ziel eine Kreatur ist, erleidet es den folgenden Effekt: Konstitutionsrettungswurf: SG 12. Erster Misserfolg: Das Ziel ist vergiftet. Das Trefferpunktemaximum des vergifteten Ziels normalisiert sich nach einer langen Rast nicht. Das Ziel wiederholt den Rettungswurf nach jeweils 24 Stunden. Bei einem Erfolg endet der Effekt bei ihm. Nachfolgende Misserfolge: Das Trefferpunktemaximum des vergifteten Ziels wird um 5 (1W10) verringert.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:troll",
    "slug": "troll",
    "source": "srd521",
    "edition": "2024",
    "name": "Troll",
    "typeText": "Großer Riese",
    "sizes": [
      "large"
    ],
    "type": "giant",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 94,
    "hitDice": "9W10+45",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 18,
      "dexterity": 13,
      "constitution": 20,
      "intelligence": 7,
      "wisdom": 9,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 1,
      "constitution": 5,
      "intelligence": -2,
      "wisdom": -1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": "Riesisch",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Grässliche Gliedmaßen (4-mal täglich)",
        "description": "Wenn der Troll einen Zug blutig beendet und in diesem Zug mindestens 15 Hiebschaden erlitten hat, wird eine seiner Gliedmaßen abgetrennt, fällt in seinen Bereich und wird zu einer Trollgliedmaße. Die Gliedmaße handelt unmittelbar nach dem Zug des Trolls. Der Troll erhält für jede fehlende Gliedmaße eine Erschöpfungsstufe, und ihm wachsen Ersatzgliedmaßen, wenn er das nächste Mal Trefferpunkte zurückerhält.",
        "attack": null
      },
      {
        "name": "Regeneration",
        "description": "Der Troll erhält zu Beginn jedes seiner Züge 15 Trefferpunkte zurück. Wenn der Troll Feuer- oder Säureschaden erleidet, wirkt dieses Merkmal in seinem nächsten Zug nicht. Der Troll stirbt nur, wenn er seinen Zug mit 0 Trefferpunkten beginnt und sich nicht regeneriert.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Troll führt drei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 11 (2W6+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Sturmangriff",
        "description": "Der Troll legt bis zur Hälfte seiner Bewegungsrate zurück und bewegt sich in gerader Linie auf einen Gegner zu, den er sehen kann.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:trollgliedmasse",
    "slug": "trollgliedmasse",
    "source": "srd521",
    "edition": "2024",
    "name": "Trollgliedmaße",
    "typeText": "Kleiner Riese",
    "sizes": [
      "small"
    ],
    "type": "giant",
    "tags": [],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 14,
    "hitDice": "4W6",
    "speeds": {
      "walk": 6
    },
    "hover": false,
    "speedText": "6 m",
    "abilities": {
      "strength": 18,
      "dexterity": 12,
      "constitution": 10,
      "intelligence": 1,
      "wisdom": 9,
      "charisma": 1
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 1,
      "constitution": 0,
      "intelligence": -5,
      "wisdom": -1,
      "charisma": -5
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 9,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Regeneration",
        "description": "Die Gliedmaße erhält zu Beginn jedes ihrer Züge 5 Trefferpunkte zurück. Wenn die Gliedmaße Feuer- oder Säureschaden erleidet, wirkt dieses Merkmal in ihrem nächsten Zug nicht. Die Gliedmaße stirbt nur, wenn sie ihren Zug mit 0 Trefferpunkten beginnt und sich nicht regeneriert.",
        "attack": null
      },
      {
        "name": "Trollbrut",
        "description": "Die Gliedmaße hat auf unheimliche Art dieselben Sinne wie der ganze Troll. Wenn sie nicht binnen 24 Stunden zerstört wird, würfle mit 1W12. Bei einer 12 verwandelt die Gliedmaße sich in einen Troll. Anderenfalls verdorrt die Gliedmaße.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 9 (2W4+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "2W4+4",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:unsichtbarer-pirscher",
    "slug": "unsichtbarer-pirscher",
    "source": "srd521",
    "edition": "2024",
    "name": "Unsichtbarer Pirscher",
    "typeText": "Großer Elementar",
    "sizes": [
      "large"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 97,
    "hitDice": "13W10+26",
    "speeds": {
      "walk": 15,
      "fly": 15
    },
    "hover": true,
    "speedText": "15 m, Fliegen 15 m (Schweben)",
    "abilities": {
      "strength": 16,
      "dexterity": 19,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 15,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 4,
      "constitution": 2,
      "intelligence": 0,
      "wisdom": 2,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 10
      },
      {
        "skill": "perception",
        "bonus": 8
      }
    ],
    "initiative": 7,
    "vulnerabilities": null,
    "resistances": "Hieb, Stich, Wucht",
    "immunities": "Gift",
    "conditionImmunities": "Bewusstlos, Erschöpft, Festgesetzt, Gelähmt, Gepackt, Liegend, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 18,
    "languages": "Gemeinsprache, Urtümlich (Aural)",
    "gear": null,
    "challengeRating": 6,
    "experience": 2300,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Luftgestalt",
        "description": "Der Pirscher kann in den Bereich eines Gegners eindringen und dort stoppen. Er kann sich durch enge Bereiche von nur 2,5 Zentimetern Durchmesser bewegen, ohne zusätzliche Bewegung aufzuwenden.",
        "attack": null
      },
      {
        "name": "Unsichtbarkeit",
        "description": "Der Pirscher ist unsichtbar.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Pirscher führt drei Windstreich-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Wirbel ersetzen.",
        "attack": null
      },
      {
        "name": "Windstreich",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 11 (2W6+4) Energieschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "force"
            }
          ]
        }
      },
      {
        "name": "Wirbel",
        "description": "Konstitutionsrettungswurf: SG 14; eine Kreatur von höchstens großer Größe im Bereich des Pirschers. Misserfolg: 7 (1W8+3) Schallschaden, und das Ziel wird gepackt (Flucht-SG 13). Das gepackte Ziel kann keine Zauber mit Verbalkomponente wirken und erleidet zu Beginn jedes Zugs des Pirschers 7 (2W6) Schallschaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:vampir-vertrauter",
    "slug": "vampir-vertrauter",
    "source": "srd521",
    "edition": "2024",
    "name": "Vampir-Vertrauter",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 65,
    "hitDice": "10W8+30",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 17,
      "dexterity": 16,
      "constitution": 15,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 14
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 5,
      "constitution": 2,
      "intelligence": 0,
      "wisdom": 2,
      "charisma": 2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "persuasion",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": "Nekrotisch",
    "immunities": null,
    "conditionImmunities": "Bezaubert (außer durch Vampirmeister)",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": "Dolche (10)",
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Vampirische Verbindung",
        "description": "Solange der Vertraute und sein Vampirmeister sich auf derselben Existenzebene befinden, kann der Vampirmeister telepathisch mit dem Vertrauten kommunizieren und durch dessen Sinne wahrnehmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Vertraute führt zwei Schattendolch-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Schattendolch",
        "description": "Nah- oder Fernkampfangriffswurf: +5, Reichweite 1,5 m oder Reichweite 6/18 m. Treffer: 5 (1W4+3) Stichschaden plus 7 (3W4) nekrotischer Schaden. Wenn die Trefferpunkte des Ziels durch diesen Angriff auf 0 sinken, bleibt das Ziel stabil, ist jedoch eine Stunde lang vergiftet. Solange es vergiftet ist, ist das Ziel außerdem gelähmt.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 5,
          "reach": "1,5 m oder Reichweite 6/18 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "piercing"
            },
            {
              "average": 7,
              "dice": "3W4",
              "type": "necrotic"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Untote Wendigkeit",
        "description": "Der Vertraute führt die Spurt- oder die Rückzug-Aktion aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:vampirbrut",
    "slug": "vampirbrut",
    "source": "srd521",
    "edition": "2024",
    "name": "Vampirbrut",
    "typeText": "Kleiner oder mittelgroßer Untoter",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 90,
    "hitDice": "12W8+36",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 16,
      "constitution": 16,
      "intelligence": 11,
      "wisdom": 10,
      "charisma": 12
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 6,
      "constitution": 3,
      "intelligence": 0,
      "wisdom": 3,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Nekrotisch",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Spinnenklettern",
        "description": "Der Vampir kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      },
      {
        "name": "Vampirschwächen",
        "description": "Der Vampir hat folgende Schwächen:",
        "attack": null
      },
      {
        "name": "Zutritt verwehren",
        "description": "Der Vampir kann keine Behausung betreten, ohne von einem der Bewohner eingeladen worden zu sein.",
        "attack": null
      },
      {
        "name": "Fließendes Wasser",
        "description": "Der Vampir erleidet 20 Säureschaden, wenn er seinen Zug in fließendem Wasser beendet.",
        "attack": null
      },
      {
        "name": "Holzpflock ins Herz",
        "description": "Der Vampir wird zerstört, wenn ihm eine Waffe, die Stichschaden bewirkt, ins Herz getrieben wird, während er kampfunfähig ist.",
        "attack": null
      },
      {
        "name": "Sonnenlicht",
        "description": "Der Vampir erleidet 20 gleißenden Schaden, wenn er seinen Zug im Sonnenlicht beginnt.\n\nIm Sonnenlicht ist er bei Angriffs- und Attributswürfen im Nachteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Vampir führt zwei Klauenangriffe aus und setzt Biss ein.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 8 (2W4+3) Hiebschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es von einer der beiden Klauen gepackt (Flucht-SG 13).",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "2W4+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Biss",
        "description": "Konstitutionsrettungswurf: SG 14; eine Kreatur im Abstand von bis zu 1,5 Metern, die bereitwillig, festgesetzt, gepackt oder kampfunfähig ist. Misserfolg: 5 (1W4+3) Stichschaden plus 10 (3W6) nekrotischer Schaden. Das Trefferpunktemaximum des Ziels wird um eine Anzahl in Höhe des erlittenen nekrotischen Schadens verringert, und der Vampir erhält Trefferpunkte in Höhe dieses Betrags zurück.",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Untote Wendigkeit",
        "description": "Der Vampir führt die Spurt- oder die Rückzug-Aktion aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:vampir",
    "slug": "vampir",
    "source": "srd521",
    "edition": "2024",
    "name": "Vampir",
    "typeText": "Kleiner oder mittelgroßer Untoter",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 195,
    "hitDice": "23W8+92",
    "speeds": {
      "walk": 12,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Klettern 12 m",
    "abilities": {
      "strength": 18,
      "dexterity": 18,
      "constitution": 18,
      "intelligence": 17,
      "wisdom": 15,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 9,
      "constitution": 9,
      "intelligence": 3,
      "wisdom": 7,
      "charisma": 9
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 9
      },
      {
        "skill": "perception",
        "bonus": 7
      }
    ],
    "initiative": 14,
    "vulnerabilities": null,
    "resistances": "Nekrotisch",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 17,
    "languages": "Gemeinsprache und zwei weitere Sprachen",
    "gear": null,
    "challengeRating": 13,
    "experience": 10000,
    "lairExperience": 11500,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn der Vampir bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      },
      {
        "name": "Neblige Flucht",
        "description": "Wenn die Trefferpunkte des Vampirs außerhalb seines Ruheplatzes auf 0 sinken, nutzt der Vampir Gestaltwandeln, um zu Nebel zu werden (keine Aktion erforderlich). Wenn er sich nicht verwandeln kann, wird er zerstört.\n\nMit 0 Trefferpunkten in Nebelgestalt kann er sich nicht in seine Vampirgestalt zurückverwandeln und muss innerhalb der nächsten zwei Stunden seinen Ruheplatz erreichen, oder er wird zerstört. Nach der Rückkehr an seinen Ruheplatz verwandelt er sich in seine Vampirgestalt und ist gelähmt, bis er Trefferpunkte zurückerhält, und nachdem er eine Stunde dort verbracht hat, erhält er 1 Trefferpunkt zurück.",
        "attack": null
      },
      {
        "name": "Spinnenklettern",
        "description": "Der Vampir kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      },
      {
        "name": "Vampirschwächen",
        "description": "Der Vampir hat folgende Schwächen:",
        "attack": null
      },
      {
        "name": "Zutritt verwehren",
        "description": "Der Vampir kann keine Behausung betreten, ohne von einem der Bewohner eingeladen worden zu sein.",
        "attack": null
      },
      {
        "name": "Fließendes Wasser",
        "description": "Der Vampir erleidet 20 Säureschaden, wenn er seinen Zug in fließendem Wasser beendet.",
        "attack": null
      },
      {
        "name": "Holzpflock ins Herz",
        "description": "Wird dem Vampir eine Waffe ins Herz getrieben, die Stichschaden bewirkt, während er kampfunfähig ist und sich an seinem Ruheplatz aufhält, ist er gelähmt, bis die Waffe entfernt wird.",
        "attack": null
      },
      {
        "name": "Sonnenlicht",
        "description": "Der Vampir erleidet 20 gleißenden Schaden, wenn er seinen Zug im Sonnenlicht beginnt.\n\nIm Sonnenlicht ist er bei Angriffs- und Attributswürfen im Nachteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff (nur Vampirgestalt)",
        "description": "Der Vampir führt zwei Grabesschlag-Angriffe aus und setzt Biss ein.",
        "attack": null
      },
      {
        "name": "Grabesschlag (nur Vampirgestalt)",
        "description": "Nahkampfangriffswurf: +9, Reichweite 1,5 m. Treffer: 8 (1W8+4) Wuchtschaden plus 7 (2W6) nekrotischer Schaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es von einer der beiden Hände gepackt (Flucht-SG 14).",
        "attack": {
          "kind": "melee",
          "attackBonus": 9,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W8+4",
              "type": "bludgeoning"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "necrotic"
            }
          ]
        }
      },
      {
        "name": "Biss (nur Fledermaus- oder Vampirgestalt)",
        "description": "Konstitutions rettungswurf: SG 17; eine Kreatur im Abstand von bis zu 1,5 Metern, die bereitwillig, festgesetzt, gepackt oder kampfunfähig ist. Misserfolg: 6 (1W4+4) Stichschaden plus 13 (3W8) nekrotischer Schaden. Das Trefferpunktemaximum des Ziels wird um eine Anzahl in Höhe des erlittenen nekrotischen Schadens verringert, und der Vampir erhält Trefferpunkte in Höhe dieses Betrags zurück. Ein Humanoide, dessen Trefferpunkte durch diesen Schaden auf 0 sinken und der dann begraben wird, erhebt sich beim nächsten Sonnenaufgang als Vampirbrut und untersteht der Kontrolle des Vampirs.",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Bezaubern (Aufladung 5–6)",
        "description": "Der Vampir wirkt den Zauber Person bezaubern mit Charisma als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen (Zauberrettungswurf-SG 17). Der Zauber wirkt 24 Stunden lang. Das bezauberte Ziel lässt sich bereitwillig vom Vampir beißen, der Schaden beendet denn Zauber nicht. Nach Ende des Zaubers weiß das Ziel, dass es vom Vampir bezaubert wurde.",
        "attack": null
      },
      {
        "name": "Gestaltwandeln",
        "description": "Wenn der Vampir sich nicht im Sonnenlicht oder in fließendem Wasser befindet, kann er sich in eine winzige Fledermaus (Bewegungsrate 1,5 m, Flugbewegungsrate 9 m) oder eine mittelgroße Nebelwolke (Bewegungsrate 1,5 m, Flugbewegungsrate 6 m (Schweben)) verwandeln oder seine Vampirgestalt annehmen. Alles, was er trägt, verwandelt sich mit ihm.\n\nIn Fledermausgestalt kann der Vampir nicht sprechen. Seine Spielwerte sind abgesehen von Größe und Bewegungsrate unverändert.\n\nIn Nebelgestalt kann der Vampir keine Aktionen ausführen, nicht sprechen und nicht mit Gegenständen interagieren. Er hat kein Gewicht und kann den Bereich eines Feindes betreten und dort stoppen. Sofern Luft durch einen Bereich strömen kann, kann der Nebel diesen Bereich ebenfalls passieren, jedoch keine Flüssigkeiten durchdringen. Er ist gegen alle Schadensarten resistent, abgesehen von durch Sonnenlicht erlittenen Schaden.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Vampir eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Vampir wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Betören",
        "description": "Der Vampir wirkt den Zauber Befehl mit Charisma als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen (Zauber rettungswurf-SG 17). Der Vampir kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Untoter Schlag",
        "description": "Der Vampir legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Grabesschlag-Angriff aus.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:vrock",
    "slug": "vrock",
    "source": "srd521",
    "edition": "2024",
    "name": "Vrock",
    "typeText": "Großer Unhold (Dämon)",
    "sizes": [
      "large"
    ],
    "type": "fiend",
    "tags": [
      "Dämon"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 152,
    "hitDice": "16W10+64",
    "speeds": {
      "walk": 12,
      "fly": 18
    },
    "hover": false,
    "speedText": "12 m, Fliegen 18 m",
    "abilities": {
      "strength": 17,
      "dexterity": 15,
      "constitution": 18,
      "intelligence": 8,
      "wisdom": 13,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 5,
      "constitution": 4,
      "intelligence": -1,
      "wisdom": 4,
      "charisma": 2
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": "Blitz, Feuer, Kälte",
    "immunities": "Gift",
    "conditionImmunities": "Vergiftet",
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 11,
    "languages": "Abyssisch; Telepathie auf 36 m",
    "gear": null,
    "challengeRating": 6,
    "experience": 2300,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Dämonische Genesung",
        "description": "Wenn der Vrock außerhalb des Abyss stirbt, löst sein Körper sich zu einer widerlichen Flüssigkeit auf. Der Vrock erhält sofort einen neuen Körper, der mit allen Trefferpunkten irgendwo im Abyss aufersteht.",
        "attack": null
      },
      {
        "name": "Magieresistenz",
        "description": "Der Vrock ist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Vrock führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 10 (2W6+3) Stichschaden plus 10 (3W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "piercing"
            },
            {
              "average": 10,
              "dice": "3W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Betäubendes Kreischen (1-mal täglich)",
        "description": "Konstitutionsrettungswurf: SG 15; jede Kreatur in einer Ausströmung von sechs Metern, die vom Vrock ausgeht (Dämonen bestehen automatisch). Misserfolg: 10 (3W6) Schallschaden, und das Ziel ist bis zum Ende des nächsten Zugs des Vrocks betäubt.",
        "attack": null
      },
      {
        "name": "Sporen (Aufladung 6)",
        "description": "Konstitutionsrettungswurf: SG 15; jede Kreatur in einer Ausströmung von sechs Metern, die vom Vrock ausgeht. Misserfolg: Das Ziel ist vergiftet und wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Während das Ziel vergiftet ist, erleidet es zu Beginn jedes seiner Züge 5 (1W10) Giftschaden. Der Effekt wird frühzeitig durch den Konsum einer Flasche mit Weihwasser beendet.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:wache",
    "slug": "wache",
    "source": "srd521",
    "edition": "2024",
    "name": "Wache",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W8+2",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 13,
      "dexterity": 12,
      "constitution": 12,
      "intelligence": 10,
      "wisdom": 11,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 12,
    "languages": "Gemeinsprache",
    "gear": "Kettenhemd, Schild, Speer",
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Speer",
        "description": "Nah- oder Fernkampfangriffswurf: +3, Reichweite 1,5 m oder Reichweite 6/18 m. Treffer: 4 (1W6+1) Stichschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 3,
          "reach": "1,5 m oder Reichweite 6/18 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W6+1",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:wachanfuehrer",
    "slug": "wachanfuehrer",
    "source": "srd521",
    "edition": "2024",
    "name": "Wachanführer",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 75,
    "hitDice": "10W8+30",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 18,
      "dexterity": 14,
      "constitution": 16,
      "intelligence": 12,
      "wisdom": 14,
      "charisma": 13
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 3,
      "intelligence": 1,
      "wisdom": 2,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "athletics",
        "bonus": 6
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 14,
    "languages": "Gemeinsprache",
    "gear": "Brustplatte, Langschwert, Schild, Wurfspeere (6)",
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Wache führt zwei Angriffe mit Langschwert oder Wurfspeer in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Langschwert",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 15 (2W10+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W10+4",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Wurfspeer",
        "description": "Nah- oder Fernkampfangriffswurf: +6, Reichweite 1,5 m oder Reichweite 9/36 m. Treffer: 14 (3W6+4) Stichschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 6,
          "reach": "1,5 m oder Reichweite 9/36 m",
          "damage": [
            {
              "average": 14,
              "dice": "3W6+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:waechternaga",
    "slug": "waechternaga",
    "source": "srd521",
    "edition": "2024",
    "name": "Wächternaga",
    "typeText": "Großes celestisches Wesen",
    "sizes": [
      "large"
    ],
    "type": "celestial",
    "tags": [],
    "swarmOf": null,
    "alignment": "rechtschaffen gut",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 136,
    "hitDice": "16W10+48",
    "speeds": {
      "walk": 12,
      "climb": 12,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Klettern 12 m, Schwimmen 12 m",
    "abilities": {
      "strength": 19,
      "dexterity": 18,
      "constitution": 16,
      "intelligence": 16,
      "wisdom": 19,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 8,
      "constitution": 7,
      "intelligence": 7,
      "wisdom": 8,
      "charisma": 8
    },
    "skills": [
      {
        "skill": "arcana",
        "bonus": 11
      },
      {
        "skill": "history",
        "bonus": 11
      },
      {
        "skill": "religion",
        "bonus": 11
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Bezaubert, Festgesetzt, Gelähmt, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Celestisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 10,
    "experience": 5900,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [
      {
        "name": "Celestische Genesung",
        "description": "Wenn der Naga stirbt, wird er nach 1W6 Tagen wieder lebendig und erhält all seine Trefferpunkte zurück, sofern nicht der Zauber Gutes und Böses bannen auf seine Überreste gewirkt wird.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Naga führt zwei Bissangriffe aus. Er kann beliebige Angriffe durch einen Einsatz von Giftiger Speichel ersetzen.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +8, Reichweite 1,5 m. Treffer: 17 (2W12+4) Stichschaden plus 22 (4W10) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 17,
              "dice": "2W12+4",
              "type": "piercing"
            },
            {
              "average": 22,
              "dice": "4W10",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Giftiger Speichel",
        "description": "Konstitutionsrettungswurf: SG 16; eine Kreatur im Abstand von bis zu 18 Metern vom Naga, die er sehen kann. Misserfolg: 31 (7W8) Giftschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Nagas blind. Erfolg: Nur halber Schaden.",
        "attack": null
      },
      {
        "name": "Zauberwirken",
        "description": "Der Naga wirkt einen der folgenden Zauber mit Weisheit als Attribut zum Zauberwirken, ohne Gesten- oder Materialkomponenten zu benötigen (Zauberrettungswurf-SG 16):\n\n- **Beliebig oft:** Thaumaturgie\n- **Je 1-mal täglich:** Flammenschlag (Version des 6. Grades), Geas, Hellsehen, Wahrer Blick, Wunden heilen (Version des 6. Grades)",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:wasserelementar",
    "slug": "wasserelementar",
    "source": "srd521",
    "edition": "2024",
    "name": "Wasserelementar",
    "typeText": "Großer Elementar",
    "sizes": [
      "large"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 114,
    "hitDice": "12W10+48",
    "speeds": {
      "walk": 9,
      "swim": 27
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 27 m",
    "abilities": {
      "strength": 18,
      "dexterity": 14,
      "constitution": 18,
      "intelligence": 5,
      "wisdom": 10,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 4,
      "intelligence": -3,
      "wisdom": 0,
      "charisma": -1
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": "Feuer, Säure",
    "immunities": "Gift",
    "conditionImmunities": "Bewusstlos, Erschöpft, Festgesetzt, Gelähmt, Gepackt, Liegend, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": "Urtümlich (Aqual)",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Einfrieren",
        "description": "Wenn der Elementar Kälteschaden erleidet, so ist seine Bewegungsrate bis zum Ende seines nächsten Zugs um sechs Meter verringert.",
        "attack": null
      },
      {
        "name": "Wassergestalt",
        "description": "Der Elementar kann in den Bereich eines Gegners eindringen und dort stoppen. Er kann sich durch enge Bereiche von nur 2,5 Zentimetern Durchmesser bewegen, ohne zusätzliche Bewegung aufzuwenden.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Elementar führt zwei Hiebangriffe aus.",
        "attack": null
      },
      {
        "name": "Hieb",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 13 (2W8+4) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+4",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Überschutt (Aufladung 4–6)",
        "description": "Stärkerettungswurf: SG 15; jede Kreatur im Bereich des Elementars. Misserfolg: 22 (4W8+4) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es gepackt (Flucht-SG 14). Das gepackte Ziel ist festgesetzt. Es beginnt zu ersticken, es sei denn, es kann Wasser atmen, und erleidet zu Beginn jedes Zugs des Elementars 9 (2W8) Wuchtschaden. Der Elementar kann eine große Kreatur oder bis zu zwei höchstens mittelgroße Kreaturen zugleich mit Überschutt gepackt halten. Eine Kreatur im Abstand von bis zu 1,5 Metern vom Elementar kann als Aktion eine Kreatur oder herausziehen, sofern sie einen SG-14-Stärkewurf (Athletik) besteht. Erfolg: Nur halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:weisser-drachennestling",
    "slug": "weisser-drachennestling",
    "source": "srd521",
    "edition": "2024",
    "name": "Weißer Drachennestling",
    "typeText": "Mittelgroßer Drache (chromatisch)",
    "sizes": [
      "medium"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 32,
    "hitDice": "5W8+10",
    "speeds": {
      "walk": 9,
      "fly": 18,
      "burrow": 4.5,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m, Graben 4,5 m, Schwimmen 9 m",
    "abilities": {
      "strength": 14,
      "dexterity": 10,
      "constitution": 14,
      "intelligence": 5,
      "wisdom": 10,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": -3,
      "wisdom": 2,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 2
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Kälte",
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Drakonisch",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Eisschritt",
        "description": "Der Drache kann sich über vereiste Flächen bewegen und sie erklimmen, ohne einen Attributswurf ausführen zu müssen. Außerdem kostet ihn schwieriges Gelände, das aus Eis oder Schnee besteht, keine zusätzliche Bewegung.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 6 (1W8+2) Hiebschaden plus 2 (1W4) Kälteschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "slashing"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "cold"
            }
          ]
        }
      },
      {
        "name": "Kälteodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 12; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: 22 (5W8) Kälteschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:junger-weisser-drache",
    "slug": "junger-weisser-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Junger weißer Drache",
    "typeText": "Großer Drache (chromatisch)",
    "sizes": [
      "large"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 123,
    "hitDice": "13W10+52",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "burrow": 6,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Graben 6 m, Schwimmen 12 m",
    "abilities": {
      "strength": 18,
      "dexterity": 10,
      "constitution": 18,
      "intelligence": 6,
      "wisdom": 11,
      "charisma": 12
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 3,
      "constitution": 4,
      "intelligence": -2,
      "wisdom": 3,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 3
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Kälte",
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m, Dunkelsicht 36 m",
    "passivePerception": 16,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 6,
    "experience": 2300,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Eisschritt",
        "description": "Der Drache kann sich über vereiste Flächen bewegen und sie erklimmen, ohne einen Attributswurf ausführen zu müssen. Außerdem kostet ihn schwieriges Gelände, das aus Eis oder Schnee besteht, keine zusätzliche Bewegung.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 9 (2W4+4) Hiebschaden plus 2 (1W4) Kälteschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 9,
              "dice": "2W4+4",
              "type": "slashing"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "cold"
            }
          ]
        }
      },
      {
        "name": "Kälteodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 15; jede Kreatur in einem Kegel von neun Metern. Misserfolg: 40 (9W8) Kälteschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ausgewachsener-weisser-drache",
    "slug": "ausgewachsener-weisser-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Ausgewachsener weißer Drache",
    "typeText": "Riesiger Drache (chromatisch)",
    "sizes": [
      "huge"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 18,
    "armorClassNote": null,
    "hitPoints": 200,
    "hitDice": "16W12+96",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "burrow": 9,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Graben 9 m, Schwimmen 12 m",
    "abilities": {
      "strength": 22,
      "dexterity": 10,
      "constitution": 22,
      "intelligence": 8,
      "wisdom": 12,
      "charisma": 12
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 5,
      "constitution": 6,
      "intelligence": -1,
      "wisdom": 6,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 11
      }
    ],
    "initiative": 10,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Kälte",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 21,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 13,
    "experience": 10000,
    "lairExperience": 11500,
    "proficiencyBonus": 5,
    "traits": [
      {
        "name": "Eisschritt",
        "description": "Der Drache kann sich über vereiste Flächen bewegen und sie erklimmen, ohne einen Attributswurf ausführen zu müssen. Außerdem kostet ihn schwieriges Gelände, das aus Eis oder Schnee besteht, keine zusätzliche Bewegung.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (3-mal täglich, im Hort 4-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +11, Reichweite 3 m. Treffer: 13 (2W6+6) Hiebschaden plus 4 (1W8) Kälteschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 11,
          "reach": "3 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W6+6",
              "type": "slashing"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "cold"
            }
          ]
        }
      },
      {
        "name": "Kälteodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 19; jede Kreatur in einem Kegel von 18 Metern. Misserfolg: 54 (12W8) Kälteschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Eisige Explosion",
        "description": "Konstitutionsrettungswurf: SG 14; jede Kreatur in einer Kugel mit einem Radius von neun Metern um einen Punkt im Abstand von bis zu 36 Metern vom Drachen, den er sehen kann. Misserfolg: 7 (2W6) Kälteschaden, und die Bewegungsrate des Ziels beträgt bis zum Ende seines nächsten Zugs 0. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Furchterregende Präsenz",
        "description": "Der Drache wirkt den Zauber Furcht mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 14). Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:uralter-weisser-drache",
    "slug": "uralter-weisser-drache",
    "source": "srd521",
    "edition": "2024",
    "name": "Uralter weißer Drache",
    "typeText": "Gigantischer Drache (chromatisch)",
    "sizes": [
      "gargantuan"
    ],
    "type": "dragon",
    "tags": [
      "chromatisch"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 20,
    "armorClassNote": null,
    "hitPoints": 333,
    "hitDice": "18W20+144",
    "speeds": {
      "walk": 12,
      "fly": 24,
      "burrow": 12,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Fliegen 24 m, Graben 12 m, Schwimmen 12 m",
    "abilities": {
      "strength": 26,
      "dexterity": 10,
      "constitution": 26,
      "intelligence": 10,
      "wisdom": 13,
      "charisma": 18
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 6,
      "constitution": 8,
      "intelligence": 0,
      "wisdom": 7,
      "charisma": 4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "perception",
        "bonus": 13
      }
    ],
    "initiative": 12,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Kälte",
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m, Dunkelsicht 36 m",
    "passivePerception": 23,
    "languages": "Drakonisch, Gemeinsprache",
    "gear": null,
    "challengeRating": 20,
    "experience": 25000,
    "lairExperience": 33000,
    "proficiencyBonus": 6,
    "traits": [
      {
        "name": "Eisschritt",
        "description": "Der Drache kann sich über vereiste Flächen bewegen und sie erklimmen, ohne einen Attributswurf ausführen zu müssen. Außerdem kostet ihn schwieriges Gelände, das aus Eis oder Schnee besteht, keine zusätzliche Bewegung.",
        "attack": null
      },
      {
        "name": "Legendäre Resistenz (4-mal täglich, im Hort 5-mal täglich)",
        "description": "Wenn der Drache bei einem Rettungswurf scheitert, kann er beschließen, ihn stattdessen zu bestehen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Drache führt drei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +14, Reichweite 4,5 m. Treffer: 17 (2W8+8) Hiebschaden plus 7 (2W6) Kälteschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 14,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 17,
              "dice": "2W8+8",
              "type": "slashing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "cold"
            }
          ]
        }
      },
      {
        "name": "Kälteodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 22; jede Kreatur in einem Kegel von 27 Metern. Misserfolg: 63 (14W8) Kälteschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": "Anwendungen legendärer Aktionen: 3 (4 im Hort). Unmittelbar nach dem Zug einer anderen Kreatur kann der Drache eine legendäre Aktion ausführen. Zu Beginn jedes seiner Züge stehen dem Drachen wieder alle ausgeführten legendären Aktionen zur Verfügung.",
    "legendaryActions": [
      {
        "name": "Anspringen",
        "description": "Der Drache legt bis zur Hälfte seiner Bewegungsrate zurück und führt einen Zerfetzen-Angriff aus.",
        "attack": null
      },
      {
        "name": "Eisige Explosion",
        "description": "Konstitutionsrettungswurf: SG 20; jede Kreatur in einer Kugel mit einem Radius von neun Metern um einen Punkt im Abstand von bis zu 36 Metern vom Drachen, den er sehen kann. Misserfolg: 14 (4W6) Kälteschaden, und die Bewegungsrate des Ziels beträgt bis zum Ende seines nächsten Zugs 0. Erfolg oder Misserfolg: Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      },
      {
        "name": "Furchterregende Präsenz",
        "description": "Der Drache wirkt den Zauber Furcht mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 18). Der Drache kann diese Aktion erst nach Beginn seines nächsten Zugs erneut ausführen.",
        "attack": null
      }
    ],
    "description": ""
  },
  {
    "id": "srd521:werbaer",
    "slug": "werbaer",
    "source": "srd521",
    "edition": "2024",
    "name": "Werbär",
    "typeText": "Kleine oder mittelgroße Monstrosität (Lykanthrop)",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "monstrosity",
    "tags": [
      "Lykanthrop"
    ],
    "swarmOf": null,
    "alignment": "neutral gut",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 135,
    "hitDice": "18W8+54",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, 12 m (nur in Bärengestalt), Klettern 9 m (nur in Bärengestalt)",
    "abilities": {
      "strength": 19,
      "dexterity": 10,
      "constitution": 17,
      "intelligence": 11,
      "wisdom": 12,
      "charisma": 12
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 0,
      "constitution": 3,
      "intelligence": 0,
      "wisdom": 1,
      "charisma": 1
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 7
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 17,
    "languages": "Gemeinsprache (kann in Bärengestalt nicht sprechen)",
    "gear": "Beile (4)",
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Werbär führt zwei Angriffe mit Beil oder Zerfetzen in beliebiger Kombination aus. Er kann einen Angriff durch einen Bissangriff ersetzen.",
        "attack": null
      },
      {
        "name": "Beil (nur humanoide oder hybride Gestalt)",
        "description": "Nah- oder Fernkampfangriffswurf: +7, Reichweite 1,5 m oder Reichweite 6/18 m. Treffer: 14 (3W6+4) Hiebschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 7,
          "reach": "1,5 m oder Reichweite 6/18 m",
          "damage": [
            {
              "average": 14,
              "dice": "3W6+4",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Biss (nur Bären- oder hybride Gestalt)",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 17 (2W12+4) Stichschaden. Wenn das Ziel ein Humanoide ist, erleidet es den folgenden Effekt: Konstitutions rettungswurf: SG 14. Misserfolg: Das Ziel wird verflucht. Wenn die Trefferpunkte des verfluchten Ziels auf 0 sinken, wird es stattdessen zu einem Werbären unter der Kontrolle des SL und hat 10 Trefferpunkte. Erfolg: Das Ziel ist 24 Stunden lang gegen den Fluch dieses Werbären immun.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 17,
              "dice": "2W12+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Zerfetzen (nur Bären- oder hybride Gestalt)",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 13 (2W8+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+4",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Gestaltwandeln",
        "description": "Der Werbär nimmt die Gestalt eines großen Bär-Humanoiden-Hybriden, eines großen Bären oder wieder seine wahre humanoide Gestalt an. Seine Spielwerte sind abgesehen von der Größe in jeder Gestalt gleich. Ausrüstung, die er trägt oder hält, wird nicht verwandelt.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:wereber",
    "slug": "wereber",
    "source": "srd521",
    "edition": "2024",
    "name": "Wereber",
    "typeText": "Kleine oder mittelgroße Monstrosität (Lykanthrop)",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "monstrosity",
    "tags": [
      "Lykanthrop"
    ],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 97,
    "hitDice": "15W8+30",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m, 12 m (nur in Ebergestalt)",
    "abilities": {
      "strength": 17,
      "dexterity": 10,
      "constitution": 15,
      "intelligence": 10,
      "wisdom": 11,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 0,
      "constitution": 2,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 12,
    "languages": "Gemeinsprache (kann in Ebergestalt nicht sprechen)",
    "gear": "Wurfspeere (6)",
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Wereber führt zwei Angriffe mit Hauer und Wurfspeer in beliebiger Kombination aus. Er kann einen Angriff durch einen Zerfleischen-Angriff ersetzen.",
        "attack": null
      },
      {
        "name": "Hauer (nur Eber- oder hybride Gestalt)",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 10 (2W6+3) Stichschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist und der Wereber sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, erleidet das Ziel zusätzlich 7 (2W6) Stichschaden, wird umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Wurfspeer (nur humanoide oder hybride Gestalt)",
        "description": "Nah- oder Fernkampfangriffswurf: +5, Reichweite 1,5 m oder Reichweite 9/36 m. Treffer: 13 (3W6+3) Stichschaden.",
        "attack": {
          "kind": "meleeOrRanged",
          "attackBonus": 5,
          "reach": "1,5 m oder Reichweite 9/36 m",
          "damage": [
            {
              "average": 13,
              "dice": "3W6+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Zerfleischen (nur Eber- oder hybride Gestalt)",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 12 (2W8+3) Stichschaden. Wenn das Ziel ein Humanoide ist, erleidet es den folgenden Effekt: Konstitutionsrettungswurf: SG 12. Misserfolg: Das Ziel wird verflucht. Wenn die Trefferpunkte des verfluchten Ziels auf 0 sinken, wird es stattdessen zu einem Wereber unter der Kontrolle des SL und hat 10 Trefferpunkte. Erfolg: Das Ziel ist 24 Stunden lang gegen den Fluch dieses Werebers immun.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W8+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Gestaltwandeln",
        "description": "Der Wereber nimmt die Gestalt eines mittelgroßen Eber-Humanoiden-Hybriden, eines kleinen Ebers oder wieder seine wahre humanoide Gestalt an. Seine Spielwerte sind abgesehen von der Größe in jeder Gestalt gleich. Ausrüstung, die er trägt oder hält, wird nicht verwandelt.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:werratte",
    "slug": "werratte",
    "source": "srd521",
    "edition": "2024",
    "name": "Werratte",
    "typeText": "Kleine oder mittelgroße Monstrosität (Lykanthrop)",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "monstrosity",
    "tags": [
      "Lykanthrop"
    ],
    "swarmOf": null,
    "alignment": "rechtschaffen böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 60,
    "hitDice": "11W8+11",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 10,
      "dexterity": 16,
      "constitution": 12,
      "intelligence": 11,
      "wisdom": 10,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Gemeinsprache (kann in Rattengestalt nicht sprechen)",
    "gear": "Handarmbrust",
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Werratte führt zwei Kratzen- oder Handarmbrust-Angriffe in beliebiger Kombination aus. Sie kann einen Angriff durch einen Bissangriff ersetzen.",
        "attack": null
      },
      {
        "name": "Biss (nur Ratten- oder hybride Gestalt)",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 8 (2W4+3) Stichschaden. Wenn das Ziel ein Humanoide ist, erleidet es den folgenden Effekt: Konstitutionsrettungswurf: SG 11. Misserfolg: Das Ziel wird verflucht. Wenn die Trefferpunkte des verfluchten Ziels auf 0 sinken, wird es stattdessen zu einer Werratte unter der Kontrolle des SL und hat 10 Trefferpunkte. Erfolg: Das Ziel ist 24 Stunden lang gegen den Fluch dieser Werratte immun.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "2W4+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Kratzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Handarmbrust (nur humanoide oder hybride Gestalt)",
        "description": "Fernkampfangriffswurf: +5, Reichweite 9/36 m. Treffer: 6 (1W6+3) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 5,
          "reach": "9/36 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Gestaltwandeln",
        "description": "Die Werratte nimmt die Gestalt eines mittelgroßen Ratte-Humanoiden-Hybriden, einer kleinen Ratte oder wieder ihre wahre humanoide Gestalt an. Ihre Spielwerte sind abgesehen von der Größe in jeder Gestalt gleich. Ausrüstung, die sie trägt oder hält, wird nicht verwandelt.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:wertiger",
    "slug": "wertiger",
    "source": "srd521",
    "edition": "2024",
    "name": "Wertiger",
    "typeText": "Kleine oder mittelgroße Monstrosität (Lykanthrop)",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "monstrosity",
    "tags": [
      "Lykanthrop"
    ],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 120,
    "hitDice": "16W8+48",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m, 12 m (nur in Tigergestalt)",
    "abilities": {
      "strength": 17,
      "dexterity": 15,
      "constitution": 16,
      "intelligence": 10,
      "wisdom": 13,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 2,
      "constitution": 3,
      "intelligence": 0,
      "wisdom": 1,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": "Gemeinsprache (kann in Tigergestalt nicht sprechen)",
    "gear": "Langbogen",
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Wertiger führt zwei Angriffe mit Kratzen oder Langbogen in beliebiger Kombination aus. Er kann einen Angriff durch einen Bissangriff ersetzen.",
        "attack": null
      },
      {
        "name": "Biss (nur Tiger- oder hybride Gestalt)",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 12 (2W8+3) Stichschaden. Wenn das Ziel ein Humanoide ist, erleidet es den folgenden Effekt: Konstitutionsrettungswurf: SG 13. Misserfolg: Das Ziel wird verflucht. Wenn die Trefferpunkte des verfluchten Ziels auf 0 sinken, wird es stattdessen zu einem Wertiger unter der Kontrolle des SL und hat 10 Trefferpunkte. Erfolg: Das Ziel ist 24 Stunden lang gegen den Fluch dieses Wertigers immun.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W8+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Kratzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 10 (2W6+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Langbogen (nur humanoide oder hybride Gestalt)",
        "description": "Fernkampfangriffswurf: +4, Reichweite 45/180 m. Treffer: 11 (2W8+2) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 4,
          "reach": "45/180 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W8+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Gestaltwandeln",
        "description": "Der Wertiger nimmt die Gestalt eines großen Tiger-Humanoiden-Hybriden, eines großen Tigers oder wieder seine wahre humanoide Gestalt an. Seine Spielwerte sind abgesehen von der Größe in jeder Gestalt gleich. Ausrüstung, die er trägt oder hält, wird nicht verwandelt.",
        "attack": null
      },
      {
        "name": "Umherstreifen (nur Tiger- oder hybride Gestalt)",
        "description": "Der Wertiger nutzt seine Bewegungsrate, ohne Gelegenheitsangriffe zu provozieren. Am Ende dieser Bewegung kann der Wertiger die Verstecken-Aktion ausführen.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:werwolf",
    "slug": "werwolf",
    "source": "srd521",
    "edition": "2024",
    "name": "Werwolf",
    "typeText": "Kleine oder mittelgroße Monstrosität (Lykanthrop)",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "monstrosity",
    "tags": [
      "Lykanthrop"
    ],
    "swarmOf": null,
    "alignment": "chaotisch böse",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 71,
    "hitDice": "11W8+22",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m, 12 m (nur in Wolfsgestalt)",
    "abilities": {
      "strength": 16,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 11,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Gemeinsprache (kann in Wolfsgestalt nicht sprechen)",
    "gear": "Langbogen",
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Werwolf ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Werwolf führt zwei Angriffe mit Kratzen oder Langbogen in beliebiger Kombination aus. Er kann einen Angriff durch einen Bissangriff ersetzen.",
        "attack": null
      },
      {
        "name": "Biss (nur Wolfs- oder hybride Gestalt)",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 12 (2W8+3) Stichschaden. Wenn das Ziel ein Humanoide ist, erleidet es den folgenden Effekt: Konstitutionsrettungswurf: SG 12. Misserfolg: Das Ziel wird verflucht. Wenn die Trefferpunkte des verfluchten Ziels auf 0 sinken, wird es stattdessen zu einem Werwolf unter der Kontrolle des SL und hat 10 Trefferpunkte. Erfolg: Das Ziel ist 24 Stunden lang gegen den Fluch dieses Werwolfs immun.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W8+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Kratzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 10 (2W6+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Langbogen (nur humanoide oder hybride Gestalt)",
        "description": "Fernkampfangriffswurf: +4, Reichweite 45/180 m. Treffer: 11 (2W8+2) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 4,
          "reach": "45/180 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W8+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Gestaltwandeln",
        "description": "Der Werwolf nimmt die Gestalt eines großen Wolf-Humanoiden-Hybriden, eines mittelgroßen Wolfs oder wieder seine wahre humanoide Gestalt an. Seine Spielwerte sind abgesehen von der Größe in jeder Gestalt gleich. Ausrüstung, die er trägt oder hält, wird nicht verwandelt.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:winterwolf",
    "slug": "winterwolf",
    "source": "srd521",
    "edition": "2024",
    "name": "Winterwolf",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 75,
    "hitDice": "10W10+20",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 18,
      "dexterity": 13,
      "constitution": 14,
      "intelligence": 7,
      "wisdom": 12,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 1,
      "constitution": 2,
      "intelligence": -2,
      "wisdom": 1,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Kälte",
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 15,
    "languages": "Gemeinsprache, Riesisch",
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Wolf ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 11 (2W6+4) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Kälteodem (Aufladung 5–6)",
        "description": "Konstitutionsrettungswurf: SG 12; jede Kreatur in einem Kegel von 4,5 Metern. Misserfolg: 18 (4W8) Kälteschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:wolkenriese",
    "slug": "wolkenriese",
    "source": "srd521",
    "edition": "2024",
    "name": "Wolkenriese",
    "typeText": "Riesiger Riese",
    "sizes": [
      "huge"
    ],
    "type": "giant",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 200,
    "hitDice": "16W12+96",
    "speeds": {
      "walk": 12,
      "fly": 6
    },
    "hover": true,
    "speedText": "12 m, Fliegen 6 m (Schweben)",
    "abilities": {
      "strength": 27,
      "dexterity": 10,
      "constitution": 22,
      "intelligence": 12,
      "wisdom": 16,
      "charisma": 16
    },
    "savingThrows": {
      "strength": 8,
      "dexterity": 0,
      "constitution": 10,
      "intelligence": 1,
      "wisdom": 7,
      "charisma": 3
    },
    "skills": [
      {
        "skill": "insight",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 11
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 21,
    "languages": "Gemeinsprache, Riesisch",
    "gear": null,
    "challengeRating": 9,
    "experience": 5000,
    "lairExperience": null,
    "proficiencyBonus": 4,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Riese führt zwei Angriffe mit Donnernder Streitkolben oder Gewitterwolke in beliebiger Kombination aus. Er kann einen Angriff durch einen Einsatz von Zauberwirken ersetzen, um den Zauber Nebelwolke zu wirken.",
        "attack": null
      },
      {
        "name": "Donnernder Streitkolben",
        "description": "Nahkampfangriffswurf: +12, Reichweite 3 m. Treffer: 21 (3W8+8) Wuchtschaden plus 7 (2W6) Schallschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 12,
          "reach": "3 m",
          "damage": [
            {
              "average": 21,
              "dice": "3W8+8",
              "type": "bludgeoning"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "thunder"
            }
          ]
        }
      },
      {
        "name": "Gewitterwolke",
        "description": "Fernkampfangriffswurf: +12, Reichweite 72 m. Treffer: 18 (3W6+8) Schallschaden, und das Ziel ist bis zum Ende seines nächsten Zugs kampfunfähig.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 12,
          "reach": "72 m",
          "damage": [
            {
              "average": 18,
              "dice": "3W6+8",
              "type": "thunder"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Der Riese wirkt einen der folgenden Zauber mit Charisma als Attribut zum Zauberwirken, ohne Materialkomponenten zu benötigen (Zauberrettungswurf-SG 15):\n\n- **Beliebig oft:** Licht, Magie entdecken, Nebelwolke\n- **Je 1-mal täglich:** Gasförmige Gestalt, Telekinese, Wetterkontrolle",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Nebelschritt",
        "description": "Der Riese wirkt den Zauber Nebelschritt. Sein Attribut zum Zauberwirken ist dasselbe wie beim Ausführen der Zauberwirken-Aktion.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:worg",
    "slug": "worg",
    "source": "srd521",
    "edition": "2024",
    "name": "Worg",
    "typeText": "Großes Feenwesen",
    "sizes": [
      "large"
    ],
    "type": "fey",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 26,
    "hitDice": "4W10+4",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 16,
      "dexterity": 13,
      "constitution": 13,
      "intelligence": 7,
      "wisdom": 11,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -2,
      "wisdom": 0,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": "Goblinisch, Worgisch",
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Stichschaden, und der nächste Angriffswurf gegen das Ziel vor Beginn des nächsten Zugs des Worgs ist im Vorteil.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:wyvern",
    "slug": "wyvern",
    "source": "srd521",
    "edition": "2024",
    "name": "Wyvern",
    "typeText": "Großer Drache",
    "sizes": [
      "large"
    ],
    "type": "dragon",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 127,
    "hitDice": "15W10+45",
    "speeds": {
      "walk": 9,
      "fly": 24
    },
    "hover": false,
    "speedText": "9 m, Fliegen 24 m",
    "abilities": {
      "strength": 19,
      "dexterity": 10,
      "constitution": 16,
      "intelligence": 5,
      "wisdom": 12,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 0,
      "constitution": 3,
      "intelligence": -3,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 14,
    "languages": null,
    "gear": null,
    "challengeRating": 6,
    "experience": 2300,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Wyvern führt einen Bissangriff und einen Stachelangriff aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 13 (2W8+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Stachel",
        "description": "Nahkampfangriffswurf: +7, Reichweite 3 m. Treffer: 11 (2W6+4) Stichschaden plus 24 (7W6) Giftschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Wyvern vergiftet.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "3 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "piercing"
            },
            {
              "average": 24,
              "dice": "7W6",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:xorn",
    "slug": "xorn",
    "source": "srd521",
    "edition": "2024",
    "name": "Xorn",
    "typeText": "Mittelgroßer Elementar",
    "sizes": [
      "medium"
    ],
    "type": "elemental",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 19,
    "armorClassNote": null,
    "hitPoints": 84,
    "hitDice": "8W8+48",
    "speeds": {
      "walk": 6,
      "burrow": 6
    },
    "hover": false,
    "speedText": "6 m, Graben 6 m",
    "abilities": {
      "strength": 17,
      "dexterity": 10,
      "constitution": 22,
      "intelligence": 11,
      "wisdom": 10,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 0,
      "constitution": 6,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Gelähmt, Vergiftet, Versteinert",
    "senses": "Dunkelsicht 18 m, Erschütterungssinn 18 m",
    "passivePerception": 16,
    "languages": "Urtümlich (Terral)",
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Erdgleiten",
        "description": "Der Xorn kann sich durch nichtmagisches, unbearbeitetes Erd- und Steinmaterial graben. Dabei beeinträchtigt er das Material nicht, durch das er sich bewegt.",
        "attack": null
      },
      {
        "name": "Schatzgespür",
        "description": "Der Xorn kann Edelmetalle und Edelsteine im Abstand von bis zu 18 Metern von ihm lokalisieren.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Xorn führt einen Bissangriff und drei Klauenangriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 17 (4W6+3) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 17,
              "dice": "4W6+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 8 (1W10+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W10+3",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Sturmangriff",
        "description": "Der Xorn nutzt seine Bewegungsrate oder Grabbewegungsrate und bewegt sich in gerader Linie auf einen Gegner zu, den er sehen kann",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:zaeher",
    "slug": "zaeher",
    "source": "srd521",
    "edition": "2024",
    "name": "Zäher",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 32,
    "hitDice": "5W8+10",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 12,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 1,
      "constitution": 2,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": 0
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": "Gemeinsprache",
    "gear": "Lederrüstung, Schwere Armbrust, Streitkolben",
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Zähe ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Streitkolben",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Schwere Armbrust",
        "description": "Fernkampfangriffswurf: +3, Reichweite 30/120 m. Treffer: 6 (1W10+1) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 3,
          "reach": "30/120 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W10+1",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:zaeher-boss",
    "slug": "zaeher-boss",
    "source": "srd521",
    "edition": "2024",
    "name": "Zäher-Boss",
    "typeText": "Kleiner oder mittelgroßer Humanoide",
    "sizes": [
      "small",
      "medium"
    ],
    "type": "humanoid",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 82,
    "hitDice": "11W8+33",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 17,
      "dexterity": 14,
      "constitution": 16,
      "intelligence": 11,
      "wisdom": 10,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 2,
      "constitution": 5,
      "intelligence": 0,
      "wisdom": 0,
      "charisma": 2
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": "Gemeinsprache und eine weitere Sprache",
    "gear": "Kettenpanzer, Kriegshammer, Schwere Armbrust",
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Zähe ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Zähe führt zwei Angriffe mit Kriegshammer oder schwerer Armbrust in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Kriegshammer",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 12 (2W8+3) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, stößt der Zähe es bis zu drei Meter weit in gerader Linie von sich weg.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 12,
              "dice": "2W8+3",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Schwere Armbrust",
        "description": "Fernkampfangriffswurf: +4, Reichweite 30/120 m. Treffer: 13 (2W10+2) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 4,
          "reach": "30/120 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W10+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:zentaurensoldat",
    "slug": "zentaurensoldat",
    "source": "srd521",
    "edition": "2024",
    "name": "Zentaurensoldat",
    "typeText": "Großes Feenwesen",
    "sizes": [
      "large"
    ],
    "type": "fey",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral gut",
    "armorClass": 16,
    "armorClassNote": null,
    "hitPoints": 45,
    "hitDice": "6W10+12",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 18,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 9,
      "wisdom": 13,
      "charisma": 11
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": -1,
      "wisdom": 1,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "athletics",
        "bonus": 6
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 13,
    "languages": "Elfisch, Sylvanisch",
    "gear": "Brustplatte, Langbogen, Pike",
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Zentaur führt zwei Angriffe mit Pike oder Langbogen in beliebiger Kombination aus.",
        "attack": null
      },
      {
        "name": "Pike",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 9 (1W10+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 9,
              "dice": "1W10+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Langbogen",
        "description": "Fernkampfangriffswurf: +4, Reichweite 45/180 m. Treffer: 6 (1W8+2) Stichschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 4,
          "reach": "45/180 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Trampel-Sturmangriff (Aufladung 5–6)",
        "description": "Der Zentaur nutzt seine Bewegungsrate, ohne Gelegenheitsangriffe zu provozieren, und kann sich durch die Bereiche von Kreaturen und Gegenständen von höchstens mittelgroßer Größe bewegen. Jede Kreatur, in deren Bereich der Zentaur gelangt, wird einmal zum Ziel des folgenden Effekts: Stärkerettungswurf: SG 14. Misserfolg: 7 (1W6+4) Wuchtschaden, und das Ziel wird umgestoßen und hat den Zustand Liegend.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:zombie",
    "slug": "zombie",
    "source": "srd521",
    "edition": "2024",
    "name": "Zombie",
    "typeText": "Mittelgroßer Untoter",
    "sizes": [
      "medium"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 8,
    "armorClassNote": "Initiative –2 (8)",
    "hitPoints": 15,
    "hitDice": "2W8+6",
    "speeds": {
      "walk": 6
    },
    "hover": false,
    "speedText": "6 m",
    "abilities": {
      "strength": 13,
      "dexterity": 6,
      "constitution": 16,
      "intelligence": 3,
      "wisdom": 6,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": -2,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [],
    "initiative": -2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Erschöpft, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 8,
    "languages": "Versteht Gemeinsprache und eine weitere Sprache, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Untote Ausdauer",
        "description": "Wenn seine Trefferpunkte durch Schaden auf 0 sinken, führt der Zombie einen Konstitutionsrettungswurf aus (SG 5 plus der erlittene Schaden), sofern der Schaden nicht gleißend ist oder von einem kritischen Treffer stammt. Bei einem erfolgreichen Rettungswurf behält der Zombie 1 Trefferpunkt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Hieb",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 5 (1W8+1) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W8+1",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ogerzombie",
    "slug": "ogerzombie",
    "source": "srd521",
    "edition": "2024",
    "name": "Ogerzombie",
    "typeText": "Großer Untoter",
    "sizes": [
      "large"
    ],
    "type": "undead",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 8,
    "armorClassNote": null,
    "hitPoints": 85,
    "hitDice": "9W10+36",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 19,
      "dexterity": 6,
      "constitution": 18,
      "intelligence": 3,
      "wisdom": 6,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": -2,
      "constitution": 4,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [],
    "initiative": -2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": "Gift",
    "conditionImmunities": "Erschöpft, Vergiftet",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 8,
    "languages": "Versteht Gemeinsprache und Riesisch, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Untote Ausdauer",
        "description": "Wenn seine Trefferpunkte durch Schaden auf 0 sinken, führt der Zombie einen Konstitutionsrettungswurf aus (SG 5 plus der erlittene Schaden), sofern der Schaden nicht gleißend ist oder von einem kritischen Treffer stammt. Bei einem erfolgreichen Rettungswurf behält der Zombie 1 Trefferpunkt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Hieb",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 13 (2W8+4) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 13,
              "dice": "2W8+4",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:adler",
    "slug": "adler",
    "source": "srd521",
    "edition": "2024",
    "name": "Adler",
    "typeText": "Kleines Tier",
    "sizes": [
      "small"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 4,
    "hitDice": "1W6+1",
    "speeds": {
      "walk": 3,
      "fly": 18
    },
    "hover": false,
    "speedText": "3 m, Fliegen 18 m",
    "abilities": {
      "strength": 6,
      "dexterity": 15,
      "constitution": 12,
      "intelligence": 2,
      "wisdom": 14,
      "charisma": 7
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 2,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 16,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Krallen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 4 (1W4+2) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:allosaurus",
    "slug": "allosaurus",
    "source": "srd521",
    "edition": "2024",
    "name": "Allosaurus",
    "typeText": "Großes Tier (Dinosaurier)",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [
      "Dinosaurier"
    ],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 51,
    "hitDice": "6W10+18",
    "speeds": {
      "walk": 18
    },
    "hover": false,
    "speedText": "18 m",
    "abilities": {
      "strength": 19,
      "dexterity": 13,
      "constitution": 17,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 1,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 15 (2W10+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W10+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 8 (1W8+4) Hiebschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist und der Allosaurus sich unmittelbar vor dem Treffer mindestens neun Meter weit in gerader Linie auf das Ziel zubewegt hat, wird das Ziel umgestoßen und hat den Zustand Liegend, und der Allosaurus kann einen Bissangriff gegen es ausführen.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W8+4",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ankylosaurus",
    "slug": "ankylosaurus",
    "source": "srd521",
    "edition": "2024",
    "name": "Ankylosaurus",
    "typeText": "Riesiges Tier (Dinosaurier)",
    "sizes": [
      "huge"
    ],
    "type": "beast",
    "tags": [
      "Dinosaurier"
    ],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 68,
    "hitDice": "8W12+16",
    "speeds": {
      "walk": 9
    },
    "hover": false,
    "speedText": "9 m",
    "abilities": {
      "strength": 19,
      "dexterity": 11,
      "constitution": 15,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 0,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Ankylosaurus führt zwei Schwanzangriffe aus.",
        "attack": null
      },
      {
        "name": "Schwanz",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 9 (1W10+4) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens riesiger Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 9,
              "dice": "1W10+4",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:archelon",
    "slug": "archelon",
    "source": "srd521",
    "edition": "2024",
    "name": "Archelon",
    "typeText": "Riesiges Tier (Dinosaurier)",
    "sizes": [
      "huge"
    ],
    "type": "beast",
    "tags": [
      "Dinosaurier"
    ],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 17,
    "armorClassNote": null,
    "hitPoints": 90,
    "hitDice": "12W12+12",
    "speeds": {
      "walk": 6,
      "swim": 24
    },
    "hover": false,
    "speedText": "6 m, Schwimmen 24 m",
    "abilities": {
      "strength": 18,
      "dexterity": 16,
      "constitution": 13,
      "intelligence": 4,
      "wisdom": 14,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": -3,
      "wisdom": 2,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Archelon kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Archelon führt zwei Bissangriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 14 (3W6+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 14,
              "dice": "3W6+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:blutfalke",
    "slug": "blutfalke",
    "source": "srd521",
    "edition": "2024",
    "name": "Blutfalke",
    "typeText": "Kleines Tier",
    "sizes": [
      "small"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 7,
    "hitDice": "2W6",
    "speeds": {
      "walk": 3,
      "fly": 18
    },
    "hover": false,
    "speedText": "3 m, Fliegen 18 m",
    "abilities": {
      "strength": 6,
      "dexterity": 14,
      "constitution": 10,
      "intelligence": 3,
      "wisdom": 14,
      "charisma": 5
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 2,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 16,
    "languages": null,
    "gear": null,
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Falke ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Schnabel",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 4 (1W4+2) Stichschaden oder 6 (1W8+2) Stichschaden, wenn das Ziel blutig ist.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:braunbaer",
    "slug": "braunbaer",
    "source": "srd521",
    "edition": "2024",
    "name": "Braunbär",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "3W10+6",
    "speeds": {
      "walk": 12,
      "climb": 9
    },
    "hover": false,
    "speedText": "12 m, Klettern 9 m",
    "abilities": {
      "strength": 17,
      "dexterity": 12,
      "constitution": 15,
      "intelligence": 2,
      "wisdom": 13,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Bär führt einen Bissangriff und einen Klauenangriff aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 5 (1W4+3) Hiebschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:dachs",
    "slug": "dachs",
    "source": "srd521",
    "edition": "2024",
    "name": "Dachs",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 5,
    "hitDice": "1W4+3",
    "speeds": {
      "walk": 6,
      "burrow": 1.5
    },
    "hover": false,
    "speedText": "6 m, Graben 1,5 m",
    "abilities": {
      "strength": 10,
      "dexterity": 11,
      "constitution": 16,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 0,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": "Gift",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 9 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 1 Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:dogge",
    "slug": "dogge",
    "source": "srd521",
    "edition": "2024",
    "name": "Dogge",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 5,
    "hitDice": "1W8+1",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 13,
      "dexterity": 14,
      "constitution": 12,
      "intelligence": 3,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 3,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 4 (1W6+2) Stichschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W6+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:eber",
    "slug": "eber",
    "source": "srd521",
    "edition": "2024",
    "name": "Eber",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 13,
    "hitDice": "2W8+4",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 13,
      "dexterity": 11,
      "constitution": 14,
      "intelligence": 2,
      "wisdom": 9,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 0,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": -1,
      "charisma": -3
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 9,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Blutdurst",
        "description": "Wenn der Eber blutig ist, ist er bei Angriffswürfen im Vorteil.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Zerfleischen",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 4 (1W6+2) Stichschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist und der Eber sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, erleidet das Ziel zusätzlich 3 (1W6) Stichschaden, wird umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W6+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:eidechse",
    "slug": "eidechse",
    "source": "srd521",
    "edition": "2024",
    "name": "Eidechse",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 10,
    "armorClassNote": null,
    "hitPoints": 2,
    "hitDice": "1W4",
    "speeds": {
      "walk": 6,
      "climb": 6
    },
    "hover": false,
    "speedText": "6 m, Klettern 6 m",
    "abilities": {
      "strength": 2,
      "dexterity": 11,
      "constitution": 10,
      "intelligence": 1,
      "wisdom": 8,
      "charisma": 3
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 0,
      "constitution": 0,
      "intelligence": -5,
      "wisdom": -1,
      "charisma": -4
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 9 m",
    "passivePerception": 9,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Spinnenklettern",
        "description": "Die Eidechse kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 1 Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:eisbaer",
    "slug": "eisbaer",
    "source": "srd521",
    "edition": "2024",
    "name": "Eisbär",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 42,
    "hitDice": "5W10+15",
    "speeds": {
      "walk": 12,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Schwimmen 12 m",
    "abilities": {
      "strength": 20,
      "dexterity": 14,
      "constitution": 16,
      "intelligence": 2,
      "wisdom": 13,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 2,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": "Kälte",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Bär führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 9 (1W8+5) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "1W8+5",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:elch",
    "slug": "elch",
    "source": "srd521",
    "edition": "2024",
    "name": "Elch",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 10,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W10",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 16,
      "dexterity": 10,
      "constitution": 11,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 0,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Rammen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist und der Elch sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, erleidet das Ziel zusätzlich 3 (1W6) Wuchtschaden, wird umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:elefant",
    "slug": "elefant",
    "source": "srd521",
    "edition": "2024",
    "name": "Elefant",
    "typeText": "Riesiges Tier",
    "sizes": [
      "huge"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": "Initiative –1 (9)",
    "hitPoints": 76,
    "hitDice": "8W12+24",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 22,
      "dexterity": 9,
      "constitution": 17,
      "intelligence": 3,
      "wisdom": 11,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": -1,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [],
    "initiative": -1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Elefant führt zwei Zerfleischen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfleischen",
        "description": "Nahkampfangriffswurf: +8, Reichweite 1,5 m. Treffer: 15 (2W8+6) Stichschaden. Wenn das Ziel eine Kreatur von höchstens riesiger Größe ist und der Elefant sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, wird das Ziel umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 15,
              "dice": "2W8+6",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Zertrampeln",
        "description": "Geschicklichkeitsrettungswurf: SG 16; eine Kreatur im Abstand von bis zu 1,5 Metern, die den Zustand Liegend hat. Misserfolg: 17 (2W10+6) Wuchtschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:eule",
    "slug": "eule",
    "source": "srd521",
    "edition": "2024",
    "name": "Eule",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 1,
    "hitDice": "1W4-1",
    "speeds": {
      "walk": 1.5,
      "fly": 18
    },
    "hover": false,
    "speedText": "1,5 m, Fliegen 18 m",
    "abilities": {
      "strength": 3,
      "dexterity": 13,
      "constitution": 8,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 1,
      "constitution": -1,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Vorbeifliegen",
        "description": "Die Eule provoziert keine Gelegenheitsangriffe, wenn sie aus der Reichweite eines Gegners fliegt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Krallen",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 1 Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:falke",
    "slug": "falke",
    "source": "srd521",
    "edition": "2024",
    "name": "Falke",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 1,
    "hitDice": "1W4-1",
    "speeds": {
      "walk": 3,
      "fly": 18
    },
    "hover": false,
    "speedText": "3 m, Fliegen 18 m",
    "abilities": {
      "strength": 5,
      "dexterity": 16,
      "constitution": 8,
      "intelligence": 2,
      "wisdom": 14,
      "charisma": 6
    },
    "savingThrows": {
      "strength": -3,
      "dexterity": 3,
      "constitution": -1,
      "intelligence": -4,
      "wisdom": 2,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 16,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Krallen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 1 Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:fledermaus",
    "slug": "fledermaus",
    "source": "srd521",
    "edition": "2024",
    "name": "Fledermaus",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 1,
    "hitDice": "1W4-1",
    "speeds": {
      "walk": 1.5,
      "fly": 9
    },
    "hover": false,
    "speedText": "1,5 m, Fliegen 9 m",
    "abilities": {
      "strength": 2,
      "dexterity": 15,
      "constitution": 8,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 4
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 2,
      "constitution": -1,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m",
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 1 Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:fledermausschwarm",
    "slug": "fledermausschwarm",
    "source": "srd521",
    "edition": "2024",
    "name": "Fledermausschwarm",
    "typeText": "Großer Schwarm winziger Tiere",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": "tiny",
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W10",
    "speeds": {
      "walk": 1.5,
      "fly": 9
    },
    "hover": false,
    "speedText": "1,5 m, Fliegen 9 m",
    "abilities": {
      "strength": 5,
      "dexterity": 15,
      "constitution": 10,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 4
    },
    "savingThrows": {
      "strength": -3,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": "Hieb, Stich, Wucht",
    "immunities": null,
    "conditionImmunities": "Betäubt, Bezaubert, Festgesetzt, Gelähmt, Gepackt, Liegend, Verängstigt, Versteinert",
    "senses": "Blindsicht 18 m",
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Schwarm",
        "description": "Der Schwarm kann den Bereich einer anderen Kreatur besetzen und umgekehrt. Er kann sich durch jede Öffnung bewegen, die groß genug für eine Fledermaus von winziger Größe ist. Der Schwarm kann weder Trefferpunkte zurückerhalten noch temporäre Trefferpunkte erhalten.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Bisse",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (2W4) Stichschaden oder 2 (1W4) Stichschaden, wenn der Schwarm blutig ist.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "2W4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:fliegende-schlange",
    "slug": "fliegende-schlange",
    "source": "srd521",
    "edition": "2024",
    "name": "Fliegende Schlange",
    "typeText": "Winzige Monstrosität",
    "sizes": [
      "tiny"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 5,
    "hitDice": "2W4",
    "speeds": {
      "walk": 9,
      "fly": 18,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Fliegen 18 m, Schwimmen 9 m",
    "abilities": {
      "strength": 4,
      "dexterity": 15,
      "constitution": 11,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 5
    },
    "savingThrows": {
      "strength": -3,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m",
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Vorbeifliegen",
        "description": "Die Schlange provoziert keine Gelegenheitsangriffe, wenn sie aus der Reichweite eines Gegners fliegt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 1 Stichschaden plus 5 (2W4) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            },
            {
              "average": 5,
              "dice": "2W4",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:flusspferd",
    "slug": "flusspferd",
    "source": "srd521",
    "edition": "2024",
    "name": "Flusspferd",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 82,
    "hitDice": "11W10+22",
    "speeds": {
      "walk": 9,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 9 m",
    "abilities": {
      "strength": 21,
      "dexterity": 7,
      "constitution": 15,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 4
    },
    "savingThrows": {
      "strength": 7,
      "dexterity": -2,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": -2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 4,
    "experience": 1100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Atem anhalten",
        "description": "Das Flusspferd kann zehn Minuten lang den Atem anhalten.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Das Flusspferd führt zwei Bissangriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 16 (2W10+5) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 16,
              "dice": "2W10+5",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:frosch",
    "slug": "frosch",
    "source": "srd521",
    "edition": "2024",
    "name": "Frosch",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 1,
    "hitDice": "1W4-1",
    "speeds": {
      "walk": 6,
      "swim": 6
    },
    "hover": false,
    "speedText": "6 m, Schwimmen 6 m",
    "abilities": {
      "strength": 1,
      "dexterity": 13,
      "constitution": 8,
      "intelligence": 1,
      "wisdom": 8,
      "charisma": 3
    },
    "savingThrows": {
      "strength": -5,
      "dexterity": 1,
      "constitution": -1,
      "intelligence": -5,
      "wisdom": -1,
      "charisma": -4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 3
      },
      {
        "skill": "perception",
        "bonus": 1
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 9 m",
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Frosch kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Stehender Sprung",
        "description": "Der Frosch kann mit oder ohne Anlauf bis zu drei Meter weit und bis zu 1,5 Meter hoch springen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 1 Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:geier",
    "slug": "geier",
    "source": "srd521",
    "edition": "2024",
    "name": "Geier",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 10,
    "armorClassNote": null,
    "hitPoints": 5,
    "hitDice": "1W8+1",
    "speeds": {
      "walk": 3,
      "fly": 15
    },
    "hover": false,
    "speedText": "3 m, Fliegen 15 m",
    "abilities": {
      "strength": 7,
      "dexterity": 10,
      "constitution": 13,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 4
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 0,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Geier ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Schnabel",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 2 (1W4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 2,
              "dice": "1W4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:giftschlange",
    "slug": "giftschlange",
    "source": "srd521",
    "edition": "2024",
    "name": "Giftschlange",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 5,
    "hitDice": "2W4",
    "speeds": {
      "walk": 9,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 9 m",
    "abilities": {
      "strength": 2,
      "dexterity": 15,
      "constitution": 11,
      "intelligence": 1,
      "wisdom": 10,
      "charisma": 3
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -5,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 4 (1W4+2) Stichschaden plus 3 (1W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "piercing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:giftschlangenschwarm",
    "slug": "giftschlangenschwarm",
    "source": "srd521",
    "edition": "2024",
    "name": "Giftschlangenschwarm",
    "typeText": "Mittelgroßer Schwarm winziger Tiere",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": "tiny",
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 36,
    "hitDice": "8W8",
    "speeds": {
      "walk": 9,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 9 m",
    "abilities": {
      "strength": 8,
      "dexterity": 18,
      "constitution": 11,
      "intelligence": 1,
      "wisdom": 10,
      "charisma": 3
    },
    "savingThrows": {
      "strength": -1,
      "dexterity": 4,
      "constitution": 0,
      "intelligence": -5,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": "Hieb, Stich, Wucht",
    "immunities": null,
    "conditionImmunities": "Betäubt, Bezaubert, Festgesetzt, Gelähmt, Gepackt, Liegend, Verängstigt, Versteinert",
    "senses": "Blindsicht 3 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Schwarm",
        "description": "Der Schwarm kann den Bereich einer anderen Kreatur besetzen und umgekehrt. Er kann sich durch jede Öffnung bewegen, die groß genug für eine Schlange von winziger Größe ist. Der Schwarm kann weder Trefferpunkte zurückerhalten noch temporäre Trefferpunkte erhalten.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Bisse",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 8 (1W8+4) Stichschaden – oder 6 (1W4+4) Stichschaden, wenn der Schwarm blutig ist – plus 10 (3W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W8+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:hyaene",
    "slug": "hyaene",
    "source": "srd521",
    "edition": "2024",
    "name": "Hyäne",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 5,
    "hitDice": "1W8+1",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 11,
      "dexterity": 13,
      "constitution": 12,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Die Hyäne ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens ein Verbündeter der Hyäne, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 3 (1W6) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 3,
              "dice": "1W6",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:insektenschwarm",
    "slug": "insektenschwarm",
    "source": "srd521",
    "edition": "2024",
    "name": "Insektenschwarm",
    "typeText": "Mittelgroßer Schwarm winziger Tiere",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": "tiny",
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 19,
    "hitDice": "3W8+6",
    "speeds": {
      "walk": 6,
      "climb": 6
    },
    "hover": false,
    "speedText": "6 m, Fliegen oder Klettern 6 m (nach Wahl des SL)",
    "abilities": {
      "strength": 3,
      "dexterity": 13,
      "constitution": 14,
      "intelligence": 1,
      "wisdom": 7,
      "charisma": 1
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 1,
      "constitution": 2,
      "intelligence": -5,
      "wisdom": -2,
      "charisma": -5
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": "Hieb, Stich, Wucht",
    "immunities": null,
    "conditionImmunities": "Betäubt, Bezaubert, Festgesetzt, Gelähmt, Gepackt, Liegend, Verängstigt, Versteinert",
    "senses": "Blindsicht 9 m",
    "passivePerception": 8,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Schwarm",
        "description": "Der Schwarm kann den Bereich einer anderen Kreatur besetzen und umgekehrt. Er kann sich durch jede Öffnung bewegen, die groß genug für ein Insekt von winziger Größe ist. Der Schwarm kann weder Trefferpunkte zurückerhalten noch temporäre Trefferpunkte erhalten.",
        "attack": null
      },
      {
        "name": "Spinnenklettern",
        "description": "Wenn der Schwarm über eine Kletterbewegungsrate verfügt, kann er ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Bisse",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 6 (2W4+1) Giftschaden oder 3 (1W4+1) Giftschaden, wenn der Schwarm blutig ist.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "2W4+1",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:jagdhai",
    "slug": "jagdhai",
    "source": "srd521",
    "edition": "2024",
    "name": "Jagdhai",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 45,
    "hitDice": "6W10+12",
    "speeds": {
      "walk": 1.5,
      "swim": 12
    },
    "hover": false,
    "speedText": "1,5 m, Schwimmen 12 m",
    "abilities": {
      "strength": 18,
      "dexterity": 14,
      "constitution": 15,
      "intelligence": 1,
      "wisdom": 10,
      "charisma": 4
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": -5,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m",
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Wasser atmen",
        "description": "Der Hai kann nur unter Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +6 (im Vorteil, wenn die Trefferpunkte des Ziels nicht vollständig sind), Reichweite 1,5 m. Treffer: 14 (3W6+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 14,
              "dice": "3W6+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:kamel",
    "slug": "kamel",
    "source": "srd521",
    "edition": "2024",
    "name": "Kamel",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 10,
    "armorClassNote": "Initiative –1 (9)",
    "hitPoints": 17,
    "hitDice": "2W10+6",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 15,
      "dexterity": 8,
      "constitution": 17,
      "intelligence": 2,
      "wisdom": 11,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": -1,
      "constitution": 5,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [],
    "initiative": -1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 4 (1W4+2) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:katze",
    "slug": "katze",
    "source": "srd521",
    "edition": "2024",
    "name": "Katze",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 2,
    "hitDice": "1W4",
    "speeds": {
      "walk": 12,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Klettern 12 m",
    "abilities": {
      "strength": 3,
      "dexterity": 15,
      "constitution": 10,
      "intelligence": 3,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 4,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Springer",
        "description": "Die Sprungdistanz der Katze wird anhand ihrer Geschicklichkeit statt anhand ihrer Stärke bestimmt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Kratzen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 1 Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:krabbe",
    "slug": "krabbe",
    "source": "srd521",
    "edition": "2024",
    "name": "Krabbe",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 3,
    "hitDice": "1W4+1",
    "speeds": {
      "walk": 6,
      "swim": 6
    },
    "hover": false,
    "speedText": "6 m, Schwimmen 6 m",
    "abilities": {
      "strength": 6,
      "dexterity": 11,
      "constitution": 12,
      "intelligence": 1,
      "wisdom": 8,
      "charisma": 2
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 0,
      "constitution": 1,
      "intelligence": -5,
      "wisdom": -1,
      "charisma": -4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 2
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m",
    "passivePerception": 9,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Die Krabbe kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 1 Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:krokodil",
    "slug": "krokodil",
    "source": "srd521",
    "edition": "2024",
    "name": "Krokodil",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 13,
    "hitDice": "2W10+2",
    "speeds": {
      "walk": 6,
      "swim": 9
    },
    "hover": false,
    "speedText": "6 m, Schwimmen 9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 10,
      "constitution": 13,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 0,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 2
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Atem anhalten",
        "description": "Das Krokodil kann eine Stunde lang den Atem anhalten.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 6 (1W8+2) Stichschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es gepackt (Flucht-SG 12). Das gepackte Ziel ist außerdem festgesetzt.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:loewe",
    "slug": "loewe",
    "source": "srd521",
    "edition": "2024",
    "name": "Löwe",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "4W10",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 17,
      "dexterity": 15,
      "constitution": 11,
      "intelligence": 3,
      "wisdom": 12,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Löwe ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      },
      {
        "name": "Sprung aus dem Lauf",
        "description": "Nach drei Metern Anlauf kann der Löwe bis zu 7,5 Meter weit springen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Löwe führt zwei Zerfetzen-Angriffe aus. Er kann einen Angriff durch einen Einsatz von Brüllen ersetzen.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Brüllen",
        "description": "Weisheitsrettungswurf: SG 11; eine Kreatur im Abstand von bis zu 4,5 Metern. Misserfolg: Das Ziel ist bis zum Beginn des nächsten Zugs des Löwen verängstigt.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:mammut",
    "slug": "mammut",
    "source": "srd521",
    "edition": "2024",
    "name": "Mammut",
    "typeText": "Riesiges Tier",
    "sizes": [
      "huge"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 126,
    "hitDice": "11W12+55",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 24,
      "dexterity": 9,
      "constitution": 21,
      "intelligence": 3,
      "wisdom": 11,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 10,
      "dexterity": -1,
      "constitution": 8,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 6,
    "experience": 2300,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Das Mammut führt zwei Zerfleischen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfleischen",
        "description": "Nahkampfangriffswurf: +10, Reichweite 3 m. Treffer: 18 (2W10+7) Stichschaden. Wenn das Ziel eine Kreatur von höchstens riesiger Größe ist und das Mammut sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, wird das Ziel umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "3 m",
          "damage": [
            {
              "average": 18,
              "dice": "2W10+7",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Zertrampeln",
        "description": "Geschicklichkeitsrettungswurf: SG 18; eine Kreatur im Abstand von bis zu 1,5 Metern, die den Zustand Liegend hat. Misserfolg: 29 (4W10+7) Wuchtschaden. Erfolg: Halber Schaden.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:maultier",
    "slug": "maultier",
    "source": "srd521",
    "edition": "2024",
    "name": "Maultier",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 10,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W8+2",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 14,
      "dexterity": 10,
      "constitution": 13,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 0,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Lasttier",
        "description": "Das Maultier gilt hinsichtlich seiner Traglast als eine Größe größer.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Hufe",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 4 (1W4+2) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:menschenaffe",
    "slug": "menschenaffe",
    "source": "srd521",
    "edition": "2024",
    "name": "Menschenaffe",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 19,
    "hitDice": "3W8+6",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 16,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 6,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": -2,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "athletics",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Menschenaffe führt zwei Faustangriffe aus.",
        "attack": null
      },
      {
        "name": "Faust",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 5 (1W4+3) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Felsblock (Aufladung 6)",
        "description": "Fernkampfangriffswurf: +5, Reichweite 7,5/15 m. Treffer: 10 (2W6+3) Wuchtschaden.",
        "attack": {
          "kind": "ranged",
          "attackBonus": 5,
          "reach": "7,5/15 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:nashorn",
    "slug": "nashorn",
    "source": "srd521",
    "edition": "2024",
    "name": "Nashorn",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": "Initiative –1 (9)",
    "hitPoints": 45,
    "hitDice": "6W10+12",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 21,
      "dexterity": 8,
      "constitution": 15,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": -1,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [],
    "initiative": -1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Zerfleischen",
        "description": "Nahkampfangriffswurf: +7, Reichweite 1,5 m. Treffer: 14 (2W8+5) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist und das Nashorn sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, erleidet das Ziel zusätzlich 9 (2W8) Stichschaden, wird umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 7,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 14,
              "dice": "2W8+5",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:oktopus",
    "slug": "oktopus",
    "source": "srd521",
    "edition": "2024",
    "name": "Oktopus",
    "typeText": "Kleines Tier",
    "sizes": [
      "small"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 3,
    "hitDice": "1W6",
    "speeds": {
      "walk": 1.5,
      "swim": 9
    },
    "hover": false,
    "speedText": "1,5 m, Schwimmen 9 m",
    "abilities": {
      "strength": 4,
      "dexterity": 15,
      "constitution": 11,
      "intelligence": 3,
      "wisdom": 10,
      "charisma": 4
    },
    "savingThrows": {
      "strength": -3,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 9 m",
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Kompression",
        "description": "Der Oktopus kann sich durch enge Bereiche von nur 2,5 Zentimetern Durchmesser bewegen, ohne zusätzliche Bewegung aufzuwenden.",
        "attack": null
      },
      {
        "name": "Wasser atmen",
        "description": "Der Oktopus kann nur unter Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Tentakel",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 1 Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Tintenwolke (1-mal täglich)",
        "description": "Auslöser: Eine Kreatur beendet ihren Zug unter Wasser im Abstand von bis zu 1,5 Metern vom Oktopus. Antwort: Der Oktopus stößt Tinte in einem Würfel von 1,5 Metern Kantenlänge um sich selbst aus und legt dann eine Strecke von bis zu seiner Schwimmbewegungsrate zurück. Der Würfel ist ein komplett verschleierter Bereich, bis eine Minute vergangen ist oder bis eine starke Strömung oder ein ähnlicher Effekt die Tinte verwirbelt.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:panther",
    "slug": "panther",
    "source": "srd521",
    "edition": "2024",
    "name": "Panther",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 13,
    "hitDice": "3W8",
    "speeds": {
      "walk": 15,
      "climb": 12
    },
    "hover": false,
    "speedText": "15 m, Klettern 12 m",
    "abilities": {
      "strength": 14,
      "dexterity": 16,
      "constitution": 10,
      "intelligence": 3,
      "wisdom": 14,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 3,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 2,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Behändes Entkommen",
        "description": "Der Panther führt die Rückzug- oder die Verstecken-Aktion aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:pavian",
    "slug": "pavian",
    "source": "srd521",
    "edition": "2024",
    "name": "Pavian",
    "typeText": "Kleines Tier",
    "sizes": [
      "small"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 3,
    "hitDice": "1W6",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 8,
      "dexterity": 14,
      "constitution": 11,
      "intelligence": 4,
      "wisdom": 12,
      "charisma": 6
    },
    "savingThrows": {
      "strength": -1,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -3,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Pavian ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +1, Reichweite 1,5 m. Treffer: 1 (1W4−1) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 1,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": "1W4-1",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:piranha",
    "slug": "piranha",
    "source": "srd521",
    "edition": "2024",
    "name": "Piranha",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 1,
    "hitDice": "1W4-1",
    "speeds": {
      "walk": 1.5,
      "swim": 12
    },
    "hover": false,
    "speedText": "1,5 m, Schwimmen 12 m",
    "abilities": {
      "strength": 2,
      "dexterity": 16,
      "constitution": 9,
      "intelligence": 1,
      "wisdom": 7,
      "charisma": 2
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 3,
      "constitution": -1,
      "intelligence": -5,
      "wisdom": -2,
      "charisma": -4
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 8,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Wasser atmen",
        "description": "Der Piranha kann nur unter Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5 (im Vorteil, wenn die Trefferpunkte des Ziels nicht vollständig sind), Reichweite 1,5 m. Treffer: 1 Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:piranhaschwarm",
    "slug": "piranhaschwarm",
    "source": "srd521",
    "edition": "2024",
    "name": "Piranhaschwarm",
    "typeText": "Mittelgroßer Schwarm winziger Tiere",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": "tiny",
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 28,
    "hitDice": "8W8-8",
    "speeds": {
      "walk": 1.5,
      "swim": 12
    },
    "hover": false,
    "speedText": "1,5 m, Schwimmen 12 m",
    "abilities": {
      "strength": 13,
      "dexterity": 16,
      "constitution": 9,
      "intelligence": 1,
      "wisdom": 7,
      "charisma": 2
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 3,
      "constitution": -1,
      "intelligence": -5,
      "wisdom": -2,
      "charisma": -4
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Hieb, Stich, Wucht",
    "immunities": null,
    "conditionImmunities": "Betäubt, Bezaubert, Festgesetzt, Gelähmt, Gepackt, Liegend, Verängstigt, Versteinert",
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 8,
    "languages": null,
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Schwarm",
        "description": "Der Schwarm kann den Bereich einer anderen Kreatur besetzen und umgekehrt. Er kann sich durch jede Öffnung bewegen, die groß genug für einen Piranha von winziger Größe ist. Der Schwarm kann weder Trefferpunkte zurückerhalten noch temporäre Trefferpunkte erhalten.",
        "attack": null
      },
      {
        "name": "Wasser atmen",
        "description": "Der Schwarm kann nur unter Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Bisse",
        "description": "Nahkampfangriffswurf: +5 (im Vorteil, wenn die Trefferpunkte des Ziels nicht vollständig sind), Reichweite 1,5 m. Treffer: 8 (2W4+3) Stichschaden oder 5 (1W4+3) Stichschaden, wenn der Schwarm blutig ist.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "2W4+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:plesiosaurus",
    "slug": "plesiosaurus",
    "source": "srd521",
    "edition": "2024",
    "name": "Plesiosaurus",
    "typeText": "Großes Tier (Dinosaurier)",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [
      "Dinosaurier"
    ],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 68,
    "hitDice": "8W10+24",
    "speeds": {
      "walk": 6,
      "swim": 12
    },
    "hover": false,
    "speedText": "6 m, Schwimmen 12 m",
    "abilities": {
      "strength": 18,
      "dexterity": 15,
      "constitution": 16,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Atem anhalten",
        "description": "Der Plesiosaurus kann eine Stunde lang den Atem anhalten.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 11 (2W6+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:pony",
    "slug": "pony",
    "source": "srd521",
    "edition": "2024",
    "name": "Pony",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 10,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W8+2",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 15,
      "dexterity": 10,
      "constitution": 13,
      "intelligence": 2,
      "wisdom": 11,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 0,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Hufe",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 4 (1W4+2) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:pteranodon",
    "slug": "pteranodon",
    "source": "srd521",
    "edition": "2024",
    "name": "Pteranodon",
    "typeText": "Mittelgroßes Tier (Dinosaurier)",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [
      "Dinosaurier"
    ],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 13,
    "hitDice": "3W8",
    "speeds": {
      "walk": 3,
      "fly": 18
    },
    "hover": false,
    "speedText": "3 m, Fliegen 18 m",
    "abilities": {
      "strength": 12,
      "dexterity": 15,
      "constitution": 10,
      "intelligence": 2,
      "wisdom": 9,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": -1,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 1
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Vorbeifliegen",
        "description": "Der Pteranodon provoziert keine Gelegenheitsangriffe, wenn er aus der Reichweite eines Gegners fliegt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 6 (1W8+2) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:rabe",
    "slug": "rabe",
    "source": "srd521",
    "edition": "2024",
    "name": "Rabe",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 2,
    "hitDice": "1W4",
    "speeds": {
      "walk": 3,
      "fly": 15
    },
    "hover": false,
    "speedText": "3 m, Fliegen 15 m",
    "abilities": {
      "strength": 2,
      "dexterity": 14,
      "constitution": 10,
      "intelligence": 5,
      "wisdom": 13,
      "charisma": 6
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -3,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Stimmen nachahmen",
        "description": "Der Rabe kann einfache Geräusche imitieren, die er gehört hat, beispielsweise Geflüster oder Tierlaute. Wer die Geräusche hört, kann sie mit einem erfolgreichen SG-10-Weisheitswurf (Motiv erkennen) als Imitationen erkennen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Schnabel",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 1 Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:rabenschwarm",
    "slug": "rabenschwarm",
    "source": "srd521",
    "edition": "2024",
    "name": "Rabenschwarm",
    "typeText": "Mittelgroßer Schwarm winziger Tiere",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": "tiny",
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W8+2",
    "speeds": {
      "walk": 3,
      "fly": 15
    },
    "hover": false,
    "speedText": "3 m, Fliegen 15 m",
    "abilities": {
      "strength": 6,
      "dexterity": 14,
      "constitution": 12,
      "intelligence": 5,
      "wisdom": 12,
      "charisma": 6
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -3,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": "Hieb, Stich, Wucht",
    "immunities": null,
    "conditionImmunities": "Betäubt, Bezaubert, Festgesetzt, Gelähmt, Gepackt, Liegend, Verängstigt, Versteinert",
    "senses": null,
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Schwarm",
        "description": "Der Schwarm kann den Bereich einer anderen Kreatur besetzen und umgekehrt. Er kann sich durch jede Öffnung bewegen, die groß genug für einen Raben von winziger Größe ist. Der Schwarm kann weder Trefferpunkte zurückerhalten noch temporäre Trefferpunkte erhalten.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Schnäbel",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Stichschaden oder 2 (1W4) Stichschaden, wenn der Schwarm blutig ist.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Kakofonie (Aufladung 6)",
        "description": "Weisheitsrettungswurf: SG 10; eine Kreatur im Bereich des Schwarms. Misserfolg: Das Ziel ist bis zum Beginn des nächsten Zugs des Schwarms taub. Das taube Ziel ist bei Angriffs- und Attributswürfen im Nachteil.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ratte",
    "slug": "ratte",
    "source": "srd521",
    "edition": "2024",
    "name": "Ratte",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 10,
    "armorClassNote": null,
    "hitPoints": 1,
    "hitDice": "1W4-1",
    "speeds": {
      "walk": 6,
      "climb": 6
    },
    "hover": false,
    "speedText": "6 m, Klettern 6 m",
    "abilities": {
      "strength": 2,
      "dexterity": 11,
      "constitution": 9,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 4
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 0,
      "constitution": -1,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 9 m",
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Flink",
        "description": "Die Ratte provoziert keine Gelegenheitsangriffe, wenn sie die Reichweite eines Gegners verlässt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 1 Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:rattenschwarm",
    "slug": "rattenschwarm",
    "source": "srd521",
    "edition": "2024",
    "name": "Rattenschwarm",
    "typeText": "Mittelgroßer Schwarm winziger Tiere",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": "tiny",
    "alignment": "gesinnungslos",
    "armorClass": 10,
    "armorClassNote": null,
    "hitPoints": 14,
    "hitDice": "4W8-4",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 9,
      "dexterity": 11,
      "constitution": 9,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 3
    },
    "savingThrows": {
      "strength": -1,
      "dexterity": 2,
      "constitution": -1,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": "Hieb, Stich, Wucht",
    "immunities": null,
    "conditionImmunities": "Betäubt, Bezaubert, Festgesetzt, Gelähmt, Gepackt, Liegend, Verängstigt, Versteinert",
    "senses": "Dunkelsicht 9 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Schwarm",
        "description": "Der Schwarm kann den Bereich einer anderen Kreatur besetzen und umgekehrt. Er kann sich durch jede Öffnung bewegen, die groß genug für eine Ratte von winziger Größe ist. Der Schwarm kann weder Trefferpunkte zurückerhalten noch temporäre Trefferpunkte erhalten.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Bisse",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 5 (2W4) Stichschaden oder 2 (1W4) Stichschaden, wenn der Schwarm blutig ist.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "2W4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:reh",
    "slug": "reh",
    "source": "srd521",
    "edition": "2024",
    "name": "Reh",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 4,
    "hitDice": "1W8",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 11,
      "dexterity": 16,
      "constitution": 11,
      "intelligence": 2,
      "wisdom": 14,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 3,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 2,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Flink",
        "description": "Das Reh provoziert keine Gelegenheitsangriffe, wenn es die Reichweite eines Gegners verlässt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Rammen",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 2 (1W4) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 2,
              "dice": "1W4",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:reitpferd",
    "slug": "reitpferd",
    "source": "srd521",
    "edition": "2024",
    "name": "Reitpferd",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 13,
    "hitDice": "2W10+2",
    "speeds": {
      "walk": 18
    },
    "hover": false,
    "speedText": "18 m",
    "abilities": {
      "strength": 16,
      "dexterity": 13,
      "constitution": 12,
      "intelligence": 2,
      "wisdom": 11,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Hufe",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenadler",
    "slug": "riesenadler",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenadler",
    "typeText": "Großes celestisches Wesen",
    "sizes": [
      "large"
    ],
    "type": "celestial",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral gut",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 26,
    "hitDice": "4W10+4",
    "speeds": {
      "walk": 3,
      "fly": 24
    },
    "hover": false,
    "speedText": "3 m, Fliegen 24 m",
    "abilities": {
      "strength": 16,
      "dexterity": 17,
      "constitution": 13,
      "intelligence": 8,
      "wisdom": 14,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": -1,
      "wisdom": 2,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": "Gleißend, Nekrotisch",
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 16,
    "languages": "Celestisch; versteht Gemeinsprache und Urtümlich (Aural), kann sie jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Adler führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 5 (1W4+3) Hiebschaden plus 3 (1W6) gleißender Schaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "slashing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "radiant"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenaffe",
    "slug": "riesenaffe",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenaffe",
    "typeText": "Riesiges Tier",
    "sizes": [
      "huge"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 168,
    "hitDice": "16W12+64",
    "speeds": {
      "walk": 12,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Klettern 12 m",
    "abilities": {
      "strength": 23,
      "dexterity": 14,
      "constitution": 18,
      "intelligence": 5,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 2,
      "constitution": 4,
      "intelligence": -3,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "athletics",
        "bonus": 9
      },
      {
        "skill": "survival",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 5,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 14,
    "languages": null,
    "gear": null,
    "challengeRating": 7,
    "experience": 2900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Riesenaffe führt zwei Faustangriffe aus.",
        "attack": null
      },
      {
        "name": "Faust",
        "description": "Nahkampfangriffswurf: +9, Reichweite 3 m. Treffer: 22 (3W10+6) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 9,
          "reach": "3 m",
          "damage": [
            {
              "average": 22,
              "dice": "3W10+6",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Felsbrockenwurf (Aufladung 6)",
        "description": "Der Riesenaffe schleudert einen Felsbrocken auf einen Punkt im Abstand von bis zu 27 Metern, den er sehen kann. Geschicklichkeitsrettungswurf: SG 17; jede Kreatur in einer Kugel mit einem Radius von 1,5 Metern um diesen Punkt. Misserfolg: 24 (7W6) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es umgestoßen und hat den Zustand Liegend. Erfolg: Nur halber Schaden.",
        "attack": null
      }
    ],
    "bonusActions": [
      {
        "name": "Sprung",
        "description": "Der Riesenaffe springt bis zu neun Meter weit und verbraucht dabei nur drei Meter Bewegung.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesendachs",
    "slug": "riesendachs",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesendachs",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 15,
    "hitDice": "2W8+6",
    "speeds": {
      "walk": 9,
      "burrow": 3
    },
    "hover": false,
    "speedText": "9 m, Graben 3 m",
    "abilities": {
      "strength": 13,
      "dexterity": 10,
      "constitution": 17,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 0,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": "Gift",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 6 (2W4+1) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "2W4+1",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:rieseneber",
    "slug": "rieseneber",
    "source": "srd521",
    "edition": "2024",
    "name": "Rieseneber",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 42,
    "hitDice": "5W10+15",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 17,
      "dexterity": 10,
      "constitution": 16,
      "intelligence": 2,
      "wisdom": 7,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 0,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": -2,
      "charisma": -3
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 8,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Blutdurst",
        "description": "Der Eber ist bei Nahkampfangriffswürfen im Vorteil, wenn er blutig ist.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Zerfleischen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 10 (2W6+4) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist und der Eber sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, erleidet das Ziel zusätzlich 7 (2W6) Stichschaden, wird umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:rieseneidechse",
    "slug": "rieseneidechse",
    "source": "srd521",
    "edition": "2024",
    "name": "Rieseneidechse",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 19,
    "hitDice": "3W10+3",
    "speeds": {
      "walk": 12,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Klettern 12 m",
    "abilities": {
      "strength": 15,
      "dexterity": 12,
      "constitution": 13,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Spinnenklettern",
        "description": "Die Eidechse kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 6 (1W8+2) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenelch",
    "slug": "riesenelch",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenelch",
    "typeText": "Riesiges celestisches Wesen",
    "sizes": [
      "huge"
    ],
    "type": "celestial",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral gut",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 42,
    "hitDice": "5W12+10",
    "speeds": {
      "walk": 18
    },
    "hover": false,
    "speedText": "18 m",
    "abilities": {
      "strength": 19,
      "dexterity": 18,
      "constitution": 14,
      "intelligence": 7,
      "wisdom": 14,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 6,
      "constitution": 2,
      "intelligence": -2,
      "wisdom": 2,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 6,
    "vulnerabilities": null,
    "resistances": "Gleißend, Nekrotisch",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 27 m",
    "passivePerception": 14,
    "languages": "Celestisch; versteht Elfisch, Gemeinsprache und Sylvanisch, kann sie jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Rammen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 11 (2W6+4) Wuchtschaden plus 5 (2W4) gleißender Schaden. Wenn das Ziel eine Kreatur von höchstens riesiger Größe ist und der Elch sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, erleidet das Ziel zusätzlich 5 (2W4) Wuchtschaden, wird umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "bludgeoning"
            },
            {
              "average": 5,
              "dice": "2W4",
              "type": "radiant"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:rieseneule",
    "slug": "rieseneule",
    "source": "srd521",
    "edition": "2024",
    "name": "Rieseneule",
    "typeText": "Großes celestisches Wesen",
    "sizes": [
      "large"
    ],
    "type": "celestial",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 19,
    "hitDice": "3W10+3",
    "speeds": {
      "walk": 1.5,
      "fly": 18
    },
    "hover": false,
    "speedText": "1,5 m, Fliegen 18 m",
    "abilities": {
      "strength": 13,
      "dexterity": 15,
      "constitution": 12,
      "intelligence": 10,
      "wisdom": 14,
      "charisma": 10
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": 0,
      "wisdom": 4,
      "charisma": 0
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 6
      },
      {
        "skill": "perception",
        "bonus": 6
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": "Gleißend, Nekrotisch",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 36 m",
    "passivePerception": 16,
    "languages": "Celestisch; versteht Elfisch, Gemeinsprache und Sylvanisch, kann sie jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Vorbeifliegen",
        "description": "Die Eule provoziert keine Gelegenheitsangriffe, wenn sie aus der Reichweite eines Gegners fliegt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Krallen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 7 (1W10+2) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W10+2",
              "type": "slashing"
            }
          ]
        }
      },
      {
        "name": "Zauberwirken",
        "description": "Die Eule wirkt einen der folgenden Zauber mit Weisheit als Attribut zum Zauberwirken, ohne Zauberkomponenten zu benötigen:\n\n- **Beliebig oft:** Gutes und Böses entdecken, Magie entdecken\n- **Je 1-mal täglich:** Hellsehen",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenfeuerkaefer",
    "slug": "riesenfeuerkaefer",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenfeuerkäfer",
    "typeText": "Kleines Tier",
    "sizes": [
      "small"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 4,
    "hitDice": "1W6+1",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 8,
      "dexterity": 10,
      "constitution": 12,
      "intelligence": 1,
      "wisdom": 7,
      "charisma": 3
    },
    "savingThrows": {
      "strength": -1,
      "dexterity": 0,
      "constitution": 1,
      "intelligence": -5,
      "wisdom": -2,
      "charisma": -4
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": "Feuer",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m",
    "passivePerception": 8,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Beleuchtung",
        "description": "Der Käfer spendet in einem Radius von drei Metern helles Licht und in einem Radius von weiteren drei Metern dämmriges Licht.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +1, Reichweite 1,5 m. Treffer: 1 Feuerschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 1,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "fire"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenfledermaus",
    "slug": "riesenfledermaus",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenfledermaus",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "4W10",
    "speeds": {
      "walk": 3,
      "fly": 18
    },
    "hover": false,
    "speedText": "3 m, Fliegen 18 m",
    "abilities": {
      "strength": 15,
      "dexterity": 16,
      "constitution": 11,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 3,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 36 m",
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenfrosch",
    "slug": "riesenfrosch",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenfrosch",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 18,
    "hitDice": "4W8",
    "speeds": {
      "walk": 9,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 9 m",
    "abilities": {
      "strength": 12,
      "dexterity": 13,
      "constitution": 11,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 3
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 1,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 9 m",
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Der Frosch kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Stehender Sprung",
        "description": "Der Frosch kann mit oder ohne Anlauf bis zu sechs Meter weit und bis zu drei Meter hoch springen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 5 (1W6+2) Stichschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es gepackt (Flucht-SG 11).",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Verschlucken",
        "description": "Der Frosch verschluckt ein Ziel von höchstens kleiner Größe, das er gepackt hält. Das verschluckte Ziel ist nicht mehr gepackt, jedoch blind und festgesetzt. Es hat vollständige Deckung gegen Angriffe und andere Effekte von außerhalb des Froschs. Während der Frosch das Ziel verschluckt, kann er keine Bissangriffe ausführen. Wenn der Frosch stirbt, ist die verschluckte Kreatur nicht mehr festgesetzt und kann aus dem Kadaver entkommen. Sie verbraucht dabei 1,5 Meter Bewegung und hat danach den Zustand Liegend.\n\nAm Ende des nächsten Zugs des Froschs erleidet das verschluckte Ziel 5 (2W4) Säureschaden. Wenn dieser Schaden es nicht tötet, speit der Frosch es aus. Danach hat es den Zustand Liegend.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesengeier",
    "slug": "riesengeier",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesengeier",
    "typeText": "Große Monstrosität",
    "sizes": [
      "large"
    ],
    "type": "monstrosity",
    "tags": [],
    "swarmOf": null,
    "alignment": "neutral böse",
    "armorClass": 10,
    "armorClassNote": null,
    "hitPoints": 25,
    "hitDice": "3W10+9",
    "speeds": {
      "walk": 3,
      "fly": 18
    },
    "hover": false,
    "speedText": "3 m, Fliegen 18 m",
    "abilities": {
      "strength": 15,
      "dexterity": 10,
      "constitution": 16,
      "intelligence": 6,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 0,
      "constitution": 3,
      "intelligence": -2,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": "Nekrotisch",
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": "Versteht Gemeinsprache, kann jedoch nicht sprechen",
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Geier ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Stechen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 9 (2W6+2) Stichschaden, und das Ziel ist bis zum Ende seines nächsten Zugs vergiftet.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "2W6+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesengiftschlange",
    "slug": "riesengiftschlange",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesengiftschlange",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W8+2",
    "speeds": {
      "walk": 12,
      "swim": 12
    },
    "hover": false,
    "speedText": "12 m, Schwimmen 12 m",
    "abilities": {
      "strength": 10,
      "dexterity": 18,
      "constitution": 13,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 3
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 4,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 4,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m",
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 6 (1W4+4) Stichschaden plus 4 (1W8) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W4+4",
              "type": "piercing"
            },
            {
              "average": 4,
              "dice": "1W8",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenhai",
    "slug": "riesenhai",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenhai",
    "typeText": "Riesiges Tier",
    "sizes": [
      "huge"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 92,
    "hitDice": "8W12+40",
    "speeds": {
      "walk": 1.5,
      "swim": 18
    },
    "hover": false,
    "speedText": "1,5 m, Schwimmen 18 m",
    "abilities": {
      "strength": 23,
      "dexterity": 11,
      "constitution": 21,
      "intelligence": 1,
      "wisdom": 10,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 0,
      "constitution": 5,
      "intelligence": -5,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Wasser atmen",
        "description": "Der Hai kann nur unter Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Hai führt zwei Bissangriffe aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +9 (im Vorteil, wenn die Trefferpunkte des Ziels nicht vollständig sind), Reichweite 1,5 m. Treffer: 22 (3W10+6) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 9,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 22,
              "dice": "3W10+6",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenhyaene",
    "slug": "riesenhyaene",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenhyäne",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 45,
    "hitDice": "6W10+12",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 16,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 10 (2W6+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Wüten (1-mal täglich)",
        "description": "Unmittelbar nachdem die Hyäne einer bereits blutigen Kreatur Schaden zugefügt hat, legt sie bis zur Hälfte ihrer Bewegungsrate zurück und führt einen Bissangriff aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenkrabbe",
    "slug": "riesenkrabbe",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenkrabbe",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 13,
    "hitDice": "3W8",
    "speeds": {
      "walk": 9,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 9 m",
    "abilities": {
      "strength": 13,
      "dexterity": 13,
      "constitution": 11,
      "intelligence": 1,
      "wisdom": 9,
      "charisma": 3
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 1,
      "constitution": 0,
      "intelligence": -5,
      "wisdom": -1,
      "charisma": -4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 3
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m",
    "passivePerception": 9,
    "languages": null,
    "gear": null,
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Die Krabbe kann Luft und Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +3, Reichweite 1,5 m. Treffer: 4 (1W6+1) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es von einer der beiden Klauen gepackt (Flucht-SG 11).",
        "attack": {
          "kind": "melee",
          "attackBonus": 3,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W6+1",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenkrokodil",
    "slug": "riesenkrokodil",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenkrokodil",
    "typeText": "Riesiges Tier",
    "sizes": [
      "huge"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": "Initiative –1 (9)",
    "hitPoints": 85,
    "hitDice": "9W12+27",
    "speeds": {
      "walk": 9,
      "swim": 15
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 15 m",
    "abilities": {
      "strength": 21,
      "dexterity": 9,
      "constitution": 17,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": -1,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      }
    ],
    "initiative": -1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [
      {
        "name": "Atem anhalten",
        "description": "Das Krokodil kann eine Stunde lang den Atem anhalten.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Das Krokodil führt einen Bissangriff und einen Schwanzangriff aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +8, Reichweite 1,5 m. Treffer: 21 (3W10+5) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es gepackt (Flucht-SG 15). Das gepackte Ziel ist außerdem festgesetzt und kann nicht zum Ziel vom Schwanzangriff des Krokodils werden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 21,
              "dice": "3W10+5",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Schwanz",
        "description": "Nahkampfangriffswurf: +8, Reichweite 3 m. Treffer: 18 (3W8+5) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 8,
          "reach": "3 m",
          "damage": [
            {
              "average": 18,
              "dice": "3W8+5",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenkroete",
    "slug": "riesenkroete",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenkröte",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 39,
    "hitDice": "6W10+6",
    "speeds": {
      "walk": 9,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 13,
      "constitution": 13,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 3
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Amphibisch",
        "description": "Die Kröte kann Luft und Wasser atmen.",
        "attack": null
      },
      {
        "name": "Stehender Sprung",
        "description": "Die Kröte kann mit oder ohne Anlauf bis zu sechs Meter weit und bis zu drei Meter hoch springen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Stichschaden plus 5 (2W4) Giftschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es gepackt (Flucht-SG 12).",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            },
            {
              "average": 5,
              "dice": "2W4",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Verschlucken",
        "description": "Die Kröte verschluckt ein Ziel von höchstens mittelgroßer Größe, das sie gepackt hält. Das verschluckte Ziel ist nicht mehr gepackt, jedoch blind und festgesetzt. Es hat vollständige Deckung gegen Angriffe und andere Effekte von außerhalb der Kröte. Außerdem erleidet das Ziel am Ende jedes Zugs der Kröte 10 (3W6) Säureschaden. Die Kröte kann jeweils nur ein Ziel verschlucken und keine Bissangriffe ausführen, solange sie ein Ziel verschluckt hat. Wenn die Kröte stirbt, ist die verschluckte Kreatur nicht mehr festgesetzt und kann aus dem Kadaver entkommen. Sie verbraucht dabei 1,5 Meter Bewegung und hat danach den Zustand Liegend.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenoktopus",
    "slug": "riesenoktopus",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenoktopus",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 45,
    "hitDice": "7W10+7",
    "speeds": {
      "walk": 3,
      "swim": 18
    },
    "hover": false,
    "speedText": "3 m, Schwimmen 18 m",
    "abilities": {
      "strength": 17,
      "dexterity": 13,
      "constitution": 13,
      "intelligence": 5,
      "wisdom": 10,
      "charisma": 4
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -3,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": null,
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Wasser atmen",
        "description": "Der Oktopus kann nur unter Wasser atmen. Er kann außerhalb des Wassers eine Stunde lang den Atem anhalten.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Tentakel",
        "description": "Nahkampfangriffswurf: +5, Reichweite 3 m. Treffer: 10 (2W6+3) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es von allen acht Tentakeln gepackt (Flucht-SG 13): Das gepackte Ziel ist außerdem festgesetzt.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "3 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [
      {
        "name": "Tintenwolke (1-mal täglich)",
        "description": "Auslöser: Der Oktopus befindet sich unter Wasser und erleidet Schaden. Antwort: Der Oktopus stößt Tinte in einem Würfel von drei Metern Kantenlänge um sich selbst aus und legt dann eine Strecke von bis zu seiner Schwimmbewegungsrate zurück. Der Würfel ist ein komplett verschleierter Bereich, bis eine Minute vergangen ist oder bis eine starke Strömung oder ein ähnlicher Effekt die Tinte verwirbelt.",
        "attack": null
      }
    ],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenratte",
    "slug": "riesenratte",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenratte",
    "typeText": "Kleines Tier",
    "sizes": [
      "small"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 7,
    "hitDice": "2W6",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 7,
      "dexterity": 16,
      "constitution": 11,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 4
    },
    "savingThrows": {
      "strength": -2,
      "dexterity": 5,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Die Ratte ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens ein Verbündeter der Ratte, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 5 (1W4+3) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenseepferdchen",
    "slug": "riesenseepferdchen",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenseepferdchen",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 16,
    "hitDice": "3W10",
    "speeds": {
      "walk": 1.5,
      "swim": 12
    },
    "hover": false,
    "speedText": "1,5 m, Schwimmen 12 m",
    "abilities": {
      "strength": 15,
      "dexterity": 12,
      "constitution": 11,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 1,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Wasser atmen",
        "description": "Das Seepferdchen kann nur unter Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Rammen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 9 (2W6+2) Wuchtschaden oder 11 (2W8+2) Wuchtschaden, wenn das Seepferdchen sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "2W6+2",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Blasenspurt",
        "description": "Solange das Seepferdchen sich unter Wasser befindet, legt es bis zur Hälfte seiner Schwimmbewegungsrate zurück, ohne Gelegenheitsangriffe zu provozieren.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenskorpion",
    "slug": "riesenskorpion",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenskorpion",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 15,
    "armorClassNote": null,
    "hitPoints": 52,
    "hitDice": "7W10+14",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 16,
      "dexterity": 13,
      "constitution": 15,
      "intelligence": 1,
      "wisdom": 9,
      "charisma": 3
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 1,
      "constitution": 2,
      "intelligence": -5,
      "wisdom": -1,
      "charisma": -4
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 18 m",
    "passivePerception": 9,
    "languages": null,
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Skorpion führt zwei Klauenangriffe und einen Stachelangriff aus.",
        "attack": null
      },
      {
        "name": "Klauen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es von einer der beiden Klauen gepackt (Flucht-SG 13).",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "bludgeoning"
            }
          ]
        }
      },
      {
        "name": "Stachel",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Stichschaden plus 11 (2W10) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "piercing"
            },
            {
              "average": 11,
              "dice": "2W10",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenspinne",
    "slug": "riesenspinne",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenspinne",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 26,
    "hitDice": "4W10+4",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 14,
      "dexterity": 16,
      "constitution": 12,
      "intelligence": 2,
      "wisdom": 11,
      "charisma": 4
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 14,
    "languages": null,
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Netzwandler",
        "description": "Die Spinne ignoriert Bewegungseinschränkungen durch Netze und weiß genau, wo sich andere Kreaturen aufhalten, die in Kontakt mit demselben Netz sind.",
        "attack": null
      },
      {
        "name": "Spinnenklettern",
        "description": "Die Spinne kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 7 (1W8+3) Stichschaden plus 7 (2W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "1W8+3",
              "type": "piercing"
            },
            {
              "average": 7,
              "dice": "2W6",
              "type": "poison"
            }
          ]
        }
      },
      {
        "name": "Spinnennetz (Aufladung 5–6)",
        "description": "Geschicklichkeitsrettungs wurf: SG 13; eine Kreatur im Abstand von bis zu 18 Metern von der Spinne, die von der Spinne gesehen werden kann. Misserfolg: Das Ziel ist festgesetzt, bis das Netz zerstört wird (RK 10, 5 TP, anfällig für Feuerschaden, gegen Gift- und psychischen Schaden immun).",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesentausendfuessler",
    "slug": "riesentausendfuessler",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesentausendfüßler",
    "typeText": "Kleines Tier",
    "sizes": [
      "small"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 9,
    "hitDice": "2W6+2",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 5,
      "dexterity": 14,
      "constitution": 12,
      "intelligence": 1,
      "wisdom": 7,
      "charisma": 3
    },
    "savingThrows": {
      "strength": -3,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -5,
      "wisdom": -2,
      "charisma": -4
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m",
    "passivePerception": 8,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 4 (1W4+2) Stichschaden, und das Ziel ist bis zum Beginn des nächsten Zugs des Tausendfüßlers vergiftet.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 4,
              "dice": "1W4+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenwespe",
    "slug": "riesenwespe",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenwespe",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "5W8",
    "speeds": {
      "walk": 3,
      "fly": 15
    },
    "hover": false,
    "speedText": "3 m, Fliegen 15 m",
    "abilities": {
      "strength": 10,
      "dexterity": 14,
      "constitution": 10,
      "intelligence": 1,
      "wisdom": 10,
      "charisma": 3
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -5,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Vorbeifliegen",
        "description": "Die Wespe provoziert keine Gelegenheitsangriffe, wenn sie aus der Reichweite eines Gegners fliegt.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Stachel",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Stichschaden plus 5 (2W4) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            },
            {
              "average": 5,
              "dice": "2W4",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenwiesel",
    "slug": "riesenwiesel",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenwiesel",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 9,
    "hitDice": "2W8",
    "speeds": {
      "walk": 12,
      "climb": 9
    },
    "hover": false,
    "speedText": "12 m, Klettern 9 m",
    "abilities": {
      "strength": 11,
      "dexterity": 17,
      "constitution": 10,
      "intelligence": 4,
      "wisdom": 12,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 0,
      "dexterity": 3,
      "constitution": 0,
      "intelligence": -3,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "acrobatics",
        "bonus": 5
      },
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 0.125,
    "experience": 25,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 5 (1W4+3) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenwolfsspinne",
    "slug": "riesenwolfsspinne",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenwolfsspinne",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W8+2",
    "speeds": {
      "walk": 12,
      "climb": 12
    },
    "hover": false,
    "speedText": "12 m, Klettern 12 m",
    "abilities": {
      "strength": 12,
      "dexterity": 16,
      "constitution": 13,
      "intelligence": 3,
      "wisdom": 12,
      "charisma": 4
    },
    "savingThrows": {
      "strength": 1,
      "dexterity": 3,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m, Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Spinnenklettern",
        "description": "Die Spinne kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 5 (1W4+3) Stichschaden plus 5 (2W4) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W4+3",
              "type": "piercing"
            },
            {
              "average": 5,
              "dice": "2W4",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenwuergeschlange",
    "slug": "riesenwuergeschlange",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenwürgeschlange",
    "typeText": "Riesiges Tier",
    "sizes": [
      "huge"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 60,
    "hitDice": "8W12+8",
    "speeds": {
      "walk": 9,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 9 m",
    "abilities": {
      "strength": 19,
      "dexterity": 14,
      "constitution": 12,
      "intelligence": 1,
      "wisdom": 10,
      "charisma": 3
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -5,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m",
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Die Schlange führt einen Bissangriff aus und setzt Umschlingen ein.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +6, Reichweite 3 m. Treffer: 11 (2W6+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "3 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Umschlingen",
        "description": "Stärkerettungswurf: SG 14; eine Kreatur von höchstens großer Größe im Abstand von bis zu drei Metern von der Schlange, die von der Schlange gesehen werden kann. Misserfolg: 13 (2W8+4) Wuchtschaden, und das Ziel wird gepackt (Flucht-SG 14).",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riesenziege",
    "slug": "riesenziege",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesenziege",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 19,
    "hitDice": "3W10+3",
    "speeds": {
      "walk": 12,
      "climb": 9
    },
    "hover": false,
    "speedText": "12 m, Klettern 9 m",
    "abilities": {
      "strength": 17,
      "dexterity": 13,
      "constitution": 12,
      "intelligence": 3,
      "wisdom": 12,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 5,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Rammen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 6 (1W6+3) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist und die Ziege sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, erleidet das Ziel zusätzlich 5 (2W4) Wuchtschaden, wird umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W6+3",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:riffhai",
    "slug": "riffhai",
    "source": "srd521",
    "edition": "2024",
    "name": "Riffhai",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "4W8+4",
    "speeds": {
      "walk": 1.5,
      "swim": 9
    },
    "hover": false,
    "speedText": "1,5 m, Schwimmen 9 m",
    "abilities": {
      "strength": 14,
      "dexterity": 15,
      "constitution": 13,
      "intelligence": 1,
      "wisdom": 10,
      "charisma": 4
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -5,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 9 m",
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Hai ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      },
      {
        "name": "Wasser atmen",
        "description": "Der Hai kann nur unter Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 7 (2W4+2) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 7,
              "dice": "2W4+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:saebelzahntiger",
    "slug": "saebelzahntiger",
    "source": "srd521",
    "edition": "2024",
    "name": "Säbelzahntiger",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 52,
    "hitDice": "7W10+14",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 18,
      "dexterity": 17,
      "constitution": 15,
      "intelligence": 3,
      "wisdom": 12,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": 5,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 2,
    "experience": 450,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Sprung aus dem Lauf",
        "description": "Nach drei Metern Anlauf kann der Tiger bis zu 7,5 Meter weit springen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Tiger führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 11 (2W6+4) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 11,
              "dice": "2W6+4",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Behändes Entkommen",
        "description": "Der Tiger führt die Rückzug- oder die Verstecken-Aktion aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:schakal",
    "slug": "schakal",
    "source": "srd521",
    "edition": "2024",
    "name": "Schakal",
    "typeText": "Kleines Tier",
    "sizes": [
      "small"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 3,
    "hitDice": "1W6",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 8,
      "dexterity": 15,
      "constitution": 11,
      "intelligence": 3,
      "wisdom": 12,
      "charisma": 6
    },
    "savingThrows": {
      "strength": -1,
      "dexterity": 2,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 27 m",
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +1, Reichweite 1,5 m. Treffer: 1 (1W4−1) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 1,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": "1W4-1",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:schreckenswolf",
    "slug": "schreckenswolf",
    "source": "srd521",
    "edition": "2024",
    "name": "Schreckenswolf",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": null,
    "hitPoints": 22,
    "hitDice": "3W10+6",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 17,
      "dexterity": 15,
      "constitution": 15,
      "intelligence": 3,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 2,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Wolf ist beim Angriffswurf gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 8 (1W10+3) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 8,
              "dice": "1W10+3",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:schwarzbaer",
    "slug": "schwarzbaer",
    "source": "srd521",
    "edition": "2024",
    "name": "Schwarzbär",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 19,
    "hitDice": "3W8+6",
    "speeds": {
      "walk": 9,
      "climb": 9,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m, Schwimmen 9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 12,
      "constitution": 14,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 1,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Bär führt zwei Zerfetzen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Hiebschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:schwertwal",
    "slug": "schwertwal",
    "source": "srd521",
    "edition": "2024",
    "name": "Schwertwal",
    "typeText": "Riesiges Tier",
    "sizes": [
      "huge"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 90,
    "hitDice": "12W12+12",
    "speeds": {
      "walk": 1.5,
      "swim": 18
    },
    "hover": false,
    "speedText": "1,5 m, Schwimmen 18 m",
    "abilities": {
      "strength": 19,
      "dexterity": 14,
      "constitution": 13,
      "intelligence": 3,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 36 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 3,
    "experience": 700,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Atem anhalten",
        "description": "Der Wal kann 30 Minuten lang den Atem anhalten.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 21 (5W6+4) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 21,
              "dice": "5W6+4",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:seepferdchen",
    "slug": "seepferdchen",
    "source": "srd521",
    "edition": "2024",
    "name": "Seepferdchen",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 1,
    "hitDice": "1W4-1",
    "speeds": {
      "walk": 1.5,
      "swim": 6
    },
    "hover": false,
    "speedText": "1,5 m, Schwimmen 6 m",
    "abilities": {
      "strength": 1,
      "dexterity": 12,
      "constitution": 8,
      "intelligence": 1,
      "wisdom": 10,
      "charisma": 2
    },
    "savingThrows": {
      "strength": -5,
      "dexterity": 1,
      "constitution": -1,
      "intelligence": -5,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 0,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Wasser atmen",
        "description": "Das Seepferdchen kann nur unter Wasser atmen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Blasenspurt",
        "description": "Solange das Seepferdchen sich unter Wasser befindet, legt es bis zu seiner Schwimmbewegungsrate zurück, ohne Gelegenheitsangriffe zu provozieren.",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:skorpion",
    "slug": "skorpion",
    "source": "srd521",
    "edition": "2024",
    "name": "Skorpion",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 1,
    "hitDice": "1W4-1",
    "speeds": {
      "walk": 3
    },
    "hover": false,
    "speedText": "3 m",
    "abilities": {
      "strength": 2,
      "dexterity": 11,
      "constitution": 8,
      "intelligence": 1,
      "wisdom": 8,
      "charisma": 2
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 0,
      "constitution": -1,
      "intelligence": -5,
      "wisdom": -1,
      "charisma": -4
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m",
    "passivePerception": 9,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Stachel",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 1 Stichschaden plus 3 (1W6) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            },
            {
              "average": 3,
              "dice": "1W6",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:spinne",
    "slug": "spinne",
    "source": "srd521",
    "edition": "2024",
    "name": "Spinne",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 1,
    "hitDice": "1W4-1",
    "speeds": {
      "walk": 6,
      "climb": 6
    },
    "hover": false,
    "speedText": "6 m, Klettern 6 m",
    "abilities": {
      "strength": 2,
      "dexterity": 14,
      "constitution": 8,
      "intelligence": 1,
      "wisdom": 10,
      "charisma": 2
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 2,
      "constitution": -1,
      "intelligence": -5,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 9 m",
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Netzwandler",
        "description": "Die Spinne ignoriert Bewegungseinschränkungen durch Netze und weiß genau, wo sich andere Kreaturen aufhalten, die in Kontakt mit demselben Netz sind.",
        "attack": null
      },
      {
        "name": "Spinnenklettern",
        "description": "Die Spinne kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an Decken entlang bewegen.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 1 Stichschaden plus 2 (1W4) Giftschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            },
            {
              "average": 2,
              "dice": "1W4",
              "type": "poison"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:streitross",
    "slug": "streitross",
    "source": "srd521",
    "edition": "2024",
    "name": "Streitross",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 11,
    "armorClassNote": null,
    "hitPoints": 19,
    "hitDice": "3W10+3",
    "speeds": {
      "walk": 18
    },
    "hover": false,
    "speedText": "18 m",
    "abilities": {
      "strength": 18,
      "dexterity": 12,
      "constitution": 13,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 1,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 3,
      "charisma": -2
    },
    "skills": [],
    "initiative": 1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 11,
    "languages": null,
    "gear": null,
    "challengeRating": 0.5,
    "experience": 100,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Hufe",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 9 (2W4+4) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist und das Pferd sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, erleidet das Ziel zusätzlich 5 (2W4) Wuchtschaden, wird umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 9,
              "dice": "2W4+4",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:tiger",
    "slug": "tiger",
    "source": "srd521",
    "edition": "2024",
    "name": "Tiger",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 30,
    "hitDice": "4W10+8",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 17,
      "dexterity": 16,
      "constitution": 14,
      "intelligence": 3,
      "wisdom": 12,
      "charisma": 8
    },
    "savingThrows": {
      "strength": 3,
      "dexterity": 3,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 7
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 1,
    "experience": 200,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Zerfetzen",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 10 (2W6+3) Hiebschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 10,
              "dice": "2W6+3",
              "type": "slashing"
            }
          ]
        }
      }
    ],
    "bonusActions": [
      {
        "name": "Behändes Entkommen",
        "description": "Der Tiger führt die Rückzug- oder die Verstecken-Aktion aus.",
        "attack": null
      }
    ],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:triceratops",
    "slug": "triceratops",
    "source": "srd521",
    "edition": "2024",
    "name": "Triceratops",
    "typeText": "Riesiges Tier (Dinosaurier)",
    "sizes": [
      "huge"
    ],
    "type": "beast",
    "tags": [
      "Dinosaurier"
    ],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 14,
    "armorClassNote": "Initiative –1 (9)",
    "hitPoints": 114,
    "hitDice": "12W12+36",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 22,
      "dexterity": 9,
      "constitution": 17,
      "intelligence": 2,
      "wisdom": 11,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 6,
      "dexterity": -1,
      "constitution": 3,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [],
    "initiative": -1,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 5,
    "experience": 1800,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Triceratops führt zwei Zerfleischen-Angriffe aus.",
        "attack": null
      },
      {
        "name": "Zerfleischen",
        "description": "Nahkampfangriffswurf: +9, Reichweite 1,5 m. Treffer: 19 (2W12+6) Stichschaden. Wenn das Ziel eine Kreatur von höchstens riesiger Größe ist und der Triceratops sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat, erleidet das Ziel zusätzlich 9 (2W8) Stichschaden, wird umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 9,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 19,
              "dice": "2W12+6",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:tyrannosaurus-rex",
    "slug": "tyrannosaurus-rex",
    "source": "srd521",
    "edition": "2024",
    "name": "Tyrannosaurus Rex",
    "typeText": "Riesiges Tier (Dinosaurier)",
    "sizes": [
      "huge"
    ],
    "type": "beast",
    "tags": [
      "Dinosaurier"
    ],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 136,
    "hitDice": "13W12+52",
    "speeds": {
      "walk": 15
    },
    "hover": false,
    "speedText": "15 m",
    "abilities": {
      "strength": 25,
      "dexterity": 10,
      "constitution": 19,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 9
    },
    "savingThrows": {
      "strength": 10,
      "dexterity": 0,
      "constitution": 4,
      "intelligence": -4,
      "wisdom": 4,
      "charisma": -1
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 4
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 14,
    "languages": null,
    "gear": null,
    "challengeRating": 8,
    "experience": 3900,
    "lairExperience": null,
    "proficiencyBonus": 3,
    "traits": [],
    "actions": [
      {
        "name": "Mehrfachangriff",
        "description": "Der Tyrannosaurus führt einen Bissangriff und einen Schwanzangriff aus.",
        "attack": null
      },
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +10, Reichweite 3 m. Treffer: 33 (4W12+7) Stichschaden. Wenn das Ziel eine Kreatur von höchstens großer Größe ist, wird es gepackt (Flucht-SG 17). Das gepackte Ziel ist außerdem festgesetzt und kann nicht zum Ziel vom Schwanzangriff des Tyrannosaurus werden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "3 m",
          "damage": [
            {
              "average": 33,
              "dice": "4W12+7",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Schwanz",
        "description": "Nahkampfangriffswurf: +10, Reichweite 4,5 m. Treffer: 25 (4W8+7) Wuchtschaden. Wenn das Ziel eine Kreatur von höchstens riesiger Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 10,
          "reach": "4,5 m",
          "damage": [
            {
              "average": 25,
              "dice": "4W8+7",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:wiesel",
    "slug": "wiesel",
    "source": "srd521",
    "edition": "2024",
    "name": "Wiesel",
    "typeText": "Winziges Tier",
    "sizes": [
      "tiny"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 1,
    "hitDice": "1W4-1",
    "speeds": {
      "walk": 9,
      "climb": 9
    },
    "hover": false,
    "speedText": "9 m, Klettern 9 m",
    "abilities": {
      "strength": 3,
      "dexterity": 16,
      "constitution": 8,
      "intelligence": 2,
      "wisdom": 12,
      "charisma": 3
    },
    "savingThrows": {
      "strength": -4,
      "dexterity": 3,
      "constitution": -1,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -4
    },
    "skills": [
      {
        "skill": "acrobatics",
        "bonus": 5
      },
      {
        "skill": "stealth",
        "bonus": 5
      },
      {
        "skill": "perception",
        "bonus": 3
      }
    ],
    "initiative": 3,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 13,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +5, Reichweite 1,5 m. Treffer: 1 Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 5,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:wolf",
    "slug": "wolf",
    "source": "srd521",
    "edition": "2024",
    "name": "Wolf",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 12,
    "armorClassNote": null,
    "hitPoints": 11,
    "hitDice": "2W8+2",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 14,
      "dexterity": 15,
      "constitution": 12,
      "intelligence": 3,
      "wisdom": 12,
      "charisma": 6
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -4,
      "wisdom": 1,
      "charisma": -2
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 5
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 15,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [
      {
        "name": "Rudeltaktik",
        "description": "Der Wolf ist bei Angriffswürfen gegen eine Kreatur im Vorteil, wenn sich mindestens einer seiner Verbündeten, der nicht kampfunfähig ist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet.",
        "attack": null
      }
    ],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 5 (1W6+2) Stichschaden. Wenn das Ziel eine Kreatur von höchstens mittelgroßer Größe ist, wird es umgestoßen und hat den Zustand Liegend.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 5,
              "dice": "1W6+2",
              "type": "piercing"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:wuergeschlange",
    "slug": "wuergeschlange",
    "source": "srd521",
    "edition": "2024",
    "name": "Würgeschlange",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 13,
    "armorClassNote": null,
    "hitPoints": 13,
    "hitDice": "2W10+2",
    "speeds": {
      "walk": 9,
      "swim": 9
    },
    "hover": false,
    "speedText": "9 m, Schwimmen 9 m",
    "abilities": {
      "strength": 15,
      "dexterity": 14,
      "constitution": 12,
      "intelligence": 1,
      "wisdom": 10,
      "charisma": 3
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 2,
      "constitution": 1,
      "intelligence": -5,
      "wisdom": 0,
      "charisma": -4
    },
    "skills": [
      {
        "skill": "stealth",
        "bonus": 4
      },
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 2,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Blindsicht 3 m",
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Biss",
        "description": "Nahkampfangriffswurf: +4, Reichweite 1,5 m. Treffer: 6 (1W8+2) Stichschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 4,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W8+2",
              "type": "piercing"
            }
          ]
        }
      },
      {
        "name": "Umschlingen",
        "description": "Stärkerettungswurf: SG 12; eine Kreatur von höchstens mittelgroßer Größe im Abstand von bis zu 1,5 Metern von der Schlange, die von der Schlange gesehen werden kann. Misserfolg: 7 (3W4) Wuchtschaden, und das Ziel wird gepackt (Flucht-SG 12).",
        "attack": null
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:ziege",
    "slug": "ziege",
    "source": "srd521",
    "edition": "2024",
    "name": "Ziege",
    "typeText": "Mittelgroßes Tier",
    "sizes": [
      "medium"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 10,
    "armorClassNote": null,
    "hitPoints": 4,
    "hitDice": "1W8",
    "speeds": {
      "walk": 12,
      "climb": 9
    },
    "hover": false,
    "speedText": "12 m, Klettern 9 m",
    "abilities": {
      "strength": 11,
      "dexterity": 10,
      "constitution": 11,
      "intelligence": 2,
      "wisdom": 10,
      "charisma": 5
    },
    "savingThrows": {
      "strength": 2,
      "dexterity": 0,
      "constitution": 0,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -3
    },
    "skills": [
      {
        "skill": "perception",
        "bonus": 2
      }
    ],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": "Dunkelsicht 18 m",
    "passivePerception": 12,
    "languages": null,
    "gear": null,
    "challengeRating": 0,
    "experience": 10,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Rammen",
        "description": "Nahkampfangriffswurf: +2, Reichweite 1,5 m. Treffer: 1 Wuchtschaden oder 2 (1W4) Wuchtschaden, wenn die Ziege sich unmittelbar vor dem Treffer mindestens sechs Meter weit in gerader Linie auf das Ziel zubewegt hat.",
        "attack": {
          "kind": "melee",
          "attackBonus": 2,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 1,
              "dice": null,
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  },
  {
    "id": "srd521:zugpferd",
    "slug": "zugpferd",
    "source": "srd521",
    "edition": "2024",
    "name": "Zugpferd",
    "typeText": "Großes Tier",
    "sizes": [
      "large"
    ],
    "type": "beast",
    "tags": [],
    "swarmOf": null,
    "alignment": "gesinnungslos",
    "armorClass": 10,
    "armorClassNote": null,
    "hitPoints": 15,
    "hitDice": "2W10+4",
    "speeds": {
      "walk": 12
    },
    "hover": false,
    "speedText": "12 m",
    "abilities": {
      "strength": 18,
      "dexterity": 10,
      "constitution": 15,
      "intelligence": 2,
      "wisdom": 11,
      "charisma": 7
    },
    "savingThrows": {
      "strength": 4,
      "dexterity": 0,
      "constitution": 2,
      "intelligence": -4,
      "wisdom": 0,
      "charisma": -2
    },
    "skills": [],
    "initiative": 0,
    "vulnerabilities": null,
    "resistances": null,
    "immunities": null,
    "conditionImmunities": null,
    "senses": null,
    "passivePerception": 10,
    "languages": null,
    "gear": null,
    "challengeRating": 0.25,
    "experience": 50,
    "lairExperience": null,
    "proficiencyBonus": 2,
    "traits": [],
    "actions": [
      {
        "name": "Hufe",
        "description": "Nahkampfangriffswurf: +6, Reichweite 1,5 m. Treffer: 6 (1W4+4) Wuchtschaden.",
        "attack": {
          "kind": "melee",
          "attackBonus": 6,
          "reach": "1,5 m",
          "damage": [
            {
              "average": 6,
              "dice": "1W4+4",
              "type": "bludgeoning"
            }
          ]
        }
      }
    ],
    "bonusActions": [],
    "reactions": [],
    "legendaryActionsIntro": null,
    "legendaryActions": [],
    "description": ""
  }
];
