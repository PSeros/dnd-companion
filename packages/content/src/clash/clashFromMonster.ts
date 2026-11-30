import { ABILITIES, type MonsterData, type MonsterTrait, type Skill } from '@dnd/domain';
import { feetFromMeters } from '../monsters/feet';
import { CLASH_ABILITY_PREFIXES, type ClashAction, type ClashEntity } from './clashEntity';

/** Für den Export: CLASH! kann ihn lesen, und `monsterFromClash` macht wieder denselben Wertekasten daraus. */
export function clashFromMonster(monster: MonsterData): ClashEntity {
  return {
    ...identityFields(monster),
    ...abilityFields(monster),
    ...defenseFields(monster),
    ...actionFields(monster),
    ...speedFields(monster),
  };
}

function identityFields(monster: MonsterData): ClashEntity {
  const tags = monster.tags.length === 0 ? [] : [`(${monster.tags.join(', ')})`];
  return {
    unitName: monster.name,
    unitDesc: monster.description,
    unitType: [capitalized(monster.type), ...tags].join(' '),
    unitSize: monster.sizes.map(capitalized).join(' or '),
    maxHP: monster.hitPoints,
    armorClass: monster.armorClass,
    challengeRating: String(monster.challengeRating),
    experiencePoints: monster.experience,
    alignment: monster.alignment,
    senses: [monster.senses, `passive Perception ${monster.passivePerception}`]
      .filter((part) => part !== null)
      .join(', '),
    languages: monster.languages ?? '',
    skills: monster.skills.map(({ skill, bonus }) => `${skillLabel(skill)} ${signed(bonus)}`).join(', '),
    initiative: monster.initiative,
    hitDice: monster.hitDice.replace(/(\d)W(\d)/g, '$1d$2'),
  };
}

function defenseFields(monster: MonsterData): Partial<ClashEntity> {
  return {
    damageVulnerabilities: monster.vulnerabilities ?? '',
    damageImmunities: monster.immunities ?? '',
    damageResistances: monster.resistances ?? '',
    conditionImmunities: monster.conditionImmunities ?? '',
  };
}

function actionFields(monster: MonsterData): Partial<ClashEntity> {
  return {
    standardActions: actionsOf(monster.actions),
    legendaryDescription: monster.legendaryActionsIntro ?? '',
    legendaryActions: actionsOf(monster.legendaryActions),
    specialAbilities: actionsOf(monster.traits),
    spellActions: [],
    bonusActions: actionsOf(monster.bonusActions),
    reactions: actionsOf(monster.reactions),
  };
}

function speedFields(monster: MonsterData): Partial<ClashEntity> {
  const { speeds } = monster;
  return {
    speedWalk: feetFromMeters(speeds.walk),
    speedFly: feetFromMeters(speeds.fly ?? 0),
    speedClimb: feetFromMeters(speeds.climb ?? 0),
    speedBurrow: feetFromMeters(speeds.burrow ?? 0),
    speedSwim: feetFromMeters(speeds.swim ?? 0),
  };
}

function abilityFields(monster: MonsterData): Partial<ClashEntity> {
  return Object.fromEntries(
    ABILITIES.flatMap((ability) => [
      [`${CLASH_ABILITY_PREFIXES[ability]}Score`, monster.abilities[ability]],
      [`${CLASH_ABILITY_PREFIXES[ability]}Save`, monster.savingThrows[ability]],
    ]),
  );
}

function actionsOf(traits: readonly MonsterTrait[]): readonly ClashAction[] {
  return traits.map(({ name, description }) => ({ name, desc: description }));
}

/** animalHandling → „Animal Handling“, sleightOfHand → „Sleight of Hand“ */
function skillLabel(skill: Skill): string {
  return capitalized(skill.replace(/([A-Z])/g, ' $1')).replace(' Of ', ' of ');
}

function capitalized(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function signed(value: number): string {
  return value >= 0 ? `+${value}` : String(value);
}
