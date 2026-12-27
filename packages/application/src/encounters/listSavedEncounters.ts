import type { CampaignId, Encounter, EncounterId, FoeCombatant, UserId } from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadCampaignForGameMaster } from './encounterAccess';

export interface SavedEncounterSummary {
  readonly id: EncounterId;
  readonly name: string;
  readonly foes: readonly { readonly name: string; readonly count: number }[];
}

export interface SavedEncounters {
  readonly encounters: readonly SavedEncounterSummary[];
  /** Solange ein Kampf läuft, lässt sich kein zweiter abrufen. */
  readonly liveExists: boolean;
}

export class ListSavedEncounters {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: { readonly actorId: UserId; readonly campaignId: CampaignId }): Promise<SavedEncounters> {
    return this.deps.unitOfWork.read(async ({ campaigns, encounters }) => {
      const campaign = await loadCampaignForGameMaster(campaigns, input.campaignId, input.actorId);
      const [saved, live] = await Promise.all([encounters.findSaved(campaign.id), encounters.findLive(campaign.id)]);
      return { encounters: saved.map(summaryOf), liveExists: live !== null };
    });
  }
}

function summaryOf(encounter: Encounter): SavedEncounterSummary {
  const groups = new Map<string, FoeCombatant[]>();
  for (const combatant of encounter.combatants) {
    if (combatant.kind === 'foe') {
      groups.set(combatant.groupId, [...(groups.get(combatant.groupId) ?? []), combatant]);
    }
  }
  return {
    id: encounter.id,
    name: encounter.name,
    foes: [...groups.values()].map((foes) => ({ name: foes[0]?.monster.name ?? '', count: foes.length })),
  };
}
