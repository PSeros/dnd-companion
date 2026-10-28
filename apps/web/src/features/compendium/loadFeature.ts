import 'server-only';
import type { CompendiumEntryView } from '@dnd/application';
import type { Edition, Feature } from '@dnd/domain';
import { cache } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { notFoundIfMissing, scopeFor } from './loadEntry';

/** Für Seite und Metadaten gemeinsam (einmal pro Request); unbekannte Fähigkeiten ergeben eine 404. */
export const loadFeature = cache(
  async (slug: string, edition: Edition | undefined, campaignId?: string): Promise<CompendiumEntryView<Feature>> => {
    const scope = await scopeFor(campaignId);
    return notFoundIfMissing(() => serverContainer().useCases.getFeature.execute({ scope, slug, edition }));
  },
);
