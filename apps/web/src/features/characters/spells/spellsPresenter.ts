import type { CharacterSpellsView, CharacterSpellView, ComradeView } from '@dnd/application';
import {
  type ActionTargets,
  type DerivedSheet,
  type EntryAction,
  matchesSearch,
  type ResourceValue,
  type Spell,
  type SpellPreparationMode,
  targetsOf,
} from '@dnd/domain';
import { healthRing } from '../../campaigns/heroes/heroPresenter';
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

/** Ein Platz, mit dem sich ein Zauber wirken lässt; `poolId` null = als Ritual ohne Platz */
export interface CastOption {
  readonly poolId: string | null;
  readonly label: string;
  readonly remaining: number | null;
  /** Bestimmt, wie viele Ziele möglich sind; null ohne Platz */
  readonly slotLevel: number | null;
}

/** Was der Dialog über einen Zauber mit Wirkung zeigt */
export interface CastDialogModel {
  /** „+1W4 auf Angriffswürfe, +1W4 auf Rettungswürfe · Konzentration, bis zu 1 Minute“ */
  readonly summary: string;
  readonly targets: ActionTargets;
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
  readonly selectable: boolean;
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
  const dialog = view.spell === null ? null : castDialogOf(view.spell, context.t);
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
    castOptions: ready && level > 0 ? castOptionsFor(level, context) : [],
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

function castDialogOf(spell: Spell, t: Translate): CastDialogModel | null {
  const targets = targetsOf(spell.mechanics);
  return targets === null ? null : { targets, summary: summaryOf(spell, t) };
}

function summaryOf(spell: Spell, t: Translate): string {
  const changes = spell.mechanics.actions.flatMap((action) => changeTextsOf(action, t));
  return [changes.join(', '), spell.duration].filter((part) => part !== '').join(' · ');
}

function changeTextsOf(action: EntryAction, t: Translate): readonly string[] {
  return action.kind === 'effect' ? action.changes.map((change) => effectText(change, t)) : [];
}

/** Der eigene Charakter steht immer mit genauen TP da. */
export function ownCastTarget(
  character: { readonly id: string; readonly name: string },
  sheet: Pick<DerivedSheet, 'hitPoints'>,
): CastTarget {
  const { current, maximum } = sheet.hitPoints;
  return {
    id: character.id,
    name: character.name,
    initials: initialsOf(character.name),
    ring: ringBackground(hitPointRingOf(sheet.hitPoints)),
    hitPoints: `${current} / ${maximum}`,
    selectable: true,
  };
}

/** Kameraden stehen schon in der Liste; wählbar werden sie, sobald Wirkungen sie erreichen können. */
export function comradeTarget(comrade: ComradeView): CastTarget {
  const { health } = comrade;
  return {
    id: comrade.id,
    name: comrade.name,
    initials: initialsOf(comrade.name),
    ring: healthRing(health),
    hitPoints: health.kind === 'exact' ? `${health.current} / ${health.maximum}` : null,
    selectable: false,
  };
}

function initialsOf(name: string): string {
  return name.slice(0, 2).toUpperCase();
}

export function endsConcentration(
  spell: { readonly name: string; readonly concentration: boolean },
  concentratingOn: string | null,
): boolean {
  return spell.concentration && concentratingOn !== null && concentratingOn !== spell.name;
}
