import {
  type CampaignId,
  type Encounter,
  type EncounterId,
  type FoeCombatant,
  isUnadjusted,
  type Monster,
  type UserId,
} from '@dnd/domain';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import { loadCampaignForGameMaster, loadEncounterById } from './encounterAccess';

/** Unverändert aus dem Bestiarium genügt der Name; sonst kommt der ganze Wertekasten mit. */
export type ExportedFoe =
  { readonly kind: 'bestiary'; readonly name: string } | { readonly kind: 'custom'; readonly monster: Monster };

export interface ExportedFoeGroup {
  readonly foe: ExportedFoe;
  readonly count: number;
  readonly hidden: boolean;
  readonly individualInitiative: boolean;
}

export interface EncounterExport {
  readonly name: string;
  readonly groups: readonly ExportedFoeGroup[];
}

interface Bucket {
  readonly groupId: string;
  readonly first: FoeCombatant;
  readonly count: number;
}

/** Die Gegner eines Kampfes zum Wiedereinlesen; Helden kommen erst beim Abrufen dazu und fehlen deshalb. */
export class ExportEncounter {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly encounterId: EncounterId;
  }): Promise<EncounterExport> {
    const encounter = await this.deps.unitOfWork.read(async (repositories) => {
      const campaign = await loadCampaignForGameMaster(repositories.campaigns, input.campaignId, input.actorId);
      return (await loadEncounterById(repositories, { campaignId: campaign.id, encounterId: input.encounterId }))
        .encounter;
    });
    const catalog = await this.deps.catalog.monsters();
    return { name: encounter.name, groups: bucketsOf(encounter).map((bucket) => groupOf(bucket, catalog)) };
  }
}

/** Wurde in einer Gruppe nur ein Gegner angepasst, wird er ein eigener Eintrag. */
function bucketsOf(encounter: Encounter): readonly Bucket[] {
  return encounter.combatants.reduce<readonly Bucket[]>((buckets, combatant) => {
    if (combatant.kind !== 'foe') {
      return buckets;
    }
    const index = buckets.findIndex((bucket) => belongsTo(combatant, bucket));
    const bucket = buckets[index];
    return bucket === undefined
      ? [...buckets, { groupId: combatant.groupId, first: combatant, count: 1 }]
      : buckets.with(index, { ...bucket, count: bucket.count + 1 });
  }, []);
}

function belongsTo(foe: FoeCombatant, bucket: Bucket): boolean {
  return (
    foe.groupId === bucket.groupId &&
    foe.hidden === bucket.first.hidden &&
    foe.individualInitiative === bucket.first.individualInitiative &&
    isUnadjusted(foe.monster, bucket.first.monster)
  );
}

function groupOf(bucket: Bucket, catalog: readonly Monster[]): ExportedFoeGroup {
  const { monster, hidden, individualInitiative } = bucket.first;
  const original = catalog.find((entry) => entry.id === monster.id);
  return {
    foe:
      original !== undefined && isUnadjusted(monster, original)
        ? { kind: 'bestiary', name: original.name }
        : { kind: 'custom', monster },
    count: bucket.count,
    hidden,
    individualInitiative,
  };
}
