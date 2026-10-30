import type { BuildOptions } from '@dnd/application';

/**
 * Der Wizard braucht keine Langtexte – das hält die Seite klein. Die Klassentabellen bleiben: Aus ihren Spalten
 * stammen Anzahlen wie die der Anrufungen, und Browser und Server müssen beim Prüfen dasselbe zählen.
 */
export function forWizard(options: BuildOptions): BuildOptions {
  const { catalog } = options;
  return {
    ...options,
    catalog: {
      classes: catalog.classes.map((entry) => ({ ...entry, startingEquipment: '' })),
      species: catalog.species.map((entry) => ({ ...entry, description: '' })),
      backgrounds: catalog.backgrounds.map((entry) => ({ ...entry, description: '', equipment: '' })),
      features: catalog.features.map((feature) => ({ ...feature, description: '' })),
    },
  };
}
