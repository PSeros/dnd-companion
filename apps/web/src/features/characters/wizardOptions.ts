import type { BuildOptions } from '@dnd/application';

/** Der Wizard braucht weder Klassentabellen noch Langtexte – das hält die Seite klein. */
export function forWizard(options: BuildOptions): BuildOptions {
  const { catalog } = options;
  return {
    ...options,
    catalog: {
      classes: catalog.classes.map((entry) => ({ ...entry, table: { columns: [], rows: [] }, startingEquipment: '' })),
      species: catalog.species.map((entry) => ({ ...entry, description: '' })),
      backgrounds: catalog.backgrounds.map((entry) => ({ ...entry, description: '', equipment: '' })),
      features: catalog.features.map((feature) => ({ ...feature, description: '' })),
    },
  };
}
