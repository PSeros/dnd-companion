import 'server-only';
import type { Edition } from '@dnd/domain';
import { getTranslations } from 'next-intl/server';
import { serverContainer } from '@/server/compositionRoot';
import { globalScope } from '../compendium/compendiumScope';
import { type ItemTemplate, itemTemplatesOf } from './itemTemplates';

/** Die Schatzkammer der Regelversion samt eigenem und geteiltem Homebrew als Vorlagen für den Editor */
export async function loadItemTemplates(edition: Edition): Promise<ItemTemplate[]> {
  const [items, t] = await Promise.all([
    serverContainer().useCases.searchItems.execute({ filter: { edition }, scope: await globalScope() }),
    getTranslations(),
  ]);
  return itemTemplatesOf(items, t);
}
