import { type Character, type CharacterId, hasCampaignPermission, requireRole, type UserId } from '@dnd/domain';
import { loadOwnCharacter } from '../characters/loadOwnCharacter';
import { referencedContent } from '../characters/homebrewFeatures';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import { type HealthViewer, healthOf, type HeroHealth, visibilityFor } from './heroHealth';
import { heroStatsOf, type StatsOf } from './heroStats';
import { loadCampaignForMember } from './loadCampaignForMember';

export interface ComradeCompanionView {
  readonly id: string;
  readonly name: string;
  readonly health: HeroHealth;
}

export interface ComradeView {
  readonly id: CharacterId;
  readonly name: string;
  readonly health: HeroHealth;
  /** Gerufene Wesen; ihre TP sind so sichtbar wie die des Helden */
  readonly companions: readonly ComradeCompanionView[];
}

/** Die anderen Helden im Abenteuer eines eigenen Charakters: mögliche Ziele seiner Zauber */
export class GetComrades {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
  }): Promise<readonly ComradeView[]> {
    const loaded = await this.deps.unitOfWork.read(async (repositories) => {
      const character = await loadOwnCharacter(repositories.characters, input);
      if (character.campaignId === null) {
        return null;
      }
      const campaign = await loadCampaignForMember(repositories.campaigns, character.campaignId, input.actorId);
      const heroes = await repositories.characters.findByCampaign(campaign.id);
      return { character, campaign, heroes, referenced: await referencedContent(repositories, heroes) };
    });
    if (loaded === null) {
      return [];
    }
    const { character, campaign, heroes, referenced } = loaded;
    const statsOf = await heroStatsOf(this.deps, { campaign, ...referenced });
    const viewer: HealthViewer = {
      id: input.actorId,
      seesSheets: hasCampaignPermission(requireRole(campaign, input.actorId), 'viewCharacterSheets'),
      rule: campaign.rules.hitPointVisibility,
    };
    return heroes
      .filter((hero) => hero.id !== character.id)
      .flatMap((hero) => comradeOf(hero, { statsOf, viewer }))
      .sort((a, b) => a.name.localeCompare(b.name, 'de'));
  }
}

/** Ein Held, dessen Bogen sich nicht berechnen lässt, steht nicht zur Wahl. */
function comradeOf(
  hero: Character,
  context: { readonly statsOf: StatsOf; readonly viewer: HealthViewer },
): readonly ComradeView[] {
  const stats = context.statsOf(hero);
  if (stats === null) {
    return [];
  }
  const visibility = visibilityFor(hero.ownerId, context.viewer);
  return [
    {
      id: hero.id,
      name: hero.name,
      health: healthOf(stats.hitPoints, { maximum: stats.hitPointMaximum, visibility }),
      companions: hero.companions.map(({ id, name, hitPoints }) => ({
        id,
        name,
        health: healthOf(hitPoints.current, { maximum: hitPoints.maximum, visibility }),
      })),
    },
  ];
}
