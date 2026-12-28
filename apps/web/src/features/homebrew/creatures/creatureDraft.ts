import {
  ABILITIES,
  type Ability,
  abilityModifier,
  type AbilityScores,
  averageOfDice,
  CREATURE_HIT_DIE,
  type CreatureSize,
  type CreatureType,
  type DamageType,
  experienceForChallenge,
  type MonsterAttack,
  type MonsterDamage,
  type MonsterData,
  type MonsterSkill,
  type MonsterTrait,
  MOVEMENT_MODES,
  type MovementMode,
  proficiencyBonusForChallenge,
  type Skill,
  SKILL_ABILITIES,
  SKILLS,
} from '@dnd/domain';
import { MONSTER_SECTIONS, type TraitSection } from '../../compendium/components/MonsterTraitList';
import { speedText } from '../../compendium/presenters/characterOptionLabels';
import { numberText, optionalNumber } from '../../items/editor/itemDraft';
import { attackDescription, attackEffect } from './attackText';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export type SkillTraining = 'proficient' | 'expert';

/** Die Eingaben des Editors – Zahlen bleiben Text, bis gespeichert wird; leere TP und Initiative werden berechnet. */
export interface CreatureDraft {
  readonly name: string;
  readonly size: CreatureSize;
  readonly type: CreatureType;
  readonly tags: string;
  readonly alignment: string;
  readonly challengeRating: number;
  readonly armorClass: string;
  readonly armorClassNote: string;
  readonly hitDiceCount: string;
  readonly hitPoints: string;
  readonly initiative: string;
  readonly speeds: Readonly<Record<MovementMode, string>>;
  readonly hover: boolean;
  readonly abilities: Readonly<Record<Ability, string>>;
  readonly savingThrows: readonly Ability[];
  readonly skills: Readonly<Partial<Record<Skill, SkillTraining>>>;
  readonly texts: Readonly<Record<CreatureTextField, string>>;
  readonly sections: Readonly<Record<TraitSection, readonly TraitDraft[]>>;
  readonly legendaryActionsIntro: string;
  readonly description: string;
}

export const CREATURE_TEXT_FIELDS = [
  'resistances',
  'immunities',
  'vulnerabilities',
  'conditionImmunities',
  'senses',
  'languages',
  'gear',
] as const;
export type CreatureTextField = (typeof CREATURE_TEXT_FIELDS)[number];

export interface TraitDraft {
  readonly name: string;
  /** Bei Angriffen nur, was über Angriffswurf und Schaden hinausgeht */
  readonly description: string;
  readonly attack: AttackDraft | null;
}

export interface AttackDraft {
  readonly kind: MonsterAttack['kind'];
  /** Trefferbonus und Grundschaden folgen dem Attribut; null = feste Werte */
  readonly ability: Ability | null;
  /** Zählt nur bei festen Werten */
  readonly attackBonus: string;
  readonly reach: string;
  readonly damage: readonly { readonly dice: string; readonly type: DamageType }[];
}

/** Alles ausgefüllt, was der Eintrag zum Speichern braucht */
export function isComplete({ name, attack }: TraitDraft): boolean {
  return (
    name.trim() !== '' &&
    (attack === null ||
      (attack.reach.trim() !== '' &&
        (attack.ability !== null || /^[+-]?\d{1,2}$/.test(attack.attackBonus)) &&
        attack.damage.every(({ dice }) => averageOfDice(dice) !== null)))
  );
}

const PASSIVE_BASE = 10;
const DEFAULT_SCORE = '10';

export const EMPTY_TRAIT: TraitDraft = { name: '', description: '', attack: null };
export const EMPTY_ATTACK: AttackDraft = {
  kind: 'melee',
  ability: 'strength',
  attackBonus: '',
  reach: '1,5 m',
  damage: [{ dice: '1W6', type: 'slashing' }],
};

export const EMPTY_CREATURE_DRAFT: CreatureDraft = {
  name: '',
  size: 'medium',
  type: 'beast',
  tags: '',
  alignment: '',
  challengeRating: 1,
  armorClass: '10',
  armorClassNote: '',
  hitDiceCount: '3',
  hitPoints: '',
  initiative: '',
  speeds: { walk: '9', burrow: '', climb: '', fly: '', swim: '' },
  hover: false,
  abilities: byAbility(() => DEFAULT_SCORE),
  savingThrows: [],
  skills: {},
  texts: {
    resistances: '',
    immunities: '',
    vulnerabilities: '',
    conditionImmunities: '',
    senses: '',
    languages: '',
    gear: '',
  },
  sections: { traits: [], actions: [], bonusActions: [], reactions: [], legendaryActions: [] },
  legendaryActionsIntro: '',
  description: '',
};

/** Was sich aus Attributen, Größe und Herausforderungsgrad ergibt */
export interface CreatureValues {
  readonly scores: AbilityScores;
  readonly modifiers: Readonly<Record<Ability, number>>;
  readonly savingThrows: Readonly<Record<Ability, number>>;
  readonly proficiencyBonus: number;
  readonly hitDice: string;
  readonly averageHitPoints: number;
}

export function creatureValuesOf(draft: CreatureDraft): CreatureValues {
  const scores = byAbility((ability) => optionalNumber(draft.abilities[ability]) ?? 0);
  const modifiers = byAbility((ability) => abilityModifier(scores[ability]));
  const proficiencyBonus = proficiencyBonusForChallenge(draft.challengeRating);
  const count = optionalNumber(draft.hitDiceCount) ?? 0;
  const hitDice = withModifier(`${count}W${CREATURE_HIT_DIE[draft.size]}`, count * modifiers.constitution);
  return {
    scores,
    modifiers,
    savingThrows: byAbility(
      (ability) => modifiers[ability] + (draft.savingThrows.includes(ability) ? proficiencyBonus : 0),
    ),
    proficiencyBonus,
    hitDice,
    averageHitPoints: Math.max(1, averageOfDice(hitDice) ?? 1),
  };
}

export function skillBonus(skill: Skill, training: SkillTraining | undefined, values: CreatureValues): number {
  const factor = training === undefined ? 0 : training === 'expert' ? 2 : 1;
  return values.modifiers[SKILL_ABILITIES[skill]] + factor * values.proficiencyBonus;
}

/** Ein Klick weiter: ungeübt → geübt → doppelt geübt → ungeübt */
export function withNextTraining(skills: CreatureDraft['skills'], skill: Skill): CreatureDraft['skills'] {
  const { [skill]: current, ...others } = skills;
  if (current === 'expert') {
    return others;
  }
  return { ...others, [skill]: current === undefined ? 'proficient' : 'expert' };
}

/** Was gespeichert wird und in der Vorschau steht */
export function monsterOf(draft: CreatureDraft, t: Translate): MonsterData {
  const values = creatureValuesOf(draft);
  return {
    name: draft.name.trim(),
    ...classificationOf(draft, t),
    alignment: draft.alignment.trim(),
    armorClass: optionalNumber(draft.armorClass) ?? 0,
    armorClassNote: textOrNull(draft.armorClassNote),
    hitPoints: optionalNumber(draft.hitPoints) ?? values.averageHitPoints,
    hitDice: values.hitDice,
    ...movementOf(draft, t),
    abilities: values.scores,
    savingThrows: values.savingThrows,
    ...perceptionOf(draft, values),
    initiative: optionalNumber(draft.initiative.replace('+', '')) ?? values.modifiers.dexterity,
    ...textsOf(draft),
    challengeRating: draft.challengeRating,
    experience: experienceForChallenge(draft.challengeRating),
    lairExperience: null,
    proficiencyBonus: values.proficiencyBonus,
    ...sectionsOf(draft.sections, (trait) => traitOf(trait, values, t)),
    legendaryActionsIntro:
      draft.sections.legendaryActions.length === 0 ? null : textOrNull(draft.legendaryActionsIntro),
    description: draft.description.trim(),
  };
}

function perceptionOf(draft: CreatureDraft, values: CreatureValues): Pick<MonsterData, 'skills' | 'passivePerception'> {
  const skills = skillsOf(draft, values);
  const perception = skills.find(({ skill }) => skill === 'perception')?.bonus ?? values.modifiers.wisdom;
  return { skills, passivePerception: PASSIVE_BASE + perception };
}

function textsOf({ texts }: CreatureDraft): Record<CreatureTextField, string | null> {
  return Object.fromEntries(CREATURE_TEXT_FIELDS.map((field) => [field, textOrNull(texts[field])])) as Record<
    CreatureTextField,
    string | null
  >;
}

function sectionsOf<A, B>(
  sections: Readonly<Record<TraitSection, readonly A[]>>,
  convert: (entry: A) => B,
): Record<TraitSection, readonly B[]> {
  return Object.fromEntries(
    MONSTER_SECTIONS.map((section) => [section, sections[section].map(convert)]),
  ) as unknown as Record<TraitSection, readonly B[]>;
}

function classificationOf(
  draft: CreatureDraft,
  t: Translate,
): Pick<MonsterData, 'typeText' | 'sizes' | 'type' | 'tags' | 'swarmOf'> {
  const tags = draft.tags
    .split(',')
    .map((tag) => tag.trim())
    .filter((tag) => tag !== '');
  const kind = t(`creatureEditor.typeTexts.${draft.type}`, { size: t(`creatureEditor.sizeStems.${draft.size}`) });
  return {
    typeText: tags.length === 0 ? kind : `${kind} (${tags.join(', ')})`,
    sizes: [draft.size],
    type: draft.type,
    tags,
    swarmOf: null,
  };
}

function movementOf(draft: CreatureDraft, t: Translate): Pick<MonsterData, 'speeds' | 'hover' | 'speedText'> {
  const walk = optionalNumber(draft.speeds.walk) ?? 0;
  const others = MOVEMENT_MODES.flatMap((mode) => {
    const speed = mode === 'walk' ? null : optionalNumber(draft.speeds[mode]);
    return speed === null || speed === 0 ? [] : [[mode, speed] as const];
  });
  return {
    speeds: { walk, ...Object.fromEntries(others) },
    hover: draft.hover && others.some(([mode]) => mode === 'fly'),
    speedText: [
      speedText(walk),
      ...others.map(([mode, speed]) => `${t(`monsters.movement.${mode}`)} ${speedText(speed)}`),
    ].join(', '),
  };
}

function skillsOf(draft: CreatureDraft, values: CreatureValues): readonly MonsterSkill[] {
  return SKILLS.flatMap((skill) => {
    const training = draft.skills[skill];
    return training === undefined ? [] : [{ skill, bonus: skillBonus(skill, training, values) }];
  });
}

function traitOf(trait: TraitDraft, values: CreatureValues, t: Translate): MonsterTrait {
  const name = trait.name.trim();
  if (trait.attack === null) {
    return { name, description: trait.description.trim(), attack: null };
  }
  const attack = attackOf(trait.attack, values);
  return { name, description: attackDescription(attack, trait.description, t), attack };
}

/** Der erste Schaden bekommt den Attributsmodifikator dazu, die übrigen nicht. */
export function attackOf(attack: AttackDraft, values: CreatureValues): MonsterAttack {
  const modifier = attack.ability === null ? 0 : values.modifiers[attack.ability];
  return {
    kind: attack.kind,
    attackBonus:
      attack.ability === null
        ? (optionalNumber(attack.attackBonus.replace('+', '')) ?? 0)
        : modifier + values.proficiencyBonus,
    reach: attack.reach.trim(),
    damage: attack.damage.map(({ dice, type }, index) => damageOf(dice, type, index === 0 ? modifier : 0)),
  };
}

function damageOf(text: string, type: DamageType, modifier: number): MonsterDamage {
  const written = withModifier(text.replace(/\s+/g, '').replace(/[dw]/gi, 'W').replace('−', '-'), modifier);
  return {
    average: Math.max(0, averageOfDice(written) ?? 0),
    dice: written.includes('W') ? written : null,
    type,
  };
}

/** „2W8“ + 5 → „2W8+5“ */
function withModifier(dice: string, modifier: number): string {
  return modifier === 0 ? dice : `${dice}${modifier > 0 ? '+' : ''}${modifier}`;
}

/** Zum Bearbeiten oder als Vorlage: ein Wertekasten als Eingaben. Was der Editor nicht kennt (Schwarm, Hort), entfällt. */
export function creatureDraftOf(monster: MonsterData): CreatureDraft {
  const base = baseDraftOf(monster);
  const values = creatureValuesOf(base);
  return {
    ...base,
    hitPoints: monster.hitPoints === values.averageHitPoints ? '' : String(monster.hitPoints),
    initiative: monster.initiative === values.modifiers.dexterity ? '' : String(monster.initiative),
    savingThrows: ABILITIES.filter((ability) => monster.savingThrows[ability] > values.modifiers[ability]),
    skills: Object.fromEntries(
      monster.skills.map(({ skill, bonus }) => [
        skill,
        bonus >= skillBonus(skill, 'expert', values) ? 'expert' : 'proficient',
      ]),
    ),
    sections: sectionsOf(monster, (trait) => traitDraftOf(trait, values)),
  };
}

function baseDraftOf(monster: MonsterData): CreatureDraft {
  return {
    ...EMPTY_CREATURE_DRAFT,
    name: monster.name,
    size: monster.sizes[0] ?? 'medium',
    type: monster.type,
    tags: monster.tags.join(', '),
    alignment: monster.alignment,
    challengeRating: monster.challengeRating,
    armorClass: String(monster.armorClass),
    armorClassNote: monster.armorClassNote?.replace(/^\(([^()]*)\)$/, '$1') ?? '',
    hitDiceCount: /^\d+/.exec(monster.hitDice)?.[0] ?? '1',
    speeds: speedDraftsOf(monster),
    hover: monster.hover,
    abilities: byAbility((ability) => String(monster.abilities[ability])),
    texts: textDraftsOf(monster),
    legendaryActionsIntro: monster.legendaryActionsIntro ?? '',
    description: monster.description,
  };
}

function speedDraftsOf({ speeds }: MonsterData): CreatureDraft['speeds'] {
  return Object.fromEntries(MOVEMENT_MODES.map((mode) => [mode, numberText(speeds[mode] ?? null)])) as Record<
    MovementMode,
    string
  >;
}

function textDraftsOf(monster: MonsterData): CreatureDraft['texts'] {
  return Object.fromEntries(CREATURE_TEXT_FIELDS.map((field) => [field, monster[field] ?? ''])) as Record<
    CreatureTextField,
    string
  >;
}

function traitDraftOf(trait: MonsterTrait, values: CreatureValues): TraitDraft {
  const { name, description, attack } = trait;
  return attack === null
    ? { name, description, attack: null }
    : { name, description: attackEffect(description), attack: attackDraftOf(attack, values) };
}

/** Passen Bonus und Schaden zu einem Attribut, rechnet der Angriff künftig mit; sonst bleiben es feste Werte. */
function attackDraftOf(attack: MonsterAttack, values: CreatureValues): AttackDraft {
  const [first, ...others] = attack.damage;
  const preferred: readonly Ability[] = attack.kind === 'ranged' ? ['dexterity', ...ABILITIES] : ABILITIES;
  const ability =
    preferred.find((candidate) => {
      const modifier = values.modifiers[candidate];
      return (
        attack.attackBonus === modifier + values.proficiencyBonus &&
        (first === undefined || modifierIn(first.dice) === modifier)
      );
    }) ?? null;
  const written = (damage: MonsterDamage) => damage.dice ?? String(damage.average);
  return {
    kind: attack.kind,
    ability,
    attackBonus: String(attack.attackBonus),
    reach: attack.reach,
    damage: [
      ...(first === undefined
        ? []
        : [{ dice: ability === null ? written(first) : withoutModifier(written(first)), type: first.type }]),
      ...others.map((damage) => ({ dice: written(damage), type: damage.type })),
    ],
  };
}

const MODIFIER = /[+-]\d+$/;

/** null bei festem Schaden: Dort steckt der Modifikator schon in der Zahl. */
function modifierIn(dice: string | null): number | null {
  return dice === null ? null : Number(MODIFIER.exec(dice)?.[0] ?? 0);
}

function withoutModifier(dice: string): string {
  return dice.replace(MODIFIER, '');
}

function byAbility<T>(valueOf: (ability: Ability) => T): Record<Ability, T> {
  return Object.fromEntries(ABILITIES.map((ability) => [ability, valueOf(ability)])) as Record<Ability, T>;
}

function textOrNull(text: string): string | null {
  return text.trim() === '' ? null : text.trim();
}
