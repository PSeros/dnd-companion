import type {
  CastReach,
  CharacterSpellsView,
  CharacterSpellView,
  ComradeView,
  HeroHealth,
  MonsterSummary,
  StateChange,
} from '@dnd/application';
import {
  type ActionTargets,
  ANY_NUMBER_OF_ALLIES,
  type Companion,
  type DerivedSheet,
  type EffectCondition,
  type EntryAction,
  type EntryMechanics,
  healingBonusOf,
  type HitPoints,
  matchesSearch,
  maximumTargets,
  type ResourceValue,
  slotsAbove,
  type Spell,
  type SpellPreparationMode,
  summonActionOf,
  targetsOf,
  type TemporaryHitPointsAction,
  temporaryHitPointsAmount,
} from '@dnd/domain';
import { type HealingChoice, healingAmountOf, missesHealing, wholeNumber } from './healingChoice';
import { healthRing } from '../../campaigns/heroes/heroPresenter';
import { castLevelOf, type CastOption, type ItemCastTarget, itemUseOf } from './castOptions';
import { type SummonModel, summonMaximumOf, summonModelOf } from './summonPresenter';
import {
  type DialogHealing,
  type DialogRoll,
  type DialogSheet,
  healingCastOf,
  healingOf,
  temporaryHitPointsRollOf,
} from './rollPresenter';
import { effectText } from '../../items/editor/effectLabels';
import { hitPointRingOf, ringBackground } from '../companions/companionPresenter';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export const SPELL_FILTERS = [
  'all',
  'cantrips',
  'action',
  'bonusAction',
  'reaction',
  'concentration',
  'ritual',
  'prepared',
] as const;
export type SpellFilter = (typeof SPELL_FILTERS)[number];

export type CastingTiming = 'action' | 'bonusAction' | 'reaction' | 'other';

export interface PoolModel {
  readonly poolId: string;
  readonly remaining: number;
  readonly maximum: number;
}

/** Was der Dialog über einen Zauber mit Wirkung zeigt */
export interface CastDialogModel {
  /** „+1W4 auf Angriffswürfe, +1W4 auf Rettungswürfe · Konzentration, bis zu 1 Minute“ */
  readonly summary: string;
  /** null: Der Eintrag hat keine Ziele, er ruft nur etwas herbei. */
  readonly targets: ActionTargets | null;
  readonly healing: DialogHealing | null;
  /** Temporäre TP, die am Tisch gewürfelt und eingetippt werden (Falsches Leben) */
  readonly enteredTemporaryHitPoints: boolean;
  readonly temporaryHitPointsRoll?: DialogRoll;
  readonly summon: SummonModel | null;
  /** Die Namen, aus denen beim Wirken genau einer gewählt wird; leer ohne Wahl */
  readonly variants: readonly string[];
  /** Zustände, von denen beim Wirken einer endet; leer, wenn nichts oder alles endet */
  readonly conditionChoices: readonly ConditionChoice[];
}

export interface ConditionChoice {
  readonly condition: EffectCondition;
  readonly name: string;
}

/**
 * Was der Dialog wirkt: ein Zauber mit seinen Plätzen, ein Merkmal, das seine Anwendung kostet, oder die Eigenschaft
 * eines Gegenstands mit ihren Ladungen
 */
export interface CastEntryModel {
  readonly target:
    | { readonly kind: 'spell'; readonly spellId: string }
    | { readonly kind: 'feature'; readonly featureId: string }
    | ItemCastTarget;
  readonly name: string;
  readonly level: number;
  readonly concentration: boolean;
  readonly options: readonly CastOption[];
  readonly needsOption: boolean;
  /** Gegenstände: die Ladungen, die noch übrig sind */
  readonly chargesLeft?: number;
}

/** Was im Dialog gerade gewählt ist */
export interface CastChoice extends HealingChoice {
  readonly option: CastOption | undefined;
  readonly temporaryHitPoints: string;
  readonly creatureId: string | null;
  readonly count: string;
  readonly variant: string | null;
  readonly condition: EffectCondition | null;
}

/** Eine Ziel-Kachel im Dialog */
export interface CastTarget {
  readonly id: string;
  readonly name: string;
  readonly initials: string;
  /** Der TP-Ring als CSS-Hintergrund */
  readonly ring: string;
  /** Null, wenn die Abenteuer-Regel keine Zahlen erlaubt */
  readonly hitPoints: string | null;
  /** Gerufene Wesen stehen gestrichelt da. */
  readonly dashed: boolean;
}

/** Wen ein Dialog zur Wahl stellt; die Kameraden lädt er erst beim Öffnen. */
export interface CastTargets {
  /** Der eigene Charakter und seine Wesen */
  readonly own: readonly CastTarget[];
  readonly hasComrades: boolean;
}

export interface SpellRowModel {
  /** Ein Zauber kann für zwei Klassen dastehen – erst mit der Klasse eindeutig. */
  readonly key: string;
  readonly spellId: string;
  readonly className: string;
  readonly name: string;
  readonly level: number;
  readonly meta: string;
  readonly timing: CastingTiming;
  readonly concentration: boolean;
  readonly ritual: boolean;
  readonly missing: boolean;
  readonly ready: boolean;
  readonly alwaysPrepared: boolean;
  /** Nur Zauberbuch-Zauber lassen sich im Reiter vorbereiten. */
  readonly preparable: boolean;
  /** Leer, wenn der Zauber ohne Platz gewirkt wird oder nicht bereit ist */
  readonly castOptions: readonly CastOption[];
  /** Zaubertricks mit Konzentration und Rituale wirken ohne Platz; der Knopf setzt die Konzentration. */
  readonly castsWithoutSlot: boolean;
  /** null: Der Zauber hat keine Wirkung mit Zielen und behält das Feld zum Aufklappen. */
  readonly dialog: CastDialogModel | null;
}

export interface SpellGroupModel {
  readonly level: number;
  readonly title: string;
  readonly slots: PoolModel | null;
  readonly rows: readonly SpellRowModel[];
}

/** Gruppen nach Grad: jeder Grad mit Zaubern oder Plätzen, aufsteigend; Zaubertricks zuerst */
export function spellGroups(spells: CharacterSpellsView, sheet: DerivedSheet, t: Translate): SpellGroupModel[] {
  const slots = sheet.resources.filter(({ pool }) => pool.kind === 'spellSlot');
  const levels = new Set([
    ...spells.entries.map(({ entry }) => entry.spell.level),
    ...slots.map(({ pool }) => (pool.kind === 'spellSlot' ? pool.slotLevel : 0)),
  ]);
  const modeOf = (className: string) => spells.classes.find((summary) => summary.className === className)?.mode ?? null;
  return [...levels]
    .sort((a, b) => a - b)
    .map((level) => ({
      level,
      title: level === 0 ? t('characters.spells.cantrips') : t('characters.spells.grade', { level }),
      slots: slotOf(slots, level),
      rows: spells.entries
        .filter(({ entry }) => entry.spell.level === level)
        .map((view) => spellRow(view, { sheet, mode: modeOf(view.entry.className), t })),
    }));
}

export function matchesSpellFilter(row: SpellRowModel, filter: SpellFilter, query: string): boolean {
  return (query.trim() === '' || matchesSearch(row.name, query)) && FILTERS[filter](row);
}

const FILTERS: Readonly<Record<SpellFilter, (row: SpellRowModel) => boolean>> = {
  all: () => true,
  cantrips: (row) => row.level === 0,
  action: (row) => row.timing === 'action',
  bonusAction: (row) => row.timing === 'bonusAction',
  reaction: (row) => row.timing === 'reaction',
  concentration: (row) => row.concentration,
  ritual: (row) => row.ritual,
  prepared: (row) => row.ready,
};

/** „1 Aktion“, „1 Bonusaktion“, „1 Reaktion, die du ausführst, …“ – alles andere dauert länger. */
export function castingTimingOf(castingTime: string): CastingTiming {
  const normalized = castingTime.trim().toLowerCase();
  if (normalized.startsWith('1 bonusaktion')) {
    return 'bonusAction';
  }
  if (normalized.startsWith('1 reaktion')) {
    return 'reaction';
  }
  return normalized.startsWith('1 aktion') ? 'action' : 'other';
}

function slotOf(slots: readonly ResourceValue[], level: number): PoolModel | null {
  const value = slots.find(({ pool }) => pool.kind === 'spellSlot' && pool.slotLevel === level);
  return value === undefined
    ? null
    : { poolId: value.pool.id, remaining: value.remaining, maximum: value.pool.maximum };
}

function spellRow(
  view: CharacterSpellView,
  context: { readonly sheet: DerivedSheet; readonly mode: SpellPreparationMode | null; readonly t: Translate },
): SpellRowModel {
  const { entry, ready } = view;
  const { level } = entry.spell;
  const facts = factsOf(view.spell);
  const dialog =
    view.spell === null
      ? null
      : castDialogOf(view.spell, { ...context, summons: view.summons, className: entry.className });
  return {
    key: `${entry.className}:${entry.spell.id}`,
    spellId: entry.spell.id,
    className: entry.className,
    name: entry.spell.name,
    level,
    ...facts,
    ready,
    alwaysPrepared: entry.alwaysPrepared,
    preparable: context.mode === 'spellbook' && level > 0 && !entry.alwaysPrepared,
    castOptions: [...freeOptionOf(view, context), ...(ready && level > 0 ? castOptionsFor(level, context) : [])],
    castsWithoutSlot: (level === 0 && (facts.concentration || dialog !== null)) || facts.ritual,
    dialog,
  };
}

/** Fehlt der Zauber im Kompendium, bleibt nur sein Name. */
function factsOf(spell: Spell | null): Pick<SpellRowModel, 'meta' | 'timing' | 'concentration' | 'ritual' | 'missing'> {
  if (spell === null) {
    return { meta: '', timing: 'other', concentration: false, ritual: false, missing: true };
  }
  return {
    meta: [spell.castingTime, spell.range, spell.duration].join(' · '),
    timing: castingTimingOf(spell.castingTime),
    concentration: spell.concentration,
    ritual: spell.ritual,
    missing: false,
  };
}

/** Ein Talent wirkt seinen Zauber auch ohne Platz aus dem eigenen Vorrat (Eingeweihter der Magie). */
function freeOptionOf(
  view: CharacterSpellView,
  context: { readonly sheet: DerivedSheet; readonly t: Translate },
): CastOption[] {
  const value = context.sheet.resources.find(({ pool }) => pool.id === view.freePoolId);
  return value === undefined
    ? []
    : [
        {
          poolId: value.pool.id,
          label: context.t('characters.features.freeCast'),
          remaining: value.remaining,
          slotLevel: null,
        },
      ];
}

function castOptionsFor(level: number, context: { readonly sheet: DerivedSheet; readonly t: Translate }): CastOption[] {
  return context.sheet.resources.flatMap(({ pool, remaining }) => {
    if (pool.kind === 'feature' || pool.slotLevel < level) {
      return [];
    }
    const grade = context.t('characters.spells.grade', { level: pool.slotLevel });
    const label = pool.kind === 'pactMagic' ? context.t('characters.spells.pactOption', { grade }) : grade;
    return [{ poolId: pool.id, label, remaining, slotLevel: pool.slotLevel }];
  });
}

/** null: Der Eintrag hat keine ausgelöste Wirkung. */
export function castDialogOf(
  /** Nur Zauber haben einen Grad; Merkmale und Eigenschaften von Gegenständen lassen ihn weg. */
  entry: Pick<Spell, 'mechanics' | 'duration'> & Partial<Pick<Spell, 'level'>>,
  context: {
    readonly summons: readonly MonsterSummary[];
    readonly sheet: DialogSheet;
    readonly t: Translate;
    /** Die Klasse, für die der Zauber dasteht; ohne zählt die erste zaubernde */
    readonly className?: string;
  },
): CastDialogModel | null {
  const { mechanics } = entry;
  const targets = targetsOf(mechanics);
  const summon = summonActionOf(mechanics);
  if (targets === null && summon === null) {
    return null;
  }
  return {
    targets,
    summary: summaryOf(entry, context),
    healing: healingOf(mechanics, { ...context, isSpell: entry.level !== undefined }),
    enteredTemporaryHitPoints: mechanics.actions.some(
      (action) => action.kind === 'temporaryHitPoints' && action.amount === 'entered',
    ),
    ...temporaryHitPointsRollOf(mechanics, context),
    summon: summon === null ? null : summonModelOf(summon, context),
    variants: mechanics.actions.flatMap((action) =>
      action.kind === 'effect' ? (action.variants ?? []).map(({ name }) => name) : [],
    ),
    conditionChoices: conditionChoicesOf(mechanics, context.t),
  };
}

function conditionChoicesOf(mechanics: EntryMechanics, t: Translate): readonly ConditionChoice[] {
  return mechanics.actions.flatMap((action) =>
    action.kind === 'removeConditions' && action.pick === 'one'
      ? action.conditions.map((condition) => ({ condition, name: conditionName(condition, t) }))
      : [],
  );
}

function conditionName(condition: EffectCondition, t: Translate): string {
  return t(`characters.sheet.conditionNames.${condition}`);
}

/** Zauber aus der Liste: Plätze und, bei Ritualen und Zaubertricks, die Option ohne Platz */
export function spellCastEntry(row: SpellRowModel, t: (key: string) => string): CastEntryModel {
  const withoutSlot: CastOption = {
    poolId: null,
    label: t(row.ritual ? 'asRitual' : 'withoutSlot'),
    remaining: null,
    slotLevel: null,
  };
  return {
    target: { kind: 'spell', spellId: row.spellId },
    name: row.name,
    level: row.level,
    concentration: row.concentration,
    options: row.castsWithoutSlot ? [...row.castOptions, withoutSlot] : row.castOptions,
    needsOption: true,
  };
}

/** Wie viele Ziele der gewählte Platz erlaubt */
export function maximumTargetsOf(dialog: CastDialogModel, level: number, option: CastOption | undefined): number {
  return dialog.targets === null ? 0 : maximumTargets(dialog.targets, castLevelOf(level, option));
}

/** „Jede Kreatur deiner Wahl“ nennt keine Höchstzahl. */
export function isUnlimited(maximum: number): boolean {
  return maximum >= ANY_NUMBER_OF_ALLIES;
}

/** Eine feste Heilung wächst mit dem Platz; gewürfelte bleibt leer. */
export function healingPrefillOf(dialog: CastDialogModel, level: number, option: CastOption | undefined): string {
  const { healing } = dialog;
  if (healing === null || healing.prefill === null) {
    return '';
  }
  const cast = healingCastOf(level, option);
  const bonus = healing.spellHealing === undefined ? 0 : healingBonusOf(healing.spellHealing, cast);
  return String(healing.prefill + healing.perSlotAbove * slotsAbove(cast.cast) + bonus);
}

/** Nur wer auf andere wirken kann, braucht die Kameraden. */
export function needsComrades(dialog: CastDialogModel, targets: CastTargets): boolean {
  return targets.hasComrades && dialog.targets !== null && dialog.targets.self !== true;
}

/** Reichweite „Selbst“ lässt nur den eigenen Charakter als Ziel zu. */
export function reachableTargets(
  dialog: CastDialogModel,
  input: { readonly targets: readonly CastTarget[]; readonly characterId: string },
): readonly CastTarget[] {
  return dialog.targets?.self === true ? input.targets.filter(({ id }) => id === input.characterId) : input.targets;
}

/** Ist der eigene Charakter das einzige mögliche Ziel, ist er gleich gewählt; ein Zauber ohne Ziele wählt niemanden. */
export function initialTargetIds(dialog: CastDialogModel, targets: readonly CastTarget[]): readonly string[] {
  return dialog.targets !== null && targets.length === 1 ? targets.map(({ id }) => id) : [];
}

/** Ohne freien Platz, mit zu vielen Zielen oder einer offenen Pflichtangabe lässt sich nicht wirken. */
export function castBlocked(
  dialog: CastDialogModel,
  entry: Pick<CastEntryModel, 'level' | 'needsOption'>,
  choice: CastChoice,
): boolean {
  return (
    (entry.needsOption && choice.option === undefined) ||
    choice.targetIds.length > maximumTargetsOf(dialog, entry.level, choice.option) ||
    (choice.targetIds.length > 0 && missesTargetChoice(dialog, choice)) ||
    (dialog.summon !== null &&
      !(dialog.summon.action.optional === true && choice.creatureId === null) &&
      !isValidSummon(
        summonMaximumOf(dialog.summon, { level: entry.level, option: choice.option, creatureId: choice.creatureId }),
        choice,
      ))
  );
}

/** Was mit Zielen zusätzlich feststehen muss: Betrag, Wahl, Zustand */
function missesTargetChoice(dialog: CastDialogModel, choice: CastChoice): boolean {
  return (
    missesHealing(dialog.healing, choice) ||
    (dialog.enteredTemporaryHitPoints && wholeNumber(choice.temporaryHitPoints) === null) ||
    (dialog.variants.length > 0 && choice.variant === null) ||
    (dialog.conditionChoices.length > 0 && choice.condition === null)
  );
}

function isValidSummon(maximum: number, choice: CastChoice): boolean {
  const count = wholeNumber(choice.count);
  return choice.creatureId !== null && count !== null && count <= maximum;
}

export function castChangeOf(entry: CastEntryModel, dialog: CastDialogModel, choice: CastChoice): StateChange {
  const reach = { targetIds: choice.targetIds, ...amountsOf(dialog, choice), ...selectionsOf(dialog, choice) };
  const { target } = entry;
  switch (target.kind) {
    case 'spell':
      return { kind: 'castSpell', spellId: target.spellId, poolId: choice.option?.poolId ?? null, ...reach };
    case 'feature':
      return { kind: 'useFeature', featureId: target.featureId, ...reach };
    case 'item':
      return { ...itemUseOf(target, choice.option), ...reach };
  }
}

/** Eingetippte Beträge: Heilung, temporäre TP, Zahl der Wesen */
function amountsOf(dialog: CastDialogModel, choice: CastChoice): Partial<CastReach> {
  const temporaryHitPoints = wholeNumber(choice.temporaryHitPoints);
  const count = wholeNumber(choice.count);
  return {
    ...healingAmountOf(dialog.healing, choice),
    ...(!dialog.enteredTemporaryHitPoints || temporaryHitPoints === null ? {} : { temporaryHitPoints }),
    ...(dialog.summon === null || choice.creatureId === null || count === null
      ? {}
      : { summon: { creatureId: choice.creatureId, count } }),
  };
}

/** Was aus einer Liste gewählt wurde: Variante und Zustand */
function selectionsOf(dialog: CastDialogModel, choice: CastChoice): Partial<CastReach> {
  return {
    ...(dialog.variants.length === 0 || choice.variant === null ? {} : { variant: choice.variant }),
    ...(dialog.conditionChoices.length === 0 || choice.condition === null ? {} : { condition: choice.condition }),
  };
}

function summaryOf(
  entry: Pick<Spell, 'mechanics'> & { readonly duration: string },
  context: { readonly sheet: Pick<DerivedSheet, 'level' | 'abilities'>; readonly t: Translate },
): string {
  const changes = entry.mechanics.actions.flatMap((action) => changeTextsOf(action, context));
  return [changes.join(', '), entry.duration].filter((part) => part !== '').join(' · ');
}

function changeTextsOf(
  action: EntryAction,
  context: { readonly sheet: Pick<DerivedSheet, 'level' | 'abilities'>; readonly t: Translate },
): readonly string[] {
  const { t, sheet } = context;
  switch (action.kind) {
    case 'effect':
      return [
        ...(action.condition === undefined ? [] : [conditionName(action.condition, t)]),
        ...action.changes.map((change) => effectText(change, t)),
      ];
    case 'heal':
      return [t('characters.spells.heals')];
    case 'summon':
      return [t('characters.spells.summons')];
    case 'temporaryHitPoints':
      return [temporaryHitPointsText(action, { sheet, t })];
    case 'removeConditions':
      return [
        t(`characters.spells.endsConditions.${action.pick}`, {
          conditions: action.conditions.map((condition) => conditionName(condition, t)).join(', '),
        }),
      ];
  }
}

/** Ohne Platz gerechnet; ein höherer Grad zeigt sich erst beim Wirken. */
function temporaryHitPointsText(
  action: TemporaryHitPointsAction,
  context: { readonly sheet: Pick<DerivedSheet, 'level' | 'abilities'>; readonly t: Translate },
): string {
  const { sheet, t } = context;
  return action.amount === 'entered'
    ? t('characters.spells.temporaryHitPointsEntered')
    : t('characters.spells.temporaryHitPoints', {
        amount: temporaryHitPointsAmount(action.amount, { sheet, level: { spellLevel: 0, slotLevel: null } }),
      });
}

/** Der eigene Charakter und seine Wesen stehen immer mit genauen TP da. */
export function ownCastTargets(
  character: {
    readonly id: string;
    readonly name: string;
    readonly companions: readonly Pick<Companion, 'id' | 'name' | 'hitPoints'>[];
  },
  sheet: Pick<DerivedSheet, 'hitPoints'>,
  t: Translate,
): CastTarget[] {
  const exact = ({ current, maximum }: HitPoints) => `${current} / ${maximum}`;
  return [
    {
      ...identityOf(character),
      ring: ringOfHitPoints(sheet.hitPoints),
      hitPoints: exact(sheet.hitPoints),
      dashed: false,
    },
    ...character.companions.map(({ id, name, hitPoints }) => ({
      ...companionIdentity({ id, name }, { owner: character.name, t }),
      ring: ringOfHitPoints(hitPoints),
      hitPoints: exact(hitPoints),
      dashed: true,
    })),
  ];
}

/** Kameraden und ihre Wesen: so viel, wie die Abenteuer-Regel dem Betrachter erlaubt */
export function comradeTargets(comrade: ComradeView, t: Translate): CastTarget[] {
  return [
    { ...identityOf(comrade), ...visibleHealth(comrade.health), dashed: false },
    ...comrade.companions.map((companion) => ({
      ...companionIdentity(companion, { owner: comrade.name, t }),
      ...visibleHealth(companion.health),
      dashed: true,
    })),
  ];
}

function identityOf(entry: {
  readonly id: string;
  readonly name: string;
}): Pick<CastTarget, 'id' | 'name' | 'initials'> {
  return { id: entry.id, name: entry.name, initials: entry.name.slice(0, 2).toUpperCase() };
}

/** Das Kürzel kommt vom Wesen, der Name nennt auch seinen Helden: „Wolf von Arwen“ */
function companionIdentity(
  companion: { readonly id: string; readonly name: string },
  context: { readonly owner: string; readonly t: Translate },
): Pick<CastTarget, 'id' | 'name' | 'initials'> {
  return {
    ...identityOf(companion),
    name: context.t('characters.spells.companionOf', { creature: companion.name, owner: context.owner }),
  };
}

function ringOfHitPoints(hitPoints: HitPoints): string {
  return ringBackground(hitPointRingOf(hitPoints));
}

function visibleHealth(health: HeroHealth): Pick<CastTarget, 'ring' | 'hitPoints'> {
  return {
    ring: healthRing(health),
    hitPoints: health.kind === 'exact' ? `${health.current} / ${health.maximum}` : null,
  };
}

export function endsConcentration(
  spell: { readonly name: string; readonly concentration: boolean },
  concentratingOn: string | null,
): boolean {
  return spell.concentration && concentratingOn !== null && concentratingOn !== spell.name;
}
