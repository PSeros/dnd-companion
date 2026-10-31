import {
  ABILITIES,
  type Ability,
  type AbilityScores,
  abilityModifier,
  type MonsterSkill,
  type MonsterSpeeds,
  parseChallengeRating,
  proficiencyBonusForChallenge,
} from '@dnd/domain';
import { germanNumber } from '../items/equipmentValues';
import { MissingValueError, required } from '../structured/required';
import { joinWrappedLines } from '../text/markdown';
import { skillNamed } from '../text/germanTerms';
import { type MonsterTypeLine, parseTypeLine } from './typeLine';

/** Alles, was im Werteblock vor den Merkmalen steht */
export interface StatBlockHeader extends MonsterTypeLine {
  readonly armorClass: number;
  readonly armorClassNote: string | null;
  readonly hitPoints: number;
  readonly hitDice: string;
  readonly speeds: MonsterSpeeds;
  readonly hover: boolean;
  readonly speedText: string;
  readonly abilities: AbilityScores;
  readonly savingThrows: Readonly<Record<Ability, number>>;
  readonly skills: readonly MonsterSkill[];
  readonly initiative: number;
  readonly vulnerabilities: string | null;
  readonly resistances: string | null;
  readonly immunities: string | null;
  readonly conditionImmunities: string | null;
  readonly senses: string | null;
  readonly passivePerception: number;
  readonly languages: string | null;
  readonly gear: string | null;
  readonly challengeRating: number;
  readonly experience: number;
  readonly lairExperience: number | null;
  readonly proficiencyBonus: number;
}

/** Bezeichnungen der Angaben; die erste gilt im SRD 5.1, die zweite im SRD 5.2.1. */
const FIELDS = [
  ['armorClass', ['Rüstungsklasse', 'RK']],
  ['initiative', ['Initiative']],
  ['hitPoints', ['Trefferpunkte', 'TP']],
  ['speed', ['Bewegungsrate']],
  ['savingThrows', ['Rettungswürfe']],
  ['skills', ['Fertigkeiten']],
  ['vulnerabilities', ['Schadensanfälligkeiten', 'Anfälligkeiten']],
  ['resistances', ['Schadensresistenzen', 'Resistenzen']],
  ['immunities', ['Schadensimmunitäten', 'Immunitäten']],
  ['conditionImmunities', ['Zustandsimmunitäten']],
  ['gear', ['Ausrüstung']],
  ['senses', ['Sinne']],
  ['languages', ['Sprachen']],
  ['challenge', ['Herausforderungsgrad', 'HG']],
] as const;

type Field = (typeof FIELDS)[number][0];
type Fields = Partial<Record<Field, string>>;

const FIELD_BY_LABEL = new Map<string, Field>(
  FIELDS.flatMap(([field, labels]) => labels.map((label): [string, Field] => [label, field])),
);
const FIELD_START = new RegExp(
  `^(${[...FIELD_BY_LABEL.keys()].sort((a, b) => b.length - a.length).join('|')})\\s+(.*)$`,
);
/** 2024 steht die Initiative in derselben Zeile wie die RK. */
const INLINE_FIELD = / (Initiative) (?=[+−-]\d)/;

const ABILITY_ABBREVIATIONS: Readonly<Record<string, Ability>> = {
  Str: 'strength',
  Stä: 'strength',
  Ges: 'dexterity',
  Kon: 'constitution',
  Int: 'intelligence',
  Wei: 'wisdom',
  Cha: 'charisma',
};

const CONDITIONS = [
  'Betäubt',
  'Bewusstlos',
  'Bezaubert',
  'Blind',
  'Erschöpft',
  'Erschöpfung',
  'Festgesetzt',
  'Gelähmt',
  'Gepackt',
  'Kampfunfähig',
  'Liegend',
  'Taub',
  'Unsichtbar',
  'Verängstigt',
  'Vergiftet',
  'Versteinert',
];

const MOVEMENT_WORDS = { Graben: 'burrow', Klettern: 'climb', Fliegen: 'fly', Schwimmen: 'swim' } as const;

/** 2014: „STR GES KON INT WEI CHA“ und darunter „21 (+5) 9 (−1) …“ */
const ABILITY_HEADER_2014 = /^STR\s+GES\s+KON\s+INT\s+WEI\s+CHA$/;
/** 2024: „Stä 21 +5 +5 GeS 9 −1 +3 Kon 15 +2 +6“ – Wert, Modifikator, Rettungswurf */
const ABILITY_ROW_2024 = /^(Stä|Int)\s*\d/;

interface AbilityBlock {
  readonly abilities: AbilityScores;
  readonly savingThrows: Readonly<Record<Ability, number>>;
  /** Die Zeilen ohne Attributstabelle */
  readonly rest: readonly string[];
}

/** Liest die Kopfangaben eines Werteblocks beider Regelversionen; `name` dient nur der Fehlermeldung. */
export function parseStatBlockHeader(name: string, lines: readonly string[]): StatBlockHeader {
  const content = lines.map((line) => line.trim()).filter((line) => line !== '' && !line.startsWith('|'));
  const firstField = content.findIndex((line) => /^(Rüstungsklasse|RK)\s/.test(line));
  const typeLine = required(
    parseTypeLine(joinWrappedLines(content.slice(0, Math.max(firstField, 0)))),
    `Typzeile von „${name}“`,
  );
  const block = abilityRows(name, content.slice(firstField));
  const fields = fieldsOf(block.rest);
  return {
    ...typeLine,
    ...combatValues(name, fields, block),
    ...defensesAndSenses(name, fields),
    ...parseChallenge(name, requiredField(name, fields, 'challenge')),
  };
}

function requiredField(name: string, fields: Fields, field: Field): string {
  return required(fields[field], `${field} von „${name}“`);
}

function combatValues(name: string, fields: Fields, block: AbilityBlock) {
  const { armorClass, note } = parseArmorClass(name, requiredField(name, fields, 'armorClass'));
  const speedText = requiredField(name, fields, 'speed');
  return {
    armorClass,
    armorClassNote: note,
    ...parseHitPoints(name, requiredField(name, fields, 'hitPoints')),
    speeds: parseSpeeds(name, speedText),
    hover: speedText.includes('Schweben'),
    speedText,
    abilities: block.abilities,
    savingThrows: { ...block.savingThrows, ...parseSavingThrows(fields.savingThrows) },
    skills: parseSkills(name, fields.skills),
    initiative: parseInitiative(fields.initiative) ?? abilityModifier(block.abilities.dexterity),
  };
}

function defensesAndSenses(name: string, fields: Fields) {
  const immunities = splitImmunities(fields);
  const languages = requiredField(name, fields, 'languages');
  return {
    vulnerabilities: fields.vulnerabilities ?? null,
    resistances: fields.resistances ?? null,
    immunities: immunities.damage,
    conditionImmunities: immunities.conditions,
    ...parseSenses(name, requiredField(name, fields, 'senses')),
    languages: languages === '−' ? null : languages,
    gear: fields.gear ?? null,
  };
}

function abilityRows(name: string, lines: readonly string[]): AbilityBlock {
  const header2014 = lines.findIndex((line) => ABILITY_HEADER_2014.test(line));
  return header2014 === -1 ? abilityRows2024(name, lines) : abilityRows2014(name, lines, header2014);
}

/** Rettungswürfe nennt 2014 nur, wer geübt ist – die anderen sind der Modifikator. */
function abilityRows2014(name: string, lines: readonly string[], header: number): AbilityBlock {
  const values = [...(lines[header + 1] ?? '').matchAll(/(\d+)\s*\(([+−-]\d+)\)/g)];
  const abilities = scoresOf(
    name,
    values.map(([, score]) => Number(score)),
  );
  return {
    abilities,
    savingThrows: modifiersOf(abilities),
    rest: lines.filter((_, index) => index !== header && index !== header + 1),
  };
}

function abilityRows2024(name: string, lines: readonly string[]): AbilityBlock {
  const rows = lines.filter((line) => ABILITY_ROW_2024.test(line));
  const triples = rows.flatMap((row) => [...row.matchAll(/(\d+)\s+([+−-]\d+)\s+([+−-]?\d+)/g)]);
  const saves = triples.map(([, , , save]) => signedNumber(save ?? ''));
  return {
    abilities: scoresOf(
      name,
      triples.map(([, score]) => Number(score)),
    ),
    savingThrows: Object.fromEntries(ABILITIES.map((ability, index) => [ability, saves[index] ?? 0])) as Record<
      Ability,
      number
    >,
    rest: lines.filter((line) => !ABILITY_ROW_2024.test(line)),
  };
}

function scoresOf(name: string, scores: readonly number[]): AbilityScores {
  if (scores.length !== ABILITIES.length) {
    throw new MissingValueError(`Attributswerte von „${name}“`);
  }
  return Object.fromEntries(ABILITIES.map((ability, index) => [ability, scores[index]])) as AbilityScores;
}

function modifiersOf(abilities: AbilityScores): Record<Ability, number> {
  return Object.fromEntries(ABILITIES.map((ability) => [ability, abilityModifier(abilities[ability])])) as Record<
    Ability,
    number
  >;
}

/**
 * Eine Angabe beginnt am Zeilenanfang mit ihrer Bezeichnung, Folgezeilen setzen sie fort. Die Reihenfolge ist nicht
 * immer gleich (Schildwächter: Sinne vor Immunitäten); jede Angabe zählt nur einmal.
 */
function fieldsOf(lines: readonly string[]): Fields {
  const fields: { field: Field; lines: string[] }[] = [];
  for (const line of lines) {
    const match = FIELD_START.exec(line);
    const field = FIELD_BY_LABEL.get(match?.[1] ?? '');
    if (field !== undefined && !fields.some((entry) => entry.field === field)) {
      fields.push({ field, lines: [match?.[2] ?? ''] });
    } else {
      fields.at(-1)?.lines.push(line);
    }
  }
  return Object.fromEntries(
    fields.flatMap(({ field, lines: fieldLines }) => withInlineField(field, joinWrappedLines(fieldLines))),
  );
}

function withInlineField(field: Field, text: string): [Field, string][] {
  const inline = INLINE_FIELD.exec(text);
  if (inline === null) {
    return [[field, text.trim()]];
  }
  const inlineField = FIELD_BY_LABEL.get(inline[1] ?? '') ?? field;
  return [
    [field, text.slice(0, inline.index).trim()],
    [inlineField, text.slice(inline.index + inline[0].length).trim()],
  ];
}

/** „17 (natürliche Rüstung)“; 2014 auch „14 (natürliche Rüstung), 11 in liegender Position“ */
function parseArmorClass(name: string, text: string): { armorClass: number; note: string | null } {
  const match = required(/^(\d+)\s*(.*)$/.exec(text), `RK von „${name}“`);
  return { armorClass: Number(match[1]), note: match[2] === '' ? null : (match[2] ?? null) };
}

function parseHitPoints(name: string, text: string): { hitPoints: number; hitDice: string } {
  const match = required(/^(\d+)\s*\(([^)]+)\)/.exec(text), `TP von „${name}“`);
  return { hitPoints: Number(match[1]), hitDice: (match[2] ?? '').replace(/\s+/g, '').replace('−', '-') };
}

/** „3 m, Schwimmen 12 m“, „9 m, Fliegen 18 m (Schweben)“ */
function parseSpeeds(name: string, text: string): MonsterSpeeds {
  const walk = required(/^(\d+(?:,\d+)?) m/.exec(text)?.[1], `Bewegungsrate von „${name}“`);
  const others = [...text.matchAll(/(Graben|Klettern|Fliegen|Schwimmen) (\d+(?:,\d+)?) m/g)].map(([, mode, meters]) => [
    MOVEMENT_WORDS[mode as keyof typeof MOVEMENT_WORDS],
    germanNumber(meters ?? ''),
  ]);
  return { walk: germanNumber(walk), ...Object.fromEntries(others) };
}

/** 2024: „+7 (17)“; 2014 fehlt die Angabe (dann zählt der Geschicklichkeitsmodifikator). */
function parseInitiative(text: string | undefined): number | null {
  const match = /^([+−-]\d+)/.exec(text ?? '');
  return match?.[1] === undefined ? null : signedNumber(match[1]);
}

/** 2014: „Kon +6, Int +8, Wei +6“ */
function parseSavingThrows(text: string | undefined): Partial<Record<Ability, number>> {
  return Object.fromEntries(
    [...(text ?? '').matchAll(/(Str|Stä|Ges|Kon|Int|Wei|Cha)\s*([+−-]\d+)/g)].map(([, abbreviation, bonus]) => [
      ABILITY_ABBREVIATIONS[abbreviation ?? ''],
      signedNumber(bonus ?? ''),
    ]),
  );
}

/** „Geschichte +12, Wahrnehmung +10“; Zusätze wie „(+6 in dämmrigem Licht)“ entfallen. */
function parseSkills(name: string, text: string | undefined): MonsterSkill[] {
  return [...(text ?? '').matchAll(/(\p{Lu}[\p{L} ]*?)\s+([+−-]\d+)/gu)].map(([, skillName, bonus]) => ({
    skill: required(skillNamed(skillName ?? ''), `Fertigkeit „${skillName}“ von „${name}“`),
    bonus: signedNumber(bonus ?? ''),
  }));
}

/** „Dunkelsicht 36 m, Passive Wahrnehmung 20“ (2014) bzw. „…; Passive Wahrnehmung 20“ (2024) */
function parseSenses(name: string, text: string): { senses: string | null; passivePerception: number } {
  const passive = required(/Passive Wahrnehmung (\d+)/.exec(text), `Passive Wahrnehmung von „${name}“`);
  const senses = text
    .replace(passive[0], '')
    .replace(/[,;\s]+$/, '')
    .trim();
  return { senses: senses === '' ? null : senses, passivePerception: Number(passive[1]) };
}

/** 2024 nennt Schaden und Zustände unter „Immunitäten“, getrennt durch ein Semikolon. */
function splitImmunities(fields: Fields): { damage: string | null; conditions: string | null } {
  if (fields.conditionImmunities !== undefined || fields.immunities === undefined) {
    return { damage: fields.immunities ?? null, conditions: fields.conditionImmunities ?? null };
  }
  const [first = '', second] = fields.immunities.split(';').map((part) => part.trim());
  if (second !== undefined) {
    return { damage: first, conditions: second };
  }
  return CONDITIONS.some((condition) => first.startsWith(condition))
    ? { damage: null, conditions: first }
    : { damage: first, conditions: null };
}

/** 2014: „10 (5.900 EP)“; 2024: „10 (EP 5.900 oder 7.200 im Hort; ÜB +4)“ */
function parseChallenge(
  name: string,
  text: string,
): Pick<StatBlockHeader, 'challengeRating' | 'experience' | 'lairExperience' | 'proficiencyBonus'> {
  const challengeRating = required(parseChallengeRating(text.split(/\s/)[0] ?? ''), `HG von „${name}“`);
  const experience = required(/([\d.]+) EP|EP ([\d.]+)/.exec(text), `EP von „${name}“`);
  const lair = /oder ([\d.]+) im Hort/.exec(text)?.[1];
  const proficiency = /ÜB \+(\d+)/.exec(text)?.[1];
  return {
    challengeRating,
    experience: germanNumber(experience[1] ?? experience[2] ?? ''),
    lairExperience: lair === undefined ? null : germanNumber(lair),
    proficiencyBonus: proficiency === undefined ? proficiencyBonusForChallenge(challengeRating) : Number(proficiency),
  };
}

/** „+5“, „−1“ (mit typografischem Minus) */
export function signedNumber(text: string): number {
  return Number(text.replace('−', '-').replace('+', ''));
}
