'use client';

import type { EncounterView } from '@dnd/application';
import { Bookmark, Plus, Send, SkipBack, SkipForward } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { FoeImportDialog } from '../import/FoeImportDialog';
import { shownRowOf } from '../encounterPresenter';
import { useEncounterChange } from '../useEncounterChange';
import { AmountField } from './AmountField';
import { CombatantTable } from './CombatantTable';
import { ConditionMenu } from '../../shared/ConditionMenu';
import { DetailPanel } from './DetailPanel';
import { EndEncounterButton } from './EndEncounterButton';
import { FoeSearch } from './FoeSearch';
import { RollFoeInitiativeButton } from './RollFoeInitiativeButton';
import { iconButton, textButton } from '../controlStyles';

const BULK_AMOUNTS = ['damage', 'heal', 'temporaryHitPoints'] as const;

/** Der laufende Kampf der Spielleitung: links die Tabelle, rechts der Wertekasten dessen, der dran oder gewählt ist */
export function EncounterBoard(props: { readonly campaignId: string; readonly view: EncounterView }) {
  const t = useTranslations('combat');
  const { campaignId, view } = props;
  const commands = useEncounterChange({ campaignId, encounterId: view.id });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [lastTurn, setLastTurn] = useState(view.turnId);
  const [picks, setPicks] = useState<readonly string[]>([]);
  if (view.turnId !== lastTurn) {
    setLastTurn(view.turnId);
    setSelectedId(null);
  }
  const shownId = selectedId ?? view.turnId;
  const shown = shownRowOf(view.rows, shownId);
  const livePicks = picks.filter((id) => view.rows.some((row) => row.id === id));
  const togglePick = (id: string) =>
    setPicks(livePicks.includes(id) ? livePicks.filter((other) => other !== id) : [...livePicks, id]);
  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-wrap items-center gap-3">
        <h1 className="font-display text-2xl font-semibold sm:text-3xl">{view.name}</h1>
        <span className="rounded-full border border-buff-border bg-buff px-2.5 py-1 font-semibold text-buff-foreground">
          {t('round', { round: view.round })}
        </span>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Link
            href={`/campaigns/${campaignId}/combat/saved` as Route}
            aria-label={t('saved.title')}
            className={iconButton('neutral')}
          >
            <Bookmark aria-hidden className="size-4.5" />
          </Link>
          {view.canRequestInitiative && (
            <button
              type="button"
              disabled={commands.pending}
              onClick={() => commands.run({ kind: 'requestInitiative' })}
              className={textButton('buff')}
            >
              <Send aria-hidden className="size-4" />
              {t('setup.requestInitiative')}
            </button>
          )}
          <RollFoeInitiativeButton rows={view.rows} commands={commands} />
          <AddDialog campaignId={campaignId} view={view} commands={commands} />
          <EndEncounterButton campaignId={campaignId} />
          <button
            type="button"
            aria-label={t('previous')}
            disabled={commands.pending}
            onClick={() => commands.run({ kind: 'previous' })}
            className={iconButton('neutral')}
          >
            <SkipBack aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            disabled={commands.pending}
            onClick={() => commands.run({ kind: 'next' })}
            className={textButton('primary')}
          >
            {t('next')}
            <SkipForward aria-hidden className="size-4" />
          </button>
        </div>
      </header>
      {commands.error !== null && (
        <p role="alert" className="text-sm text-destructive">
          {commands.error}
        </p>
      )}
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,38rem)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-2.5">
          <CombatantTable
            rows={view.rows}
            turnId={view.turnId}
            selectedId={shown?.id ?? null}
            picks={livePicks}
            commands={commands}
            onSelect={setSelectedId}
            onTogglePick={togglePick}
          />
          {livePicks.length > 0 && (
            <BulkBar picks={livePicks} conditions={view.conditions} commands={commands} onDone={() => setPicks([])} />
          )}
        </div>
        <DetailPanel
          row={shown}
          conditions={view.conditions}
          heroConditions={view.heroConditions}
          log={view.log}
          commands={commands}
        />
      </div>
    </div>
  );
}

function BulkBar(props: {
  readonly picks: readonly string[];
  readonly conditions: readonly string[];
  readonly commands: ReturnType<typeof useEncounterChange>;
  readonly onDone: () => void;
}) {
  const t = useTranslations('combat');
  const { picks, commands } = props;
  return (
    <section
      aria-label={t('bulk.label')}
      className="flex flex-wrap items-center gap-2 rounded-2xl border border-primary bg-secondary px-3 py-2"
    >
      <strong className="mr-auto font-semibold text-buff-foreground">{t('bulk.count', { count: picks.length })}</strong>
      <AmountField
        kinds={BULK_AMOUNTS}
        target={t('bulk.target')}
        disabled={commands.pending}
        onApply={(kind, amount, done) =>
          commands.run({ kind, ids: picks, amount }, () => {
            done();
            props.onDone();
          })
        }
      />
      <ConditionMenu
        conditions={props.conditions}
        disabled={commands.pending}
        onPick={(condition) => commands.run({ kind: 'addCondition', ids: picks, condition }, props.onDone)}
      />
    </section>
  );
}

function AddDialog(props: {
  readonly campaignId: string;
  readonly view: EncounterView;
  readonly commands: ReturnType<typeof useEncounterChange>;
}) {
  const t = useTranslations('combat');
  const { commands, view } = props;
  return (
    <Dialog>
      <DialogTrigger aria-label={t('add')} className={iconButton('neutral')}>
        <Plus aria-hidden className="size-4.5" />
      </DialogTrigger>
      <DialogContent aria-describedby={undefined} className="flex max-h-[85vh] flex-col gap-3 sm:max-w-xl">
        <DialogTitle className="font-display text-xl">{t('add')}</DialogTitle>
        {view.absentHeroes.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {view.absentHeroes.map((hero) => (
              <li key={hero.id}>
                <Button
                  variant="outline"
                  disabled={commands.pending}
                  onClick={() => commands.run({ kind: 'addHero', characterId: hero.id, initiative: null })}
                >
                  <Plus aria-hidden />
                  {hero.name}
                </Button>
              </li>
            ))}
          </ul>
        )}
        <FoeSearch
          campaignId={props.campaignId}
          disabled={commands.pending}
          onPick={(option) => commands.run({ kind: 'addFoes', monsterId: option.id, count: 1, initiative: null })}
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <FoeImportDialog target={{ campaignId: props.campaignId, encounterId: view.id }} />
          <DialogClose asChild>
            <Button className="h-11">{t('done')}</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
