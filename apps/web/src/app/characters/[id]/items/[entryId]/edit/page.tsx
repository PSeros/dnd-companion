import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { saveCustomItemAction } from '@/features/characters/inventory/actions';
import { inventoryHref } from '@/features/characters/inventory/inventoryHref';
import { loadCharacterView } from '@/features/characters/loadCharacterView';
import { loadNameOptions } from '@/features/homebrew/mechanics/loadMechanicsOptions';
import { ItemEditor } from '@/features/items/editor/ItemEditor';
import { loadItemTemplates } from '@/features/items/loadItemTemplates';

type Props = { readonly params: Promise<{ id: string; entryId: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations('itemEditor'))('editTitle') };
}

/** Nur eigene Gegenstände lassen sich bearbeiten; Gegenstände der Schatzkammer und der SL nicht. */
export default async function EditCharacterItemPage({ params }: Props) {
  const { id, entryId } = await params;
  const [view, t] = await Promise.all([loadCharacterView(id), getTranslations('characters.inventory')]);
  const entry = view.inventory.entries.find((candidate) => candidate.entry.id === entryId)?.entry;
  if (view.access !== 'owner' || entry?.item.source !== 'custom') {
    notFound();
  }
  const [templates, options] = await Promise.all([
    loadItemTemplates(view.character.edition),
    loadNameOptions(view.character.edition),
  ]);
  return (
    <ItemEditor
      eyebrow={`${t('label')} · ${view.character.name}`}
      initial={entry.item.custom}
      edition={view.character.edition}
      templates={templates}
      options={options}
      copies={false}
      cancelHref={inventoryHref(view.character.id, entry.id)}
      save={saveCustomItemAction.bind(null, view.character.id, entry.id)}
    />
  );
}
