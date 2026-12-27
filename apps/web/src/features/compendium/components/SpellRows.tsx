import type { SpellSummary } from '@dnd/application';
import { Clock, Crosshair } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { compendiumHref } from '../compendiumLinks';
import { EntryBadges } from './EntryBadges';
import { RuleTooltip } from './RuleTooltip';
import { SpellFlags } from './SpellFlags';

export function SpellRows(props: { readonly spells: readonly SpellSummary[]; readonly campaignId?: string }) {
  const { campaignId } = props;
  return props.spells.map((spell) => (
    <SpellRow
      key={spell.id}
      spell={spell}
      showEdition={campaignId === undefined}
      href={compendiumHref({ kind: 'spell', slug: spell.slug, edition: spell.edition, campaignId })}
    />
  ));
}

function SpellRow(props: { readonly spell: SpellSummary; readonly href: string; readonly showEdition: boolean }) {
  const { spell, href } = props;
  const t = useTranslations('spells');
  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3 sm:grid-cols-[minmax(0,2fr)_7rem_minmax(0,1fr)_minmax(0,1fr)_3.5rem] sm:px-5">
      <div className="min-w-0">
        <span className="flex flex-wrap items-center gap-x-2">
          <RuleTooltip
            kind="spell"
            slug={spell.slug}
            edition={spell.edition}
            href={href}
            className="font-medium text-heading underline decoration-border decoration-dotted underline-offset-4 hover:text-buff-foreground hover:decoration-primary"
          >
            {spell.name}
          </RuleTooltip>
          <EntryBadges edition={spell.edition} source={spell.source} showEdition={props.showEdition} />
        </span>
        <p className="truncate text-xs text-muted-foreground">
          {t(`schools.${spell.school}`)} · {spell.classes.map((spellClass) => t(`classes.${spellClass}`)).join(', ')}
        </p>
      </div>
      <span className="justify-self-end text-sm text-buff-foreground sm:justify-self-start">
        {t('level', { level: spell.level })}
      </span>
      <span className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:flex">
        <Clock aria-hidden className="size-3.5 shrink-0" />
        <span className="truncate">{spell.castingTime}</span>
      </span>
      <span className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:flex">
        <Crosshair aria-hidden className="size-3.5 shrink-0" />
        <span className="truncate">{spell.range}</span>
      </span>
      <span className="col-start-2 row-start-2 justify-self-end sm:col-start-auto sm:row-start-auto">
        <SpellFlags ritual={spell.ritual} concentration={spell.concentration} />
      </span>
    </li>
  );
}
