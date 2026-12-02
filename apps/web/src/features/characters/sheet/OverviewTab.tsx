import type { CharacterView, ComradeView } from '@dnd/application';
import { ABILITIES, type DerivedSheet, SKILL_ABILITIES, SKILLS } from '@dnd/domain';
import { CircleDot, Star } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { type FavoriteRow, favoriteRows } from '../inventory/favorites';
import { ItemPowerButton, ItemPowerMenu, ItemToggleButton, type PowerTargets } from '../inventory/ItemPowerControls';
import { castTargetsOf, itemUseContextOf } from '../inventory/itemUseContext';
import { inventoryHref } from '../inventory/inventoryHref';
import { signed } from '../wizard/wizardLabels';
import { Pips } from './Pips';
import { effectRows, resourceRows, slotRows } from './sheetPresenter';
import { type RollHint, rollHints } from './traitsPresenter';
import { UsePips } from './UsePips';

/** Bento-Grid: Attribute oben über die ganze Breite, Fertigkeiten als hohe Spalte, daneben je zwei Kacheln. */
export function OverviewTab(props: { readonly view: CharacterView; readonly comrades: readonly ComradeView[] }) {
  const { view } = props;
  const { sheet } = view;
  if (sheet === null) {
    return null;
  }
  return (
    <div className="grid gap-4 lg:grid-cols-6">
      <Abilities sheet={sheet} />
      <Skills sheet={sheet} />
      <SpellSlots view={view} sheet={sheet} />
      <Resources view={view} sheet={sheet} />
      <Effects view={view} />
      <Favorites view={view} comrades={props.comrades} />
    </div>
  );
}

function Tile(props: { readonly title: ReactNode; readonly className?: string; readonly children: ReactNode }) {
  return (
    <section className={cn('space-y-3 rounded-2xl border bg-card p-4', props.className)}>
      <h2 className="flex items-center gap-2 text-lg font-semibold">{props.title}</h2>
      {props.children}
    </section>
  );
}

function Abilities({ sheet }: { readonly sheet: DerivedSheet }) {
  const t = useTranslations('characters');
  const tAll = useTranslations();
  const hints = rollHints(
    ABILITIES.map((ability) => ({ label: t(`abilityShort.${ability}`), value: sheet.savingThrows[ability] })),
    { all: t('sheet.savingThrows'), t: tAll },
  );
  return (
    <Tile title={t('sheet.abilities')} className="lg:col-span-6">
      <dl className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
        {ABILITIES.map((ability) => {
          const save = sheet.savingThrows[ability];
          return (
            <div key={ability} className="rounded-xl border bg-background px-1 py-2.5 text-center">
              <dt className="text-[11px] tracking-wider text-muted-foreground">{t(`abilityShort.${ability}`)}</dt>
              <dd className="text-3xl leading-tight font-semibold text-heading">
                {signed(sheet.abilities[ability].modifier)}
              </dd>
              <dd className="text-xs text-muted-foreground">{sheet.abilities[ability].score}</dd>
              <dd
                className={cn(
                  'mt-1.5 inline-block rounded-md px-1.5 py-0.5 text-[11px]',
                  save.proficiency === 'none' ? 'text-muted-foreground' : 'bg-secondary text-secondary-foreground',
                )}
              >
                {t('sheet.save', { value: signed(save.modifier) })}
              </dd>
            </div>
          );
        })}
      </dl>
      <Hints hints={hints} />
    </Tile>
  );
}

/** Was nur unter Bedingungen gilt und darum nicht in den Zahlen steckt */
function Hints({ hints }: { readonly hints: readonly RollHint[] }) {
  return hints.length === 0 ? null : (
    <ul className="space-y-0.5 text-xs text-muted-foreground">
      {hints.map((hint) => (
        <li key={`${hint.label}:${hint.text}`}>
          <span className="text-buff-foreground">{hint.label}:</span> {hint.text}
        </li>
      ))}
    </ul>
  );
}

function Skills({ sheet }: { readonly sheet: DerivedSheet }) {
  const t = useTranslations();
  const skills = [...SKILLS].sort((a, b) => t(`skills.${a}`).localeCompare(t(`skills.${b}`), 'de'));
  const hints = rollHints(
    skills.map((skill) => ({ label: t(`skills.${skill}`), value: sheet.skills[skill] })),
    { all: t('characters.sheet.skills'), t },
  );
  return (
    <Tile title={t('characters.sheet.skills')} className="lg:col-span-2 lg:row-span-2">
      <ul className="space-y-1.5 text-sm">
        {skills.map((skill) => {
          const value = sheet.skills[skill];
          return (
            <li key={skill} className="flex items-center gap-2">
              <span
                aria-hidden
                className={cn('size-2.5 shrink-0 rounded-full border', PROFICIENCY_DOTS[value.proficiency])}
              />
              <span className="flex-1">
                {t(`skills.${skill}`)}{' '}
                <span className="text-[10px] text-muted-foreground">
                  {t(`characters.abilityShort.${SKILL_ABILITIES[skill]}`)}
                </span>
                {value.proficiency === 'half' && (
                  <span className="sr-only"> ({t('characters.sheet.halfProficient')})</span>
                )}
                {(value.proficiency === 'proficient' || value.proficiency === 'expertise') && (
                  <span className="sr-only"> ({t('characters.sheet.proficient')})</span>
                )}
              </span>
              <span className="text-heading tabular-nums">{signed(value.modifier)}</span>
            </li>
          );
        })}
      </ul>
      <Hints hints={hints} />
    </Tile>
  );
}

/** Halbe Übung als halb gefüllter Punkt */
const PROFICIENCY_DOTS = {
  none: 'border-buff-border',
  half: 'border-primary bg-linear-to-r from-primary from-50% to-transparent to-50%',
  proficient: 'border-primary bg-primary',
  expertise: 'border-primary bg-primary',
} as const;

function SpellSlots({ view, sheet }: { readonly view: CharacterView; readonly sheet: DerivedSheet }) {
  const t = useTranslations();
  const rows = slotRows(sheet, t);
  const concentration = view.character.state.concentratingOn;
  return (
    <Tile title={t('characters.sheet.spellSlots')} className="lg:col-span-2">
      {concentration !== null && (
        <p className="flex items-center gap-2.5 rounded-xl border border-buff-border bg-secondary px-3 py-2">
          <CircleDot aria-hidden className="size-4 text-buff-foreground" />
          <span>
            <span className="block text-xs text-buff-foreground">{t('characters.sheet.concentration')}</span>
            <span className="font-semibold text-heading">{concentration}</span>
          </span>
        </p>
      )}
      {rows.length === 0 && concentration === null ? (
        <p className="text-sm text-muted-foreground">{t('characters.sheet.noSpellSlots')}</p>
      ) : (
        <ul className="space-y-2 text-sm">
          {rows.map((row) => (
            <li key={row.id} className="flex items-center gap-3">
              <span className="w-20 shrink-0 text-muted-foreground">{row.label}</span>
              <UsePips
                characterId={view.character.id}
                target={{ kind: 'pool', poolId: row.id }}
                label={row.label}
                remaining={row.remaining}
                maximum={row.maximum}
              />
            </li>
          ))}
        </ul>
      )}
    </Tile>
  );
}

function Resources({ view, sheet }: { readonly view: CharacterView; readonly sheet: DerivedSheet }) {
  const t = useTranslations();
  return (
    <Tile title={t('characters.sheet.resources')} className="lg:col-span-2">
      <ul className="space-y-2.5 text-sm">
        {resourceRows(sheet, view.character.state, t).map((row) => (
          <li key={row.id} className="flex items-center justify-between gap-3">
            <span>
              {row.label}
              <span className="block text-xs text-muted-foreground">{row.recharge}</span>
            </span>
            {row.poolId === null ? (
              <Pips remaining={row.remaining} maximum={row.maximum} square />
            ) : (
              <UsePips
                characterId={view.character.id}
                target={{ kind: 'pool', poolId: row.poolId }}
                label={row.label}
                remaining={row.remaining}
                maximum={row.maximum}
                square
              />
            )}
          </li>
        ))}
      </ul>
    </Tile>
  );
}

function Effects({ view }: { readonly view: CharacterView }) {
  const t = useTranslations();
  const rows = effectRows(view.character.state.effects, t);
  return (
    <Tile title={t('characters.sheet.effects')} className="lg:col-span-2">
      {rows.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t('characters.sheet.noEffects')}</p>
      ) : (
        <ul className="space-y-2">
          {rows.map((row) => (
            <li key={row.id} className="rounded-xl border bg-background px-3 py-2">
              <span className="flex justify-between gap-2">
                <span className="font-semibold text-heading">{row.name}</span>
                <span className="text-xs text-buff-foreground">{row.duration}</span>
              </span>
              {row.concentration && (
                <span className="text-xs text-muted-foreground">{t('characters.sheet.heldByConcentration')}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </Tile>
  );
}

function Favorites(props: { readonly view: CharacterView; readonly comrades: readonly ComradeView[] }) {
  const t = useTranslations();
  const { view } = props;
  const rows = favoriteRows(view.inventory, itemUseContextOf(view, t));
  const targets: PowerTargets = {
    characterId: view.character.id,
    targets: castTargetsOf(view, props.comrades, t),
    concentratingOn: view.character.state.concentratingOn,
  };
  return (
    <Tile
      title={
        <>
          <Star aria-hidden className="size-4 fill-primary text-primary" />
          {t('characters.sheet.favorites')}
        </>
      }
      className="lg:col-span-2"
    >
      {rows.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t('characters.sheet.noFavorites')}</p>
      ) : (
        <ul aria-label={t('characters.sheet.favorites')} className="space-y-1">
          {rows.map((row) => (
            <li
              key={row.entryId}
              className="flex min-h-12 flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl px-2 hover:bg-accent/40"
            >
              <Link
                href={inventoryHref(view.character.id, row.entryId) as Route}
                className="font-semibold text-heading hover:text-buff-foreground"
              >
                {row.name}
              </Link>
              <span className="flex items-center gap-2.5">
                <span className="text-sm text-muted-foreground">{row.detail}</span>
                <FavoriteActions {...targets} row={row} />
              </span>
            </li>
          ))}
        </ul>
      )}
    </Tile>
  );
}

/** Schalter, eine Eigenschaft als Knopf, mehrere als Menü */
function FavoriteActions(props: PowerTargets & { readonly row: FavoriteRow }) {
  const t = useTranslations();
  const { row } = props;
  const [single] = row.powers;
  return (
    <>
      {row.toggles.map((toggle) => (
        <ItemToggleButton
          key={toggle.index}
          characterId={props.characterId}
          entryId={row.entryId}
          name={row.name}
          toggle={toggle}
        />
      ))}
      {row.powers.length === 1 && single !== undefined && <ItemPowerButton {...props} power={single} />}
      {row.powers.length > 1 && (
        <ItemPowerMenu
          {...props}
          label={t(
            row.powers.every((power) => power.spellHref !== null)
              ? 'characters.spells.cast'
              : 'characters.inventory.use',
          )}
          powers={row.powers}
        />
      )}
    </>
  );
}
