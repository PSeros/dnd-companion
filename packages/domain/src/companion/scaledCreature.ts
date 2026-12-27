import { ABILITIES } from '../abilities/abilityScore';
import type { ResolvedBuild } from '../character/resolvedBuild';
import type { CharacterClass } from '../compendium/characterClass';
import type { Monster, MonsterTrait } from '../compendium/monster';
import type { DerivedSheet } from '../sheet/derivedSheet';
import { boostedAttack } from './boostedAttack';

/** Was ein mitwachsendes Wesen über den wissen muss, der es ruft */
export interface Summoner {
  readonly proficiencyBonus: number;
  /** Stufen je Klasse; Klassen ohne Stufen fehlen */
  readonly classes: readonly SummonerClass[];
}

export interface SummonerClass {
  readonly key: CharacterClass;
  readonly level: number;
  /** null, wenn die Klasse nicht zaubert */
  readonly casting: { readonly attackBonus: number; readonly saveDc: number } | null;
}

export function summonerOf(
  resolved: Pick<ResolvedBuild, 'classes'>,
  sheet: Pick<DerivedSheet, 'proficiencyBonus' | 'spellcasting'>,
): Summoner {
  return {
    proficiencyBonus: sheet.proficiencyBonus,
    classes: resolved.classes.flatMap(({ details, characterClass, level }) => {
      if (details === null) {
        return [];
      }
      const casting = sheet.spellcasting.find(({ className }) => className === characterClass?.name);
      return [
        {
          key: details.key,
          level,
          casting: casting === undefined ? null : { attackBonus: casting.attackBonus, saveDc: casting.saveDc },
        },
      ];
    }),
  };
}

/**
 * Eine feste Kopie des Wertekastens für diesen Beschwörer. Der Kasten nennt Werte für seinen eigenen Übungsbonus; was
 * der Beschwörer mehr hat, kommt auf RK, Rettungswürfe und Schaden. Angriff und SG sind die des Beschwörers. Ohne
 * Stufen in der Klasse bleibt es beim Kasten.
 */
export function creatureForSummoner(creature: Monster, summoner: Summoner): Monster {
  const { scaling, ...block } = creature;
  const owner = summoner.classes.find(({ key }) => key === scaling?.characterClass);
  if (scaling === undefined || owner === undefined) {
    return creature;
  }
  const bonus = summoner.proficiencyBonus - creature.proficiencyBonus;
  const scaled = (trait: MonsterTrait) => scaledTrait(trait, { bonus, casting: owner.casting });
  return {
    ...block,
    armorClass: creature.armorClass + bonus,
    hitPoints: scaling.hitPoints + scaling.hitPointsPerLevel * owner.level,
    hitDice: creature.hitDice.replace(/^\d+/, String(owner.level)),
    proficiencyBonus: summoner.proficiencyBonus,
    savingThrows: Object.fromEntries(
      ABILITIES.map((ability) => [ability, creature.savingThrows[ability] + bonus]),
    ) as Monster['savingThrows'],
    traits: creature.traits.map(scaled),
    actions: creature.actions.map(scaled),
    bonusActions: creature.bonusActions.map(scaled),
    reactions: creature.reactions.map(scaled),
  };
}

function scaledTrait(
  trait: MonsterTrait,
  context: { readonly bonus: number; readonly casting: SummonerClass['casting'] },
): MonsterTrait {
  const { bonus, casting } = context;
  const boosted =
    trait.attack === null
      ? trait
      : boostedAttack(trait, {
          attack: casting === null ? bonus : casting.attackBonus - trait.attack.attackBonus,
          damage: bonus,
        });
  return casting === null
    ? boosted
    : { ...boosted, description: boosted.description.replace(/\bSG \d+/g, `SG ${casting.saveDc}`) };
}
