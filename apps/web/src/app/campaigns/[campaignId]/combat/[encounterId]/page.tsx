import { EncounterNotFoundError } from '@dnd/application';
import { asEncounterId } from '@dnd/domain';
import { notFound } from 'next/navigation';
import { z } from 'zod';
import { requireGameMaster } from '@/features/combat/loadCombatPage';
import { EncounterSetup } from '@/features/combat/setup/EncounterSetup';
import { serverContainer } from '@/server/compositionRoot';

export default async function SavedEncounterPage({
  params,
}: {
  readonly params: Promise<{ campaignId: string; encounterId: string }>;
}) {
  const { campaignId, encounterId } = await params;
  const access = await requireGameMaster(campaignId);
  const id = z.uuid().safeParse(encounterId);
  if (!id.success) {
    notFound();
  }
  const view = await serverContainer()
    .useCases.getSavedEncounter.execute({ ...access, encounterId: asEncounterId(id.data) })
    .catch((error: unknown) => {
      if (error instanceof EncounterNotFoundError) {
        notFound();
      }
      throw error;
    });
  return <EncounterSetup campaignId={access.campaignId} view={view} />;
}
