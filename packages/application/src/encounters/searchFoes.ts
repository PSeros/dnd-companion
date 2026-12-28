import { type CampaignId, filterMonsters, type Monster, type UserId } from '@dnd/domain';
import { type CompendiumDeps, visibleHomebrew, withHomebrewMonsters } from '../compendium/visibleCompendium';
import { loadCampaignForGameMaster } from './encounterAccess';

export type FoeOption = Pick<Monster, 'id' | 'name' | 'typeText' | 'armorClass' | 'hitPoints' | 'challengeRating'>;

const LIMIT = 30;

/** Gegner für den Kampf: das Bestiarium samt eigenem und geteiltem Homebrew in der Regelversion des Abenteuers */
export class SearchFoes {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly query: string;
  }): Promise<readonly FoeOption[]> {
    const { campaign, homebrew } = await this.deps.unitOfWork.read(async (repositories) => ({
      campaign: await loadCampaignForGameMaster(repositories.campaigns, input.campaignId, input.actorId),
      homebrew: await visibleHomebrew(repositories, { viewerId: input.actorId, campaignId: input.campaignId }),
    }));
    const monsters = withHomebrewMonsters(await this.deps.catalog.monsters(), homebrew.entries);
    return filterMonsters(monsters, { query: input.query, edition: campaign.edition })
      .slice(0, LIMIT)
      .map((monster) => ({
        id: monster.id,
        name: monster.name,
        typeText: monster.typeText,
        armorClass: monster.armorClass,
        hitPoints: monster.hitPoints,
        challengeRating: monster.challengeRating,
      }));
  }
}
