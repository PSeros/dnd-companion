'use client';

import {
  type Active,
  type CollisionDetection,
  DndContext,
  type DragEndEvent,
  DragOverlay,
  MouseSensor,
  pointerWithin,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { InventoryEntryId } from '@dnd/domain';
import { CircleCheck, Diamond, FlaskConical, Minus, Plus, Star } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { useCallback, useId, useOptimistic, useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import { changeInventoryAction } from './actions';
import { InventoryButton } from './InventoryButton';
import { inventoryHref } from './inventoryHref';
import { BODY_GROUP, type Tile, type TileGroup } from './inventoryPresenter';
import { useSheetEditable } from '../sheet/SheetAccess';
import { STEPPER_BUTTON } from './inventoryStyles';
import { ItemIconView } from './ItemIconView';
import { type TileMove, withMovedTile } from './tileMoves';

const TILE_BUTTON = 'inline-flex size-8 items-center justify-center rounded-md hover:bg-secondary';

/** Am Handy erst nach kurzem Halten, damit Wischen weiter scrollt */
const MOUSE_ACTIVATION = { activationConstraint: { distance: 6 } };
const TOUCH_ACTIVATION = { activationConstraint: { delay: 250, tolerance: 8 } };

/** Beim Ziehen: erlaubte Ziele gestrichelt, das Ziel unter dem Zeiger golden */
type DropState = 'idle' | 'allowed' | 'over';

interface DropTarget {
  readonly containerId: string | null;
}

/**
 * Kacheln je Behälter; ein Klick öffnet die Karte, Angelegt, Stern und Anzahl lassen sich direkt ändern. Kacheln lassen
 * sich auf eine Gruppe oder eine Behälter-Kachel ziehen.
 */
export function ItemTiles(props: { readonly characterId: string; readonly groups: readonly TileGroup[] }) {
  const [groups, showMove] = useOptimistic(props.groups, withMovedTile);
  const [dragged, setDragged] = useState<Tile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const dndId = useId();
  const sensors = useSensors(useSensor(MouseSensor, MOUSE_ACTIVATION), useSensor(TouchSensor, TOUCH_ACTIVATION));
  const drop = (event: DragEndEvent) => {
    setDragged(null);
    const move = moveOf(event);
    if (move === null) {
      return;
    }
    startTransition(async () => {
      showMove(move);
      const state = await changeInventoryAction(props.characterId, {
        kind: 'move',
        entryId: move.entryId as InventoryEntryId,
        containerId: move.containerId as InventoryEntryId | null,
      });
      setError(state.status === 'error' ? state.message : null);
    });
  };
  return (
    <DndContext
      id={dndId}
      sensors={sensors}
      collisionDetection={innermostTarget}
      onDragStart={({ active }) => setDragged(tileOf(active))}
      onDragEnd={drop}
      onDragCancel={() => setDragged(null)}
    >
      <div className="flex flex-col gap-3">
        {error !== null && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        {groups.map((group) => (
          <GroupView key={group.id} characterId={props.characterId} group={group} />
        ))}
      </div>
      <DragOverlay dropAnimation={null}>{dragged !== null && <TileGhost tile={dragged} />}</DragOverlay>
    </DndContext>
  );
}

function GroupView({ characterId, group }: { readonly characterId: string; readonly group: TileGroup }) {
  const t = useTranslations('characters.inventory');
  const containerId = group.id === BODY_GROUP ? null : group.id;
  const target: DropTarget = { containerId };
  const { setNodeRef, isOver, active } = useDroppable({ id: `group:${group.id}`, data: target });
  const state = dropState(active, { containerId, isOver });
  return (
    <section
      ref={setNodeRef}
      aria-label={group.name}
      className={cn(
        '-mx-2 rounded-2xl border px-2 py-2 transition-colors',
        state === 'idle' && 'border-transparent',
        state === 'allowed' && 'border-dashed border-primary/40',
        state === 'over' && 'border-primary bg-secondary/40',
      )}
    >
      <h3 className="mb-2 flex items-baseline gap-2 font-display text-base font-semibold text-heading">
        {group.name}
        {group.meta !== '' && <span className="font-sans text-xs font-normal text-muted-foreground">{group.meta}</span>}
      </h3>
      {group.tiles.length === 0 ? (
        <p className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">{t('emptyPlace')}</p>
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-2">
          {group.tiles.map((tile) => (
            <TileView key={tile.entryId} characterId={characterId} tile={tile} />
          ))}
        </ul>
      )}
    </section>
  );
}

function TileView({ characterId, tile }: { readonly characterId: string; readonly tile: Tile }) {
  const t = useTranslations('characters.inventory');
  const editable = useSheetEditable();
  const draggable = useDraggable({ id: `entry:${tile.entryId}`, data: { tile }, disabled: !editable });
  const target: DropTarget = { containerId: tile.entryId };
  const droppable = useDroppable({ id: `tile:${tile.entryId}`, data: target, disabled: !tile.container });
  const { setNodeRef: setDragRef } = draggable;
  const { setNodeRef: setDropRef } = droppable;
  const ref = useCallback(
    (node: HTMLElement | null) => {
      setDragRef(node);
      setDropRef(node);
    },
    [setDragRef, setDropRef],
  );
  const state = tile.container
    ? dropState(droppable.active, { containerId: tile.entryId, isOver: droppable.isOver })
    : 'idle';
  return (
    <li ref={ref} {...draggable.listeners} className={tileClasses(tile, { dragging: draggable.isDragging, state })}>
      <Link
        href={inventoryHref(characterId, tile.entryId) as Route}
        aria-label={t('select', { name: tile.name })}
        aria-current={tile.selected ? 'true' : undefined}
        draggable={false}
        className="absolute inset-0 rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      />
      <span className="pointer-events-none relative flex items-center gap-1.5">
        <ItemIconView icon={tile.icon} magic={tile.magic} />
        {tile.attuned && <Diamond aria-label={t('attuned')} className="size-3 fill-primary text-primary" />}
        {tile.received && (
          <span className="rounded-full bg-primary px-1.5 text-[10px] leading-4 font-semibold text-primary-foreground">
            {t('received')}
          </span>
        )}
      </span>
      <span className="pointer-events-none relative text-sm leading-snug font-medium text-heading">{tile.name}</span>
      <span className="pointer-events-none relative mt-auto flex min-h-7 items-center justify-between gap-1.5">
        <span className="text-[11px] leading-tight text-muted-foreground">{tile.meta}</span>
        {tile.stackable && editable && <QuantityStepper characterId={characterId} tile={tile} />}
        {tile.stackable && !editable && <span className="text-sm text-heading tabular-nums">{tile.quantity}</span>}
      </span>
      <TileToggles characterId={characterId} tile={tile} />
    </li>
  );
}

function tileClasses(tile: Tile, drag: { readonly dragging: boolean; readonly state: DropState }): string {
  return cn(
    'relative flex min-h-30 touch-manipulation flex-col gap-1.5 rounded-xl border p-2.5 select-none',
    '[-webkit-touch-callout:none]',
    tile.selected ? 'border-primary bg-secondary' : 'bg-card hover:border-primary/40',
    tile.received && !tile.selected && 'border-primary/70',
    drag.dragging && 'opacity-40',
    drag.state === 'allowed' && 'border-dashed border-primary/60',
    drag.state === 'over' && 'border-primary bg-secondary ring-2 ring-primary/50',
  );
}

function QuantityStepper({ characterId, tile }: { readonly characterId: string; readonly tile: Tile }) {
  const t = useTranslations('characters.inventory');
  const entryId = tile.entryId as InventoryEntryId;
  return (
    <span className="pointer-events-auto inline-flex items-center gap-0.5">
      <InventoryButton
        characterId={characterId}
        change={{ kind: 'changeQuantity', entryId, delta: -1 }}
        label={t('less', { name: tile.name })}
        disabled={tile.quantity === 0}
        className={STEPPER_BUTTON}
      >
        <Minus aria-hidden className="size-3.5" />
      </InventoryButton>
      <span className="min-w-6 text-center text-sm text-heading tabular-nums">{tile.quantity}</span>
      <InventoryButton
        characterId={characterId}
        change={{ kind: 'changeQuantity', entryId, delta: 1 }}
        label={t('more', { name: tile.name })}
        className={STEPPER_BUTTON}
      >
        <Plus aria-hidden className="size-3.5" />
      </InventoryButton>
    </span>
  );
}

/** Oben rechts: angelegt (nur am Körper) und Favorit */
function TileToggles({ characterId, tile }: { readonly characterId: string; readonly tile: Tile }) {
  const t = useTranslations('characters.inventory');
  const entryId = tile.entryId as InventoryEntryId;
  return (
    <span className="absolute top-1.5 right-1.5 flex items-center">
      {tile.homebrew !== null && (
        <span className="pointer-events-none inline-flex size-8 items-center justify-center">
          <FlaskConical role="img" aria-label={tile.homebrew} className="size-4 text-buff-foreground">
            <title>{tile.homebrew}</title>
          </FlaskConical>
        </span>
      )}
      {tile.equipped !== null && (
        <InventoryButton
          characterId={characterId}
          change={{ kind: 'setEquipped', entryId, equipped: !tile.equipped }}
          label={t(tile.equipped ? 'unequipItem' : 'equipItem', { name: tile.name })}
          pressed={tile.equipped}
          title={t(tile.equipped ? 'equipped' : 'equip')}
          className={TILE_BUTTON}
        >
          <CircleCheck
            aria-hidden
            className={cn('size-4', tile.equipped ? 'fill-primary text-card' : 'text-buff-border')}
          />
        </InventoryButton>
      )}
      <InventoryButton
        characterId={characterId}
        change={{ kind: 'setFavorite', entryId, favorite: !tile.favorite }}
        label={t(tile.favorite ? 'favoriteRemove' : 'favoriteAdd', { name: tile.name })}
        pressed={tile.favorite}
        className={TILE_BUTTON}
      >
        <Star aria-hidden className={cn('size-4', tile.favorite ? 'fill-primary text-primary' : 'text-buff-border')} />
      </InventoryButton>
    </span>
  );
}

/** Was unter dem Finger mitwandert */
function TileGhost({ tile }: { readonly tile: Tile }) {
  return (
    <div className="flex w-44 cursor-grabbing items-center gap-2 rounded-xl border border-primary bg-card p-2.5 shadow-lg">
      <ItemIconView icon={tile.icon} magic={tile.magic} />
      <span className="text-sm leading-snug font-medium text-heading">{tile.name}</span>
    </div>
  );
}

/** Eine Behälter-Kachel liegt in ihrer Gruppe – die Kachel gewinnt. */
const innermostTarget: CollisionDetection = (args) => {
  const collisions = pointerWithin(args);
  const tiles = collisions.filter(({ id }) => String(id).startsWith('tile:'));
  return tiles.length > 0 ? tiles : collisions;
};

function tileOf(active: Active | null): Tile | null {
  return (active?.data.current?.tile as Tile | undefined) ?? null;
}

function dropState(
  active: Active | null,
  target: { readonly containerId: string | null; readonly isOver: boolean },
): DropState {
  const tile = tileOf(active);
  if (tile === null || !tile.targets.includes(target.containerId)) {
    return 'idle';
  }
  return target.isOver ? 'over' : 'allowed';
}

function moveOf({ active, over }: DragEndEvent): TileMove | null {
  const tile = tileOf(active);
  const target = over?.data.current as DropTarget | undefined;
  if (tile === null || target === undefined || !tile.targets.includes(target.containerId)) {
    return null;
  }
  return { entryId: tile.entryId, containerId: target.containerId };
}
