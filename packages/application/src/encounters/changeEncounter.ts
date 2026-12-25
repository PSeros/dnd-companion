import {
  addCondition,
  afterTurnBoundaries,
  changeExhaustion,
  asCharacterId,
  type Campaign,
  type CampaignId,
  type Character,
  type Combatant,
  type Encounter,
  type EncounterId,
  heroCombatant,
  type HeroCombatant,
  type Monster,
  removeCondition,
  turnBoundaries,
  type TurnBoundaryEvent,
  updateEffectHolders,
  type UserId,
  withState,
} from '@dnd/domain';
import { heroStatsOf } from '../campaigns/heroStats';
import { referencedContent } from '../characters/homebrewFeatures';
import { conditionNamesOf, effectConditionNamed } from '../compendium/conditionNames';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { RandomSource } from '../ports/randomSource';
import type { Repositories } from '../ports/unitOfWork';
import { loadCampaignForGameMaster, loadEncounterById, retryOnConflict } from './encounterAccess';
import {
  applyEncounterChange,
  type EncounterChange,
  type EncounterChangeContext,
  logEntriesFor,
} from './encounterChange';
import { type ResolvedFoe, resolveFoes } from './encounterImport';
import type { EncounterLogEntry } from './encounterLog';
import { exhaustionEntries } from './recordHeroChange';

const D20 = 20;

/** Kommandos der Spielleitung: Gegner, Initiative, TP der Gegner und der Zug */
export class ChangeEncounter {
  constructor(
    private readonly deps: CompendiumDeps & {
      readonly clock: Clock;
      readonly ids: IdGenerator;
      readonly random: RandomSource;
    },
  ) {}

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
        const after = applyEncounterChange(
          encounter,
          input.change,
          await this.contextFor(input.change, { repositories, campaign, heroes }),
        );
        await repositories.encounters.save(after);
        const boundaries = input.change.kind === 'next' ? turnBoundaries(encounter, after) : [];
        await tickHeroEffects(repositories, { heroes, boundaries, now: this.deps.clock.now() });
        const heroInput = { change: input.change, encounter, heroes, campaign };
        await this.changeHeroConditions(repositories, heroInput);
        const exhausted = exhaustedHeroes(heroInput, this.deps.clock.now());
        await saveAll(repositories, exhausted);
        await this.recordLog(repositories, { ...heroInput, after, exhausted });
      }),
    );
  }

  private async contextFor(change: EncounterChange, loaded: Loaded): Promise<EncounterChangeContext> {
    return {
      ids: this.deps.ids,
      monster: await this.monsterFor(change, loaded.campaign),
      imported: await this.importedFor(change, loaded.campaign),
      hero: await this.heroFor(change, loaded),
      rollD20: () => this.deps.random.integerBetween(1, D20),
    };
  }

  /** Die Zustände der Helden liegen auf ihrem Bogen; das Kommando nennt sie beim Namen wie die der Gegner. */
  private async changeHeroConditions(repositories: Pick<Repositories, 'characters'>, input: HeroConditionInput) {
    const { change, encounter, heroes, campaign } = input;
    if (change.kind !== 'addCondition' && change.kind !== 'removeCondition') {
      return;
    }
    const rules = await this.deps.catalog.conditions();
    const condition = effectConditionNamed(rules, { edition: campaign.edition, name: change.condition });
    if (condition === null) {
      return;
    }
    for (const hero of heroesAmong(encounter, heroes, change.ids)) {
      const state =
        change.kind === 'addCondition'
          ? addCondition(hero.state, condition, this.deps.ids.next())
          : removeCondition(hero.state, condition);
      if (state !== hero.state) {
        await repositories.characters.save(withState(hero, state, this.deps.clock.now()));
      }
    }
  }

  /** Vorbereitungen sehen die Mitspieler nicht, dort entsteht kein Verlauf. */
  private async recordLog(
    repositories: Pick<Repositories, 'events'>,
    input: HeroConditionInput & { readonly after: Encounter; readonly exhausted: readonly HeroUpdate[] },
  ): Promise<void> {
    const { after, campaign } = input;
    if (after.status === 'preparing') {
      return;
    }
    const heroName = (combatant: Combatant) => nameOfHero(combatant, input.heroes);
    const entries = logEntriesFor({ before: input.encounter, after, change: input.change, heroName });
    const exhaustion = await this.exhaustionLog(input.exhausted, { campaign, round: after.round });
    await repositories.events.record(campaign.id, [...entries, ...exhaustion]);
  }

  private async exhaustionLog(
    exhausted: readonly HeroUpdate[],
    input: { readonly campaign: Campaign; readonly round: number },
  ): Promise<readonly EncounterLogEntry[]> {
    if (exhausted.length === 0) {
      return [];
    }
    const conditionName = conditionNamesOf(await this.deps.catalog.conditions(), input.campaign.edition);
    return exhausted.flatMap((update) => exhaustionEntries({ ...update, round: input.round, conditionName }));
  }

  private async monsterFor(change: EncounterChange, campaign: Campaign): Promise<Monster | null> {
    if (change.kind !== 'addFoes') {
      return null;
    }
    const monsters = await this.deps.catalog.monsters();
    return monsters.find((monster) => monster.id === change.monsterId && monster.edition === campaign.edition) ?? null;
  }

  private async importedFor(change: EncounterChange, campaign: Campaign): Promise<readonly ResolvedFoe[]> {
    if (change.kind !== 'importFoes') {
      return [];
    }
    return resolveFoes(await this.deps.catalog.monsters(), { campaign, foes: change.foes, ids: this.deps.ids });
  }

  private async heroFor(change: EncounterChange, context: Loaded): Promise<HeroCombatant | null> {
    if (change.kind !== 'addHero') {
      return null;
    }
    const { repositories, campaign, heroes } = context;
    const characterId = asCharacterId(change.characterId);
    const character = heroes.find((hero) => hero.id === characterId);
    if (character === undefined) {
      return null;
    }
    const statsOf = await heroStatsOf(this.deps, { campaign, ...(await referencedContent(repositories, heroes)) });
    const stats = statsOf(character);
    return stats === null
      ? null
      : {
          ...heroCombatant({ id: this.deps.ids.next(), characterId, dexterity: stats.dexterity }),
          initiative: change.initiative,
        };
  }
}

interface Loaded {
  readonly repositories: Repositories;
  readonly campaign: Campaign;
  readonly heroes: readonly Character[];
}

interface HeroConditionInput {
  readonly change: EncounterChange;
  readonly encounter: Encounter;
  readonly heroes: readonly Character[];
  readonly campaign: Campaign;
}

interface HeroUpdate {
  readonly before: Character;
  readonly after: Character;
}

/** Nur wer seine Stufe wirklich ändert: Bei 0 oder 6 bleibt der Bogen, wie er ist. */
function exhaustedHeroes(input: HeroConditionInput, now: Date): readonly HeroUpdate[] {
  const { change } = input;
  if (change.kind !== 'exhaustion') {
    return [];
  }
  return heroesAmong(input.encounter, input.heroes, change.ids).flatMap((before) => {
    const state = changeExhaustion(before.state, change.delta);
    return state === before.state ? [] : [{ before, after: withState(before, state, now) }];
  });
}

async function saveAll(repositories: Pick<Repositories, 'characters'>, updates: readonly HeroUpdate[]) {
  for (const { after } of updates) {
    await repositories.characters.save(after);
  }
}

function heroesAmong(
  encounter: Encounter,
  heroes: readonly Character[],
  combatantIds: readonly string[],
): readonly Character[] {
  const chosen = encounter.combatants.flatMap((combatant): readonly string[] =>
    combatant.kind === 'hero' && combatantIds.includes(combatant.id) ? [combatant.characterId] : [],
  );
  return heroes.filter((hero) => chosen.includes(hero.id));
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
