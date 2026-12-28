import 'server-only';
import type { ClassDescription, Edition } from '@dnd/domain';
import { serverContainer } from '@/server/compositionRoot';
import { globalScope } from '../../compendium/compendiumScope';
import type { MechanicsOptions } from './MechanicsEditor';

/** Vorschläge für den Baukasten: Zauber und Kreaturen der Regelversion, dazu die Klassenressourcen für „Kosten“ */
export async function loadMechanicsOptions(edition: Edition): Promise<MechanicsOptions> {
  const [names, classes] = await Promise.all([
    loadNameOptions(edition),
    serverContainer().useCases.listClasses.execute({ edition }),
  ]);
  return { ...names, pools: poolsOf(classes) };
}

/** Namen für Zauber und Beschwörungen, auch für die Eigenschaften von Gegenständen */
export async function loadNameOptions(edition: Edition): Promise<Omit<MechanicsOptions, 'pools'>> {
  const { useCases } = serverContainer();
  const input = { scope: await globalScope(), filter: { edition } };
  const [spells, monsters] = await Promise.all([
    useCases.searchSpells.execute(input),
    useCases.searchMonsters.execute(input),
  ]);
  return { spells: uniqueNames(spells), creatures: uniqueNames(monsters) };
}

function uniqueNames(entries: readonly { readonly name: string }[]): string[] {
  return [...new Set(entries.map((entry) => entry.name))].sort((a, b) => a.localeCompare(b, 'de'));
}

/** Eine Ressource steht mehrfach in der Klasse, wenn sie sich mit der Stufe ändert (Bardische Inspiration). */
function poolsOf(classes: readonly ClassDescription[]): MechanicsOptions['pools'] {
  const pools = new Map(
    classes.flatMap((description) =>
      description.resources.map((resource) => [resource.id, `${resource.name} (${description.name})`] as const),
    ),
  );
  return [...pools].map(([id, name]) => ({ id, name }));
}
