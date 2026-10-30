import { type Campaign, roleOf } from '../campaign/campaign';
import { hasCampaignPermission } from '../campaign/campaignRole';
import type { UserId } from '../shared/ids';
import type { Character } from './character';

/** Besitzer und Spielleitung sehen den ganzen Bogen, die übrige Gruppe nur das öffentliche Profil. */
export type CharacterAccess = 'owner' | 'gameMaster' | 'fellowPlayer';

/** `campaign` ist das Abenteuer, in dem der Charakter spielt; null = Zugriff hat nur der Besitzer. */
export function characterAccess(
  character: Character,
  campaign: Campaign | null,
  viewerId: UserId,
): CharacterAccess | null {
  if (character.ownerId === viewerId) {
    return 'owner';
  }
  const role = campaign !== null && character.campaignId === campaign.id ? roleOf(campaign, viewerId) : undefined;
  if (role === undefined) {
    return null;
  }
  return hasCampaignPermission(role, 'viewCharacterSheets') ? 'gameMaster' : 'fellowPlayer';
}

export type FullSheetAccess = Exclude<CharacterAccess, 'fellowPlayer'>;

export function seesFullSheet(access: CharacterAccess): access is FullSheetAccess {
  return access !== 'fellowPlayer';
}
