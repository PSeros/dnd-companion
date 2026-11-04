'use server';

import { CompendiumEntryNotFoundError } from '@dnd/application';
import { EDITIONS, type Edition, type Item } from '@dnd/domain';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

/** Die vollen Werte einer Vorlage samt Text – Listen kommen ohne Langtext. */
export async function itemTemplateAction(template: {
  readonly slug: string;
  readonly edition: string;
}): Promise<Item | null> {
  const user = await requireUser();
  const { slug } = template;
  const edition = template.edition as Edition;
  if (!EDITIONS.includes(edition)) {
    return null;
  }
  try {
    const view = await serverContainer().useCases.getItem.execute({ slug, edition, scope: { viewerId: user.id } });
    return view.entry.edition === edition ? view.entry : null;
  } catch (error) {
    if (error instanceof CompendiumEntryNotFoundError) {
      return null;
    }
    throw error;
  }
}
