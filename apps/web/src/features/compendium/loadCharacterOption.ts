import 'server-only';
import type { BackgroundView, ClassView, SpeciesView } from '@dnd/application';
import type { Edition } from '@dnd/domain';
import { cache } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { globalScope } from './compendiumScope';
import { notFoundIfMissing } from './loadEntry';

/** Für Seite und Metadaten gemeinsam (einmal pro Request); unbekannte Kennungen ergeben eine 404. */
export const loadClass = cache(async (slug: string, edition: Edition | undefined): Promise<ClassView> => {
  const scope = await globalScope();
  return notFoundIfMissing(() => serverContainer().useCases.getClass.execute({ scope, slug, edition }));
});

export const loadSpecies = cache(async (slug: string, edition: Edition | undefined): Promise<SpeciesView> => {
  const scope = await globalScope();
  return notFoundIfMissing(() => serverContainer().useCases.getSpecies.execute({ scope, slug, edition }));
});

export const loadBackground = cache(async (slug: string, edition: Edition | undefined): Promise<BackgroundView> => {
  const scope = await globalScope();
  return notFoundIfMissing(() => serverContainer().useCases.getBackground.execute({ scope, slug, edition }));
});
