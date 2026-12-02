import type { CharacterView, ComradeView } from '@dnd/application';
import { PackagePlus } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { EditableOnly } from '../sheet/SheetAccess';
import { AddItemDialog } from './AddItemDialog';
import { InventoryToolbar } from './InventoryToolbar';
import { inventoryModel } from './inventoryPresenter';
import { ItemCard } from './ItemCard';
import { itemCardModel } from './itemCardPresenter';
import { castTargetsOf, itemUseContextOf } from './itemUseContext';
import type { BaseOption, ItemOption, ScrollSpellOption } from './itemOptions';
import { ItemTiles } from './ItemTiles';

export interface InventoryTabInput {
  /** Die geöffnete Karte („?gegenstand=“); ohne Angabe der erste Eintrag */
  readonly selectedId: string | null;
  readonly options: readonly ItemOption[];
  readonly bases: readonly BaseOption[];
  /** Zauber der Regelversion für Zauberschriftrollen; nur für den Besitzer geladen */
  readonly scrollSpells: readonly ScrollSpellOption[];
  /** Die anderen Helden des Abenteuers als Ziele; nur für den Besitzer geladen */
  readonly comrades: readonly ComradeView[];
}

/** Kacheln je Behälter links, die große Gegenstandskarte rechts; darüber Münzen, Traglast und Einstimmung */
export function InventoryTab(props: { readonly view: CharacterView; readonly input: InventoryTabInput }) {
  const t = useTranslations();
  const { view, input } = props;
  const characterId = view.character.id;
  const model = inventoryModel(view.inventory, { selectedId: input.selectedId, t });
  const use = itemUseContextOf(view, t);
  const card =
    model.selected === null
      ? null
      : itemCardModel(model.selected, { model, inventory: view.inventory, characterId, use, t });
  return (
    <div className="space-y-4">
      <InventoryToolbar characterId={characterId} toolbar={model.toolbar} />
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 flex-[1_1_30rem] space-y-4">
          <EditableOnly>
            <div className="flex flex-wrap justify-end gap-2">
              <Button asChild variant="outline">
                <Link href={`/characters/${characterId}/items/new` as Route}>
                  <PackagePlus aria-hidden />
                  {t('characters.inventory.newItem')}
                </Link>
              </Button>
              <AddItemDialog
                characterId={characterId}
                options={input.options}
                bases={input.bases}
                scrollSpells={input.scrollSpells}
                places={model.places}
              />
            </div>
          </EditableOnly>
          {card === null ? (
            <p className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
              {t('characters.inventory.empty')}
            </p>
          ) : (
            <ItemTiles characterId={characterId} groups={model.groups} />
          )}
        </div>
        {card !== null && (
          <div className="min-w-0 flex-[1_1_22rem]">
            <ItemCard
              characterId={characterId}
              card={card}
              editable={view.access === 'owner'}
              targets={castTargetsOf(view, input.comrades, t)}
              concentratingOn={view.character.state.concentratingOn}
            />
          </div>
        )}
      </div>
    </div>
  );
}
