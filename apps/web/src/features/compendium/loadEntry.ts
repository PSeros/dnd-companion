import 'server-only';
import { CompendiumEntryNotFoundError, type CompendiumScope } from '@dnd/application';
import { notFound } from 'next/navigation';
import { campaignScope, globalScope } from './compendiumScope';

export function scopeFor(campaignId: string | undefined): Promise<CompendiumScope> {
  return campaignId === undefined ? globalScope() : campaignScope(campaignId);
}

export async function notFoundIfMissing<T>(load: () => Promise<T>): Promise<T> {
  try {
    return await load();
  } catch (error) {
    if (error instanceof CompendiumEntryNotFoundError) {
      notFound();
    }
    throw error;
  }
}
