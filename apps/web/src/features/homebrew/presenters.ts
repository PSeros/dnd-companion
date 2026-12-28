import type { CampaignSummary } from '@dnd/application';
import { type Edition, type HomebrewEntry, type HomebrewKind, homebrewName, homebrewSlug } from '@dnd/domain';

export interface HomebrewListItem {
  readonly id: string;
  readonly name: string;
  readonly kind: HomebrewEntry['content']['kind'];
  readonly edition: Edition;
  readonly sharedWith: readonly string[];
  /** Ansicht im Kompendium */
  readonly compendiumHref: string;
}

/** Freigabe-Zeile: ein eigenes Abenteuer und ob der Eintrag dort geteilt ist oder werden kann */
export interface ShareOption {
  readonly campaignId: string;
  readonly name: string;
  readonly edition: Edition;
  readonly shared: boolean;
  readonly compatible: boolean;
}

const COMPENDIUM_SECTIONS: Readonly<Record<HomebrewKind, string>> = {
  spell: 'spells',
  feature: 'abilities',
  item: 'items',
  creature: 'monsters',
};

export function homebrewListItem(entry: HomebrewEntry, campaigns: readonly CampaignSummary[]): HomebrewListItem {
  const section = COMPENDIUM_SECTIONS[entry.content.kind];
  return {
    id: entry.id,
    name: homebrewName(entry),
    kind: entry.content.kind,
    edition: entry.edition,
    sharedWith: campaigns.filter((campaign) => entry.sharedWith.includes(campaign.id)).map((campaign) => campaign.name),
    compendiumHref: `/compendium/${section}/${homebrewSlug(entry)}`,
  };
}

export function shareOptions(entry: HomebrewEntry, campaigns: readonly CampaignSummary[]): ShareOption[] {
  return campaigns.map((campaign) => ({
    campaignId: campaign.id,
    name: campaign.name,
    edition: campaign.edition,
    shared: entry.sharedWith.includes(campaign.id),
    compatible: campaign.edition === entry.edition,
  }));
}
