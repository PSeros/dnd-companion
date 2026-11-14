'use client';

import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { CHIP, SECTION, SECTION_TITLE } from '../../items/editor/editorStyles';
import { FIELD } from '../homebrewFormData';
import { ActionFields } from './ActionFields';
import { Block } from './fields';
import { CostFields, GrantsFields, type PoolOption, PassiveFields, ToggleFields, UsesFields } from './FeatureFields';
import {
  ACTION_KINDS,
  type ActionKind,
  EMPTY_GRANTS,
  hasGrants,
  isEntryAction,
  type MechanicsDraft,
  type MechanicsOwner,
  newAction,
  removedAt,
  replacedAt,
} from './mechanicsDraft';
import { mechanicsSummary } from './mechanicsSummary';

/** Was die Auswahlfelder vorschlagen: Namen aus Zauberliste und Bestiarium, Klassenressourcen */
export interface MechanicsOptions {
  readonly spells: readonly string[];
  readonly creatures: readonly string[];
  readonly pools: readonly PoolOption[];
}

type Set = (changes: Partial<MechanicsDraft>) => void;

/**
 * Der Baukasten unter dem Homebrew-Formular: Bausteine hinzufügen, ausfüllen, rechts die Vorschau. Er schickt seinen
 * Entwurf als JSON im versteckten Feld `mechanics` mit.
 */
export function MechanicsEditor(props: {
  readonly owner: MechanicsOwner;
  readonly initial: MechanicsDraft;
  readonly options: MechanicsOptions;
}) {
  const t = useTranslations('homebrew.mechanics');
  const [draft, setDraft] = useState(props.initial);
  const [grantsOpen, setGrantsOpen] = useState(hasGrants(props.initial.grants));
  const set: Set = (changes) => setDraft({ ...draft, ...changes });
  return (
    <section aria-labelledby="mechanics-title" className={SECTION}>
      <input type="hidden" name={FIELD.mechanics} value={JSON.stringify(draft)} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="mechanics-title" className={SECTION_TITLE}>
          {t('title')}
        </h2>
        <AddButtons
          owner={props.owner}
          draft={draft}
          grantsOpen={grantsOpen}
          hasPools={props.options.pools.length > 0}
          onAdd={(kind) =>
            add(kind, {
              owner: props.owner,
              draft,
              set,
              pools: props.options.pools,
              openGrants: () => setGrantsOpen(true),
            })
          }
        />
      </div>
      <div className="flex flex-wrap items-start gap-5">
        <div className="min-w-0 flex-[999_1_30rem] space-y-3">
          <FeatureBlocks draft={draft} set={set} options={props.options} />
          <ActionBlocks owner={props.owner} draft={draft} set={set} creatures={props.options.creatures} />
          {draft.toggles.map((toggle, index) => (
            <Block
              key={`toggle-${index}`}
              title={t('blocks.toggle')}
              onRemove={() => set({ toggles: removedAt(draft.toggles, index) })}
            >
              <ToggleFields
                changes={toggle.changes}
                onChange={(changes) => set({ toggles: replacedAt(draft.toggles, index, { changes }) })}
              />
            </Block>
          ))}
          {grantsOpen && (
            <Block
              title={t('blocks.grants')}
              onRemove={() => {
                setGrantsOpen(false);
                set({ grants: EMPTY_GRANTS });
              }}
            >
              <GrantsFields
                grants={draft.grants}
                spells={props.options.spells}
                onChange={(grants) => set({ grants })}
              />
            </Block>
          )}
        </div>
        <MechanicsPreview owner={props.owner} draft={draft} pools={props.options.pools} />
      </div>
    </section>
  );
}

type AddKind = ActionKind | 'passive' | 'uses' | 'cost' | 'toggle' | 'grants';

const FEATURE_ONLY: readonly AddKind[] = ['passive', 'uses', 'cost'];
const FEATURE_EXTRAS: readonly AddKind[] = ['toggle', 'grants'];

function AddButtons(props: {
  readonly owner: MechanicsOwner;
  readonly draft: MechanicsDraft;
  readonly grantsOpen: boolean;
  readonly hasPools: boolean;
  readonly onAdd: (kind: AddKind) => void;
}) {
  const t = useTranslations('homebrew.mechanics');
  const kinds: readonly AddKind[] =
    props.owner === 'spell' ? ACTION_KINDS : [...FEATURE_ONLY, ...ACTION_KINDS, ...FEATURE_EXTRAS];
  const taken: Readonly<Partial<Record<AddKind, boolean>>> = {
    uses: props.draft.uses !== null,
    cost: props.draft.cost !== null || !props.hasPools,
    grants: props.grantsOpen,
  };
  return (
    <div className="flex flex-wrap gap-1.5">
      {kinds.map((kind) => (
        <button
          key={kind}
          type="button"
          disabled={taken[kind] === true}
          onClick={() => props.onAdd(kind)}
          className={`${CHIP} disabled:opacity-40`}
        >
          <Plus aria-hidden className="size-3.5" />
          {t(`add.${kind}`)}
        </button>
      ))}
    </div>
  );
}

function add(
  kind: AddKind,
  context: {
    readonly owner: MechanicsOwner;
    readonly draft: MechanicsDraft;
    readonly set: Set;
    readonly pools: readonly PoolOption[];
    readonly openGrants: () => void;
  },
): void {
  const { draft, set } = context;
  switch (kind) {
    case 'passive':
      return set({ passives: [...draft.passives, { when: null, per: null, changes: [] }] });
    case 'uses':
      return set({ uses: { count: { kind: 'proficiencyBonus' }, recharge: 'longRest' } });
    case 'cost':
      return set({ cost: { pool: context.pools[0]?.id ?? '', amount: 1 } });
    case 'toggle':
      return set({ toggles: [...draft.toggles, { changes: [] }] });
    case 'grants':
      return context.openGrants();
    default:
      return set({ actions: [...draft.actions, newAction(kind, context.owner)] });
  }
}

function FeatureBlocks(props: {
  readonly draft: MechanicsDraft;
  readonly set: Set;
  readonly options: MechanicsOptions;
}) {
  const t = useTranslations('homebrew.mechanics');
  const { draft, set } = props;
  return (
    <>
      {draft.passives.map((passive, index) => (
        <Block
          key={`passive-${index}`}
          title={t('blocks.passive')}
          onRemove={() => set({ passives: removedAt(draft.passives, index) })}
        >
          <PassiveFields
            passive={passive}
            onChange={(next) => set({ passives: replacedAt(draft.passives, index, next) })}
          />
        </Block>
      ))}
      {draft.uses !== null && (
        <Block title={t('blocks.uses')} onRemove={() => set({ uses: null })}>
          <UsesFields uses={draft.uses} onChange={(uses) => set({ uses })} />
        </Block>
      )}
      {draft.cost !== null && (
        <Block title={t('blocks.cost')} onRemove={() => set({ cost: null })}>
          <CostFields cost={draft.cost} pools={props.options.pools} onChange={(cost) => set({ cost })} />
        </Block>
      )}
    </>
  );
}

function ActionBlocks(props: {
  readonly owner: MechanicsOwner;
  readonly draft: MechanicsDraft;
  readonly set: Set;
  readonly creatures: readonly string[];
}) {
  const t = useTranslations('homebrew.mechanics');
  const { draft, set } = props;
  const moment = t(props.owner === 'spell' ? 'summary.onCast' : 'summary.onTrigger');
  return draft.actions.map((action, index) => (
    <Block
      key={`action-${index}`}
      title={t('blocks.action', { moment, kind: t(`add.${action.kind}`) })}
      onRemove={() => set({ actions: removedAt(draft.actions, index) })}
    >
      <ActionFields
        owner={props.owner}
        action={action}
        creatures={props.creatures}
        onChange={(next) => isEntryAction(next) && set({ actions: replacedAt(draft.actions, index, next) })}
      />
    </Block>
  ));
}

function MechanicsPreview(props: {
  readonly owner: MechanicsOwner;
  readonly draft: MechanicsDraft;
  readonly pools: readonly PoolOption[];
}) {
  const t = useTranslations();
  const poolName = (id: string) => props.pools.find((pool) => pool.id === id)?.name ?? id;
  const sections = mechanicsSummary(props.draft, { owner: props.owner, poolName }, t);
  return (
    <aside aria-labelledby="mechanics-preview" className="min-w-0 flex-[1_1_15rem] space-y-2 lg:sticky lg:top-24">
      <p id="mechanics-preview" className="text-xs tracking-[0.12em] text-muted-foreground uppercase">
        {t('homebrew.mechanics.preview')}
      </p>
      <div className="space-y-3 rounded-xl border bg-background/40 p-4">
        {sections.length === 0 && (
          <p className="text-sm text-muted-foreground">{t('homebrew.mechanics.emptyPreview')}</p>
        )}
        {sections.map((section, index) => (
          <div key={index} className="space-y-1.5">
            <p className="text-xs font-semibold text-heading">{section.title}</p>
            <ul className="flex flex-wrap gap-1.5">
              {section.lines.map((line, lineIndex) => (
                <li
                  key={lineIndex}
                  className="rounded-full border border-buff-border bg-buff px-2.5 py-0.5 text-xs text-buff-foreground"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
