import {
  type Campaign,
  type CampaignId,
  canRequestInitiative,
  type Character,
  type Companion,
  type DeathSaveStatus,
  dyingStatusOf,
  type Edition,
  type Encounter,
  encounterOrder,
  type EncounterId,
  type EncounterStatus,
  type FoeCombatant,
  foeName,
  type HeroCombatant,
  type HitPoints,
  type Item,
  isDefeated,
  type Monster,
  type UserId,
} from '@dnd/domain';
import { type HeroStats, heroStatsOf, type StatsOf } from '../campaigns/heroStats';
import { type CharacterSummary, summaryOf } from '../characters/listMyCharacters';
import { referencedItems } from '../characters/referencedItems';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import { EncounterNotFoundError } from '../errors';
import { loadCampaignForGameMaster, loadEncounterById, loadLiveEncounter } from './encounterAccess';
import type { EncounterLogEntry } from './encounterLog';

export interface EncounterHeroRow {
  readonly kind: 'hero';
  readonly id: string;
  readonly name: string;
  readonly initiative: number | null;
  readonly summary: CharacterSummary;
  readonly stats: HeroStats;
  readonly temporaryHitPoints: number;
  readonly concentratingOn: string | null;
  readonly dying: DeathSaveStatus | null;
  /** Gerufene Wesen handeln mit ihrem Helden und stehen unter ihm. */
  readonly companions: readonly EncounterCompanionRow[];
}

export interface EncounterCompanionRow {
  readonly kind: 'companion';
  readonly id: string;
  readonly name: string;
  readonly monster: Monster;
  readonly hitPoints: HitPoints;
}

export interface EncounterFoeRow {
  readonly kind: 'foe';
  readonly id: string;
  readonly name: string;
  readonly initiative: number | null;
  readonly groupId: string;
  readonly monster: Monster;
  readonly hitPoints: HitPoints;
  readonly conditions: readonly string[];
  readonly hidden: boolean;
  readonly defeated: boolean;
}

export type EncounterRow = EncounterHeroRow | EncounterFoeRow;

/** Alles, was die Spielleitung am Tisch braucht – Gegner mit vollem Wertekasten */
export interface EncounterView {
  readonly id: EncounterId;
  readonly name: string;
  readonly edition: Edition;
  readonly status: EncounterStatus;
  readonly round: number;
  readonly turnId: string | null;
  /** Bietet die Spielleitung den Knopf „Initiative abfragen“ an? */
  readonly canRequestInitiative: boolean;
  /** In Initiative-Reihenfolge */
  readonly rows: readonly EncounterRow[];
  /** Helden des Abenteuers, die gerade nicht mitkämpfen */
  readonly absentHeroes: readonly CharacterSummary[];
  /** Namen der Zustände dieser Regelversion */
  readonly conditions: readonly string[];
  /** Neueste zuerst */
  readonly log: readonly EncounterLogEntry[];
}

interface ViewInput {
  readonly campaign: Campaign;
  readonly encounter: Encounter;
  readonly heroes: readonly Character[];
  readonly given: readonly Item[];
  readonly log: readonly EncounterLogEntry[];
}

async function encounterViewOf(deps: CompendiumDeps, input: ViewInput): Promise<EncounterView> {
  const { campaign, encounter, heroes, given, log } = input;
  const [statsOf, conditions] = await Promise.all([heroStatsOf(deps, { campaign, given }), deps.catalog.conditions()]);
  const present = encounter.combatants.flatMap((c) => (c.kind === 'hero' ? [c.characterId as string] : []));
  return {
    id: encounter.id,
    name: encounter.name,
    edition: campaign.edition,
    status: encounter.status,
    round: encounter.round,
    turnId: encounter.turnId,
    canRequestInitiative: canRequestInitiative(encounter),
    rows: encounterOrder(encounter).flatMap((combatant): readonly EncounterRow[] =>
      combatant.kind === 'foe' ? [foeRow(encounter, combatant)] : heroRows(combatant, { heroes, statsOf }),
    ),
    absentHeroes: heroes.filter((hero) => !present.includes(hero.id)).map(summaryOf),
    conditions: conditions.filter((rule) => rule.edition === campaign.edition).map((rule) => rule.name),
    log,
  };
}

/** Der abgerufene Kampf; null, wenn gerade keiner läuft */
export class GetEncounter {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: { readonly actorId: UserId; readonly campaignId: CampaignId }): Promise<EncounterView | null> {
    const loaded = await this.deps.unitOfWork.run(async (repositories) => {
      const campaign = await loadCampaignForGameMaster(repositories.campaigns, input.campaignId, input.actorId);
      const { encounter, heroes } = await loadLiveEncounter(repositories, campaign.id);
      return {
        campaign,
        encounter,
        heroes,
        given: await referencedItems(repositories, heroes),
        log: encounter === null ? [] : await repositories.events.log(campaign.id),
      };
    });
    return loaded.encounter === null ? null : encounterViewOf(this.deps, { ...loaded, encounter: loaded.encounter });
  }
}

/** Ein gespeicherter Kampf zum Bearbeiten */
export class GetSavedEncounter {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly encounterId: EncounterId;
  }): Promise<EncounterView> {
    const loaded = await this.deps.unitOfWork.run(async (repositories) => {
      const campaign = await loadCampaignForGameMaster(repositories.campaigns, input.campaignId, input.actorId);
      return { campaign, ...(await loadEncounterById(repositories, input)) };
    });
    if (loaded.encounter.status !== 'preparing') {
      throw new EncounterNotFoundError(input.encounterId);
    }
    return encounterViewOf(this.deps, { ...loaded, given: [], log: [] });
  }
}

function foeRow(encounter: Encounter, foe: FoeCombatant): EncounterFoeRow {
  return {
    kind: 'foe',
    id: foe.id,
    name: foeName(encounter, foe),
    initiative: foe.initiative,
    groupId: foe.groupId,
    monster: foe.monster,
    hitPoints: foe.hitPoints,
    conditions: foe.conditions,
    hidden: foe.hidden,
    defeated: isDefeated(foe),
  };
}

function companionRow(companion: Companion): EncounterCompanionRow {
  return {
    kind: 'companion',
    id: companion.id,
    name: companion.name,
    monster: companion.creature,
    hitPoints: companion.hitPoints,
  };
}

/** Ein Held, dessen Bogen sich nicht berechnen lässt, fehlt in der Tabelle. */
function heroRows(
  combatant: HeroCombatant,
  context: { readonly heroes: readonly Character[]; readonly statsOf: StatsOf },
): readonly EncounterHeroRow[] {
  const hero = context.heroes.find((other) => other.id === combatant.characterId);
  const stats = hero === undefined ? null : context.statsOf(hero);
  return hero === undefined || stats === null
    ? []
    : [
        {
          kind: 'hero',
          id: combatant.id,
          name: hero.name,
          initiative: combatant.initiative,
          summary: summaryOf(hero),
          stats,
          temporaryHitPoints: hero.state.temporaryHitPoints,
          concentratingOn: hero.state.concentratingOn,
          dying: dyingStatusOf(hero.state),
          companions: hero.companions.map(companionRow),
        },
      ];
}
