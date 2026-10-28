import type { SpellcastingClass, SpellSchool } from '@dnd/domain';

export interface SchoolLine {
  readonly school: SpellSchool;
  readonly level: number;
  readonly ritual: boolean;
}

const LEVELED_SCHOOLS: Readonly<Record<string, SpellSchool>> = {
  Bannzauber: 'abjuration',
  Beschwörungszauber: 'conjuration',
  Erkenntniszauber: 'divination',
  Verzauberungszauber: 'enchantment',
  Hervorrufungszauber: 'evocation',
  Illusionszauber: 'illusion',
  Nekromantiezauber: 'necromancy',
  Verwandlungszauber: 'transmutation',
};

const CANTRIP_SCHOOLS: Readonly<Record<string, SpellSchool>> = {
  Banns: 'abjuration',
  Beschwörung: 'conjuration',
  Erkenntnis: 'divination',
  Erkenntnismagie: 'divination',
  Verzauberung: 'enchantment',
  Hervorrufung: 'evocation',
  Illusion: 'illusion',
  Nekromantie: 'necromancy',
  Verwandlung: 'transmutation',
};

const LEVELED = /^(\S+) (\d)\. Grades( \(Ritual\))?$/;
const CANTRIP = /^Zaubertrick (?:der|des) (\S+)$/;

/** „Hervorrufungszauber 3. Grades (Ritual)“ oder „Zaubertrick der Hervorrufung“; null, wenn es keine Schulzeile ist. */
export function parseSchoolLine(line: string): SchoolLine | null {
  const leveled = LEVELED.exec(line);
  const leveledSchool = leveled?.[1] === undefined ? undefined : LEVELED_SCHOOLS[leveled[1]];
  if (leveled !== null && leveledSchool !== undefined) {
    return { school: leveledSchool, level: Number(leveled[2]), ritual: leveled[3] !== undefined };
  }
  const cantripSchool = CANTRIP_SCHOOLS[CANTRIP.exec(line)?.[1] ?? ''];
  return cantripSchool === undefined ? null : { school: cantripSchool, level: 0, ritual: false };
}

const CLASS_NAMES: Readonly<Record<string, SpellcastingClass>> = {
  Barde: 'bard',
  Druide: 'druid',
  Hexenmeister: 'warlock',
  Kleriker: 'cleric',
  Magier: 'wizard',
  Paladin: 'paladin',
  Waldläufer: 'ranger',
  Zauberer: 'sorcerer',
};

export interface SchoolLineWithClasses extends Omit<SchoolLine, 'ritual'> {
  readonly classes: readonly SpellcastingClass[];
}

/** SRD 5.2.1: „Illusionszauber 5. Grades (Barde, Hexenmeister, Magier)“ – Ritual steht dort im Zeitaufwand. */
export function parseSchoolLineWithClasses(line: string): SchoolLineWithClasses | null {
  const match = /^(.*?) \(([^)]*)\)$/.exec(line);
  const school = parseSchoolLine(match?.[1] ?? '');
  const classes = (match?.[2] ?? '').split(',').map((name) => CLASS_NAMES[name.trim()]);
  if (school === null || classes.some((spellcastingClass) => spellcastingClass === undefined)) {
    return null;
  }
  return { school: school.school, level: school.level, classes: classes as SpellcastingClass[] };
}
