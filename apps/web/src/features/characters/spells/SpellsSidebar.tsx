import type { CharacterView } from '@dnd/application';
import type { DerivedSheet } from '@dnd/domain';
import { CircleDot, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { signed } from '../wizard/wizardLabels';
import { UsePips } from '../sheet/UsePips';
import { ChangeButton } from './ChangeButton';

/** Links neben der Zauberliste: Zauberwirken je Klasse, Konzentration, Paktplätze, Klassenressourcen, Ladungen */
export function SpellsSidebar({ view, sheet }: { readonly view: CharacterView; readonly sheet: DerivedSheet }) {
  return (
    <>
      <CastingStats view={view} sheet={sheet} />
      <Concentration view={view} />
      <PactMagic view={view} sheet={sheet} />
      <ClassResources view={view} sheet={sheet} />
      <Charges view={view} />
    </>
  );
}

function Panel(props: { readonly title: ReactNode; readonly children: ReactNode }) {
  return (
    <section className="space-y-2.5 rounded-2xl border bg-card p-4">
      <h2 className="font-display text-base font-semibold text-heading">{props.title}</h2>
      {props.children}
    </section>
  );
}

function CastingStats({ view, sheet }: { readonly view: CharacterView; readonly sheet: DerivedSheet }) {
  const t = useTranslations();
  return sheet.spellcasting.map((casting) => {
    const summary = view.spells.classes.find((candidate) => candidate.className === casting.className);
    return (
      <section key={casting.className} className="space-y-3 rounded-2xl border border-buff-border bg-card p-4">
        <h2 className="flex items-baseline justify-between gap-2 font-display text-base font-semibold text-heading">
          {casting.className}
          <span className="font-sans text-sm font-medium text-buff-foreground">
            {t(`attributes.${casting.ability}`)} {signed(sheet.abilities[casting.ability].modifier)}
          </span>
        </h2>
        <dl className="grid grid-cols-2 gap-2 text-center">
          <Stat label={t('characters.spells.saveDc')} value={String(casting.saveDc)} />
          <Stat label={t('characters.spells.attack')} value={signed(casting.attackBonus)} />
          {summary !== undefined && summary.cantrips.maximum !== 0 && (
            <Stat
              label={t('characters.spells.tally.cantrips')}
              value={tally(summary.cantrips.count, summary.cantrips.maximum)}
            />
          )}
          {summary !== undefined && (
            <Stat
              label={t(`characters.spells.tally.${summary.mode ?? 'known'}`)}
              value={tally(summary.spells.count, summary.spells.maximum)}
            />
          )}
        </dl>
      </section>
    );
  });
}

function Stat(props: { readonly label: string; readonly value: string }) {
  return (
    <div className="rounded-xl border px-2 py-1.5">
      <dt className="text-xs text-muted-foreground">{props.label}</dt>
      <dd className="text-xl font-semibold text-heading tabular-nums">{props.value}</dd>
    </div>
  );
}

function tally(count: number, maximum: number | null): string {
  return maximum === null ? String(count) : `${count} / ${maximum}`;
}

function Concentration({ view }: { readonly view: CharacterView }) {
  const t = useTranslations('characters.spells');
  const spell = view.character.state.concentratingOn;
  if (spell === null) {
    return null;
  }
  return (
    <p className="flex items-center gap-3 rounded-2xl border border-buff-border bg-secondary px-4 py-3">
      <CircleDot aria-hidden className="size-4 shrink-0 text-buff-foreground" />
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-buff-foreground">{t('concentration')}</span>
        <span className="font-semibold text-heading">{spell}</span>
      </span>
      <ChangeButton
        characterId={view.character.id}
        request={{ kind: 'state', change: { kind: 'endConcentration' } }}
        label={t('endConcentration')}
        className="grid size-9 place-items-center rounded-lg border border-buff-border text-buff-foreground hover:bg-background"
      >
        <X aria-hidden className="size-4" />
      </ChangeButton>
    </p>
  );
}

function PactMagic({ view, sheet }: { readonly view: CharacterView; readonly sheet: DerivedSheet }) {
  const t = useTranslations('characters.spells');
  return sheet.resources.flatMap(({ pool, remaining }) => {
    if (pool.kind !== 'pactMagic') {
      return [];
    }
    const title = t('pactMagic', { level: pool.slotLevel });
    return [
      <Panel key={pool.id} title={title}>
        <UsePips
          characterId={view.character.id}
          target={{ kind: 'pool', poolId: pool.id }}
          label={title}
          remaining={remaining}
          maximum={pool.maximum}
        />
      </Panel>,
    ];
  });
}

function ClassResources({ view, sheet }: { readonly view: CharacterView; readonly sheet: DerivedSheet }) {
  const t = useTranslations('characters');
  const pools = sheet.resources.flatMap((value) =>
    value.pool.kind === 'feature' ? [{ ...value, pool: value.pool }] : [],
  );
  if (pools.length === 0) {
    return null;
  }
  return (
    <Panel title={t('spells.classResources')}>
      <ul className="space-y-2.5">
        {pools.map(({ pool, remaining }) => (
          <li key={pool.id} className="space-y-1">
            <span className="block text-sm">
              {pool.name}
              {pool.recharges[0] !== undefined && (
                <span className="block text-xs text-muted-foreground">
                  {t(`sheet.recharge.${pool.recharges[0].on}`)}
                </span>
              )}
            </span>
            <UsePips
              characterId={view.character.id}
              target={{ kind: 'pool', poolId: pool.id }}
              label={pool.name}
              remaining={remaining}
              maximum={pool.maximum}
              square
            />
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Charges({ view }: { readonly view: CharacterView }) {
  const t = useTranslations('characters.spells');
  const items = view.inventory.entries.flatMap(({ entry, item }) =>
    item?.charges === null || item?.charges === undefined || item.charges === 0
      ? []
      : [{ entry, name: item.name, maximum: item.charges }],
  );
  if (items.length === 0) {
    return null;
  }
  return (
    <Panel title={t('charges')}>
      <ul className="space-y-2.5">
        {items.map(({ entry, name, maximum }) => (
          <li key={entry.id} className="space-y-1">
            <span className="block text-sm">{name}</span>
            <UsePips
              characterId={view.character.id}
              target={{ kind: 'charges', entryId: entry.id }}
              label={name}
              remaining={maximum - entry.chargesUsed}
              maximum={maximum}
            />
          </li>
        ))}
      </ul>
    </Panel>
  );
}
