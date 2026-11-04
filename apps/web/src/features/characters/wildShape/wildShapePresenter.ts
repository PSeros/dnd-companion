import {
  ABILITIES,
  type Ability,
  challengeRatingText,
  type DerivedSheet,
  type Monster,
  type MonsterSpeeds,
  type Skill,
  SKILLS,
  transformationCost,
  WILD_SHAPE_ABILITIES,
  type WildShapeLimits,
  type WildShapeRules,
} from '@dnd/domain';
import { speedText } from '../../compendium/presenters/characterOptionLabels';
import { damageText, specialSpeeds } from '../../compendium/presenters/monsterLabels';
import { signed } from '../wizard/wizardLabels';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Was eine Kachel und eine Zeile im Dialog über eine Gestalt brauchen */
export type FormSummary = Pick<
  Monster,
  'id' | 'name' | 'type' | 'typeText' | 'challengeRating' | 'armorClass' | 'hitPoints' | 'speeds'
> &
  Partial<Pick<Monster, 'actions'>>;

export interface FormTileModel {
  readonly id: string;
  readonly name: string;
  readonly typeText: string;
  readonly challenge: string;
  readonly armorClass: number;
  readonly hitPoints: number;
  /** „12 m · Klettern 9 m“ */
  readonly speed: string;
  /** Der erste Angriff der Gestalt, etwa „Biss +4 · 2W4+2 Stich“ */
  readonly attack: { readonly name: string; readonly bonus: string; readonly damage: string } | null;
  /** Anwendungen je Verwandlung; Elementare kosten mehr */
  readonly cost: number;
}

export function formTile(
  form: FormSummary,
  context: { readonly t: Translate; readonly rules: WildShapeRules },
): FormTileModel {
  const { t } = context;
  return {
    cost: transformationCost(form, context.rules),
    id: form.id,
    name: form.name,
    typeText: form.typeText,
    challenge: t('monsters.challenge', { value: challengeRatingText(form.challengeRating) }),
    armorClass: form.armorClass,
    hitPoints: form.hitPoints,
    speed: formSpeedText(form.speeds, t),
    attack: firstAttack(form, t),
  };
}

export function formSpeedText(speeds: MonsterSpeeds, t: Translate): string {
  return [
    speedText(speeds.walk),
    ...specialSpeeds(speeds).map(({ mode, text }) => `${t(`monsters.movement.${mode}`)} ${text}`),
  ].join(' · ');
}

function firstAttack(form: FormSummary, t: Translate): FormTileModel['attack'] {
  const trait = form.actions?.find((action) => action.attack !== null);
  if (trait?.attack == null) {
    return null;
  }
  const damage = trait.attack.damage.map((part) => damageText(part, t)).join(' + ');
  return { name: trait.name, bonus: signed(trait.attack.attackBonus), damage };
}

/** Kennung ohne Regelversion als Name, wenn der Wertekasten fehlt: „2014:wolf“ → „wolf“ */
export function missingFormName(formId: string): string {
  return formId.slice(formId.indexOf(':') + 1);
}

/** „HG ≤ 1/2“ plus verbotene Bewegungsarten */
export function limitsModel(limits: WildShapeLimits, t: Translate) {
  return {
    challenge: t('characters.wildShape.maxChallenge', { value: challengeRatingText(limits.maxChallenge) }),
    forbidden: [
      ...(limits.flying ? [] : [t('monsters.movement.fly')]),
      ...(limits.swimming ? [] : [t('monsters.movement.swim')]),
    ],
  };
}

export interface ShapedAbility {
  readonly ability: Ability;
  readonly score: number;
  readonly modifier: string;
  readonly save: string;
  readonly saveProficient: boolean;
  /** Stärke, Geschicklichkeit und Konstitution kommen vom Tier. */
  readonly fromForm: boolean;
}

export function shapedAbilities(sheet: DerivedSheet): ShapedAbility[] {
  return ABILITIES.map((ability) => ({
    ability,
    score: sheet.abilities[ability].score,
    modifier: signed(sheet.abilities[ability].modifier),
    save: signed(sheet.savingThrows[ability].modifier),
    saveProficient: sheet.savingThrows[ability].proficiency !== 'none',
    fromForm: WILD_SHAPE_ABILITIES.includes(ability),
  }));
}

/** Nur was zählt: eigene geübte Fertigkeiten und die, die der Wertekasten nennt */
export function shapedSkills(
  sheet: DerivedSheet,
  form: Pick<Monster, 'skills'>,
): { readonly skill: Skill; readonly modifier: string; readonly proficient: boolean }[] {
  const listed = new Set(form.skills.map(({ skill }) => skill));
  return SKILLS.filter((skill) => sheet.skills[skill].proficiency !== 'none' || listed.has(skill)).map((skill) => ({
    skill,
    modifier: signed(sheet.skills[skill].modifier),
    proficient: sheet.skills[skill].proficiency !== 'none',
  }));
}
