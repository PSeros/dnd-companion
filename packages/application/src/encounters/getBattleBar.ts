import {
  type Campaign,
  type CampaignId,
  type Character,
  type CharacterId,
  type Combatant,
  type Encounter,
  type EncounterId,
  type EncounterStatus,
  foeName,
  hasCampaignPermission,
  requireRole,
  turnQueue,
  type UserId,
  withoutMissingHeroes,
} from '@dnd/domain';
import { heroStatsOf } from '../campaigns/heroStats';
import { summaryOf } from '../characters/listMyCharacters';
import { type ReferencedContent, referencedContent } from '../characters/homebrewFeatures';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { EventFeed } from '../ports/eventFeed';
import type { ReadRepositories } from '../ports/unitOfWork';

/** Eine Figur in der Leiste. Für Mitspieler hat ein Gegner weder Namen noch Werte – das filtert der Server. */
export interface BattleBarToken {
  readonly key: string;
  readonly kind: 'hero' | 'foe';
  /** null bei Gegnern, solange der Betrachter nicht die Spielleitung ist */
  readonly name: string | null;
  /** Helden: für das Bild */
  readonly characterId: CharacterId | null;
  readonly portraitVersion: string | null;
  readonly own: boolean;
  readonly active: boolean;
  readonly down: boolean;
  readonly startsNextRound: boolean;
}

export interface InitiativePrompt {
  readonly characterId: CharacterId;
  readonly name: string;
  /** null, wenn der Bogen nicht berechnet werden kann */
  readonly modifier: number | null;
  readonly initiative: number | null;
}

export interface BattleBarView {
  readonly campaignId: CampaignId;
  readonly encounterId: EncounterId;
  readonly gameMaster: boolean;
  readonly status: Extract<EncounterStatus, 'initiative' | 'running'>;
  readonly round: number;
  readonly tokens: readonly BattleBarToken[];
  /** Eigene Helden, deren Initiative noch aussteht oder – vor dem Start – noch geändert werden kann */
  readonly prompts: readonly InitiativePrompt[];
}

export interface LiveStatus {
  readonly bar: BattleBarView | null;
  /** Stand der Ereignisse beim Rendern: Die Verbindung holt alles nach, was danach geschah. */
  readonly cursor: number;
}

/** Die Leiste am unteren Rand: läuft in einem Abenteuer des Benutzers ein Kampf, was darf er davon sehen? */
export class GetBattleBar {
  constructor(private readonly deps: CompendiumDeps & { readonly eventFeed: EventFeed }) {}

  async execute(input: { readonly actorId: UserId }): Promise<LiveStatus> {
    const { unitOfWork, eventFeed } = this.deps;
    const campaigns = await unitOfWork.read((repositories) => repositories.campaigns.findByMember(input.actorId));
    // Der Stand kommt vor den Daten: Was währenddessen geschieht, holt die Verbindung nach.
    const cursor = await eventFeed.latestEventId(campaigns.map(({ id }) => id));
    const table = await unitOfWork.read((repositories) => loadTable(repositories, { ...input, campaigns }));
    if (table === null) {
      return { bar: null, cursor };
    }
    const prompts = await this.promptsFor(table);
    return { bar: barOf({ ...input, ...table, prompts }), cursor };
  }

  private async promptsFor(table: TableState): Promise<readonly InitiativePrompt[]> {
    const { open, campaign, referenced } = table;
    if (referenced === null) {
      return [];
    }
    const statsOf = await heroStatsOf(this.deps, { campaign, ...referenced });
    return open.map(({ hero, initiative }) => ({
      characterId: hero.id,
      name: hero.name,
      modifier: statsOf(hero)?.initiative ?? null,
      initiative,
    }));
  }
}

interface OpenPrompt {
  readonly hero: Character;
  readonly initiative: number | null;
}

/** Was die Leiste zeigt; Helden und ihre Inhalte nur, wenn der Tisch den Kampf schon sieht. */
interface TableState {
  readonly encounter: Encounter;
  readonly campaign: Campaign;
  readonly heroes: readonly Character[];
  readonly open: readonly OpenPrompt[];
  /** Nur für offene Abfragen: Gegenstände und Homebrew der gefragten Helden */
  readonly referenced: ReferencedContent | null;
}

async function loadTable(
  repositories: ReadRepositories,
  viewer: { readonly actorId: UserId; readonly campaigns: readonly Campaign[] },
): Promise<TableState | null> {
  const { actorId, campaigns } = viewer;
  const [encounter] = await repositories.encounters.findLiveByCampaigns(campaigns.map(({ id }) => id));
  const campaign = campaigns.find(({ id }) => id === encounter?.campaignId);
  if (encounter === undefined || campaign === undefined || !isVisibleToTable(encounter)) {
    return null;
  }
  const heroes = await repositories.characters.findByCampaign(campaign.id);
  const current = withoutMissingHeroes(
    encounter,
    heroes.map(({ id }) => id),
  );
  const open = openPrompts({ actorId, encounter: current, heroes });
  const referenced =
    open.length === 0
      ? null
      : await referencedContent(
          repositories,
          open.map(({ hero }) => hero),
        );
  return { encounter: current, campaign, heroes, open, referenced };
}

/** Eigene Helden, die ihre Initiative eintragen sollen oder sie vor dem Start noch ändern dürfen */
function openPrompts(input: {
  readonly actorId: UserId;
  readonly encounter: Encounter;
  readonly heroes: readonly Character[];
}): readonly OpenPrompt[] {
  const { actorId, encounter, heroes } = input;
  return encounter.combatants.flatMap((combatant) => {
    const asked = combatant.kind === 'hero' && combatant.initiativeRequested;
    const hero = asked ? heroes.find(({ id }) => id === combatant.characterId) : undefined;
    const relevant = encounter.status === 'initiative' || combatant.initiative === null;
    return hero?.ownerId === actorId && relevant ? [{ hero, initiative: combatant.initiative }] : [];
  });
}

/** Bis zur Abfrage oder zum Start bleibt ein abgerufener Kampf bei der Spielleitung. */
function isVisibleToTable(encounter: Encounter): boolean {
  return encounter.status === 'initiative' || encounter.status === 'running';
}

function barOf(input: {
  readonly actorId: UserId;
  readonly encounter: Encounter;
  readonly campaign: Campaign;
  readonly heroes: readonly Character[];
  readonly prompts: readonly InitiativePrompt[];
}): BattleBarView {
  const { actorId, encounter, campaign, heroes, prompts } = input;
  const gameMaster = hasCampaignPermission(requireRole(campaign, actorId), 'manageEncounters');
  const visible = (combatant: Combatant) => gameMaster || combatant.kind === 'hero' || !combatant.hidden;
  const hitPointsHidden = campaign.rules.hitPointVisibility === 'none';
  const shared = { encounter, heroes, actorId, gameMaster, hitPointsHidden };
  const tokens =
    encounter.status === 'running'
      ? turnQueue(encounter, visible).map(({ combatant, startsNextRound }) =>
          tokenOf(combatant, { ...shared, startsNextRound }),
        )
      : [];
  return {
    campaignId: campaign.id,
    encounterId: encounter.id,
    gameMaster,
    status: encounter.status === 'running' ? 'running' : 'initiative',
    round: encounter.round,
    tokens,
    prompts,
  };
}

interface TokenContext {
  readonly encounter: Encounter;
  readonly heroes: readonly Character[];
  readonly actorId: UserId;
  readonly gameMaster: boolean;
  readonly startsNextRound: boolean;
  readonly hitPointsHidden: boolean;
}

function tokenOf(combatant: Combatant, context: TokenContext): BattleBarToken {
  const base = {
    key: combatant.id,
    active: combatant.id === context.encounter.turnId,
    startsNextRound: context.startsNextRound,
  };
  return combatant.kind === 'foe'
    ? {
        ...base,
        kind: 'foe',
        name: context.gameMaster ? foeName(context.encounter, combatant) : null,
        characterId: null,
        portraitVersion: null,
        own: false,
        down: false,
      }
    : heroToken(combatant.characterId, base, context);
}

function heroToken(
  characterId: CharacterId,
  base: Pick<BattleBarToken, 'key' | 'active' | 'startsNextRound'>,
  context: TokenContext,
): BattleBarToken {
  const hero = context.heroes.find(({ id }) => id === characterId);
  const own = hero?.ownerId === context.actorId;
  return {
    ...base,
    kind: 'hero',
    name: hero?.name ?? null,
    characterId,
    portraitVersion: hero === undefined ? null : summaryOf(hero).portraitVersion,
    own,
    down: hero?.state.hitPoints === 0 && (own || context.gameMaster || !context.hitPointsHidden),
  };
}
