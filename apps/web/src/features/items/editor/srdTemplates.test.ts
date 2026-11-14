import { SRD51_ITEMS, SRD521_ITEMS } from '@dnd/content';
import { validCustomItem } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { customItemSchema } from '../customItemSchema';
import { customItemOf, draftFromTemplate, EMPTY_DRAFT } from './itemDraft';

const t = (key: string) => key;

/** Was der Editor aus einer Vorlage macht, muss sich unverändert speichern lassen. */
function rejection(item: (typeof SRD51_ITEMS)[number]): string[] {
  const saved = customItemOf(draftFromTemplate(EMPTY_DRAFT, item), t);
  const parsed = customItemSchema.safeParse(saved);
  if (!parsed.success) {
    return [`${item.id}: ${parsed.error.issues.map(({ path }) => path.join('.')).join(', ')}`];
  }
  try {
    validCustomItem(parsed.data);
    return [];
  } catch (error) {
    return [`${item.id}: ${error instanceof Error ? error.message : String(error)}`];
  }
}

describe('Vorlagen aus der Schatzkammer', () => {
  it('Given alle SRD-Gegenstände als Vorlage, When sie gespeichert werden, Then lehnen Schema und Domain keinen ab', () => {
    const rejected = [...SRD51_ITEMS, ...SRD521_ITEMS].flatMap(rejection);

    expect(rejected).toEqual([]);
  });
});
