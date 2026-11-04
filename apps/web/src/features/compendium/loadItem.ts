import 'server-only';
import type { ItemView } from '@dnd/application';
import type { Edition } from '@dnd/domain';
import { cache } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { globalScope } from './compendiumScope';
import { notFoundIfMissing } from './loadEntry';

/** Für Seite und Metadaten gemeinsam (einmal pro Request); unbekannte Gegenstände ergeben eine 404. */
export const loadItem = cache(async (slug: string, edition: Edition | undefined): Promise<ItemView> =>
  notFoundIfMissing(async () =>
    serverContainer().useCases.getItem.execute({ slug, edition, scope: await globalScope() }),
  ),
);
