// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.
import type { Background } from '@dnd/domain';

export const SRD521_BACKGROUNDS: readonly Background[] = [
  {
    "id": "srd521:akolyth",
    "slug": "akolyth",
    "source": "srd521",
    "edition": "2024",
    "name": "Akolyth",
    "skillProficiencies": [
      "insight",
      "religion"
    ],
    "toolProficiencies": "Kalligrafiewerkzeug",
    "languages": null,
    "equipment": "Wähle A oder B aus: (A) Kalligrafiewerkzeug, Buch (Gebete), Heiliges Symbol, Pergament (10 Blätter), Robe und 8 GM oder (B) 50 GM",
    "abilityScores": [
      "intelligence",
      "wisdom",
      "charisma"
    ],
    "feat": "Eingeweihter der Magie (Kleriker)",
    "description": ""
  },
  {
    "id": "srd521:krimineller",
    "slug": "krimineller",
    "source": "srd521",
    "edition": "2024",
    "name": "Krimineller",
    "skillProficiencies": [
      "sleightOfHand",
      "stealth"
    ],
    "toolProficiencies": "Diebeswerkzeug",
    "languages": null,
    "equipment": "Wähle A oder B aus: (A) Zwei Dolche, Diebeswerkzeug, Brechstange, zwei Beutel, Reisekleidung und 16 GM oder (B) 50 GM",
    "abilityScores": [
      "dexterity",
      "constitution",
      "intelligence"
    ],
    "feat": "Wachsam",
    "description": ""
  },
  {
    "id": "srd521:soldat",
    "slug": "soldat",
    "source": "srd521",
    "edition": "2024",
    "name": "Soldat",
    "skillProficiencies": [
      "athletics",
      "intimidation"
    ],
    "toolProficiencies": "Wähle eine Art von Spielset aus",
    "languages": null,
    "equipment": "Wähle A oder B aus: (A) Speer, Kurzbogen, 20 Pfeile, Spielset (wie oben), Heilerausrüstung, Köcher, Reisekleidung und 14 GM oder (B) 50 GM",
    "abilityScores": [
      "strength",
      "dexterity",
      "constitution"
    ],
    "feat": "Wilder Angreifer",
    "description": ""
  },
  {
    "id": "srd521:weiser",
    "slug": "weiser",
    "source": "srd521",
    "edition": "2024",
    "name": "Weiser",
    "skillProficiencies": [
      "arcana",
      "history"
    ],
    "toolProficiencies": "Kalligrafiewerkzeug",
    "languages": null,
    "equipment": "Wähle A oder B aus: (A) Kampfstab, Kalligrafiewerkzeug, Buch (Geschichte), Pergament (8 Blätter), Robe und 8 GM oder (B) 50 GM",
    "abilityScores": [
      "constitution",
      "intelligence",
      "wisdom"
    ],
    "feat": "Eingeweihter der Magie (Magier)",
    "description": ""
  }
];
