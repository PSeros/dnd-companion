import {
  type Character,
  type Companion,
  hasCampaignPermission,
  type HitPointVisibility,
  type Monster,
  requireRole,
  type CampaignId,
  type UserId,
} from '@dnd/domain';
import { referencedContent } from '../characters/homebrewFeatures';
import { type CharacterSummary, summaryOf } from '../characters/listMyCharacters';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { UserDirectory } from '../ports/userDirectory';
import { type HealthViewer, healthOf, type HeroHealth, visibilityFor } from './heroHealth';
import { type HeroStats, heroStatsOf, type StatsOf } from './heroStats';
import { loadCampaignForMember } from './loadCampaignForMember';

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
  /** Die Spielleitung trägt verstrichene Zeit ein. */
  readonly tracksTime: boolean;
  /** Eigene Charaktere mit passender Regelversion, die noch nicht hier spielen */
  readonly bringable: readonly CharacterSummary[];
}

/** Die Charaktere eines Abenteuers – für Mitspieler ihr öffentliches Profil, für die Spielleitung mit Werten */
export class GetCampaignHeroes {
  constructor(private readonly deps: CompendiumDeps & { readonly users: UserDirectory }) {}

  async execute(input: { readonly actorId: UserId; readonly campaignId: CampaignId }): Promise<CampaignHeroes> {
    const { campaign, heroes, own, referenced } = await this.load(input);
    const role = requireRole(campaign, input.actorId);
    const seesSheets = hasCampaignPermission(role, 'viewCharacterSheets');
    const [users, statsOf] = await Promise.all([
      this.deps.users.findByIds(heroes.map((hero) => hero.ownerId)),
      heroStatsOf(this.deps, { campaign, ...referenced }),
    ]);
    const names = new Map(users.map((user) => [user.id, user.displayName]));
    const viewer: HealthViewer = { id: input.actorId, seesSheets, rule: campaign.rules.hitPointVisibility };
    return {
      heroes: heroes
        .map((hero) => heroView(hero, { viewer, playerName: names.get(hero.ownerId), statsOf }))
        .sort((a, b) => a.summary.name.localeCompare(b.summary.name, 'de')),
      seesSheets,
      tracksTime: hasCampaignPermission(role, 'trackTime'),
      bringable: own
        .filter((character) => character.campaignId !== campaign.id && character.edition === campaign.edition)
        .map(summaryOf),
    };
  }

  private load(input: { readonly actorId: UserId; readonly campaignId: CampaignId }) {
    return this.deps.unitOfWork.read(async (repositories) => {
      const campaign = await loadCampaignForMember(repositories.campaigns, input.campaignId, input.actorId);
      const [heroes, own] = await Promise.all([
        repositories.characters.findByCampaign(campaign.id),
        repositories.characters.findByOwner(input.actorId),
      ]);
      return { campaign, heroes, own, referenced: await referencedContent(repositories, heroes) };
    });
  }
}

/** Werte nur für die Spielleitung; genaue TP fremder Helden nur, wenn die Abenteuer-Regel es erlaubt */
function heroView(
  hero: Character,
  context: { readonly viewer: HealthViewer; readonly playerName: string | undefined; readonly statsOf: StatsOf },
): HeroView {
  const { viewer } = context;
  const stats = context.statsOf(hero);
  const visibility = visibilityFor(hero.ownerId, viewer);
  return {
    summary: summaryOf(hero),
    playerName: context.playerName ?? null,
    profile: hero.profile,
    own: hero.ownerId === viewer.id,
    stats: viewer.seesSheets ? stats : null,
    health: stats === null ? null : healthOf(stats.hitPoints, { maximum: stats.hitPointMaximum, visibility }),
    companions: heroCompanions(hero.companions, visibility),
  };
}

function heroCompanions(companions: readonly Companion[], visibility: HitPointVisibility): readonly HeroCompanion[] {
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
      {
        key,
        name,
        count: group.length,
        creature: { type, speeds },
        health: healthOf(current, { maximum, visibility }),
      },
    ];
  });
}
