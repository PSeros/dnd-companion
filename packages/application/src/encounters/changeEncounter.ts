import {
  afterTurnBoundaries,
  asCharacterId,
  type Campaign,
  type CampaignId,
  type Character,
  type Combatant,
  type EncounterId,
  heroCombatant,
  type HeroCombatant,
  type Monster,
  turnBoundaries,
  type TurnBoundaryEvent,
  updateEffectHolders,
  type UserId,
} from '@dnd/domain';
import { heroStatsOf } from '../campaigns/heroStats';
import { referencedItems } from '../characters/referencedItems';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { Repositories } from '../ports/unitOfWork';
import { loadCampaignForGameMaster, loadEncounterById, retryOnConflict } from './encounterAccess';
import { applyEncounterChange, type EncounterChange, logEntriesFor } from './encounterChange';

/** Kommandos der Spielleitung: Gegner, Initiative, TP der Gegner und der Zug */
export class ChangeEncounter {
  constructor(private readonly deps: CompendiumDeps & { readonly clock: Clock; readonly ids: IdGenerator }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly encounterId: EncounterId;
    readonly change: EncounterChange;
  }): Promise<void> {
    await retryOnConflict(() =>
      this.deps.unitOfWork.run(async (repositories) => {
        const campaign = await loadCampaignForGameMaster(repositories.campaigns, input.campaignId, input.actorId);
        const { encounter, heroes } = await loadEncounterById(repositories, {
          campaignId: campaign.id,
          encounterId: input.encounterId,
        });
        const after = applyEncounterChange(encounter, input.change, {
          ids: this.deps.ids,
          monster: await this.monsterFor(input.change, campaign),
          hero: await this.heroFor(input.change, { repositories, campaign, heroes }),
        });
        await repositories.encounters.save(after);
        const boundaries = input.change.kind === 'next' ? turnBoundaries(encounter, after) : [];
        await tickHeroEffects(repositories, { heroes, boundaries, now: this.deps.clock.now() });
        const heroName = (combatant: Combatant) => nameOfHero(combatant, heroes);
        const entries = logEntriesFor({ before: encounter, after, change: input.change, heroName });
        if (after.status !== 'preparing') {
          await repositories.events.record(campaign.id, entries);
        }
      }),
    );
  }

  private async monsterFor(change: EncounterChange, campaign: Campaign): Promise<Monster | null> {
    if (change.kind !== 'addFoes') {
      return null;
    }
    const monsters = await this.deps.catalog.monsters();
    return monsters.find((monster) => monster.id === change.monsterId && monster.edition === campaign.edition) ?? null;
  }

  private async heroFor(
    change: EncounterChange,
    context: {
      readonly repositories: Repositories;
      readonly campaign: Campaign;
      readonly heroes: readonly Character[];
    },
  ): Promise<HeroCombatant | null> {
    if (change.kind !== 'addHero') {
      return null;
    }
    const { repositories, campaign, heroes } = context;
    const characterId = asCharacterId(change.characterId);
    const character = heroes.find((hero) => hero.id === characterId);
    if (character === undefined) {
      return null;
    }
    const statsOf = await heroStatsOf(this.deps, { campaign, given: await referencedItems(repositories, heroes) });
    const stats = statsOf(character);
    return stats === null
      ? null
      : {
          ...heroCombatant({ id: this.deps.ids.next(), characterId, dexterity: stats.dexterity }),
          initiative: change.initiative,
        };
  }
}

/** Nur wer eine betroffene Wirkung trägt, wird gespeichert: Alle anderen Bögen behalten ihre Version. */
async function tickHeroEffects(
  repositories: Pick<Repositories, 'characters'>,
  input: {
    readonly heroes: readonly Character[];
    readonly boundaries: readonly TurnBoundaryEvent[];
    readonly now: Date;
  },
): Promise<void> {
  for (const hero of input.heroes) {
    const next = updateEffectHolders(hero, (holder) => afterTurnBoundaries(holder, input.boundaries), input.now);
    if (next !== hero) {
      await repositories.characters.save(next);
    }
  }
}

function nameOfHero(combatant: Combatant, heroes: readonly Character[]): string {
  return combatant.kind === 'hero' ? (heroes.find((hero) => hero.id === combatant.characterId)?.name ?? '') : '';
}
