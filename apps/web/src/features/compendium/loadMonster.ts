import 'server-only';
import type { CompendiumEntryView } from '@dnd/application';
import type { Edition, Monster } from '@dnd/domain';
import { cache } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { globalScope } from './compendiumScope';
import { notFoundIfMissing } from './loadEntry';

/** Für Seite und Metadaten gemeinsam (einmal pro Request); unbekannte Monster ergeben eine 404. */
export const loadMonster = cache(
  async (slug: string, edition: Edition | undefined): Promise<CompendiumEntryView<Monster>> =>
    notFoundIfMissing(async () =>
      serverContainer().useCases.getMonster.execute({ slug, edition, scope: await globalScope() }),
    ),
);
