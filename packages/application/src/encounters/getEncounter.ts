import {
  type Campaign,
  type CampaignId,
  canRequestInitiative,
  type Character,
  type Companion,
  type ConditionKey,
  type DeathSaveStatus,
  dyingStatusOf,
  type Effect,
  type Edition,
  type Encounter,
  encounterOrder,
  type EncounterId,
  type EncounterStatus,
  type FoeCombatant,
  foeName,
  type HeroCombatant,
  type HitPoints,
  isDefeated,
  type Monster,
  type UserId,
} from '@dnd/domain';
import { type HeroStats, heroStatsOf, type StatsOf } from '../campaigns/heroStats';
import { type CharacterSummary, summaryOf } from '../characters/listMyCharacters';
import { type ReferencedContent, referencedContent } from '../characters/homebrewFeatures';
import {
  type ConditionKeyOf,
  conditionKeysOf,
  type ConditionNameOf,
  conditionNamesOf,
  heroConditionNames,
} from '../compendium/conditionNames';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import { EncounterNotFoundError } from '../errors';
import { loadCampaignForGameMaster, loadEncounterById, loadLiveEncounter } from './encounterAccess';
import type { EncounterLogEntry } from './encounterLog';

/** Der Name wie im Regeltext; die Art bestimmt das Zeichen, unbekannte Namen haben keine. */
export interface EncounterCondition {
  readonly name: string;
  readonly key: ConditionKey | null;
}

export interface EncounterHeroRow {
  readonly kind: 'hero';
  readonly id: string;
  readonly name: string;
  readonly initiative: number | null;
  readonly summary: CharacterSummary;
  readonly stats: HeroStats;
  readonly temporaryHitPoints: number;
  readonly concentratingOn: string | null;
  readonly effects: readonly Effect[];
  readonly conditions: readonly EncounterCondition[];
  /** Die Stufe, 0 ohne Erschöpfung */
  readonly exhaustion: number;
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
  readonly effects: readonly Effect[];
  readonly conditions: readonly EncounterCondition[];
}

export interface EncounterFoeRow {
  readonly kind: 'foe';
  readonly id: string;
  readonly name: string;
  readonly initiative: number | null;
  readonly groupId: string;
  readonly monster: Monster;
  readonly hitPoints: HitPoints;
  readonly conditions: readonly EncounterCondition[];
  readonly hidden: boolean;
  readonly defeated: boolean;
  /** Laufende Nummer in der Gruppe */
  readonly number: number;
  /** Würfelt jeder Gegner der Gruppe für sich? */
  readonly individualInitiative: boolean;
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
  /** Ohne Erschöpfung, die bei Helden eine Stufe im Spielstand ist */
  readonly heroConditions: readonly string[];
  /** Neueste zuerst */
  readonly log: readonly EncounterLogEntry[];
}

interface ViewInput {
  readonly campaign: Campaign;
  readonly encounter: Encounter;
  readonly heroes: readonly Character[];
  readonly referenced: ReferencedContent;
  readonly log: readonly EncounterLogEntry[];
}

async function encounterViewOf(deps: CompendiumDeps, input: ViewInput): Promise<EncounterView> {
  const { campaign, encounter, heroes, referenced, log } = input;
  const [statsOf, rules] = await Promise.all([
    heroStatsOf(deps, { campaign, ...referenced }),
    deps.catalog.conditions(),
  ]);
  const conditionName = conditionNamesOf(rules, campaign.edition);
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
      combatant.kind === 'foe'
        ? [foeRow(encounter, combatant, conditionKeysOf(rules, campaign.edition))]
        : heroRows(combatant, { heroes, statsOf, conditionName }),
    ),
    absentHeroes: heroes.filter((hero) => !present.includes(hero.id)).map(summaryOf),
    conditions: rules.filter((rule) => rule.edition === campaign.edition).map((rule) => rule.name),
    heroConditions: heroConditionNames(rules, campaign.edition),
    log,
  };
}

/** Der abgerufene Kampf; null, wenn gerade keiner läuft */
export class GetEncounter {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: { readonly actorId: UserId; readonly campaignId: CampaignId }): Promise<EncounterView | null> {
    const loaded = await this.deps.unitOfWork.read(async (repositories) => {
      const campaign = await loadCampaignForGameMaster(repositories.campaigns, input.campaignId, input.actorId);
      const { encounter, heroes } = await loadLiveEncounter(repositories, campaign.id);
      const [referenced, log] = await Promise.all([
        referencedContent(repositories, heroes),
        encounter === null ? [] : repositories.events.log(campaign.id),
      ]);
      return { campaign, encounter, heroes, referenced, log };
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
    const loaded = await this.deps.unitOfWork.read(async (repositories) => {
      const campaign = await loadCampaignForGameMaster(repositories.campaigns, input.campaignId, input.actorId);
      return { campaign, ...(await loadEncounterById(repositories, input)) };
    });
    if (loaded.encounter.status !== 'preparing') {
      throw new EncounterNotFoundError(input.encounterId);
    }
    return encounterViewOf(this.deps, { ...loaded, referenced: { given: [], homebrew: [], creatures: [] }, log: [] });
  }
}

function foeRow(encounter: Encounter, foe: FoeCombatant, conditionKey: ConditionKeyOf): EncounterFoeRow {
  return {
    kind: 'foe',
    id: foe.id,
    name: foeName(encounter, foe),
    initiative: foe.initiative,
    groupId: foe.groupId,
    monster: foe.monster,
    hitPoints: foe.hitPoints,
    conditions: foe.conditions.map((name) => ({ name, key: conditionKey(name) })),
    hidden: foe.hidden,
    defeated: isDefeated(foe),
    number: foe.number,
    individualInitiative: foe.individualInitiative,
  };
}

/** Zustände nennt die Tabelle beim Namen wie die der Gegner; alles andere läuft als Wirkung mit Dauer. */
function effectsAndConditions(effects: readonly Effect[], conditionName: ConditionNameOf) {
  return {
    effects: effects.filter(({ condition }) => condition === undefined),
    conditions: effects.flatMap(({ condition }) =>
      condition === undefined ? [] : [{ name: conditionName(condition), key: condition }],
    ),
  };
}

function companionRow(companion: Companion, conditionName: ConditionNameOf): EncounterCompanionRow {
  return {
    kind: 'companion',
    id: companion.id,
    name: companion.name,
    monster: companion.creature,
    hitPoints: companion.hitPoints,
    ...effectsAndConditions(companion.effects, conditionName),
  };
}

/** Ein Held, dessen Bogen sich nicht berechnen lässt, fehlt in der Tabelle. */
function heroRows(
  combatant: HeroCombatant,
  context: {
    readonly heroes: readonly Character[];
    readonly statsOf: StatsOf;
    readonly conditionName: ConditionNameOf;
  },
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
          ...effectsAndConditions(hero.state.effects, context.conditionName),
          exhaustion: hero.state.exhaustion,
          dying: dyingStatusOf(hero.state),
          companions: hero.companions.map((companion) => companionRow(companion, context.conditionName)),
        },
      ];
}
