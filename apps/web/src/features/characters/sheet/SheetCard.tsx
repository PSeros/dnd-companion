import type { CharacterView } from '@dnd/application';
import { characterLevelOf, MAX_CHARACTER_LEVEL } from '@dnd/domain';
import { ArrowUpCircle, Footprints, Heart, Pencil, Shield, UserRound, Zap } from 'lucide-react';
import type { Route } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { speedText } from '../../compendium/presenters/characterOptionLabels';
import { characterLine } from '../characterLabels';
import { DeleteCharacterButton } from '../components/DeleteCharacterButton';
import { Button } from '@/components/ui/button';
import { signed } from '../wizard/wizardLabels';
import { portraitUrl } from './portraitUrl';
import { PortraitControls } from './PortraitControls';
import { EditableOnly } from './SheetAccess';

/** Die Charakterkarte links: Bild, Name und was man im Spiel ständig braucht – sie bleibt bei jedem Reiter stehen. */
export function SheetCard({ view }: { readonly view: CharacterView }) {
  const t = useTranslations();
  const { character, summary } = view;
  const url = portraitUrl(summary);
  return (
    <aside
      aria-label={t('characters.sheet.card')}
      className="overflow-hidden rounded-2xl border border-buff-border bg-card"
    >
      <div className="relative aspect-[3/4] border-b border-buff-border bg-gradient-to-br from-secondary to-card">
        {url === null ? (
          <UserRound aria-hidden className="absolute inset-0 m-auto size-28 text-buff-border" strokeWidth={1} />
        ) : (
          <Image
            src={url}
            alt={t('characters.sheet.portraitAlt', { name: character.name })}
            fill
            unoptimized
            className="object-cover"
          />
        )}
        <EditableOnly>
          <div className="absolute top-3 right-3">
            <PortraitControls characterId={character.id} hasPortrait={url !== null} />
          </div>
        </EditableOnly>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/85 to-transparent px-4 pt-12 pb-3">
          <h1 className="font-display text-3xl font-semibold text-heading">{character.name}</h1>
          <p className="text-sm text-foreground/85">{characterLine(summary)}</p>
          <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="rounded border border-input px-1.5 py-0.5 text-muted-foreground">
              {t(`editions.${character.edition}`)}
            </span>
            {view.campaign !== null && (
              <Link
                href={`/campaigns/${view.campaign.id}/heroes` as Route}
                className="rounded border border-buff-border px-1.5 py-0.5 text-buff-foreground hover:bg-secondary"
              >
                {view.campaign.name}
              </Link>
            )}
          </p>
        </div>
      </div>
      <CardValues view={view} />
    </aside>
  );
}

function CardValues({ view }: { readonly view: CharacterView }) {
  const t = useTranslations();
  const { character, sheet } = view;
  if (sheet === null) {
    return <p className="p-4 text-sm text-muted-foreground">{t('characters.sheetUnavailable')}</p>;
  }
  const { state } = character;
  const casting = sheet.spellcasting[0];
  const hitDice = sheet.hitDice.reduce((sum, pool) => sum + pool.total, 0);
  const spentDice = Object.values(state.hitDiceSpent).reduce((sum, spent) => sum + (spent ?? 0), 0);
  return (
    <div className="space-y-4 p-4">
      <section aria-labelledby="hit-points">
        <div className="flex items-baseline justify-between">
          <span id="hit-points" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <Heart aria-hidden className="size-4 text-destructive" />
            {t('characters.sheet.hitPoints')}
          </span>
          <span className="text-2xl font-semibold text-heading">
            {state.hitPoints} <span className="text-sm text-muted-foreground">/ {sheet.hitPoints.maximum}</span>
          </span>
        </div>
        <div
          role="progressbar"
          aria-labelledby="hit-points"
          aria-valuemin={0}
          aria-valuemax={sheet.hitPoints.maximum}
          aria-valuenow={state.hitPoints}
          className="mt-2 h-2 rounded-full bg-border"
        >
          <div
            className="h-2 rounded-full bg-destructive"
            style={{ width: `${Math.round((state.hitPoints / Math.max(1, sheet.hitPoints.maximum)) * 100)}%` }}
          />
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">
          {t('characters.sheet.temporaryHitPoints', { value: state.temporaryHitPoints })}
        </p>
      </section>
      <dl className="grid grid-cols-3 gap-2 text-center">
        <StatTile
          icon={<Shield aria-hidden className="mx-auto size-4.5 text-buff-foreground" />}
          label={t('characters.sheet.armorClass')}
          value={String(sheet.armorClass)}
        />
        <StatTile
          icon={<Zap aria-hidden className="mx-auto size-4.5 text-buff-foreground" />}
          label={t('characters.sheet.initiative')}
          value={signed(sheet.initiative.modifier)}
        />
        <StatTile
          icon={<Footprints aria-hidden className="mx-auto size-4.5 text-buff-foreground" />}
          label={t('characters.sheet.speed')}
          value={speedText(sheet.speed)}
        />
      </dl>
      <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1.5 text-sm">
        <dt className="text-muted-foreground">{t('characters.preview.proficiencyBonus')}</dt>
        <dd className="text-right text-heading">{signed(sheet.proficiencyBonus)}</dd>
        <dt className="text-muted-foreground">{t('characters.sheet.passivePerception')}</dt>
        <dd className="text-right text-heading">{sheet.skills.perception.passive}</dd>
        {casting !== undefined && (
          <>
            <dt className="text-muted-foreground">{t('characters.sheet.spellSaveDc')}</dt>
            <dd className="text-right text-heading">{casting.saveDc}</dd>
            <dt className="text-muted-foreground">{t('characters.sheet.spellAttack')}</dt>
            <dd className="text-right text-heading">{signed(casting.attackBonus)}</dd>
          </>
        )}
        <dt className="text-muted-foreground">{t('characters.sheet.hitDiceTotal')}</dt>
        <dd className="text-right text-heading">
          {hitDice - spentDice} / {hitDice} {sheet.hitDice.map((pool) => `W${pool.die}`).join(' + ')}
        </dd>
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-sm">
        <span className="text-muted-foreground">
          {sheet.conditions.length === 0
            ? t('characters.sheet.noConditions')
            : sheet.conditions.map((condition) => t(`characters.sheet.conditionNames.${condition}`)).join(', ')}
          {sheet.exhaustion > 0 && ` · ${t('characters.sheet.exhaustion', { level: sheet.exhaustion })}`}
        </span>
        {state.inspiration && (
          <span className="rounded-full border border-primary bg-secondary px-2.5 py-0.5 text-xs text-secondary-foreground">
            {t('characters.sheet.inspiration')}
          </span>
        )}
      </div>
      <EditableOnly>
        <div className="flex flex-wrap items-center gap-2 border-t pt-3">
          {characterLevelOf(character.build) < MAX_CHARACTER_LEVEL && (
            <Button asChild size="sm">
              <Link href={`/characters/${character.id}/level-up` as Route}>
                <ArrowUpCircle aria-hidden />
                {t('characters.sheet.levelUp')}
              </Link>
            </Button>
          )}
          <Button asChild size="sm" variant="outline">
            <Link href={`/characters/${character.id}/edit` as Route}>
              <Pencil aria-hidden />
              {t('characters.sheet.edit')}
            </Link>
          </Button>
          <span className="ml-auto">
            <DeleteCharacterButton characterId={character.id} />
          </span>
        </div>
      </EditableOnly>
    </div>
  );
}

function StatTile(props: { readonly icon: ReactNode; readonly label: string; readonly value: string }) {
  return (
    <div className="rounded-xl border px-1 py-2">
      <dt>
        {props.icon}
        <span className="sr-only">{props.label}</span>
      </dt>
      <dd className="text-xl font-semibold text-heading">{props.value}</dd>
    </div>
  );
}
