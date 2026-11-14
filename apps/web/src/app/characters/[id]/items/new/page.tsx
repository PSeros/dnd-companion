import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { saveCustomItemAction } from '@/features/characters/inventory/actions';
import { inventoryTabHref } from '@/features/characters/inventory/inventoryHref';
import { loadCharacterView } from '@/features/characters/loadCharacterView';
import { loadNameOptions } from '@/features/homebrew/mechanics/loadMechanicsOptions';
import { ItemEditor } from '@/features/items/editor/ItemEditor';
import { loadItemTemplates } from '@/features/items/loadItemTemplates';

type Props = { readonly params: Promise<{ id: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations('itemEditor'))('newTitle') };
}

export default async function NewCharacterItemPage({ params }: Props) {
  const { id } = await params;
  const [view, t] = await Promise.all([loadCharacterView(id), getTranslations('characters.inventory')]);
  if (view.access !== 'owner') {
    notFound();
  }
  const [templates, options] = await Promise.all([
    loadItemTemplates(view.character.edition),
    loadNameOptions(view.character.edition),
  ]);
  return (
    <ItemEditor
      eyebrow={`${t('label')} · ${view.character.name}`}
      initial={null}
      edition={view.character.edition}
      templates={templates}
      options={options}
      copies={false}
      cancelHref={inventoryTabHref(view.character.id)}
      save={saveCustomItemAction.bind(null, view.character.id, null)}
    />
  );
}
