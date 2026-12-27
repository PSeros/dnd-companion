import { ABILITIES, abilityModifier } from '../abilities/abilityScore';
import { characterLevelOf } from '../character/characterLevel';
import type { ResolvedBuild } from '../character/resolvedBuild';
import type { Monster, MonsterTrait } from '../compendium/monster';
import { proficiencyBonus } from '../proficiency/proficiencyBonus';
import { boostedAttack } from './boostedAttack';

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
  const trained = (trait: MonsterTrait) => boostedAttack(trait, { attack: bonus, damage: bonus });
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
