import {
  ABILITIES,
  type Ability,
  type CreatureSize,
  HIT_DICE,
  type HitDie,
  type Skill,
  SKILLS,
  type SkillChoice,
} from '@dnd/domain';

const ABILITY_NAMES: Readonly<Record<Ability, string>> = {
  strength: 'Stärke',
  dexterity: 'Geschicklichkeit',
  constitution: 'Konstitution',
  intelligence: 'Intelligenz',
  wisdom: 'Weisheit',
  charisma: 'Charisma',
};

/** Das SRD 5.1 nennt Heilkunde beim Magier „Medizin“. */
const SKILL_NAMES: Readonly<Record<Skill, readonly string[]>> = {
  acrobatics: ['Akrobatik'],
  animalHandling: ['Mit Tieren umgehen'],
  arcana: ['Arkane Kunde'],
  athletics: ['Athletik'],
  deception: ['Täuschen'],
  history: ['Geschichte'],
  insight: ['Motiv erkennen'],
  intimidation: ['Einschüchtern'],
  investigation: ['Nachforschungen'],
  medicine: ['Heilkunde', 'Medizin'],
  nature: ['Naturkunde'],
  perception: ['Wahrnehmung'],
  performance: ['Auftreten'],
  persuasion: ['Überzeugen'],
  religion: ['Religion'],
  sleightOfHand: ['Fingerfertigkeit'],
  stealth: ['Heimlichkeit'],
  survival: ['Überlebenskunst'],
};

const NUMBER_WORDS: Readonly<Record<string, number>> = {
  ein: 1,
  eine: 1,
  zwei: 2,
  drei: 3,
  vier: 4,
  sechs: 6,
  neun: 9,
};

/** Genannte Attribute in der üblichen Reihenfolge (STÄ … CHA); „Stärkewert“ zählt als Stärke. */
export function abilitiesIn(text: string): Ability[] {
  return ABILITIES.filter((ability) => text.includes(ABILITY_NAMES[ability]));
}

/** Das zuerst genannte Attribut („Charisma ist dein Attribut zum Zauberwirken …“) */
export function firstAbilityIn(text: string): Ability | null {
  const positions = ABILITIES.map((ability) => ({ ability, at: text.indexOf(ABILITY_NAMES[ability]) }));
  return positions.filter(({ at }) => at >= 0).sort((a, b) => a.at - b.at)[0]?.ability ?? null;
}

/** „Motiv erkennen“ → insight; null, wenn es keine Fertigkeit dieses Namens gibt */
export function skillNamed(name: string): Skill | null {
  return SKILLS.find((skill) => SKILL_NAMES[skill].includes(name.trim())) ?? null;
}

export function skillsIn(text: string): Skill[] {
  return SKILLS.filter((skill) => SKILL_NAMES[skill].some((name) => text.includes(name)));
}

/** „Wähle zwei aus Athletik, … und Wahrnehmung“; ohne genannte Fertigkeit ist die Wahl frei („Drei beliebige“). */
export function skillChoiceIn(text: string): SkillChoice {
  const options = skillsIn(text);
  return { count: countIn(text) ?? options.length, options: options.length > 0 ? options : SKILLS };
}

/** Erste Anzahl als Ziffer oder Zahlwort („zwei“, „Drei“) */
export function countIn(text: string): number | null {
  const match = /\b(\d+|ein|eine|zwei|drei|vier|sechs|neun)\b/i.exec(text)?.[1]?.toLowerCase();
  if (match === undefined) {
    return null;
  }
  return NUMBER_WORDS[match] ?? Number(match);
}

/** „neun Meter“, „7,5 Meter“, „10,5 m“ → Meter */
export function metersIn(text: string): number | null {
  const match = /(\d+(?:,\d+)?|sechs|neun)\s*(?:Meter|m)\b/i.exec(text)?.[1];
  if (match === undefined) {
    return null;
  }
  return NUMBER_WORDS[match.toLowerCase()] ?? Number(match.replace(',', '.'));
}

/** „1W12 pro Barbarenstufe“ → 12 */
export function hitDieIn(text: string): HitDie | null {
  const sides = Number(/1W(\d+)/.exec(text)?.[1]);
  return HIT_DICE.find((die) => die === sides) ?? null;
}

/** Größen spielbarer Völker: „Deine Größenkategorie ist klein.“, „Mittelgroß (…) oder klein (…)“ */
export function sizesIn(text: string): CreatureSize[] {
  const category = text.split('Größenkategorie')[1] ?? text;
  return [
    ...(/mittelgroß/i.test(category) ? (['medium'] as const) : []),
    ...(/\bklein\b/i.test(category) ? (['small'] as const) : []),
  ];
}

/** „Keine“ steht im Regelwerk für eine fehlende Übung. */
export function noneAsNull(text: string | undefined): string | null {
  return text === undefined || text === 'Keine' ? null : text;
}
