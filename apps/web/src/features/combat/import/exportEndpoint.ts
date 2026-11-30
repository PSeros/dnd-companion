import 'server-only';
import { CampaignNotFoundError, type EncounterExport, EncounterNotFoundError } from '@dnd/application';
import { asCampaignId, asEncounterId, CampaignPermissionError, NotCampaignMemberError, slugify } from '@dnd/domain';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { currentUser } from '@/server/session';
import { encounterFileOf } from './encounterFile';

const HIDDEN = [CampaignNotFoundError, EncounterNotFoundError, CampaignPermissionError, NotCampaignMemberError];

/** Lädt einen Kampf als JSON-Datei herunter, die „Importieren“ wieder einliest. */
export async function exportEncounterFile(params: {
  readonly campaignId: string;
  readonly encounterId: string;
}): Promise<Response> {
  const user = await currentUser();
  if (user === null) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  const campaignId = z.uuid().safeParse(params.campaignId);
  const encounterId = z.uuid().safeParse(params.encounterId);
  if (!campaignId.success || !encounterId.success) {
    return notFound();
  }
  try {
    const exported = await serverContainer().useCases.exportEncounter.execute({
      actorId: user.id,
      campaignId: asCampaignId(campaignId.data),
      encounterId: asEncounterId(encounterId.data),
    });
    return fileResponse(exported);
  } catch (error) {
    if (HIDDEN.some((hidden) => error instanceof hidden)) {
      return notFound();
    }
    throw error;
  }
}

function fileResponse(exported: EncounterExport): Response {
  return new Response(JSON.stringify(encounterFileOf(exported), null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="${fileName(exported.name)}"`,
      'Cache-Control': 'private, no-store',
    },
  });
}

/** Nur ASCII, damit der Name in jedem Browser ankommt: „Überfall am Hohlweg“ → ueberfall-am-hohlweg.json */
function fileName(name: string): string {
  return `${slugify(name) || 'kampf'}.json`;
}

function notFound(): Response {
  return Response.json({ error: 'not found' }, { status: 404 });
}
