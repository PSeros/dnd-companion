import type { CharacterView, WildShapeView } from '@dnd/application';
import {
  type AffectedValue,
  type DerivedSheet,
  challengeRatingText,
  characterLevelOf,
  dyingStatusOf,
  MAX_CHARACTER_LEVEL,
} from '@dnd/domain';
import {
  ArrowUpCircle,
  Footprints,
  Heart,
  PawPrint,
  Shield,
  Skull,
  Target,
  Undo2,
  UserRound,
  X,
  Zap,
} from 'lucide-react';
import type { Route } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Fragment, type ReactNode } from 'react';
import { SpecialSpeeds } from '../../compendium/components/MovementSpeeds';
import { traitRows } from './traitsPresenter';
import { speedText } from '../../compendium/presenters/characterOptionLabels';
import { characterLine } from '../characterLabels';
import { DeathSavesPanel } from '../hitPoints/DeathSavesPanel';
import type { ChargeGainer } from '../hitPoints/ChargeGainOffers';
import { HitPointControls } from '../hitPoints/HitPointControls';
import { RestDialog } from '../hitPoints/RestDialog';
import { restPreview } from '../hitPoints/restPreview';
import { type HealingSlot, SlotHealingControls } from '../hitPoints/SlotHealingControls';
import { Button } from '@/components/ui/button';
import { ChangeButton } from '../spells/ChangeButton';
import { signed } from '../wizard/wizardLabels';
import { CompanionMedallions } from '../companions/CompanionMedallions';
import { companionMedallions } from '../companions/companionPresenter';
import { cn } from '@/lib/utils';
import { AddConditionMenu } from './AddConditionMenu';
import { EffectBadges } from './EffectBadges';
import { effectBadges } from './effectBadgePresenter';
import { EffectNotices } from './EffectNotices';
import { portraitUrl } from './portraitUrl';
import { PortraitUpload } from './PortraitControls';
import { EditableOnly } from './SheetAccess';

/** Die Charakterkarte links: Bild, Name und was man im Spiel ständig braucht – sie bleibt bei jedem Reiter stehen. */
export function SheetCard({ view }: { readonly view: CharacterView }) {
  const t = useTranslations();
  const { character, summary } = view;
  const url = portraitUrl(summary);
  const shape = view.wildShape?.active ?? null;
  const dying = dyingStatusOf(character.state);
  const badges = effectBadges({ effects: character.state.effects, dying }, t);
  return (
    <aside
      aria-label={t('characters.sheet.card')}
      className={cn(
        'relative overflow-hidden rounded-2xl border border-buff-border bg-card',
        shape !== null && 'border-primary ring-1 ring-primary',
        dying !== null && 'border-condition-border',
      )}
    >
      <div className="relative aspect-[3/4] border-b border-buff-border bg-gradient-to-br from-secondary to-card">
        {shape === null ? (
          <Portrait url={url} name={character.name} dead={dying === 'dead'} down={dying !== null} />
        ) : (
          <>
            <PawPrint aria-hidden className="absolute inset-0 m-auto size-28 text-buff-border" strokeWidth={1} />
            <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full border border-buff-border bg-background/80 py-1 pr-3 pl-1 text-sm">
              <span className="relative flex size-7 items-center justify-center overflow-hidden rounded-full border border-buff-border bg-secondary">
                {url === null ? (
                  <UserRound aria-hidden className="size-4 text-muted-foreground" />
                ) : (
                  <Image src={url} alt="" fill unoptimized className="object-cover" />
                )}
              </span>
              {character.name}
            </span>
          </>
        )}
        <EffectBadges characterId={character.id} badges={badges} belowTopLeft={shape !== null || dying === 'dead'} />
        <FirstPortraitUpload characterId={character.id} url={url} />
        {character.companions.length > 0 && (
          <CompanionMedallions characterId={character.id} medallions={companionMedallions(character.companions)} />
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/85 to-transparent px-4 pt-12 pb-3">
          {shape === null ? (
            <>
              <h1 className="font-display text-3xl font-semibold text-heading">{character.name}</h1>
              <p className="text-sm text-foreground/85">{characterLine(summary)}</p>
            </>
          ) : (
            <ShapeTitle shape={shape} />
          )}
          <CardBadges view={view} />
        </div>
      </div>
      <CardValues view={view} />
      <EditableOnly>
        <EffectNotices characterId={character.id} characterName={character.name} effects={character.state.effects} />
      </EditableOnly>
    </aside>
  );
}

/** Nur das erste Bild kommt über die Karte; ändern und entfernen liegen in den Einstellungen. */
function FirstPortraitUpload(props: { readonly characterId: string; readonly url: string | null }) {
  return props.url !== null ? null : (
    <EditableOnly>
      <div className="absolute top-3 right-3">
        <PortraitUpload characterId={props.characterId} />
      </div>
    </EditableOnly>
  );
}

/** Bei 0 TP wird das Bild grau und ein Totenkopf liegt darüber – deutlicher, wenn der Charakter tot ist. */
function Portrait(props: {
  readonly url: string | null;
  readonly name: string;
  readonly down: boolean;
  readonly dead: boolean;
}) {
  const t = useTranslations('characters');
  const tone = cn(props.down && 'grayscale brightness-[.55]', props.dead && 'brightness-[.35]');
  return (
    <>
      {props.url === null && !props.down && (
        <UserRound aria-hidden className="absolute inset-0 m-auto size-28 text-buff-border" strokeWidth={1} />
      )}
      {props.url !== null && (
        <Image
          src={props.url}
          alt={t('sheet.portraitAlt', { name: props.name })}
          fill
          unoptimized
          className={cn('object-cover', tone)}
        />
      )}
      {props.down && (
        <Skull
          aria-hidden
          strokeWidth={1.25}
          className={cn(
            'absolute inset-x-0 top-[18%] mx-auto size-32 text-heading',
            props.dead ? 'opacity-85' : 'opacity-40',
          )}
        />
      )}
      {props.dead && (
        <span className="absolute top-3 left-3 rounded-full border border-condition-border bg-condition px-2.5 py-0.5 text-xs font-semibold tracking-widest text-condition-foreground uppercase">
          {t('hitPoints.dead')}
        </span>
      )}
    </>
  );
}

/** In Tiergestalt steht die Gestalt groß auf der Karte, der Charakter klein oben links. */
function ShapeTitle({ shape }: { readonly shape: NonNullable<WildShapeView['active']> }) {
  const t = useTranslations();
  return (
    <>
      <p className="text-[11px] tracking-widest text-buff-foreground uppercase">{t('characters.wildShape.inShape')}</p>
      <h1 className="font-display text-3xl font-semibold text-heading">{shape.monster?.name ?? shape.shape.name}</h1>
      {shape.monster !== null && (
        <p className="text-sm text-foreground/85">
          {shape.monster.typeText} ·{' '}
          {t('monsters.challenge', { value: challengeRatingText(shape.monster.challengeRating) })}
        </p>
      )}
    </>
  );
}

function CardBadges({ view }: { readonly view: CharacterView }) {
  const t = useTranslations();
  return (
    <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
      <span className="rounded border border-input px-1.5 py-0.5 text-muted-foreground">
        {t(`editions.${view.character.edition}`)}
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
  const affected = (value: AffectedValue) => sheet.affectedValues.includes(value);
  return (
    <div className="space-y-4 p-4">
      <HitPointsSection view={view} sheet={sheet} />
      <ConcentrationAndConditions character={character} />
      <dl className="grid grid-cols-3 gap-2 text-center">
        <StatTile
          icon={<Shield aria-hidden className="mx-auto size-4.5 text-buff-foreground" />}
          label={t('characters.sheet.armorClass')}
          value={String(sheet.armorClass)}
          affected={affected('armorClass')}
        />
        <StatTile
          icon={<Zap aria-hidden className="mx-auto size-4.5 text-buff-foreground" />}
          label={t('characters.sheet.initiative')}
          value={signed(sheet.initiative.modifier)}
          affected={affected('initiative')}
        />
        <StatTile
          icon={<Footprints aria-hidden className="mx-auto size-4.5 text-buff-foreground" />}
          label={t('characters.sheet.speed')}
          value={speedText(sheet.speed)}
          affected={affected('speed')}
          extra={
            Object.keys(sheet.otherSpeeds).length > 0 && (
              <span className="flex flex-wrap justify-center gap-x-2 text-xs font-normal text-muted-foreground">
                <SpecialSpeeds speeds={sheet.otherSpeeds} />
              </span>
            )
          }
        />
      </dl>
      {view.wildShape?.active != null && (
        <ChangeButton
          characterId={character.id}
          request={{ kind: 'wildShape', change: { kind: 'revert' } }}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-buff-border bg-secondary font-semibold text-secondary-foreground hover:bg-secondary/70"
        >
          <Undo2 aria-hidden className="size-4.5" />
          {t('characters.wildShape.revert')}
        </ChangeButton>
      )}
      <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1.5 text-sm">
        <dt className="text-muted-foreground">{t('characters.preview.proficiencyBonus')}</dt>
        <dd className="text-right text-heading">{signed(sheet.proficiencyBonus)}</dd>
        <dt className="text-muted-foreground">{t('characters.sheet.passivePerception')}</dt>
        <ListValue affected={affected('passivePerception')}>{sheet.skills.perception.passive}</ListValue>
        {casting !== undefined && (
          <>
            <dt className="text-muted-foreground">{t('characters.sheet.spellSaveDc')}</dt>
            <ListValue affected={affected('spellSaveDc')}>{casting.saveDc}</ListValue>
            <dt className="text-muted-foreground">{t('characters.sheet.spellAttack')}</dt>
            <ListValue affected={affected('spellAttack')}>{signed(casting.attackBonus)}</ListValue>
          </>
        )}
        <dt className="text-muted-foreground">{t('characters.sheet.hitDiceTotal')}</dt>
        <dd className="text-right text-heading">
          {hitDice - spentDice} / {hitDice} {sheet.hitDice.map((pool) => `W${pool.die}`).join(' + ')}
        </dd>
        {traitRows(sheet, t).map((row) => (
          <Fragment key={row.key}>
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="text-right text-heading">{row.value}</dd>
          </Fragment>
        ))}
      </dl>
      <ExhaustionAndInspiration exhaustion={sheet.exhaustion} inspiration={state.inspiration} />
      {characterLevelOf(character.build) < MAX_CHARACTER_LEVEL && (
        <EditableOnly>
          <div className="border-t pt-3">
            <Button asChild size="sm">
              <Link href={`/characters/${character.id}/level-up` as Route}>
                <ArrowUpCircle aria-hidden />
                {t('characters.sheet.levelUp')}
              </Link>
            </Button>
          </div>
        </EditableOnly>
      )}
    </div>
  );
}

/** Was nicht als Zeichen am Bild steht */
function ExhaustionAndInspiration(props: { readonly exhaustion: number; readonly inspiration: boolean }) {
  const t = useTranslations('characters.sheet');
  if (props.exhaustion === 0 && !props.inspiration) {
    return null;
  }
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-sm">
      <span className="text-muted-foreground">
        {props.exhaustion > 0 && t('exhaustion', { level: props.exhaustion })}
      </span>
      {props.inspiration && (
        <span className="rounded-full border border-primary bg-secondary px-2.5 py-0.5 text-xs text-secondary-foreground">
          {t('inspiration')}
        </span>
      )}
    </div>
  );
}

/** Golden, solange eine aktive Wirkung den Wert verändert */
function ListValue(props: { readonly affected: boolean; readonly children: ReactNode }) {
  const t = useTranslations('characters.sheet');
  return (
    <dd className={cn('text-right', props.affected ? 'text-buff-foreground' : 'text-heading')}>
      {props.children}
      {props.affected && <span className="sr-only"> ({t('affected')})</span>}
    </dd>
  );
}

/** Zusammen in einer Zeile; die Spielleitung sieht ohne Konzentration gar nichts davon. */
function ConcentrationAndConditions({ character }: { readonly character: CharacterView['character'] }) {
  const { id, state } = character;
  return (
    <div className="flex flex-wrap items-center gap-2 empty:hidden">
      {state.concentratingOn !== null && <ConcentrationChip characterId={id} spell={state.concentratingOn} />}
      <EditableOnly>
        <AddConditionMenu characterId={id} effects={state.effects} />
      </EditableOnly>
    </div>
  );
}

function ConcentrationChip(props: { readonly characterId: string; readonly spell: string }) {
  const t = useTranslations('characters.hitPoints');
  return (
    <p className="inline-flex items-center gap-1.5 rounded-full border border-buff-border bg-buff py-0.5 pr-1 pl-2.5 text-xs text-buff-foreground">
      <Target aria-hidden className="size-3.5" />
      {t('concentration', { spell: props.spell })}
      <ChangeButton
        characterId={props.characterId}
        request={{ kind: 'state', change: { kind: 'endConcentration' } }}
        label={t('endConcentration')}
        className="inline-flex size-6 items-center justify-center rounded-full hover:bg-secondary"
      >
        <X aria-hidden className="size-3.5" />
      </ChangeButton>
    </p>
  );
}

/**
 * 2014 übernimmt die Tiergestalt eigene Trefferpunkte – dann steht die Gestalt oben und der Charakter klein darunter.
 * Temporäre TP erscheinen golden am Ende der Leiste. Darunter: Betrag eintippen, bei 0 TP die Todesrettungswürfe.
 */
function HitPointsSection({ view, sheet }: { readonly view: CharacterView; readonly sheet: DerivedSheet }) {
  const t = useTranslations();
  const { character } = view;
  const { state, name } = character;
  const maximum = sheet.hitPoints.maximum;
  const shape = view.wildShape?.active?.shape ?? null;
  const dying = dyingStatusOf(state);
  const rest = (
    <RestDialog characterId={character.id} preview={restPreview(character, { sheet, inventory: view.inventory }, t)} />
  );
  return (
    <section aria-label={t('characters.sheet.hitPoints')} className="space-y-2.5">
      {shape?.hitPoints != null ? (
        <>
          <HitPointBar
            id="hit-points-form"
            label={t('characters.wildShape.hitPointsOf', { name: shape.name })}
            icon={<PawPrint aria-hidden className="size-4 text-buff-foreground" />}
            current={shape.hitPoints.current}
            maximum={shape.hitPoints.maximum}
            temporary={0}
            tone="form"
            action={rest}
          />
          <HitPointBar
            id="hit-points"
            label={t('characters.wildShape.hitPointsOf', { name })}
            icon={<Heart aria-hidden className="size-4 text-destructive" />}
            current={state.hitPoints}
            maximum={maximum}
            maximumAffected={sheet.affectedValues.includes('hitPointMaximum')}
            temporary={state.temporaryHitPoints}
            tone="resting"
          />
        </>
      ) : (
        <HitPointBar
          id="hit-points"
          label={t('characters.sheet.hitPoints')}
          icon={<Heart aria-hidden className="size-4 text-destructive" />}
          current={state.hitPoints}
          maximum={maximum}
          maximumAffected={sheet.affectedValues.includes('hitPointMaximum')}
          temporary={state.temporaryHitPoints}
          tone="own"
          action={rest}
        />
      )}
      {dying !== null && <DeathSavesPanel characterId={character.id} saves={state.deathSaves} status={dying} />}
      <HitPointControls
        characterId={character.id}
        edition={character.edition}
        concentratingOn={state.concentratingOn}
        gainers={chargeGainersOf(view.inventory)}
      />
      <WildShapeHealing view={view} sheet={sheet} />
    </section>
  );
}

/** Nur, was Ladungen aus Schaden sammelt; ohne Beschreibung, die der Client dafür nicht braucht */
function chargeGainersOf(inventory: CharacterView['inventory']): ChargeGainer[] {
  return inventory.entries.flatMap(({ entry, item }) =>
    item?.charges?.gainOnDamage === undefined ? [] : [{ entry, item: { ...item, description: '' } }],
  );
}

/** Kampf-Tiergestalt: nur verwandelt und solange noch ein Platz übrig ist */
function WildShapeHealing({ view, sheet }: { readonly view: CharacterView; readonly sheet: DerivedSheet }) {
  const t = useTranslations('characters.sheet');
  const healing = view.wildShape?.slotHealing ?? null;
  if (view.wildShape?.active == null || healing === null) {
    return null;
  }
  const slots = sheet.resources.flatMap(({ pool, remaining }): HealingSlot[] => {
    if (pool.kind === 'feature' || remaining === 0) {
      return [];
    }
    const grade = t('slotLevel', { level: pool.slotLevel });
    const label = pool.kind === 'pactMagic' ? t('pactSlots', { grade }) : grade;
    return [{ poolId: pool.id, label, level: pool.slotLevel, remaining }];
  });
  return slots.length === 0 ? null : (
    <SlotHealingControls characterId={view.character.id} name={healing.name} die={healing.die} slots={slots} />
  );
}

const BAR_TONES = {
  own: { bar: 'h-2 bg-destructive', value: 'text-2xl' },
  form: { bar: 'h-2 bg-primary', value: 'text-2xl' },
  resting: { bar: 'h-1 bg-destructive/60', value: 'text-sm' },
} as const;

function HitPointBar(props: {
  readonly id: string;
  readonly label: string;
  readonly icon: ReactNode;
  readonly current: number;
  readonly maximum: number;
  readonly maximumAffected?: boolean;
  readonly temporary: number;
  readonly tone: keyof typeof BAR_TONES;
  /** Neben dem Wert, etwa das Mond-Icon zum Rasten */
  readonly action?: ReactNode;
}) {
  const { id } = props;
  const tone = BAR_TONES[props.tone];
  const total = Math.max(1, props.maximum + props.temporary);
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span id={id} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
          {props.icon}
          {props.label}
        </span>
        <span className="inline-flex items-center gap-2.5">
          <span className={cn('font-semibold text-heading', tone.value)}>
            {props.current}{' '}
            <span className={cn('text-sm', props.maximumAffected ? 'text-buff-foreground' : 'text-muted-foreground')}>
              / {props.maximum}
            </span>
            {props.temporary > 0 && <span className="ml-1 text-base text-buff-foreground">+{props.temporary}</span>}
          </span>
          {props.action}
        </span>
      </div>
      <div
        role="progressbar"
        aria-labelledby={id}
        aria-valuemin={0}
        aria-valuemax={props.maximum}
        aria-valuenow={props.current}
        className={cn('mt-2 flex overflow-hidden rounded-full bg-border', tone.bar.split(' ')[0])}
      >
        <div className={tone.bar} style={{ width: `${Math.round((props.current / total) * 100)}%` }} />
        {props.temporary > 0 && (
          <div
            className={cn(tone.bar.split(' ')[0], 'bg-buff-foreground')}
            style={{ width: `${Math.round((props.temporary / total) * 100)}%` }}
          />
        )}
      </div>
    </div>
  );
}

function StatTile(props: {
  readonly icon: ReactNode;
  readonly label: string;
  readonly value: string;
  readonly affected: boolean;
  /** Was unter dem Wert steht, etwa Flug- und Kletterraten */
  readonly extra?: ReactNode;
}) {
  const t = useTranslations('characters.sheet');
  return (
    <div className={cn('rounded-xl border px-1 py-2', props.affected && 'border-buff-border bg-secondary')}>
      <dt>
        {props.icon}
        <span className="sr-only">{props.label}</span>
      </dt>
      <dd className={cn('text-xl font-semibold', props.affected ? 'text-buff-foreground' : 'text-heading')}>
        {props.value}
        {props.affected && <span className="sr-only"> ({t('affected')})</span>}
        {props.extra}
      </dd>
    </div>
  );
}
