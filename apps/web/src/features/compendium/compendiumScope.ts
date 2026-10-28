import 'server-only';
import type { CompendiumScope } from '@dnd/application';
import { asCampaignId } from '@dnd/domain';
import { requireUser } from '@/server/session';

/** Globales Kompendium: alle Regelversionen, eigenes und geteiltes Homebrew */
export async function globalScope(): Promise<CompendiumScope> {
  return { viewerId: (await requireUser()).id };
}

/** Im Abenteuer: dessen Regelversion und dessen Homebrew */
export async function campaignScope(campaignId: string): Promise<CompendiumScope> {
  return { viewerId: (await requireUser()).id, campaignId: asCampaignId(campaignId) };
}
