'use client';

import type { ChoiceDemand, FeatureSelection } from '@dnd/domain';
import { Check, Info } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';
import { compendiumHref } from '../../compendium/compendiumLinks';
import { RuleTooltip } from '../../compendium/components/RuleTooltip';
import type { SpellOption } from '../spells/PrepareSpellsDialog';
import { slugOfPick } from './choicePresenter';
import {
  isFull,
  offeredSpells,
  type SpellChoiceModel,
  spellChoiceModel,
  toggledSpell,
  withAbility,
  withList,
} from './spellChoicePresenter';

const CHIP =
  'inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-sm transition-colors disabled:cursor-default disabled:opacity-40';
const CHOSEN = 'border-primary bg-secondary text-secondary-foreground';
const OPEN = 'enabled:hover:border-primary/50';

/** Eingeweihter der Magie: erst Liste und Attribut, dann Zaubertricks und Zauber aus der Liste („Auch andere“: alle) */
export function SpellChoiceSection(props: {
  readonly demand: ChoiceDemand;
  readonly spells: readonly SpellOption[];
  readonly onChange: (selection: FeatureSelection) => void;
}) {
  const t = useTranslations();
  const { demand } = props;
  const [wide, setWide] = useState(false);
  const model = spellChoiceModel(demand);
  if (model === null) {
    return null;
  }
  const { source } = model;
  const required = demand.count;
  return (
    <section aria-label={demand.feature.name} className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-base font-semibold">{demand.feature.name}</h3>
        <span className="flex items-center gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={wide}
              onChange={(event) => setWide(event.target.checked)}
              className="size-4 cursor-pointer accent-primary"
            />
            {t('characters.choices.widen')}
          </label>
          <span
            className={cn(
              'text-sm tabular-nums',
              demand.picks.length >= required ? 'text-buff-foreground' : 'text-muted-foreground',
            )}
          >
            {demand.picks.length} / {required}
          </span>
        </span>
      </div>
      <Group label={t('characters.choices.spellList')}>
        {model.lists.map((list) => (
          <Chip key={list} radio chosen={model.list === list} onClick={() => props.onChange(withList(demand, list))}>
            {t(`spells.classes.${list}`)}
          </Chip>
        ))}
      </Group>
      {model.abilities.length > 0 && (
        <Group label={t('characters.choices.spellAbility')}>
          {model.abilities.map((ability) => (
            <Chip
              key={ability}
              radio
              chosen={model.ability === ability}
              onClick={() => props.onChange(withAbility(demand, ability))}
            >
              {t(`attributes.${ability}`)}
            </Chip>
          ))}
        </Group>
      )}
      {model.list !== null && (
        <>
          <SpellGroup
            {...props}
            model={model}
            level={0}
            label={t('characters.choices.cantrips', { count: model.cantrips.length, total: source.cantrips })}
            wide={wide}
          />
          <SpellGroup
            {...props}
            model={model}
            level={source.spellLevel}
            label={t('characters.choices.spellsOfLevel', {
              level: source.spellLevel,
              count: model.spells.length,
              total: source.spells,
            })}
            wide={wide}
          />
        </>
      )}
    </section>
  );
}

function SpellGroup(props: {
  readonly demand: ChoiceDemand;
  readonly model: SpellChoiceModel;
  readonly spells: readonly SpellOption[];
  readonly level: number;
  readonly label: string;
  readonly wide: boolean;
  readonly onChange: (selection: FeatureSelection) => void;
}) {
  const t = useTranslations('characters.choices');
  const { demand } = props;
  const full = isFull(demand, props.level);
  const chosen = new Set(demand.picks.map(({ id }) => id));
  return (
    <Group label={props.label}>
      {offeredSpells(props.model, { spells: props.spells, level: props.level, wide: props.wide }).map((spell) => (
        <span key={spell.id} className="flex items-center">
          <Chip
            chosen={chosen.has(spell.id)}
            disabled={!chosen.has(spell.id) && full}
            onClick={() => props.onChange(toggledSpell(demand, spell))}
          >
            {spell.name}
          </Chip>
          <RuleTooltip
            kind="spell"
            slug={slugOfPick(spell)}
            edition={demand.feature.edition}
            href={compendiumHref({ kind: 'spell', slug: slugOfPick(spell), edition: demand.feature.edition })}
            newTab
            className="grid size-8 place-items-center text-muted-foreground hover:text-buff-foreground"
          >
            <Info aria-hidden className="size-4" />
            <span className="sr-only">{t('details', { name: spell.name })}</span>
          </RuleTooltip>
        </span>
      ))}
    </Group>
  );
}

function Group(props: { readonly label: string; readonly children: ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">{props.label}</p>
      <div role="group" aria-label={props.label} className="flex flex-wrap gap-2">
        {props.children}
      </div>
    </div>
  );
}

function Chip(props: {
  readonly chosen: boolean;
  readonly onClick: () => void;
  readonly children: ReactNode;
  readonly radio?: boolean;
  readonly disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role={props.radio === true ? 'radio' : 'checkbox'}
      aria-checked={props.chosen}
      disabled={props.disabled}
      onClick={props.onClick}
      className={cn(CHIP, props.chosen ? CHOSEN : OPEN)}
    >
      {props.chosen && <Check aria-hidden className="size-3.5" />}
      {props.children}
    </button>
  );
}
