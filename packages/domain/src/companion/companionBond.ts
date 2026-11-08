import { ABILITIES, abilityModifier } from '../abilities/abilityScore';
import { characterLevelOf } from '../character/characterLevel';
import type { ResolvedBuild } from '../character/resolvedBuild';
import type { Monster, MonsterDamage, MonsterTrait } from '../compendium/monster';
import { proficiencyBonus } from '../proficiency/proficiencyBonus';

/** Was der Bund eines Tiergefährten an den Werten ändert */
export interface CompanionBond {
  readonly proficiencyBonus: number;
  readonly minimumHitPoints: number;
}

/** null ohne Merkmal; das Minimum der TP hängt an der Stufe in der Klasse, der das Merkmal gehört. */
export function companionBondOf(resolved: ResolvedBuild): CompanionBond | null {
  for (const { feature } of resolved.features) {
    for (const effect of feature.effects) {
      if (effect.target === 'companion') {
        const classLevel = resolved.classes
          .filter(({ details }) => details?.key === feature.characterClass)
          .reduce((sum, { level }) => sum + level, 0);
        return {
          proficiencyBonus: proficiencyBonus(characterLevelOf(resolved.build)),
          minimumHitPoints: effect.effect.hitPointsPerLevel * classLevel,
        };
      }
    }
  }
  return null;
}

/** Eine Kopie des Wertekastens mit dem Übungsbonus auf RK, Angriff, Schaden, geübte Rettungswürfe und Fertigkeiten */
export function bondedCreature(creature: Monster, bond: CompanionBond): Monster {
  const bonus = bond.proficiencyBonus;
  const trained = (trait: MonsterTrait) => bondedTrait(trait, bonus);
  return {
    ...creature,
    armorClass: creature.armorClass + bonus,
    hitPoints: Math.max(creature.hitPoints, bond.minimumHitPoints),
    savingThrows: bondedSavingThrows(creature, bonus),
    skills: creature.skills.map((skill) => ({ ...skill, bonus: skill.bonus + bonus })),
    passivePerception: creature.passivePerception + (creature.skills.some(isPerception) ? bonus : 0),
    traits: creature.traits.map(trained),
    actions: creature.actions.map(trained),
    bonusActions: creature.bonusActions.map(trained),
    reactions: creature.reactions.map(trained),
  };
}

function isPerception({ skill }: Monster['skills'][number]): boolean {
  return skill === 'perception';
}

function bondedSavingThrows(creature: Monster, bonus: number): Monster['savingThrows'] {
  const entries = ABILITIES.map((ability) => {
    const save = creature.savingThrows[ability];
    return [ability, save === abilityModifier(creature.abilities[ability]) ? save : save + bonus] as const;
  });
  return Object.fromEntries(entries) as Monster['savingThrows'];
}

function bondedTrait(trait: MonsterTrait, bonus: number): MonsterTrait {
  const { attack } = trait;
  if (attack === null) {
    return trait;
  }
  const [first, ...others] = attack.damage;
  const damage = first === undefined ? null : bondedDamage(first, bonus);
  const hit = `${signedNumber(attack.attackBonus)} auf Treffer`;
  const boostedHit = `${signedNumber(attack.attackBonus + bonus)} auf Treffer`;
  return {
    ...trait,
    description:
      first === undefined || damage === null
        ? trait.description.replace(hit, boostedHit)
        : trait.description.replace(hit, boostedHit).replace(damageText(first), damageText(damage)),
    attack: {
      ...attack,
      attackBonus: attack.attackBonus + bonus,
      damage: damage === null ? attack.damage : [damage, ...others],
    },
  };
}

function bondedDamage(damage: MonsterDamage, bonus: number): MonsterDamage {
  return {
    ...damage,
    average: damage.average + bonus,
    dice: damage.dice === null ? null : diceWithBonus(damage.dice, bonus),
  };
}

function damageText(damage: MonsterDamage): string {
  return damage.dice === null ? `Treffer: ${damage.average} ` : `${damage.average} (${damage.dice})`;
}

/** „2W4+2“ + 3 → „2W4+5“ */
function diceWithBonus(dice: string, bonus: number): string {
  const [, base = dice, modifier = '0'] = /^(.*?)([+-]\d+)?$/.exec(dice) ?? [];
  const total = Number(modifier) + bonus;
  return total === 0 ? base : `${base}${signedNumber(total)}`;
}

function signedNumber(value: number): string {
  return value >= 0 ? `+${value}` : `${value}`;
}
