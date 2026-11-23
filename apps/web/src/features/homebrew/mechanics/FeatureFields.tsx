'use client';

import {
  ABILITIES,
  type Ability,
  ARMOR_CONDITIONS,
  type ArmorCondition,
  EFFECT_SCALINGS,
  type EffectScaling,
  type EntryGrants,
  type EntryToggle,
  type FeatureUses,
  type FeatureUsesCount,
  type GrantedSpell,
  RECHARGE_TRIGGERS,
  type ResourceCost,
  type Skill,
  SKILLS,
} from '@dnd/domain';
import { Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CHANGE_KINDS } from '../../items/editor/changeInput';
import { ChangesEditor } from '../../items/editor/ChangesEditor';
import { ChipGroup } from '../../items/editor/WeaponFields';
import { ChipToggles, Choice, NumberField, RoundsField } from './fields';
import { removedAt, replacedAt, type PassiveDraft } from './mechanicsDraft';

/** Werte, die immer am Bogen gelten, auf Wunsch nur mit passender Rüstung oder mit der Stufe wachsend */
export function PassiveFields(props: {
  readonly passive: PassiveDraft;
  readonly onChange: (passive: PassiveDraft) => void;
}) {
  const t = useTranslations('homebrew.mechanics');
  const { passive, onChange } = props;
  return (
    <>
      <div className="flex flex-wrap items-end gap-3">
        <Choice
          label={t('whenLabel')}
          value={passive.when ?? 'always'}
          options={[
            ['always', t('always')],
            ...ARMOR_CONDITIONS.map((when): [ArmorCondition, string] => [when, t(`when.${when}`)]),
          ]}
          onChange={(when) => onChange({ ...passive, when: when === 'always' ? null : when })}
        />
        <Choice
          label={t('perLabel')}
          value={passive.per ?? 'fixed'}
          options={[
            ['fixed', t('perFixed')],
            ...EFFECT_SCALINGS.map((per): [EffectScaling, string] => [per, t(`per.${per}`)]),
          ]}
          onChange={(per) => onChange({ ...passive, per: per === 'fixed' ? null : per })}
        />
      </div>
      <ChangesEditor
        legend={t('changes')}
        kinds={CHANGE_KINDS}
        changes={passive.changes}
        onChange={(changes) => onChange({ ...passive, changes })}
      />
    </>
  );
}

const COUNTS: Readonly<Record<FeatureUsesCount['kind'], FeatureUsesCount>> = {
  fixed: { kind: 'fixed', count: 1 },
  proficiencyBonus: { kind: 'proficiencyBonus' },
  abilityModifier: { kind: 'abilityModifier', ability: 'charisma', bonus: 0, minimum: 1 },
};

/** Wie oft die Fähigkeit geht und wann die Anwendungen zurückkommen */
export function UsesFields(props: { readonly uses: FeatureUses; readonly onChange: (uses: FeatureUses) => void }) {
  const t = useTranslations('homebrew.mechanics');
  const tAbilities = useTranslations('attributes');
  const { uses, onChange } = props;
  const { count } = uses;
  const setCount = (next: FeatureUsesCount) => onChange({ ...uses, count: next });
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Choice
        label={t('countKind')}
        value={count.kind}
        options={(['fixed', 'proficiencyBonus', 'abilityModifier'] as const).map((kind) => [
          kind,
          t(`countKinds.${kind}`),
        ])}
        onChange={(kind) => setCount(COUNTS[kind])}
      />
      {count.kind === 'fixed' && (
        <NumberField
          label={t('count')}
          value={count.count}
          range={[1, 20]}
          onChange={(value) => setCount({ ...count, count: value })}
        />
      )}
      {count.kind === 'abilityModifier' && (
        <>
          <Choice
            label={t('ability')}
            value={count.ability}
            options={ABILITIES.map((ability): [Ability, string] => [ability, tAbilities(ability)])}
            onChange={(ability) => setCount({ ...count, ability })}
          />
          <NumberField
            label={t('minimum')}
            value={count.minimum}
            range={[0, 5]}
            onChange={(minimum) => setCount({ ...count, minimum })}
          />
        </>
      )}
      <Choice
        label={t('rechargeLabel')}
        value={uses.recharge}
        options={RECHARGE_TRIGGERS.map((recharge) => [recharge, t(`recharge.${recharge}`)])}
        onChange={(recharge) => onChange({ ...uses, recharge })}
      />
    </div>
  );
}

/** Ein Schalter im Reiter Merkmale: Solange er an ist, gelten die Werte. */
/** Ein Schalter: Werte, solange er an ist, und ob er nach einer Dauer von selbst ausgeht */
export function ToggleFields(props: {
  readonly toggle: EntryToggle;
  readonly onChange: (toggle: EntryToggle) => void;
}) {
  const t = useTranslations('homebrew.mechanics');
  const { toggle, onChange } = props;
  return (
    <>
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-2">
          <span className="text-xs text-muted-foreground">{t('toggleDuration')}</span>
          <ChipGroup
            label={t('toggleDuration')}
            options={(['manual', 'limited'] as const).map((value) => ({ value, label: t(`toggleDurations.${value}`) }))}
            value={toggle.rounds === undefined ? 'manual' : 'limited'}
            onChange={(mode) => onChange(mode === 'manual' ? { changes: toggle.changes } : { ...toggle, rounds: 10 })}
          />
        </div>
        {toggle.rounds !== undefined && (
          <RoundsField rounds={toggle.rounds} onChange={(rounds) => onChange({ ...toggle, rounds })} />
        )}
      </div>
      <ChangesEditor
        legend={t('changesWhileOn')}
        kinds={CHANGE_KINDS}
        changes={toggle.changes}
        onChange={(changes) => onChange({ ...toggle, changes })}
      />
    </>
  );
}

/** Übung in Rettungswürfen und Fertigkeiten, dazu Zauber mit eigenem Vorrat */
export function GrantsFields(props: {
  readonly grants: EntryGrants;
  readonly spells: readonly string[];
  readonly onChange: (grants: EntryGrants) => void;
}) {
  const t = useTranslations();
  const { grants, onChange } = props;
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
        values={grants.skills ?? []}
        options={SKILLS.map((skill): [Skill, string] => [skill, t(`skills.${skill}`)])}
        onChange={(skills) => onChange({ ...grants, skills })}
      />
      <GrantedSpellsField
        spells={grants.spells}
        names={props.spells}
        onChange={(spells) => onChange({ ...grants, spells })}
      />
    </>
  );
}

type SpellUsesKind = 'count' | 'proficiencyBonus' | 'atWill';

function GrantedSpellsField(props: {
  readonly spells: readonly GrantedSpell[];
  readonly names: readonly string[];
  readonly onChange: (spells: readonly GrantedSpell[]) => void;
}) {
  const t = useTranslations('homebrew.mechanics');
  const [name, setName] = useState('');
  const { spells, onChange } = props;
  const add = () => {
    if (name.trim() !== '') {
      onChange([...spells, { name: name.trim(), uses: 1, recharge: 'longRest' }]);
    }
    setName('');
  };
  return (
    <fieldset className="space-y-2">
      <legend className="mb-1.5 text-xs text-muted-foreground">{t('spells')}</legend>
      {spells.map((spell, index) => (
        <GrantedSpellRow
          key={index}
          spell={spell}
          onChange={(next) => onChange(replacedAt(spells, index, next))}
          onRemove={() => onChange(removedAt(spells, index))}
        />
      ))}
      <div className="flex gap-2">
        <Input
          aria-label={t('spellName')}
          list="homebrew-spells"
          value={name}
          placeholder={t('spellPlaceholder')}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              add();
            }
          }}
          className="h-9 max-w-xs"
        />
        <datalist id="homebrew-spells">
          {props.names.map((spell) => (
            <option key={spell} value={spell} />
          ))}
        </datalist>
        <Button type="button" variant="outline" onClick={add}>
          <Plus aria-hidden />
          {t('addSpell')}
        </Button>
      </div>
    </fieldset>
  );
}

function GrantedSpellRow(props: {
  readonly spell: GrantedSpell;
  readonly onChange: (spell: GrantedSpell) => void;
  readonly onRemove: () => void;
}) {
  const t = useTranslations('homebrew.mechanics');
  const { spell, onChange } = props;
  const usesKind: SpellUsesKind =
    typeof spell.uses === 'number' ? 'count' : spell.uses === 'atWill' ? 'atWill' : 'proficiencyBonus';
  return (
    <div className="flex flex-wrap items-end gap-3 rounded-lg border px-3 py-2">
      <span className="min-w-32 flex-1 pb-2 text-sm text-heading">{spell.name}</span>
      <Choice
        label={t('spellUses')}
        value={usesKind}
        options={(['count', 'proficiencyBonus', 'atWill'] as const).map((kind) => [kind, t(`spellUsesKinds.${kind}`)])}
        onChange={(kind) => onChange({ ...spell, uses: kind === 'count' ? 1 : kind })}
      />
      {typeof spell.uses === 'number' && (
        <NumberField
          label={t('count')}
          value={spell.uses}
          range={[1, 20]}
          onChange={(uses) => onChange({ ...spell, uses })}
        />
      )}
      {spell.uses !== 'atWill' && (
        <Choice
          label={t('rechargeLabel')}
          value={spell.recharge}
          options={RECHARGE_TRIGGERS.map((recharge) => [recharge, t(`recharge.${recharge}`)])}
          onChange={(recharge) => onChange({ ...spell, recharge })}
        />
      )}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={t('removeSpell', { name: spell.name })}
        onClick={props.onRemove}
      >
        <X aria-hidden />
      </Button>
    </div>
  );
}

export interface PoolOption {
  readonly id: string;
  readonly name: string;
}

/** Auslösen kostet Punkte einer Klassenressource statt eigener Anwendungen (Kampfrausch, Ki) */
export function CostFields(props: {
  readonly cost: ResourceCost;
  readonly pools: readonly PoolOption[];
  readonly onChange: (cost: ResourceCost) => void;
}) {
  const t = useTranslations('homebrew.mechanics');
  const { cost, onChange } = props;
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Choice
        label={t('pool')}
        value={cost.pool}
        options={props.pools.map((pool) => [pool.id, pool.name])}
        onChange={(pool) => onChange({ ...cost, pool })}
      />
      <Choice
        label={t('costKind')}
        value={cost.amount === 'entered' ? 'entered' : 'fixed'}
        options={(['fixed', 'entered'] as const).map((kind) => [kind, t(`costKinds.${kind}`)])}
        onChange={(kind) => onChange({ ...cost, amount: kind === 'entered' ? 'entered' : 1 })}
      />
      {cost.amount !== 'entered' && (
        <NumberField
          label={t('points')}
          value={cost.amount}
          range={[1, 20]}
          onChange={(amount) => onChange({ ...cost, amount })}
        />
      )}
    </div>
  );
}
