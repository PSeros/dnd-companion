import { CREATURE_SIZES, CREATURE_TYPES } from '@dnd/domain';
import { MAX_COMBATANTS, MAX_GROUP } from './fileLimits';

/*
 * „Vorlage kopieren“ gibt diese Texte an einen Chatbot weiter. Sie stehen nicht in den Übersetzungen, weil das
 * Nachrichtenformat dort jede geschweifte Klammer maskieren müsste.
 */

function oneOf(values: readonly string[]): string {
  return values.map((value) => `"${value}"`).join(' | ');
}

const GROUP_OPTIONS = '"count"?: integer, "hidden"?: boolean, "initiative"?: "group" | "individual"';

const STAT_BLOCK = `{
        "unitName": string,
        "unitDesc"?: string,
        "unitType"?: ${oneOf(CREATURE_TYPES)},
        "unitSize"?: ${oneOf(CREATURE_SIZES)},
        "maxHP": integer,
        "armorClass": integer,
        "initiative"?: integer,
        "hitDice"?: string,
        "strScore"?: integer, "strSave"?: integer,
        "dexScore"?: integer, "dexSave"?: integer,
        "conScore"?: integer, "conSave"?: integer,
        "intScore"?: integer, "intSave"?: integer,
        "wisScore"?: integer, "wisSave"?: integer,
        "chaScore"?: integer, "chaSave"?: integer,
        "challengeRating"?: string,
        "experiencePoints"?: integer,
        "alignment"?: string,
        "senses"?: string,
        "languages"?: string,
        "skills"?: string,
        "damageVulnerabilities"?: string,
        "damageResistances"?: string,
        "damageImmunities"?: string,
        "conditionImmunities"?: string,
        "speedWalk"?: integer, "speedFly"?: integer, "speedClimb"?: integer, "speedBurrow"?: integer, "speedSwim"?: integer,
        "specialAbilities"?: [{"name": string, "desc": string}],
        "spellActions"?: [{"name": string, "desc": string}],
        "standardActions"?: [{"name": string, "desc": string}],
        "bonusActions"?: [{"name": string, "desc": string}],
        "reactions"?: [{"name": string, "desc": string}],
        "legendaryDescription"?: string,
        "legendaryActions"?: [{"name": string, "desc": string}]
      }`;

const RULES = `- Felder mit ? sind optional und dürfen fehlen; das ? selbst gehört nicht ins JSON.
- Jeder Eintrag in "foes" ist eine Gruppe gleicher Gegner. "count" ist die Anzahl (1 bis ${MAX_GROUP}, Standard 1).
- "hidden": true heißt, die Spieler sehen die Gruppe zuerst nicht. "initiative": "individual" lässt jeden Gegner der Gruppe für sich würfeln, sonst würfelt sie gemeinsam.
- "…Score" ist der Attributswert (1 bis 30), "…Save" der Gesamtbonus des Rettungswurfs, "initiative" im Wertekasten der Bonus.
- "challengeRating" als "1/4" oder "2", "hitDice" als "5d8 + 5", Bewegung ("speed…") in Fuß.
- "senses" wie "Darkvision 60 ft., passive Perception 14", "skills" wie "Perception +4, Stealth +6".
- Angriffe in "desc" immer so: "Melee Weapon Attack: +3 to hit, reach 5 ft., one target. Hit: 4 (1d6 + 1) bludgeoning damage." oder "Ranged Weapon Attack: +4 to hit, range 80/320 ft., one target. Hit: 5 (1d6 + 2) piercing damage."`;

/** Für einen ganzen Kampf */
export const ENCOUNTER_TEMPLATE = `Erstelle einen Kampf für meine D&D-App als JSON in genau diesem Format, ohne weiteren Text:

{
  "name"?: string,
  "foes": [
    {
      "monster": string,
      ${GROUP_OPTIONS}
    },
    {
      "custom": ${STAT_BLOCK},
      ${GROUP_OPTIONS}
    }
  ]
}

Regeln:
- Jeder Eintrag hat entweder "monster" oder "custom". "monster" ist ein Gegner aus dem SRD-Bestiarium mit seinem deutschen Namen (z. B. "Wolf", "Oger", "Eulenbär"), "custom" ein eigener Wertekasten, wenn es den Gegner dort nicht gibt.
- Zusammen höchstens ${MAX_COMBATANTS} Gegner.
${RULES}

Der Kampf soll so aussehen: `;

/** Für einzelne Gegner, die in einen laufenden Kampf dazukommen: eigene Wesen, ohne Kampfname */
export const FOES_TEMPLATE = `Erstelle einzelne Gegner für meine D&D-App als JSON in genau diesem Format, ohne weiteren Text:

{
  "foes": [
    {
      "custom": ${STAT_BLOCK},
      ${GROUP_OPTIONS}
    }
  ]
}

Regeln:
- Erstelle nur die Gegner, die ich unten beschreibe, mit einem Eintrag je Gegnerart.
${RULES}

Diese Gegner brauche ich: `;
