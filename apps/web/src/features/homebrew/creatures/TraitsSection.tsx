'use client';

import { ABILITIES, type Ability, DAMAGE_TYPES, type DamageType } from '@dnd/domain';
import { ChevronDown, Plus, Trash2, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { signed } from '../../characters/wizard/wizardLabels';
import { MONSTER_SECTIONS, type TraitSection } from '../../compendium/components/MonsterTraitList';
import { damageText } from '../../compendium/presenters/monsterLabels';
import { CHIP, FIELD, SECTION, SECTION_TITLE, SELECT } from '../../items/editor/editorStyles';
import { Choice } from '../mechanics/fields';
import { removedAt, replacedAt } from '../mechanics/mechanicsDraft';
import {
  type AttackDraft,
  attackOf,
  type CreatureDraft,
  type CreatureValues,
  EMPTY_ATTACK,
  EMPTY_TRAIT,
  isComplete,
  type TraitDraft,
} from './creatureDraft';

const FIXED = 'fixed';
/** Würfel mit festem Zuschlag („2W8+5“) oder eine feste Zahl */
const DAMAGE_PATTERN = '\\d{1,2}([wWdD]\\d{1,3}([+\\-−]\\d{1,3})?)?';
const BONUS_PATTERN = '[+\\-]?\\d{1,2}';

/** Merkmale, Aktionen, Bonusaktionen, Reaktionen und legendäre Aktionen; je Abschnitt ist ein Eintrag aufgeklappt. */
export function TraitsSection(props: {
  readonly draft: CreatureDraft;
  readonly values: CreatureValues;
  readonly onChange: (changes: Partial<CreatureDraft>) => void;
}) {
  const t = useTranslations('creatureEditor');
  const tSections = useTranslations('monsters.sections');
  const { draft, onChange } = props;
  const [section, setSection] = useState<TraitSection>('actions');
  const [open, setOpen] = useState<number | null>(null);
  const traits = draft.sections[section];
  const change = (next: readonly TraitDraft[]) => onChange({ sections: { ...draft.sections, [section]: next } });
  const add = (trait: TraitDraft) => {
    change([...traits, trait]);
    setOpen(traits.length);
  };
  return (
    <section aria-labelledby="traits-title" className={SECTION}>
      <h2 id="traits-title" className={SECTION_TITLE}>
        {t('traits')}
      </h2>
      <div role="group" aria-label={t('traits')} className="flex flex-wrap gap-1.5">
        {MONSTER_SECTIONS.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={value === section}
            onClick={() => {
              setSection(value);
              setOpen(null);
            }}
            className={CHIP}
          >
            {tSections(value)}
            {draft.sections[value].length > 0 && <span className="tabular-nums">{draft.sections[value].length}</span>}
          </button>
        ))}
      </div>
      {section === 'legendaryActions' && (
        <label className={FIELD}>
          {t('legendaryIntro')}
          <Textarea
            value={draft.legendaryActionsIntro}
            onChange={(event) => onChange({ legendaryActionsIntro: event.target.value })}
            rows={2}
            maxLength={2000}
          />
        </label>
      )}
      <ul className="space-y-2">
        {traits.map((trait, index) => (
          <TraitItem
            key={`${section}-${index}`}
            trait={trait}
            values={props.values}
            open={open === index}
            onToggle={() => setOpen(open === index ? null : index)}
            onChange={(next) => change(replacedAt(traits, index, next))}
            onRemove={() => {
              change(removedAt(traits, index));
              setOpen(null);
            }}
          />
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {section !== 'traits' && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => add({ ...EMPTY_TRAIT, attack: EMPTY_ATTACK })}
          >
            <Plus aria-hidden />
            {t('addAttack')}
          </Button>
        )}
        <Button type="button" variant="outline" size="sm" onClick={() => add(EMPTY_TRAIT)}>
          <Plus aria-hidden />
          {t(`add.${section}`)}
        </Button>
      </div>
    </section>
  );
}

function TraitItem(props: {
  readonly trait: TraitDraft;
  readonly values: CreatureValues;
  readonly open: boolean;
  readonly onToggle: () => void;
  readonly onChange: (trait: TraitDraft) => void;
  readonly onRemove: () => void;
}) {
  const t = useTranslations('creatureEditor');
  const { trait, onChange, open } = props;
  const name = trait.name.trim() === '' ? t('unnamed') : trait.name;
  // Der Browser prüft beim Speichern nur sichtbare Felder, darum bleibt Unfertiges offen.
  const expanded = open || !isComplete(trait);
  return (
    <li className={cn('rounded-xl border', expanded && 'border-buff-border')}>
      <div className="flex items-center gap-1 pr-1">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={props.onToggle}
          className="flex min-h-11 min-w-0 flex-1 flex-wrap items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold text-heading hover:bg-accent"
        >
          <ChevronDown aria-hidden className={cn('size-4 shrink-0 transition-transform', !expanded && '-rotate-90')} />
          {name}
          {trait.attack !== null && <AttackBadges attack={trait.attack} values={props.values} />}
        </button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={t('removeTrait', { name })}
          onClick={props.onRemove}
        >
          <Trash2 aria-hidden />
        </Button>
      </div>
      {expanded && <TraitFields trait={trait} onChange={onChange} />}
    </li>
  );
}

function TraitFields(props: { readonly trait: TraitDraft; readonly onChange: (trait: TraitDraft) => void }) {
  const t = useTranslations('creatureEditor');
  const { trait, onChange } = props;
  const { attack } = trait;
  return (
    <div className="space-y-3 p-3 pt-1">
      <label className={FIELD}>
        {t('traitName')}
        <Input
          value={trait.name}
          onChange={(event) => onChange({ ...trait, name: event.target.value })}
          required
          maxLength={80}
          className="h-9"
        />
      </label>
      {attack !== null && <AttackFields attack={attack} onChange={(next) => onChange({ ...trait, attack: next })} />}
      <label className={FIELD}>
        {t(attack === null ? 'traitText' : 'attackEffect')}
        <Textarea
          value={trait.description}
          onChange={(event) => onChange({ ...trait, description: event.target.value })}
          rows={attack === null ? 3 : 2}
          maxLength={10_000}
        />
      </label>
    </div>
  );
}

function AttackBadges(props: { readonly attack: AttackDraft; readonly values: CreatureValues }) {
  const t = useTranslations();
  const attack = attackOf(props.attack, props.values);
  return (
    <>
      <span className="rounded-md border border-buff-border bg-secondary px-2 py-px text-xs text-secondary-foreground">
        {signed(attack.attackBonus)}
      </span>
      {attack.damage.map((damage, index) => (
        <span
          key={index}
          className="rounded-md border border-condition-border bg-condition px-2 py-px text-xs font-normal text-condition-foreground"
        >
          {damageText(damage, t)}
        </span>
      ))}
    </>
  );
}

function AttackFields(props: { readonly attack: AttackDraft; readonly onChange: (attack: AttackDraft) => void }) {
  const t = useTranslations();
  const { attack, onChange } = props;
  const set = (changes: Partial<AttackDraft>) => onChange({ ...attack, ...changes });
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Choice<AttackDraft['kind']>
          label={t('creatureEditor.attackKind')}
          value={attack.kind}
          options={[
            ['melee', t('itemEditor.melee')],
            ['ranged', t('itemEditor.ranged')],
            ['meleeOrRanged', t('creatureEditor.meleeOrRanged')],
          ]}
          onChange={(kind) => set({ kind })}
        />
        <Choice<Ability | typeof FIXED>
          label={t('creatureEditor.attackAbility')}
          value={attack.ability ?? FIXED}
          options={[
            ...ABILITIES.map((ability) => [ability, t(`attributes.${ability}`)] as const),
            [FIXED, t('creatureEditor.fixedValues')],
          ]}
          onChange={(ability) => set({ ability: ability === FIXED ? null : ability })}
        />
        {attack.ability === null && (
          <label className={FIELD}>
            {t('monsters.attackBonus')}
            <Input
              value={attack.attackBonus}
              onChange={(event) => set({ attackBonus: event.target.value })}
              required
              pattern={BONUS_PATTERN}
              className="h-9"
            />
          </label>
        )}
        <label className={FIELD}>
          {t('monsters.reach')}
          <Input
            value={attack.reach}
            onChange={(event) => set({ reach: event.target.value })}
            required
            maxLength={80}
            className="h-9"
          />
        </label>
      </div>
      <DamageFields attack={attack} onChange={(damage) => set({ damage })} />
    </>
  );
}

function DamageFields(props: {
  readonly attack: AttackDraft;
  readonly onChange: (damage: AttackDraft['damage']) => void;
}) {
  const t = useTranslations('itemEditor');
  const tTypes = useTranslations('items.damageTypes');
  const { damage, ability } = props.attack;
  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 text-xs text-muted-foreground">{t('damage')}</legend>
      {damage.map((part, index) => (
        <div key={index} className="grid grid-cols-[5.5rem_minmax(0,9rem)_1fr_auto] items-center gap-2">
          <Input
            aria-label={`${t('dice')} ${index + 1}`}
            value={part.dice}
            onChange={(event) => props.onChange(replacedAt(damage, index, { ...part, dice: event.target.value }))}
            pattern={DAMAGE_PATTERN}
            title={t('diceHint')}
            required
            className="h-9"
          />
          <select
            aria-label={`${t('damageType')} ${index + 1}`}
            value={part.type}
            onChange={(event) =>
              props.onChange(replacedAt(damage, index, { ...part, type: event.target.value as DamageType }))
            }
            className={SELECT}
          >
            {DAMAGE_TYPES.map((type) => (
              <option key={type} value={type}>
                {tTypes(type)}
              </option>
            ))}
          </select>
          <span className="truncate text-xs text-muted-foreground">
            {index === 0 && ability !== null ? t('baseDamage') : ''}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t('removeDamage', { number: index + 1 })}
            onClick={() => props.onChange(removedAt(damage, index))}
          >
            <X aria-hidden />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => props.onChange([...damage, { dice: '1W6', type: 'poison' }])}
      >
        <Plus aria-hidden />
        {t('addDamage')}
      </Button>
    </fieldset>
  );
}
