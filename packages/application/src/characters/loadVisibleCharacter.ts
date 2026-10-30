import {
  type Campaign,
  type Character,
  type CharacterAccess,
  characterAccess,
  type CharacterId,
  type UserId,
} from '@dnd/domain';
import { CharacterNotFoundError } from '../errors';
import type { CampaignRepository } from '../ports/campaignRepository';
import type { CharacterRepository } from '../ports/characterRepository';

export interface VisibleCharacter {
  readonly character: Character;
  /** Das Abenteuer, in dem der Charakter spielt */
  readonly campaign: Campaign | null;
  readonly access: CharacterAccess;
}

/** Wer den Charakter gar nicht sehen darf, erfährt nicht, dass es ihn gibt. */
export async function loadVisibleCharacter(
  repositories: { readonly characters: CharacterRepository; readonly campaigns: CampaignRepository },
  input: { readonly actorId: UserId; readonly characterId: CharacterId },
): Promise<VisibleCharacter> {
  const character = await repositories.characters.findById(input.characterId);
  const campaign = character?.campaignId == null ? null : await repositories.campaigns.findById(character.campaignId);
  const access = character === null ? null : characterAccess(character, campaign, input.actorId);
  if (character === null || access === null) {
    throw new CharacterNotFoundError(input.characterId);
  }
  return { character, campaign, access };
}
