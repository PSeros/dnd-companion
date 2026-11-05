import {
  type Character,
  hasCampaignPermission,
  hitPointStatus,
  type HitPointStatus,
  type HitPointVisibility,
  requireRole,
  type CampaignId,
  type UserId,
} from '@dnd/domain';
import { referencedItems } from '../characters/referencedItems';
import { type CharacterSummary, summaryOf } from '../characters/listMyCharacters';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { UserDirectory } from '../ports/userDirectory';
import { type HeroStats, heroStatsOf, type StatsOf } from './heroStats';
import { loadCampaignForMember } from './loadCampaignForMember';

/** Wie es dem Helden geht: genau oder – für Mitspieler, wenn die SL es so will – nur in drei Stufen */
export type HeroHealth =
  | { readonly kind: 'exact'; readonly current: number; readonly maximum: number }
  | { readonly kind: 'status'; readonly status: HitPointStatus };

export interface HeroView {
  readonly summary: CharacterSummary;
  /** null, wenn das Konto nicht mehr existiert */
  readonly playerName: string | null;
  /** Markdown */
  readonly profile: string;
  /** Der eigene Charakter des Betrachters */
  readonly own: boolean;
  /** Nur für die Spielleitung; null auch, solange der Bogen nicht berechnet werden kann */
  readonly stats: HeroStats | null;
  /** null, solange der Bogen nicht berechnet werden kann */
  readonly health: HeroHealth | null;
}

export interface CampaignHeroes {
  readonly heroes: readonly HeroView[];
  /** Die Spielleitung öffnet jeden Bogen, alle anderen nur ihren eigenen. */
  readonly seesSheets: boolean;
  /** Eigene Charaktere mit passender Regelversion, die noch nicht hier spielen */
  readonly bringable: readonly CharacterSummary[];
}

/** Die Charaktere eines Abenteuers – für Mitspieler ihr öffentliches Profil, für die Spielleitung mit Werten */
export class GetCampaignHeroes {
  constructor(private readonly deps: CompendiumDeps & { readonly users: UserDirectory }) {}

  async execute(input: { readonly actorId: UserId; readonly campaignId: CampaignId }): Promise<CampaignHeroes> {
    const { campaign, heroes, own, given } = await this.deps.unitOfWork.run(async (repositories) => {
      const loaded = await loadCampaignForMember(repositories.campaigns, input.campaignId, input.actorId);
      const inCampaign = await repositories.characters.findByCampaign(loaded.id);
      return {
        campaign: loaded,
        heroes: inCampaign,
        own: await repositories.characters.findByOwner(input.actorId),
        given: await referencedItems(repositories, inCampaign),
      };
    });
    const seesSheets = hasCampaignPermission(requireRole(campaign, input.actorId), 'viewCharacterSheets');
    const [users, statsOf] = await Promise.all([
      this.deps.users.findByIds(heroes.map((hero) => hero.ownerId)),
      heroStatsOf(this.deps, { campaign, given }),
    ]);
    const names = new Map(users.map((user) => [user.id, user.displayName]));
    const viewer: Viewer = { id: input.actorId, seesSheets, hitPoints: campaign.rules.hitPointVisibility };
    return {
      heroes: heroes
        .map((hero) => heroView(hero, { viewer, playerName: names.get(hero.ownerId), statsOf }))
        .sort((a, b) => a.summary.name.localeCompare(b.summary.name, 'de')),
      seesSheets,
      bringable: own
        .filter((character) => character.campaignId !== campaign.id && character.edition === campaign.edition)
        .map(summaryOf),
    };
  }
}

interface Viewer {
  readonly id: UserId;
  readonly seesSheets: boolean;
  readonly hitPoints: HitPointVisibility;
}

/** Werte nur für die Spielleitung; genaue TP fremder Helden nur, wenn die Abenteuer-Regel es erlaubt */
function heroView(
  hero: Character,
  context: { readonly viewer: Viewer; readonly playerName: string | undefined; readonly statsOf: StatsOf },
): HeroView {
  const { viewer } = context;
  const own = hero.ownerId === viewer.id;
  const stats = context.statsOf(hero);
  return {
    summary: summaryOf(hero),
    playerName: context.playerName ?? null,
    profile: hero.profile,
    own,
    stats: viewer.seesSheets ? stats : null,
    health: stats === null ? null : healthOf(stats, own || viewer.seesSheets || viewer.hitPoints === 'exact'),
  };
}

function healthOf(stats: HeroStats, exact: boolean): HeroHealth {
  return exact
    ? { kind: 'exact', current: stats.hitPoints, maximum: stats.hitPointMaximum }
    : { kind: 'status', status: hitPointStatus(stats.hitPoints, stats.hitPointMaximum) };
}
