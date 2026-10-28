import type { Ability } from '../abilities/abilityScore';

/** Die 18 Fertigkeiten mit ihrem Standardattribut (in beiden Regelversionen gleich). */
export const SKILL_ABILITIES = {
  acrobatics: 'dexterity',
  animalHandling: 'wisdom',
  arcana: 'intelligence',
  athletics: 'strength',
  deception: 'charisma',
  history: 'intelligence',
  insight: 'wisdom',
  intimidation: 'charisma',
  investigation: 'intelligence',
  medicine: 'wisdom',
  nature: 'intelligence',
  perception: 'wisdom',
  performance: 'charisma',
  persuasion: 'charisma',
  religion: 'intelligence',
  sleightOfHand: 'dexterity',
  stealth: 'dexterity',
  survival: 'wisdom',
} as const satisfies Readonly<Record<string, Ability>>;

export type Skill = keyof typeof SKILL_ABILITIES;

export const SKILLS = Object.keys(SKILL_ABILITIES) as readonly Skill[];
