import type { WildShapeFormView } from '@dnd/application';
import type { Monster } from '@dnd/domain';
import { Heart, Shield } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { compendiumHref } from '../../compendium/compendiumLinks';
import { MonsterCard } from '../../compendium/components/MonsterCard';
import { MonsterTraitList, type TraitSection } from '../../compendium/components/MonsterTraitList';
import { MovementSpeeds } from '../../compendium/components/MovementSpeeds';
import { ChangeButton, type SheetRequest } from '../spells/ChangeButton';
import { type FormTileModel, missingFormName } from '../wildShape/wildShapePresenter';

/** Aktionen zuerst: Am Tisch fragt man meist, was das Wesen tun kann. */
export const CREATURE_SECTIONS: readonly TraitSection[] = ['actions', 'bonusActions', 'reactions', 'traits'];

/** „Favoriten 3“ und der Knopf zum Hinzufügen, direkt über der Liste */
export function CreatureListHeader(props: {
  readonly label: string;
  readonly count: string | number;
  readonly children: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <span className="text-sm text-muted-foreground">{props.label}</span>
      <span className="font-semibold text-heading tabular-nums">{props.count}</span>
      <span className="ml-auto">{props.children}</span>
    </div>
  );
}

/** Tiergestalten und Gefährten: links die Liste der Wesen, rechts das gewählte mit seinen Knöpfen */
export function CreatureGallery(props: {
  readonly forms: readonly WildShapeFormView[];
  readonly selectedId: string | null;
  readonly header: ReactNode;
  readonly label: string;
  readonly empty: string;
  readonly hrefOf: (id: string) => Route;
  readonly tileOf: (monster: Monster) => FormTileModel;
  readonly leadingOf?: (form: WildShapeFormView) => ReactNode;
  readonly panelOf?: (form: WildShapeFormView) => ReactNode;
  readonly actionsOf: (form: WildShapeFormView) => ReactNode;
}) {
  const { forms } = props;
  const selected = forms.find((form) => form.id === props.selectedId) ?? forms[0] ?? null;
  return (
    <div className="flex flex-wrap items-start gap-4">
      {/* Die Kopfzeile bleibt an derselben Stelle: Sonst schließt der erste Favorit den offenen Dialog. */}
      <div className="min-w-0 flex-[1_1_22rem] space-y-2.5">
        {props.header}
        {selected === null ? (
          <p className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">{props.empty}</p>
        ) : (
          <ul aria-label={props.label} className="grid gap-2.5">
            {forms.map((form) => (
              <li key={form.id}>
                <CreatureTileLink
                  href={props.hrefOf(form.id)}
                  selected={form.id === selected.id}
                  tile={form.monster === null ? null : props.tileOf(form.monster)}
                  fallbackName={missingFormName(form.id)}
                  leading={props.leadingOf?.(form)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
      {selected !== null && (
        <div className="min-w-0 flex-[1.25_1_24rem] space-y-3">
          {selected.monster !== null && (
            <MonsterCard
              monster={selected.monster}
              hideExperience
              heading={<h2 className="font-display text-2xl font-semibold text-heading">{selected.monster.name}</h2>}
            />
          )}
          {props.panelOf?.(selected)}
          {props.actionsOf(selected)}
          {selected.monster !== null && <CreatureTraits monster={selected.monster} />}
        </div>
      )}
    </div>
  );
}

function CreatureTraits({ monster }: { readonly monster: Monster }) {
  return CREATURE_SECTIONS.map((section) => <MonsterTraitList key={section} section={section} monster={monster} />);
}

function CreatureTileLink(props: {
  readonly href: Route;
  readonly selected: boolean;
  readonly tile: FormTileModel | null;
  readonly fallbackName: string;
  readonly leading?: ReactNode;
}) {
  const t = useTranslations('characters.wildShape');
  const { tile } = props;
  return (
    <Link
      href={props.href}
      scroll={false}
      aria-current={props.selected ? 'true' : undefined}
      className={cn(
        'flex h-full items-center gap-3 rounded-2xl border bg-card p-3.5 transition-colors hover:border-buff-border',
        props.selected && 'border-primary ring-1 ring-primary',
      )}
    >
      {props.leading}
      <span className="block min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className="min-w-0 font-display text-lg font-semibold break-words text-heading">
            {tile?.name ?? props.fallbackName}
          </span>
          {tile !== null && (
            <span className="shrink-0 rounded-full border border-buff-border bg-secondary px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-secondary-foreground">
              {tile.challenge}
            </span>
          )}
        </span>
        {tile === null ? (
          <span className="mt-1 block text-xs text-muted-foreground">{t('missing')}</span>
        ) : (
          <>
            <span className="block text-xs text-muted-foreground">{tile.typeText}</span>
            <span className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-sm">
              <span className="inline-flex items-center gap-1" title={t('armorClass')}>
                <Shield aria-hidden className="size-3.5 text-buff-foreground" />
                {tile.armorClass}
              </span>
              <span className="inline-flex items-center gap-1" title={t('hitPoints')}>
                <Heart aria-hidden className="size-3.5 text-destructive" />
                {tile.hitPoints}
              </span>
              <span className="flex flex-wrap gap-x-2 gap-y-1 text-muted-foreground">
                <MovementSpeeds speeds={tile.speeds} />
              </span>
            </span>
            {tile.cost > 1 && (
              <span className="mt-2 inline-block rounded-full border border-buff-border px-2 py-0.5 text-xs text-buff-foreground">
                {t('cost', { count: tile.cost })}
              </span>
            )}
          </>
        )}
      </span>
    </Link>
  );
}

/** Hauptknopf (Verwandeln, Rufen …), Entfernen aus der Liste und der Weg ins Bestiarium */
export function CreatureActions(props: {
  readonly characterId: string;
  readonly monster: Monster | null;
  readonly removeRequest: SheetRequest;
  readonly children?: ReactNode;
}) {
  const t = useTranslations('characters.wildShape');
  const { monster } = props;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {props.children}
      <ChangeButton
        characterId={props.characterId}
        request={props.removeRequest}
        className="min-h-11 rounded-xl border px-4 text-sm text-muted-foreground hover:bg-secondary"
      >
        {t('remove')}
      </ChangeButton>
      {monster !== null && (
        <Link
          href={compendiumHref({ kind: 'monster', slug: monster.slug, edition: monster.edition }) as Route}
          className="basis-full text-center text-sm text-muted-foreground hover:text-foreground"
        >
          {t('bestiary')}
        </Link>
      )}
    </div>
  );
}
