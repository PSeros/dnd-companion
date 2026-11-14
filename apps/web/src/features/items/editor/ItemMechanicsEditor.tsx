'use client';

import {
  ABILITIES,
  type Ability,
  ARMOR_CONDITIONS,
  type ArmorCondition,
  type ItemCategory,
  type ItemGrants,
  NO_ITEM_GRANTS,
  type Skill,
  SKILLS,
} from '@dnd/domain';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { ToggleFields } from '../../homebrew/mechanics/FeatureFields';
import { Block, ChipToggles, Choice } from '../../homebrew/mechanics/fields';
import { removedAt, replacedAt } from '../../homebrew/mechanics/mechanicsDraft';
import { CHANGE_KINDS } from './changeInput';
import { ChangesEditor } from './ChangesEditor';
import { ChargesFields } from './ChargesFields';
import { CHIP, FIELD } from './editorStyles';
import {
  type ItemMechanicsDraft,
  type ItemPassiveDraft,
  NEW_CHARGES,
  newPower,
  withoutCharges,
} from './itemMechanicsDraft';
import { type ItemMechanicsOptions, PowerFields } from './PowerFields';
import { newVariant, VariantsFields } from './VariantsFields';

type Set = (changes: Partial<ItemMechanicsDraft>) => void;

type AddKind = 'passive' | 'charges' | 'power' | 'toggle' | 'grants' | 'variants' | 'spellScroll';

/**
 * Der Baukasten eines Gegenstands: Bausteine hinzufügen und ausfüllen. Sorten und Zauberschriftrolle gibt es nur, wo
 * beim Hinzufügen gewählt wird (`copies`), also nicht bei eigenen Gegenständen der Spieler.
 */
export function ItemMechanicsEditor(props: {
  readonly draft: ItemMechanicsDraft;
  readonly category: ItemCategory;
  readonly attunement: boolean;
  readonly copies: boolean;
  readonly options: ItemMechanicsOptions;
  readonly onChange: (draft: ItemMechanicsDraft) => void;
}) {
  const t = useTranslations('itemEditor.mechanics');
  const { draft } = props;
  const [grantsOpen, setGrantsOpen] = useState(false);
  const showsGrants = grantsOpen || hasGrants(draft.grants);
  const set: Set = (changes) => props.onChange({ ...draft, ...changes });
  const add = (kind: AddKind) => {
    if (kind === 'grants') {
      setGrantsOpen(true);
      return;
    }
    set(addedBlock(kind, { draft, t }));
  };
  return (
    <>
      <AddButtons
        kinds={addKinds(props)}
        taken={{
          charges: draft.charges !== null,
          grants: showsGrants,
          variants: draft.variants.length > 0,
          spellScroll: draft.spellScroll,
        }}
        onAdd={add}
      />
      <div className="space-y-3">
        {draft.passives.map((passive, index) => (
          <Block
            key={`passive-${index}`}
            title={t('blocks.passive')}
            onRemove={() => set({ passives: removedAt(draft.passives, index) })}
          >
            <PassiveFields
              passive={passive}
              attunement={props.attunement}
              onChange={(next) => set({ passives: replacedAt(draft.passives, index, next) })}
            />
          </Block>
        ))}
        {draft.charges !== null && (
          <Block title={t('blocks.charges')} onRemove={() => props.onChange(withoutCharges(draft))}>
            <ChargesFields charges={draft.charges} onChange={(charges) => set({ charges })} />
          </Block>
        )}
        {draft.powers.map((power, index) => (
          <Block
            key={`power-${index}`}
            title={t('blocks.power', { name: power.name })}
            onRemove={() => set({ powers: removedAt(draft.powers, index) })}
          >
            <PowerFields
              power={power}
              hasCharges={draft.charges !== null}
              options={props.options}
              onChange={(next) => set({ powers: replacedAt(draft.powers, index, next) })}
            />
          </Block>
        ))}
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
        {showsGrants && (
          <Block
            title={t('blocks.grants')}
            onRemove={() => {
              setGrantsOpen(false);
              set({ grants: NO_ITEM_GRANTS });
            }}
          >
            <GrantsFields grants={draft.grants} onChange={(grants) => set({ grants })} />
          </Block>
        )}
        {draft.variants.length > 0 && (
          <Block title={t('blocks.variants')} onRemove={() => set({ variants: [] })}>
            <VariantsFields
              variants={draft.variants}
              powers={draft.powers}
              hasCharges={draft.charges !== null}
              options={props.options}
              onChange={(variants) => set({ variants })}
            />
          </Block>
        )}
        {draft.spellScroll && (
          <Block title={t('blocks.spellScroll')} onRemove={() => set({ spellScroll: false })}>
            {null}
          </Block>
        )}
      </div>
    </>
  );
}

function addKinds(props: { readonly category: ItemCategory; readonly copies: boolean }): AddKind[] {
  return [
    'passive',
    'charges',
    'power',
    'toggle',
    'grants',
    ...(props.copies ? (['variants'] as const) : []),
    ...(props.copies && props.category === 'scroll' ? (['spellScroll'] as const) : []),
  ];
}

function addedBlock(
  kind: Exclude<AddKind, 'grants'>,
  context: {
    readonly draft: ItemMechanicsDraft;
    readonly t: (key: string, values: Record<string, number>) => string;
  },
): Partial<ItemMechanicsDraft> {
  const { draft, t } = context;
  switch (kind) {
    case 'passive':
      return { passives: [...draft.passives, { when: null, changes: [] }] };
    case 'charges':
      return { charges: NEW_CHARGES };
    case 'power':
      return {
        powers: [...draft.powers, newPower(draft.powers, (number) => t('powerDefault', { number }))],
      };
    case 'toggle':
      return { toggles: [...draft.toggles, { changes: [] }] };
    case 'variants':
      return { variants: [newVariant(1, t), newVariant(2, t)] };
    case 'spellScroll':
      return { spellScroll: true };
  }
}

function AddButtons(props: {
  readonly kinds: readonly AddKind[];
  readonly taken: Readonly<Partial<Record<AddKind, boolean>>>;
  readonly onAdd: (kind: AddKind) => void;
}) {
  const t = useTranslations('itemEditor.mechanics');
  return (
    <div role="group" aria-label={t('addLabel')} className="flex flex-wrap gap-1.5">
      {props.kinds.map((kind) => (
        <button
          key={kind}
          type="button"
          disabled={props.taken[kind] === true}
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

/** Werte, die angelegt (und eingestimmt, wenn verlangt) gelten; auf Wunsch nur mit passender Rüstung */
function PassiveFields(props: {
  readonly passive: ItemPassiveDraft;
  readonly attunement: boolean;
  readonly onChange: (passive: ItemPassiveDraft) => void;
}) {
  const t = useTranslations();
  const { passive, onChange } = props;
  return (
    <>
      <div className="flex">
        <Choice
          label={t('homebrew.mechanics.whenLabel')}
          value={passive.when ?? 'always'}
          options={[
            ['always', t('homebrew.mechanics.always')],
            ...ARMOR_CONDITIONS.map((when): [ArmorCondition, string] => [when, t(`homebrew.mechanics.when.${when}`)]),
          ]}
          onChange={(when) => onChange({ ...passive, when: when === 'always' ? null : when })}
        />
      </div>
      <ChangesEditor
        legend={t('itemEditor.effects.label')}
        kinds={CHANGE_KINDS}
        changes={passive.changes}
        onChange={(changes) => onChange({ ...passive, changes })}
        {...(props.attunement ? { note: t('itemEditor.effects.whenAttuned') } : {})}
      />
    </>
  );
}

/** Übung in Rettungswürfen, Fertigkeiten und Waffen („Langbogen, Kurzbogen“) */
function GrantsFields(props: { readonly grants: ItemGrants; readonly onChange: (grants: ItemGrants) => void }) {
  const t = useTranslations();
  const { grants, onChange } = props;
  const [weapons, setWeapons] = useState(grants.weapons.join(', '));
  return (
    <>
      <ChipToggles
        label={t('homebrew.mechanics.savingThrows')}
        values={grants.savingThrows}
        options={ABILITIES.map((ability): [Ability, string] => [ability, t(`attributes.${ability}`)])}
        onChange={(savingThrows) => onChange({ ...grants, savingThrows })}
      />
      <ChipToggles
        label={t('homebrew.mechanics.skills')}
        values={grants.skills}
        options={SKILLS.map((skill): [Skill, string] => [skill, t(`skills.${skill}`)])}
        onChange={(skills) => onChange({ ...grants, skills })}
      />
      <label className={FIELD}>
        {t('itemEditor.mechanics.weapons')}
        <Input
          value={weapons}
          maxLength={400}
          onChange={(event) => {
            setWeapons(event.target.value);
            onChange({ ...grants, weapons: weaponsOf(event.target.value) });
          }}
          className="h-9 max-w-md"
        />
      </label>
    </>
  );
}

function weaponsOf(text: string): string[] {
  return text
    .split(',')
    .map((weapon) => weapon.trim())
    .filter((weapon) => weapon !== '');
}

function hasGrants(grants: ItemGrants): boolean {
  return grants.savingThrows.length + grants.skills.length + grants.weapons.length > 0;
}
