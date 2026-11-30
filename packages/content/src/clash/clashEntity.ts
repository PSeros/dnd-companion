/** Merkmal, Aktion oder Zauberzeile in CLASH! */
export interface ClashAction {
  readonly name?: string;
  readonly desc?: string;
}

/**
 * Ein Wertekasten im Format des Kampf-Trackers CLASH! (`CustomEntity`), mit dessen Feldnamen. Chatbots lassen gern
 * Felder weg, deshalb ist bis auf Name, TP und RK alles optional. `initiative` und `hitDice` kennt CLASH! nicht; der
 * Export schreibt sie, damit ein angepasster Gegner beim Wiedereinlesen gleich bleibt.
 */
export interface ClashEntity {
  readonly unitName: string;
  readonly unitDesc?: string;
  readonly unitType?: string;
  readonly unitSize?: string;
  readonly maxHP: number;
  readonly armorClass: number;
  readonly strScore?: number;
  readonly strSave?: number;
  readonly dexScore?: number;
  readonly dexSave?: number;
  readonly conScore?: number;
  readonly conSave?: number;
  readonly intScore?: number;
  readonly intSave?: number;
  readonly wisScore?: number;
  readonly wisSave?: number;
  readonly chaScore?: number;
  readonly chaSave?: number;
  readonly damageVulnerabilities?: string;
  readonly damageImmunities?: string;
  readonly damageResistances?: string;
  readonly conditionImmunities?: string;
  /** „0.25“ oder „1/4“ */
  readonly challengeRating?: string;
  readonly experiencePoints?: number;
  readonly alignment?: string;
  readonly standardActions?: readonly ClashAction[];
  readonly legendaryDescription?: string;
  readonly legendaryActions?: readonly ClashAction[];
  readonly specialAbilities?: readonly ClashAction[];
  readonly spellActions?: readonly ClashAction[];
  readonly bonusActions?: readonly ClashAction[];
  readonly reactions?: readonly ClashAction[];
  readonly senses?: string;
  readonly languages?: string;
  /** „Perception +4, Stealth +6“ */
  readonly skills?: string;
  /** Bewegungsraten in Fuß */
  readonly speedWalk?: number;
  readonly speedFly?: number;
  readonly speedClimb?: number;
  readonly speedBurrow?: number;
  readonly speedSwim?: number;
  readonly initiative?: number;
  readonly hitDice?: string;
}

/** Die Präfixe der Attributsfelder in CLASH! */
export const CLASH_ABILITY_PREFIXES = {
  strength: 'str',
  dexterity: 'dex',
  constitution: 'con',
  intelligence: 'int',
  wisdom: 'wis',
  charisma: 'cha',
} as const;

/** Die Bewegungsfelder in CLASH! */
export const CLASH_SPEED_FIELDS = {
  walk: 'speedWalk',
  fly: 'speedFly',
  climb: 'speedClimb',
  burrow: 'speedBurrow',
  swim: 'speedSwim',
} as const;
