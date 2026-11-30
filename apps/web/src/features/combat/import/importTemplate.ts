/**
 * „Vorlage kopieren“ gibt diesen Text an einen Chatbot weiter. Er steht nicht in den Übersetzungen, weil das
 * Nachrichtenformat dort jede geschweifte Klammer des JSON-Beispiels maskieren müsste.
 */
export const IMPORT_TEMPLATE = `Erstelle einen Kampf für meine D&D-App als JSON in genau diesem Format, ohne weiteren Text:

{
  "name": "Überfall am Hohlweg",
  "foes": [
    { "monster": "Wolf", "count": 3, "initiative": "individual" },
    { "monster": "Oger", "hidden": true },
    {
      "count": 2,
      "custom": {
        "unitName": "Kultpriester",
        "unitDesc": "Ein Priester des Drachenkults.",
        "unitType": "Humanoid",
        "unitSize": "Medium",
        "maxHP": 27,
        "armorClass": 13,
        "strScore": 10, "strSave": 0,
        "dexScore": 12, "dexSave": 1,
        "conScore": 12, "conSave": 1,
        "intScore": 10, "intSave": 0,
        "wisScore": 15, "wisSave": 4,
        "chaScore": 11, "chaSave": 0,
        "damageVulnerabilities": "",
        "damageImmunities": "",
        "damageResistances": "",
        "conditionImmunities": "",
        "challengeRating": "2",
        "experiencePoints": 450,
        "alignment": "Lawful Evil",
        "senses": "passive Perception 12",
        "languages": "Common, Draconic",
        "skills": "Religion +2, Deception +2",
        "speedWalk": 30, "speedFly": 0, "speedClimb": 0, "speedBurrow": 0, "speedSwim": 0,
        "specialAbilities": [{ "name": "Dark Devotion", "desc": "Advantage on saving throws against being charmed." }],
        "standardActions": [
          { "name": "Mace", "desc": "Melee Weapon Attack: +3 to hit, reach 5 ft., one target. Hit: 4 (1d6 + 1) bludgeoning damage." }
        ],
        "spellActions": [{ "name": "Spellcasting", "desc": "Spell save DC 12. Cantrips: sacred flame. 1st level (3 slots): command, inflict wounds." }],
        "bonusActions": [],
        "reactions": [],
        "legendaryDescription": "",
        "legendaryActions": []
      }
    }
  ]
}

Regeln:
- Jeder Eintrag in "foes" ist eine Gruppe gleicher Gegner. "count" ist die Anzahl (Standard 1, höchstens 20), "hidden": true heißt, die Spieler sehen ihn zuerst nicht.
- "initiative": "individual" lässt jeden Gegner der Gruppe seine eigene Initiative würfeln; ohne das Feld würfelt die Gruppe gemeinsam.
- "monster" nimmt einen Gegner aus dem SRD-Bestiarium, mit seinem deutschen Namen (z. B. "Wolf", "Oger", "Eulenbär", "Skelett").
- "custom" ist ein eigener Wertekasten im Format von CLASH!, wenn es den Gegner im SRD nicht gibt. Bewegung in Fuß, Herausforderungsgrad als "0.25" oder "1/4", Rettungswürfe als Gesamtbonus.
- Angriffe immer so beschreiben: "Melee Weapon Attack: +3 to hit, reach 5 ft., one target. Hit: 4 (1d6 + 1) bludgeoning damage." (oder "Ranged Weapon Attack: … range 80/320 ft. …").

Der Kampf soll so aussehen: `;
