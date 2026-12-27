import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { EncounterBoard } from '@/features/combat/board/EncounterBoard';
import { LiveTopics } from '@/features/combat/live/LiveTopics';
import { loadLiveCursor } from '@/features/combat/live/loadLiveCursor';
import { requireGameMaster } from '@/features/combat/loadCombatPage';
import { EncounterSetup } from '@/features/combat/setup/EncounterSetup';
import { SavedEncounterList } from '@/features/combat/setup/SavedEncounterList';
import { serverContainer } from '@/server/compositionRoot';

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations('combat'))('title') };
}

/** Läuft ein Kampf, steht er hier; sonst die gespeicherten Kämpfe zum Abrufen. */
export default async function CombatPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const access = await requireGameMaster((await params).campaignId);
  await loadLiveCursor();
  const { useCases } = serverContainer();
  const view = await useCases.getEncounter.execute(access);
  if (view === null) {
    const saved = await useCases.listSavedEncounters.execute(access);
    return <SavedEncounterList campaignId={access.campaignId} saved={saved} />;
  }
  return (
    <>
      <LiveTopics interests={['table', 'combat', 'heroes']} />
      {view.status === 'running' ? (
        <EncounterBoard campaignId={access.campaignId} view={view} />
      ) : (
        <EncounterSetup campaignId={access.campaignId} view={view} />
      )}
    </>
  );
}
