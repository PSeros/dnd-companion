import type { Feature } from '@dnd/domain';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** „Klassenmerkmal · Barbar“, „Talent · Herkunft“ – Art und Herkunft einer Fähigkeit in einer Zeile */
export function featureSubtitle(
  feature: Pick<Feature, 'kind' | 'origin' | 'featCategory' | 'prerequisite'>,
  t: Translate,
): string {
  const kind = t(`abilities.kinds.${feature.kind}`);
  const detail =
    feature.kind === 'feat' && feature.featCategory !== null
      ? t(`abilities.featCategories.${feature.featCategory}`)
      : feature.origin;
  return detail === '' ? kind : `${kind} · ${detail}`;
}
