'use client';

import type { Item, ItemCategory } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { itemTemplateAction } from '../actions';
import type { ItemTemplate } from '../itemTemplates';
import { TemplateSearch } from './TemplateSearch';

/** Sucht nur unter Gegenständen der gewählten Art; ein Klick übernimmt alle Werte samt Text. */
export function TemplatePicker(props: {
  readonly templates: readonly ItemTemplate[];
  readonly category: ItemCategory;
  readonly onPick: (template: Item) => void;
}) {
  const t = useTranslations('itemEditor');
  const pick = async ({ slug, edition }: ItemTemplate) => {
    const item = await itemTemplateAction({ slug, edition });
    if (item !== null) {
      props.onPick(item);
    }
  };
  return (
    <TemplateSearch
      templates={props.templates.filter(({ category }) => category === props.category)}
      label={t('template')}
      placeholder={t('templateSearch')}
      emptyText={t('templateNone')}
      onPick={pick}
    />
  );
}
