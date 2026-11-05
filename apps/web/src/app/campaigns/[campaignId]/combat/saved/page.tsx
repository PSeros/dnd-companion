import { requireGameMaster } from '@/features/combat/loadCombatPage';
import { SavedEncounterList } from '@/features/combat/setup/SavedEncounterList';
import { serverContainer } from '@/server/compositionRoot';

/** Auch während eines Kampfes erreichbar, um den nächsten vorzubereiten */
export default async function SavedEncountersPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const access = await requireGameMaster((await params).campaignId);
  const saved = await serverContainer().useCases.listSavedEncounters.execute(access);
  return <SavedEncounterList campaignId={access.campaignId} saved={saved} />;
}
