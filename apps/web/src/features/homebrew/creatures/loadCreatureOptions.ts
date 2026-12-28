import 'server-only';
import type { Edition } from '@dnd/domain';
import { getTranslations } from 'next-intl/server';
import { serverContainer } from '@/server/compositionRoot';
import { globalScope } from '../../compendium/compendiumScope';
import { challengeText } from '../../compendium/presenters/monsterLabels';
import type { CreatureEditorOptions } from './CreatureEditor';

/** Vorlagen aus dem Bestiarium und die Namen, an die sich eine Kreatur binden lässt, jeweils samt Homebrew */
export async function loadCreatureOptions(edition: Edition): Promise<CreatureEditorOptions> {
  const { useCases } = serverContainer();
  const input = { scope: await globalScope(), filter: { edition } };
  const [t, monsters, spells, { features }] = await Promise.all([
    getTranslations(),
    useCases.searchMonsters.execute(input),
    useCases.searchSpells.execute(input),
    useCases.searchFeatures.execute(input),
  ]);
  return {
    templates: monsters.map(({ id, slug, name, typeText, challengeRating }) => ({
      id,
      slug,
      edition,
      name,
      detail: `${typeText} · ${challengeText(challengeRating, t)}`,
    })),
    names: { spell: uniqueNames(spells), feature: uniqueNames(features) },
  };
}

function uniqueNames(entries: readonly { readonly name: string }[]): string[] {
  return [...new Set(entries.map(({ name }) => name))].sort((a, b) => a.localeCompare(b, 'de'));
}
