import {
  ABILITIES,
  type Ability,
  type AbilityScores,
  abilityModifier,
  CHALLENGE_RATINGS,
  CREATURE_SIZES,
  CREATURE_TYPES,
  type CreatureSize,
  type CreatureType,
  experienceForChallenge,
  type MonsterData,
  type MonsterSkill,
  type MonsterSpeeds,
  type MonsterTrait,
  MOVEMENT_MODES,
  type MovementMode,
  parseChallengeRating,
  proficiencyBonusForChallenge,
  type Skill,
  SKILLS,
} from '@dnd/domain';
import { parseEnglishMonsterAttack } from '../monsters/englishMonsterAttack';
import { germanMeters, metersFromFeet } from '../monsters/feet';
import { parseMonsterAttack } from '../monsters/monsterAttack';
import { sizeOf, typeOf } from '../monsters/typeLine';
import { skillNamed } from '../text/germanTerms';
import { CLASH_ABILITY_PREFIXES, CLASH_SPEED_FIELDS, type ClashAction, type ClashEntity } from './clashEntity';

/** Was sich nicht in einen Wertekasten übersetzen lässt; `value` ist der Text, wie er im JSON steht. */
export interface ClashProblem {
  readonly kind: 'size' | 'type' | 'challengeRating';
  readonly value: string;
}

export type ClashConversion =
  { readonly ok: true; readonly monster: MonsterData } | { readonly ok: false; readonly problem: ClashProblem };

interface Classification {
  readonly sizes: readonly CreatureSize[];
  readonly type: CreatureType;
  readonly challengeRating: number;
}

const DEFAULT_SCORE = 10;
const DEFAULT_WALK_FEET = 30;
const PASSIVE_BASE = 10;
/** Die Spielleitung kann Merkmale im Kampf anpassen, und dort braucht jedes einen Namen. */
const MISSING_NAME = '—';

const PASSIVE_PERCEPTION = /,?\s*passive\s+(?:perception|wahrnehmung)\s+(\d+)/i;

type OtherMode = Exclude<MovementMode, 'walk'>;

const OTHER_MODES = MOVEMENT_MODES.filter((mode): mode is OtherMode => mode !== 'walk');

const SPEED_WORDS: Readonly<Record<OtherMode, string>> = {
  burrow: 'Graben',
  climb: 'Klettern',
  fly: 'Fliegen',
  swim: 'Schwimmen',
};

/** Übersetzt einen CLASH!-Wertekasten. Texte bleiben, wie sie sind; Bewegung und Reichweiten werden zu Metern. */
export function monsterFromClash(entity: ClashEntity): ClashConversion {
  const classified = classify(entity);
  return 'kind' in classified
    ? { ok: false, problem: classified }
    : { ok: true, monster: monsterData(entity, classified) };
}

/** Fehlen Größe oder Typ ganz, gilt ein mittelgroßer Humanoide; was dasteht, muss aber passen. */
function classify(entity: ClashEntity): Classification | ClashProblem {
  const sizeText = trimmed(entity.unitSize);
  const typeText = trimmed(entity.unitType);
  const challengeText = trimmed(entity.challengeRating) || '0';
  const sizes: readonly CreatureSize[] = sizeText === '' ? ['medium'] : sizesIn(sizeText);
  if (sizes.length === 0) {
    return { kind: 'size', value: sizeText };
  }
  const type = typeText === '' ? 'humanoid' : typeIn(typeText);
  if (type === null) {
    return { kind: 'type', value: typeText };
  }
  const challengeRating = challengeIn(challengeText);
  if (challengeRating === null) {
    return { kind: 'challengeRating', value: challengeText };
  }
  return { sizes, type, challengeRating };
}

function monsterData(entity: ClashEntity, classified: Classification): MonsterData {
  return {
    ...identityOf(entity, classified),
    ...statsOf(entity),
    ...defensesOf(entity),
    ...challengeOf(entity, classified.challengeRating),
    ...traitSectionsOf(entity),
  };
}

type Identity = Pick<
  MonsterData,
  'name' | 'typeText' | 'sizes' | 'type' | 'tags' | 'swarmOf' | 'alignment' | 'languages' | 'gear' | 'description'
>;

function identityOf(entity: ClashEntity, classified: Classification): Identity {
  return {
    name: entity.unitName.trim(),
    typeText: [trimmed(entity.unitSize), trimmed(entity.unitType)].filter((part) => part !== '').join(' '),
    sizes: classified.sizes,
    type: classified.type,
    tags: tagsIn(trimmed(entity.unitType)),
    swarmOf: null,
    alignment: trimmed(entity.alignment),
    languages: textOrNull(entity.languages),
    gear: null,
    description: trimmed(entity.unitDesc),
  };
}

type Stats = Pick<
  MonsterData,
  | 'armorClass'
  | 'armorClassNote'
  | 'hitPoints'
  | 'hitDice'
  | 'speeds'
  | 'hover'
  | 'speedText'
  | 'abilities'
  | 'savingThrows'
  | 'skills'
  | 'initiative'
  | 'senses'
  | 'passivePerception'
>;

function statsOf(entity: ClashEntity): Stats {
  const abilities = abilitiesOf(entity);
  const skills = skillsIn(trimmed(entity.skills));
  const senses = trimmed(entity.senses);
  const speeds = speedsOf(entity);
  return {
    armorClass: entity.armorClass,
    armorClassNote: null,
    hitPoints: entity.maxHP,
    hitDice: germanDice(trimmed(entity.hitDice)),
    speeds,
    hover: false,
    speedText: speedTextOf(speeds),
    abilities,
    savingThrows: savingThrowsOf(entity, abilities),
    skills,
    initiative: entity.initiative ?? abilityModifier(abilities.dexterity),
    senses: textOrNull(senses.replace(PASSIVE_PERCEPTION, '').replace(/^[,\s]+|[,\s]+$/g, '')),
    passivePerception: passivePerceptionOf(senses, { skills, wisdom: abilities.wisdom }),
  };
}

function defensesOf(
  entity: ClashEntity,
): Pick<MonsterData, 'vulnerabilities' | 'resistances' | 'immunities' | 'conditionImmunities'> {
  return {
    vulnerabilities: textOrNull(entity.damageVulnerabilities),
    resistances: textOrNull(entity.damageResistances),
    immunities: textOrNull(entity.damageImmunities),
    conditionImmunities: textOrNull(entity.conditionImmunities),
  };
}

/** Chatbots setzen die Erfahrungspunkte oft auf 0; dann gelten die des Herausforderungsgrads. */
function challengeOf(
  entity: ClashEntity,
  challengeRating: number,
): Pick<MonsterData, 'challengeRating' | 'experience' | 'lairExperience' | 'proficiencyBonus'> {
  const stated = entity.experiencePoints ?? 0;
  return {
    challengeRating,
    experience: stated > 0 ? stated : experienceForChallenge(challengeRating),
    lairExperience: null,
    proficiencyBonus: proficiencyBonusForChallenge(challengeRating),
  };
}

function traitSectionsOf(
  entity: ClashEntity,
): Pick<
  MonsterData,
  'traits' | 'actions' | 'bonusActions' | 'reactions' | 'legendaryActionsIntro' | 'legendaryActions'
> {
  return {
    traits: [...traitsOf(entity.specialAbilities), ...traitsOf(entity.spellActions)],
    actions: traitsOf(entity.standardActions),
    bonusActions: traitsOf(entity.bonusActions),
    reactions: traitsOf(entity.reactions),
    legendaryActionsIntro: textOrNull(entity.legendaryDescription),
    legendaryActions: traitsOf(entity.legendaryActions),
  };
}

/** „4d6 + 4“ → „4W6+4“ */
function germanDice(text: string): string {
  return text.replace(/\s+/g, '').replace(/(\d)d(\d)/gi, '$1W$2');
}

/** „Small“, „Small or Medium“, auch deutsch („Klein“) */
function sizesIn(text: string): readonly CreatureSize[] {
  const sizes = text.split(/[\s/,]+/).flatMap((word) => englishSize(word) ?? sizeOf(word) ?? []);
  return [...new Set(sizes)];
}

function englishSize(word: string): CreatureSize | null {
  return CREATURE_SIZES.find((size) => size === word.toLowerCase()) ?? null;
}

/** „Humanoid (Goblinoid)“, „Swarm of Tiny Beasts“, auch deutsch („Humanoide“) */
function typeIn(text: string): CreatureType | null {
  const words = text.replace(/\([^)]*\)/g, ' ').split(/\s+/);
  return words.map((word) => englishType(word) ?? typeOf(word)).find((type) => type !== null) ?? null;
}

function englishType(word: string): CreatureType | null {
  const singular = word.toLowerCase().replace(/s$/, '');
  return CREATURE_TYPES.find((type) => type === singular || type === word.toLowerCase()) ?? null;
}

function tagsIn(typeText: string): readonly string[] {
  const inside = /\(([^)]*)\)/.exec(typeText)?.[1];
  return inside === undefined ? [] : inside.split(',').map((tag) => tag.trim());
}

/** „1/4“ wie im Regelwerk oder „0.25“ wie in CLASH! */
function challengeIn(text: string): number | null {
  const decimal = Number(text.replace(',', '.'));
  return parseChallengeRating(text) ?? (CHALLENGE_RATINGS.includes(decimal) ? decimal : null);
}

function abilitiesOf(entity: ClashEntity): AbilityScores {
  return Object.fromEntries(
    ABILITIES.map((ability) => [ability, entity[`${CLASH_ABILITY_PREFIXES[ability]}Score`] ?? DEFAULT_SCORE]),
  ) as AbilityScores;
}

function savingThrowsOf(entity: ClashEntity, abilities: AbilityScores): Readonly<Record<Ability, number>> {
  return Object.fromEntries(
    ABILITIES.map((ability) => [
      ability,
      entity[`${CLASH_ABILITY_PREFIXES[ability]}Save`] ?? abilityModifier(abilities[ability]),
    ]),
  ) as Record<Ability, number>;
}

/** „Perception +4, Stealth +6“; unbekannte Fertigkeiten fallen weg. */
function skillsIn(text: string): readonly MonsterSkill[] {
  return text.split(/[,;]/).flatMap((part) => {
    const match = /^(.+?)\s*([+−-])\s*(\d+)$/.exec(part.trim());
    const skill = match === null ? null : skillCalled(match[1] ?? '');
    return match === null || skill === null ? [] : [{ skill, bonus: (match[2] === '+' ? 1 : -1) * Number(match[3]) }];
  });
}

function skillCalled(name: string): Skill | null {
  const compact = name.toLowerCase().replace(/[^a-z]/g, '');
  return SKILLS.find((skill) => skill.toLowerCase() === compact) ?? skillNamed(name);
}

function passivePerceptionOf(
  senses: string,
  scores: { readonly skills: readonly MonsterSkill[]; readonly wisdom: number },
): number {
  const stated = PASSIVE_PERCEPTION.exec(senses)?.[1];
  if (stated !== undefined) {
    return Number(stated);
  }
  const perception = scores.skills.find((entry) => entry.skill === 'perception');
  return PASSIVE_BASE + (perception?.bonus ?? abilityModifier(scores.wisdom));
}

function speedsOf(entity: ClashEntity): MonsterSpeeds {
  const others = OTHER_MODES.flatMap((mode) => {
    const feet = entity[CLASH_SPEED_FIELDS[mode]] ?? 0;
    return feet > 0 ? [[mode, metersFromFeet(feet)] as const] : [];
  });
  return { walk: metersFromFeet(entity.speedWalk ?? DEFAULT_WALK_FEET), ...Object.fromEntries(others) };
}

/** Wie im deutschen Regelwerk: „9 m, Schwimmen 9 m“ */
function speedTextOf(speeds: MonsterSpeeds): string {
  const others = OTHER_MODES.flatMap((mode) => {
    const meters = speeds[mode];
    return meters === undefined ? [] : [`${SPEED_WORDS[mode]} ${germanMeters(meters)} m`];
  });
  return [`${germanMeters(speeds.walk)} m`, ...others].join(', ');
}

/** Englische und deutsche Angriffe bekommen ihre Werte; „(undefined Slots)“ von Chatbots fällt weg. */
function traitsOf(actions: readonly ClashAction[] | undefined): readonly MonsterTrait[] {
  return (actions ?? []).flatMap((action) => {
    const name = (action.name ?? '').replace(/\s*\(undefined[^)]*\)/gi, '').trim();
    const description = (action.desc ?? '').trim();
    if (name === '' && description === '') {
      return [];
    }
    return [
      {
        name: name === '' ? MISSING_NAME : name,
        description,
        attack: parseEnglishMonsterAttack(description) ?? parseMonsterAttack(description),
      },
    ];
  });
}

function trimmed(text: string | undefined): string {
  return text?.trim() ?? '';
}

function textOrNull(text: string | undefined): string | null {
  const value = trimmed(text);
  return value === '' ? null : value;
}
