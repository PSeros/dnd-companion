import 'server-only';
import type { CompendiumEntryView } from '@dnd/application';
import type { Edition, Spell } from '@dnd/domain';
import { cache } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { notFoundIfMissing, scopeFor } from './loadEntry';

/** Für Seite und Metadaten gemeinsam (einmal pro Request); unbekannte Zauber ergeben eine 404. */
export const loadSpell = cache(
  async (slug: string, edition: Edition | undefined, campaignId?: string): Promise<CompendiumEntryView<Spell>> => {
    const scope = await scopeFor(campaignId);
    return notFoundIfMissing(() => serverContainer().useCases.getSpell.execute({ scope, slug, edition }));
  },
);
