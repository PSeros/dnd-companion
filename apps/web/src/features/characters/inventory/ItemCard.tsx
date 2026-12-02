import type { InventoryEntryId } from '@dnd/domain';
import { BookOpen, CircleCheck, Diamond, FlaskConical, Minus, Pencil, Plus, Sparkles, Star } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { cn } from '@/lib/utils';
import { MAX_PIPS } from '../sheet/pipLimits';
import { EditableOnly } from '../sheet/SheetAccess';
import { UsePips } from '../sheet/UsePips';
import type { CastTarget } from '../spells/spellsPresenter';
import { InventoryButton } from './InventoryButton';
import { PILL_BUTTON, STEPPER_BUTTON } from './inventoryStyles';
import type { ItemCardModel } from './itemCardPresenter';
import { ChargeGainForm, ItemPowerRow, ItemToggleButton } from './ItemPowerControls';
import { MarkSeenOnView } from './MarkSeenOnView';
import { RemoveEntryButton } from './RemoveEntryButton';

/** Die große Karte rechts: Werte, voller Text und alles, was man am Eintrag ändern kann (nur lesend: der Zustand) */
export function ItemCard(props: {
  readonly characterId: string;
  readonly card: ItemCardModel;
  readonly editable: boolean;
  readonly targets: readonly CastTarget[];
  readonly concentratingOn: string | null;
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
      {card.charges !== null && <ChargesSection characterId={characterId} card={card} charges={card.charges} />}
      <PowersSection {...props} />
      {props.editable ? <CardControls characterId={characterId} card={card} /> : <CardState card={card} />}
    </article>
  );
}

/** Ladungen zum Abhaken samt Aufladeregel; große Vorräte werden gezählt. */
function ChargesSection(props: {
  readonly characterId: string;
  readonly card: ItemCardModel;
  readonly charges: NonNullable<ItemCardModel['charges']>;
}) {
  const t = useTranslations('characters.inventory');
  const { charges } = props;
  return (
    <section aria-label={t('chargesLabel')} className="space-y-2 border-t pt-3">
      <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>{t('chargesLabel')}</span>
        {charges.recharge !== null && <span className="text-xs">{charges.recharge}</span>}
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <UsePips
          characterId={props.characterId}
          target={{ kind: 'charges', entryId: props.card.entryId as InventoryEntryId }}
          label={props.card.name}
          remaining={charges.remaining}
          maximum={charges.maximum}
        />
        {charges.maximum <= MAX_PIPS && (
          <span className="ml-1 text-sm text-heading tabular-nums">
            {charges.remaining} / {charges.maximum}
          </span>
        )}
      </div>
      {charges.gainEntered && (
        <EditableOnly>
          <ChargeGainForm characterId={props.characterId} entryId={props.card.entryId} name={props.card.name} />
        </EditableOnly>
      )}
    </section>
  );
}

/** Eigenschaften zum Benutzen und Schalter; die Spielleitung sieht nur, was sie tun. */
function PowersSection(props: {
  readonly characterId: string;
  readonly card: ItemCardModel;
  readonly targets: readonly CastTarget[];
  readonly concentratingOn: string | null;
}) {
  const t = useTranslations('characters.inventory');
  const { card } = props;
  if (card.powers.length === 0 && card.toggles.length === 0) {
    return null;
  }
  return (
    <section aria-label={t('powers')} className="space-y-2.5 border-t pt-3 text-sm">
      {card.powers.map((power) => (
        <ItemPowerRow key={power.name} {...props} power={power} />
      ))}
      {card.toggles.map((toggle) => (
        <div key={toggle.index} className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-muted-foreground">{toggle.text}</span>
          <ItemToggleButton characterId={props.characterId} entryId={card.entryId} name={card.name} toggle={toggle} />
        </div>
      ))}
    </section>
  );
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
