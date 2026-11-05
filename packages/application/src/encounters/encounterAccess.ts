import {
  type Campaign,
  type CampaignId,
  CampaignPermissionError,
  type Character,
  type Encounter,
  type EncounterId,
  hasCampaignPermission,
  requireRole,
  type UserId,
  withoutMissingHeroes,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import type { CampaignRepository } from '../ports/campaignRepository';
import type { Repositories } from '../ports/unitOfWork';
import { ConcurrentModificationError, EncounterNotFoundError } from '../errors';

/** Kämpfe leitet nur die Spielleitung. */
export async function loadCampaignForGameMaster(
  campaigns: CampaignRepository,
  campaignId: CampaignId,
  actorId: UserId,
): Promise<Campaign> {
  const campaign = await loadCampaignForMember(campaigns, campaignId, actorId);
  if (!hasCampaignPermission(requireRole(campaign, actorId), 'manageEncounters')) {
    throw new CampaignPermissionError('Nur die Spielleitung leitet Kämpfe.');
  }
  return campaign;
}

export interface LoadedEncounter {
  readonly encounter: Encounter | null;
  readonly heroes: readonly Character[];
}

/** Der abgerufene Kampf mit den Charakteren des Abenteuers – wer das Abenteuer verlassen hat, fällt heraus. */
export async function loadLiveEncounter(
  repositories: Pick<Repositories, 'encounters' | 'characters'>,
  campaignId: CampaignId,
): Promise<LoadedEncounter> {
  const [encounter, heroes] = await Promise.all([
    repositories.encounters.findLive(campaignId),
    repositories.characters.findByCampaign(campaignId),
  ]);
  return withCurrentHeroes(encounter, heroes);
}

/** Ein bestimmter Kampf dieses Abenteuers, gespeichert oder abgerufen */
export async function loadEncounterById(
  repositories: Pick<Repositories, 'encounters' | 'characters'>,
  input: { readonly campaignId: CampaignId; readonly encounterId: EncounterId },
): Promise<LoadedEncounter & { readonly encounter: Encounter }> {
  const [encounter, heroes] = await Promise.all([
    repositories.encounters.findById(input.encounterId),
    repositories.characters.findByCampaign(input.campaignId),
  ]);
  if (encounter === null || encounter.campaignId !== input.campaignId) {
    throw new EncounterNotFoundError(input.encounterId);
  }
  return { encounter: withCurrentHeroes(encounter, heroes).encounter ?? encounter, heroes };
}

function withCurrentHeroes(encounter: Encounter | null, heroes: readonly Character[]): LoadedEncounter {
  return {
    encounter:
      encounter === null
        ? null
        : withoutMissingHeroes(
            encounter,
            heroes.map((hero) => hero.id),
          ),
    heroes,
  };
}

const ATTEMPTS = 3;

/** Alle Mitspieler tragen ihre Initiative gleichzeitig ein; wer zu spät kommt, wendet sein Kommando neu an. */
export async function retryOnConflict<T>(work: () => Promise<T>, attempts = ATTEMPTS): Promise<T> {
  try {
    return await work();
  } catch (error) {
    if (attempts > 1 && error instanceof ConcurrentModificationError) {
      return retryOnConflict(work, attempts - 1);
    }
    throw error;
  }
}
