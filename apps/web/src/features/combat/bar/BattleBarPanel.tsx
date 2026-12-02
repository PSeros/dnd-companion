'use client';

import type { BattleBarToken, BattleBarView } from '@dnd/application';
import { ChevronRight, SkipForward, Swords } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Fragment, type ReactNode } from 'react';
import { PortraitImage } from '../../characters/components/PortraitImage';
import { cn } from '@/lib/utils';
import { FoeIcon } from '../FoeIcon';
import { useEncounterChange } from '../useEncounterChange';
import { InitiativePromptForm } from './InitiativePromptForm';
import { useFlipAnimation } from './useFlipAnimation';
import { textButton } from '../controlStyles';

export function BattleBarPanel({ bar }: { readonly bar: BattleBarView }) {
  const t = useTranslations('combat.bar');
  const pathname = usePathname();
  const combatPath = `/campaigns/${bar.campaignId}/combat`;
  if (pathname === combatPath || isWaitingForOthers(bar)) {
    return null;
  }
  return (
    <section
      aria-label={t('label')}
      className={cn(
        'sticky bottom-0 z-30 border-t px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.45)] sm:px-6',
        needsAttention(bar) ? 'border-primary bg-secondary' : 'border-buff-border bg-card',
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2">
        {bar.prompts.map((prompt) => (
          <InitiativePromptForm key={prompt.characterId} prompt={prompt} />
        ))}
        {bar.status === 'running' && <TurnRow bar={bar} combatPath={combatPath} />}
        {bar.status === 'initiative' && bar.gameMaster && <PreparingRow combatPath={combatPath} />}
      </div>
    </section>
  );
}

/** Wer nichts eintragen muss, sieht bis zum Start nichts. */
function isWaitingForOthers(bar: BattleBarView): boolean {
  return bar.status === 'initiative' && bar.prompts.length === 0 && !bar.gameMaster;
}

function needsAttention(bar: BattleBarView): boolean {
  const [first] = bar.tokens;
  return bar.prompts.length > 0 || (first?.active === true && first.own);
}

function PreparingRow({ combatPath }: { readonly combatPath: string }) {
  const t = useTranslations('combat.bar');
  return (
    <div className="flex items-center gap-2">
      <Swords aria-hidden className="size-4.5 text-buff-foreground" />
      <strong className="font-display font-semibold text-heading">{t('waitingForInitiative')}</strong>
      <CombatLink href={combatPath} />
    </div>
  );
}

function TurnRow({ bar, combatPath }: { readonly bar: BattleBarView; readonly combatPath: string }) {
  const t = useTranslations('combat.bar');
  const flip = useFlipAnimation(bar.tokens.map((token) => token.key).join());
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
      <div className="flex items-center gap-2 md:w-48 md:shrink-0">
        <Swords aria-hidden className="size-4.5 shrink-0 text-buff-foreground" />
        <strong className="truncate font-display font-semibold text-heading">{useHeadline(bar.tokens[0])}</strong>
        <span className="ml-auto text-sm font-semibold whitespace-nowrap text-buff-foreground md:hidden">
          {t('round', { round: bar.round })}
        </span>
      </div>
      <ol aria-label={t('order')} className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto p-0.5">
        {bar.tokens.map((token) => (
          <Fragment key={token.key}>
            {token.startsNextRound && <RoundMark round={bar.round + 1} />}
            <li ref={flip(token.key)} className="shrink-0">
              <Token token={token} />
            </li>
          </Fragment>
        ))}
      </ol>
      <div className="flex items-center gap-2">
        <span className="hidden text-sm font-semibold whitespace-nowrap text-buff-foreground md:inline">
          {t('round', { round: bar.round })}
        </span>
        {bar.gameMaster && <GameMasterControls bar={bar} combatPath={combatPath} />}
      </div>
    </div>
  );
}

/** Für Mitspieler reicht „Gegner“; ein verborgener Gegner am Zug zeigt gar keine Überschrift, nur die Runde. */
function useHeadline(first: BattleBarToken | undefined): string {
  const t = useTranslations('combat.bar');
  if (first === undefined || !first.active) {
    return t('title');
  }
  if (first.own) {
    return t('yourTurn');
  }
  return first.name === null ? t('foeTurn') : t('namedTurn', { name: first.name });
}

function RoundMark({ round }: { readonly round: number }) {
  const t = useTranslations('combat.bar');
  return (
    <li
      aria-label={t('nextRound', { round })}
      className="shrink-0 border-x border-buff-border px-1.5 text-center text-[11px] leading-tight text-muted-foreground"
    >
      {t('roundShort')}
      <br />
      {round}
    </li>
  );
}

function Token({ token }: { readonly token: BattleBarToken }) {
  const t = useTranslations('combat.bar');
  return (
    <span
      role="img"
      aria-label={token.name ?? t('foe')}
      aria-current={token.active ? 'true' : undefined}
      className={cn(
        'relative flex items-center justify-center overflow-hidden rounded-full border-2 text-xs font-bold',
        token.active ? 'size-13 border-primary shadow-[0_0_14px_rgba(214,168,79,0.4)]' : 'size-11',
        !token.active &&
          (token.own
            ? 'border-buff-foreground'
            : token.kind === 'hero'
              ? 'border-buff-border'
              : 'border-condition-border'),
        token.kind === 'foe' ? 'bg-condition text-condition-foreground' : 'bg-card text-buff-foreground',
        token.down && 'opacity-45 grayscale',
      )}
    >
      <TokenFace token={token} />
    </span>
  );
}

function TokenFace({ token }: { readonly token: BattleBarToken }): ReactNode {
  if (token.kind === 'foe' || token.characterId === null) {
    return <FoeIcon className={token.active ? 'size-7' : 'size-6'} />;
  }
  return token.portraitVersion === null ? (
    (token.name ?? '').slice(0, 2).toUpperCase()
  ) : (
    <PortraitImage character={{ id: token.characterId, portraitVersion: token.portraitVersion }} alt="" />
  );
}

function GameMasterControls(props: { readonly bar: BattleBarView; readonly combatPath: string }) {
  const t = useTranslations('combat');
  const { run, pending } = useEncounterChange(props.bar);
  return (
    <div className="ml-auto flex items-center gap-2">
      <CombatLink href={props.combatPath} />
      <button type="button" disabled={pending} onClick={() => run({ kind: 'next' })} className={textButton('primary')}>
        {t('next')}
        <SkipForward aria-hidden className="size-4" />
      </button>
    </div>
  );
}

function CombatLink({ href }: { readonly href: string }) {
  const t = useTranslations('combat.bar');
  return (
    <Link
      href={href as Route}
      aria-label={t('open')}
      className="ml-auto inline-flex size-11 items-center justify-center rounded-lg border border-input bg-muted text-foreground"
    >
      <ChevronRight aria-hidden className="size-4.5" />
    </Link>
  );
}
