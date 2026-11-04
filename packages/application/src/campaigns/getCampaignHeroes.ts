import {
  type Campaign,
  type Character,
  type Item,
  hasCampaignPermission,
  requireRole,
  type CampaignId,
  type UserId,
} from '@dnd/domain';
import { buildCatalogFor } from '../characters/buildOptions';
import { activeFormOf } from '../characters/wildShapeView';
import { equippedSheet } from '../characters/equippedSheet';
import { referencedItems } from '../characters/referencedItems';
import { type CharacterSummary, summaryOf } from '../characters/listMyCharacters';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { UserDirectory } from '../ports/userDirectory';
import { loadCampaignForMember } from './loadCampaignForMember';

/** Was die Spielleitung auf einen Blick braucht */
export interface HeroStats {
  readonly hitPoints: number;
  readonly hitPointMaximum: number;
  readonly armorClass: number;
  readonly initiative: number;
  readonly passivePerception: number;
}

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
}

export interface CampaignHeroes {
  readonly heroes: readonly HeroView[];
  /** Die Spielleitung öffnet jeden Bogen, alle anderen nur ihren eigenen. */
  readonly seesSheets: boolean;
  /** Eigene Charaktere mit passender Regelversion, die noch nicht hier spielen */
  readonly bringable: readonly CharacterSummary[];
}

type StatsOf = (character: Character) => HeroStats | null;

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
      seesSheets ? this.statsFor(campaign, given) : (): null => null,
    ]);
    const names = new Map(users.map((user) => [user.id, user.displayName]));
    return {
      heroes: heroes
        .map((hero) => heroView(hero, { viewerId: input.actorId, playerName: names.get(hero.ownerId), statsOf }))
        .sort((a, b) => a.summary.name.localeCompare(b.summary.name, 'de')),
      seesSheets,
      bringable: own
        .filter((character) => character.campaignId !== campaign.id && character.edition === campaign.edition)
        .map(summaryOf),
    };
  }

  private async statsFor(campaign: Campaign, given: readonly Item[]): Promise<StatsOf> {
    const [catalog, catalogItems, monsters] = await Promise.all([
      buildCatalogFor(this.deps.catalog, campaign.edition),
      this.deps.catalog.items(),
      this.deps.catalog.monsters(),
    ]);
    const items = [...catalogItems, ...given];
    return (character) => {
      const { sheet } = equippedSheet(character, {
        catalog,
        items,
        encumbrance: campaign.rules.encumbrance,
        form: activeFormOf(character, monsters),
      });
      return sheet === null
        ? null
        : {
            hitPoints: character.state.hitPoints,
            hitPointMaximum: sheet.hitPoints.maximum,
            armorClass: sheet.armorClass,
            initiative: sheet.initiative.modifier,
            passivePerception: sheet.skills.perception.passive,
          };
    };
  }
}

function heroView(
  hero: Character,
  context: { readonly viewerId: UserId; readonly playerName: string | undefined; readonly statsOf: StatsOf },
): HeroView {
  return {
    summary: summaryOf(hero),
    playerName: context.playerName ?? null,
    profile: hero.profile,
    own: hero.ownerId === context.viewerId,
    stats: context.statsOf(hero),
  };
}
