import {
  type Character,
  type Companion,
  hasCampaignPermission,
  hitPointStatus,
  type HitPointStatus,
  type HitPointVisibility,
  type Monster,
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
  /** Gerufene Wesen je Kreatur; ihre TP sind so sichtbar wie die des Helden */
  readonly companions: readonly HeroCompanion[];
}

export interface HeroCompanion {
  readonly key: string;
  readonly name: string;
  readonly count: number;
  readonly creature: Pick<Monster, 'type' | 'speeds'>;
  readonly health: HeroHealth;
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
  const exact = own || viewer.seesSheets || viewer.hitPoints === 'exact';
  return {
    summary: summaryOf(hero),
    playerName: context.playerName ?? null,
    profile: hero.profile,
    own,
    stats: viewer.seesSheets ? stats : null,
    health: stats === null ? null : healthOf(stats.hitPoints, { maximum: stats.hitPointMaximum, exact }),
    companions: heroCompanions(hero.companions, exact),
  };
}

function healthOf(current: number, scale: { readonly maximum: number; readonly exact: boolean }): HeroHealth {
  const { maximum, exact } = scale;
  return exact ? { kind: 'exact', current, maximum } : { kind: 'status', status: hitPointStatus(current, maximum) };
}

function heroCompanions(companions: readonly Companion[], exact: boolean): readonly HeroCompanion[] {
  const byCreature = new Map<string, readonly Companion[]>();
  for (const companion of companions) {
    byCreature.set(companion.creature.id, [...(byCreature.get(companion.creature.id) ?? []), companion]);
  }
  return [...byCreature].flatMap(([key, group]) => {
    const [first] = group;
    if (first === undefined) {
      return [];
    }
    const current = group.reduce((sum, { hitPoints }) => sum + hitPoints.current, 0);
    const maximum = group.reduce((sum, { hitPoints }) => sum + hitPoints.maximum, 0);
    const { name, type, speeds } = first.creature;
    return [
      { key, name, count: group.length, creature: { type, speeds }, health: healthOf(current, { maximum, exact }) },
    ];
  });
}
