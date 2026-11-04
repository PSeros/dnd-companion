import type { InventoryEntryId } from '@dnd/domain';
import { BookOpen, CircleCheck, Diamond, FlaskConical, Minus, Pencil, Plus, Sparkles, Star } from 'lucide-react';
import type { Route } from 'next';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { cn } from '@/lib/utils';
import { InventoryButton } from './InventoryButton';
import { PILL_BUTTON, STEPPER_BUTTON } from './inventoryStyles';
import type { ItemCardModel } from './itemCardPresenter';
import { MarkSeenOnView } from './MarkSeenOnView';
import { RemoveEntryButton } from './RemoveEntryButton';

/** Die große Karte rechts: Werte, voller Text und alles, was man am Eintrag ändern kann (nur lesend: der Zustand) */
export function ItemCard(props: {
  readonly characterId: string;
  readonly card: ItemCardModel;
  readonly editable: boolean;
}) {
  const { card, characterId } = props;
  const entryId = card.entryId as InventoryEntryId;
  return (
    <article
      id="gegenstand"
      aria-label={card.name}
      className="scroll-mt-4 space-y-4 rounded-2xl border border-buff-border bg-card p-4 sm:p-5"
    >
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs tracking-wider text-muted-foreground uppercase">{card.kind}</p>
          <h2 className="font-display text-2xl font-semibold text-heading">{card.name}</h2>
          <CardBadges card={card} />
        </div>
        <CardMarks characterId={characterId} card={card} />
      </header>
      {card.stats.length > 0 && (
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] gap-2">
          {card.stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border bg-background px-3 py-2">
              <dt className="text-[11px] text-muted-foreground">{stat.label}</dt>
              <dd className="mt-0.5 font-semibold text-heading">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <CardEffects effects={card.effects} />
      {card.description !== '' && <Markdown className="text-sm">{card.description}</Markdown>}
      {props.editable && card.received && <MarkSeenOnView characterId={characterId} entryId={entryId} />}
      {card.charges !== null && <ChargePips characterId={characterId} entryId={entryId} charges={card.charges} />}
      {props.editable ? <CardControls characterId={characterId} card={card} /> : <CardState card={card} />}
    </article>
  );
}

function ChargePips(props: {
  readonly characterId: string;
  readonly entryId: InventoryEntryId;
  readonly charges: NonNullable<ItemCardModel['charges']>;
}) {
  const t = useTranslations('characters.inventory');
  const { remaining, maximum } = props.charges;
  return (
    <div className="flex flex-wrap items-center gap-1.5 border-t pt-3">
      <span className="mr-1 text-sm text-muted-foreground">{t('chargesLabel')}</span>
      {Array.from({ length: maximum }, (_, index) => {
        const full = index < remaining;
        return (
          <InventoryButton
            key={index}
            characterId={props.characterId}
            change={{ kind: 'useCharges', entryId: props.entryId, delta: chargeDelta(index, remaining) }}
            label={t(full ? 'useCharge' : 'regainCharge', { number: index + 1 })}
            className={cn(
              'size-5 rounded-full border',
              full ? 'border-primary bg-primary' : 'border-buff-border hover:border-primary',
            )}
          >
            {null}
          </InventoryButton>
        );
      })}
      <span className="ml-1 text-sm text-heading tabular-nums">
        {remaining} / {maximum}
      </span>
    </div>
  );
}

/** Ein voller Punkt verbraucht ihn und alle rechts davon, ein leerer gewinnt bis zu ihm zurück. */
function chargeDelta(index: number, remaining: number): number {
  return index < remaining ? remaining - index : remaining - index - 1;
}

/** Für die Spielleitung: angelegt, eingestimmt und wo der Gegenstand liegt */
function CardState({ card }: { readonly card: ItemCardModel }) {
  const t = useTranslations('characters.inventory');
  const states = [
    ...(card.equipped === true ? [t('equipped')] : []),
    ...(card.attunement?.attuned === true ? [t('attuned')] : []),
    ...card.places.filter((place) => place.current).map((place) => place.label),
  ];
  return (
    <div className="flex flex-wrap items-center gap-2 border-t pt-3 text-sm">
      {states.map((state) => (
        <span key={state} className="rounded-full border border-buff-border px-3 py-1 text-buff-foreground">
          {state}
        </span>
      ))}
      <span className="ml-auto text-xs text-muted-foreground">{card.source}</span>
    </div>
  );
}

function CardControls({ characterId, card }: { readonly characterId: string; readonly card: ItemCardModel }) {
  const t = useTranslations('characters.inventory');
  const entryId = card.entryId as InventoryEntryId;
  return (
    <div className="space-y-3 border-t pt-3">
      <div className="flex flex-wrap items-center gap-2">
        {card.equipped !== null && (
          <InventoryButton
            characterId={characterId}
            change={{ kind: 'setEquipped', entryId, equipped: !card.equipped }}
            pressed={card.equipped}
            className={PILL_BUTTON}
          >
            <CircleCheck aria-hidden className={cn('size-3.5', card.equipped && 'fill-primary text-card')} />
            {t(card.equipped ? 'equipped' : 'equip')}
          </InventoryButton>
        )}
        {card.attunement !== null && (
          <InventoryButton
            characterId={characterId}
            change={{ kind: 'setAttunement', entryId, attuned: !card.attunement.attuned }}
            pressed={card.attunement.attuned}
            disabled={card.attunement.blocked}
            title={card.attunement.blocked ? t('attuneBlocked') : undefined}
            className={PILL_BUTTON}
          >
            <Diamond aria-hidden className={cn('size-3.5', card.attunement.attuned && 'fill-primary text-primary')} />
            {t(card.attunement.attuned ? 'attuned' : 'attune')}
          </InventoryButton>
        )}
        {card.stackable && (
          <span className="ml-auto inline-flex items-center gap-1">
            <span className="mr-1 text-xs text-muted-foreground">{t('quantity')}</span>
            <InventoryButton
              characterId={characterId}
              change={{ kind: 'changeQuantity', entryId, delta: -1 }}
              label={t('less', { name: card.name })}
              disabled={card.quantity === 0}
              className={STEPPER_BUTTON}
            >
              <Minus aria-hidden className="size-3.5" />
            </InventoryButton>
            <span className="min-w-8 text-center font-semibold text-heading tabular-nums">{card.quantity}</span>
            <InventoryButton
              characterId={characterId}
              change={{ kind: 'changeQuantity', entryId, delta: 1 }}
              label={t('more', { name: card.name })}
              className={STEPPER_BUTTON}
            >
              <Plus aria-hidden className="size-3.5" />
            </InventoryButton>
          </span>
        )}
      </div>
      <div role="group" aria-label={t('place')} className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-xs text-muted-foreground">{t('place')}</span>
        {card.places.map((place) => (
          <InventoryButton
            key={place.containerId ?? 'body'}
            characterId={characterId}
            change={{ kind: 'move', entryId, containerId: place.containerId as InventoryEntryId | null }}
            pressed={place.current}
            disabled={place.current}
            className={cn(PILL_BUTTON, 'disabled:opacity-100')}
          >
            {place.label}
          </InventoryButton>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3 text-xs">
        <CardLinks card={card} />
        <span className="text-muted-foreground">{card.source}</span>
        <span className="ml-auto">
          <RemoveEntryButton characterId={characterId} entryId={entryId} />
        </span>
      </div>
    </div>
  );
}

function CardBadges({ card }: { readonly card: ItemCardModel }) {
  const t = useTranslations('characters.inventory');
  return (
    <p className="mt-1.5 flex flex-wrap gap-1.5 text-xs">
      {card.received && (
        <span className="rounded-md bg-primary px-2 py-0.5 font-semibold text-primary-foreground">
          {t('receivedFrom')}
        </span>
      )}
      {card.badges.map((badge) => (
        <span
          key={badge.label}
          className={cn(
            'rounded-md border px-2 py-0.5',
            badge.magic ? 'border-buff-border text-buff-foreground' : 'text-muted-foreground',
          )}
        >
          {badge.label}
        </span>
      ))}
    </p>
  );
}

/** „Resistenz gegen Gift“ – was der Gegenstand am Bogen ändert */
function CardEffects({ effects }: { readonly effects: readonly string[] }) {
  if (effects.length === 0) {
    return null;
  }
  return (
    <ul className="space-y-1 text-sm">
      {effects.map((effect) => (
        <li key={effect} className="flex items-center gap-2">
          <Sparkles aria-hidden className="size-4 shrink-0 text-buff-foreground" />
          {effect}
        </li>
      ))}
    </ul>
  );
}

function CardLinks({ card }: { readonly card: ItemCardModel }) {
  const t = useTranslations('characters.inventory');
  return (
    <>
      {card.compendiumHref !== null && (
        <Link
          href={card.compendiumHref as Route}
          className="inline-flex items-center gap-1 text-buff-foreground underline-offset-4 hover:underline"
        >
          <BookOpen aria-hidden className="size-3.5" />
          {t('openInCompendium')}
        </Link>
      )}
      {card.editHref !== null && (
        <Link
          href={card.editHref as Route}
          className="inline-flex items-center gap-1 text-buff-foreground underline-offset-4 hover:underline"
        >
          <Pencil aria-hidden className="size-3.5" />
          {t('editItem')}
        </Link>
      )}
    </>
  );
}

/** Oben rechts: Favorit und darunter, bei Selbstgemachtem, das Homebrew-Zeichen */
function CardMarks({ characterId, card }: { readonly characterId: string; readonly card: ItemCardModel }) {
  const t = useTranslations('characters.inventory');
  const entryId = card.entryId as InventoryEntryId;
  return (
    <div className="flex shrink-0 flex-col items-center gap-2">
      <InventoryButton
        characterId={characterId}
        change={{ kind: 'setFavorite', entryId, favorite: !card.favorite }}
        label={t(card.favorite ? 'favoriteRemove' : 'favoriteAdd', { name: card.name })}
        pressed={card.favorite}
        className={cn(
          'inline-flex size-10 shrink-0 items-center justify-center rounded-lg border',
          card.favorite ? 'border-buff-border bg-secondary' : '',
        )}
      >
        <Star aria-hidden className={cn('size-5', card.favorite ? 'fill-primary text-primary' : 'text-buff-border')} />
      </InventoryButton>
      {card.homebrew !== null && (
        <FlaskConical role="img" aria-label={card.homebrew} className="size-5 text-buff-foreground">
          <title>{card.homebrew}</title>
        </FlaskConical>
      )}
    </div>
  );
}
