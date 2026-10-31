import {
  type BuildCatalog,
  type Character,
  type CharacterBuild,
  type ChoiceDemand,
  choiceComplete,
  choiceDemands,
  computeSheet,
  type DerivedSheet,
  type Edition,
  type LevelUp,
  type LevelUpDemands,
  levelUpDemands,
  type ResolvedBuild,
  resolveBuild,
  rulesetFor,
  type SpellcastingClass,
  type SpellcastingClassSummary,
  spellcastingSummaries,
  type SpellPreparationMode,
  type SpellReference,
  sheetInputOf,
  withLevelUp,
} from '@dnd/domain';
import type { SpellOption } from '../spells/PrepareSpellsDialog';

export type LevelUpCharacter = Pick<Character, 'edition' | 'build' | 'state' | 'spells'>;

/** Der Charakter vor oder nach dem Aufstieg, so weit ihn die Seite vergleicht */
export interface Snapshot {
  readonly sheet: DerivedSheet;
  /** Zauberwirken der aufsteigenden Klasse; null, wenn sie nicht zaubert */
  readonly spellcasting: SpellcastingClassSummary | null;
}

export interface LevelUpComparison {
  readonly demands: LevelUpDemands;
  /** Wahlen, die mit dieser Stufe neu, größer, tauschbar oder noch offen sind (Schritt „Klassenoptionen“) */
  readonly choices: readonly ChoiceDemand[];
  /** null, wenn der Bogen vorher nicht berechnet werden kann (Klasse fehlt im Kompendium) */
  readonly before: Snapshot | null;
  readonly after: Snapshot;
}

/** Vorher und nachher für die gewählte Klasse; null, wenn sie nicht aufsteigen kann */
export function compareLevelUp(
  character: LevelUpCharacter,
  context: { readonly catalog: BuildCatalog; readonly levelUp: LevelUp },
): LevelUpComparison | null {
  const { catalog, levelUp } = context;
  const demands = levelUpDemands(resolveBuild(character.build, catalog), levelUp.target, catalog);
  if (demands === null) {
    return null;
  }
  const snapshot = (build: CharacterBuild) =>
    snapshotOf(character, { build, catalog, className: demands.characterClass.name });
  const leveled = withLevelUp(character.build, levelUp);
  const after = snapshot(leveled);
  return after === null
    ? null
    : { demands, choices: choicesAt(character.build, { leveled, catalog }), before: snapshot(character.build), after };
}

function choicesAt(
  build: CharacterBuild,
  context: { readonly leveled: CharacterBuild; readonly catalog: BuildCatalog },
): ChoiceDemand[] {
  const before = choiceDemands(resolveBuild(build, context.catalog));
  return choiceDemands(resolveBuild(context.leveled, context.catalog)).filter((demand) => {
    const previous = before.find(({ feature }) => feature.id === demand.feature.id);
    return (
      previous === undefined || demand.count > previous.count || demand.choice.swappable || !choiceComplete(demand)
    );
  });
}

function snapshotOf(
  character: LevelUpCharacter,
  context: { readonly build: CharacterBuild; readonly catalog: BuildCatalog; readonly className: string },
): Snapshot | null {
  const resolved = resolveBuild(context.build, context.catalog);
  const input = sheetInputOf(resolved);
  if (input === null) {
    return null;
  }
  const ruleset = rulesetFor(character.edition);
  const sheet = computeSheet(input, character.state, ruleset);
  const summaries = spellcastingSummaries(resolved, { sheet, spells: character.spells, ruleset });
  return { sheet, spellcasting: summaries.find((summary) => summary.className === context.className) ?? null };
}

/** Wie viele Zauber einer Art die Klasse hat, haben darf und mit dieser Stufe dazubekommen muss */
export interface SpellChoiceSlots {
  readonly current: readonly SpellReference[];
  /** null = unbegrenzt (Zauber im Zauberbuch) */
  readonly maximum: number | null;
  /** Neu dazu müssen so viele, wie die Stufe bringt – soweit es Zauber dafür gibt. */
  readonly required: number;
}

export interface SpellPlan {
  readonly className: string;
  readonly mode: SpellPreparationMode;
  /** null bei eigenen Klassen */
  readonly spellList: SpellcastingClass | null;
  readonly maxSpellLevel: number;
  readonly cantrips: SpellChoiceSlots;
  readonly spells: SpellChoiceSlots;
  /** Bekannte Zauber: Mit jeder Stufe darf einer getauscht werden. */
  readonly swappable: boolean;
}

/** Mit der ersten Stufe als Magier stehen sechs Zauber im Buch, mit jeder weiteren kommen zwei dazu. */
const SPELLBOOK_SPELLS = { firstLevel: 6, perLevel: 2 } as const;

/** Was der Schritt „Zauber“ verlangt; null, wenn die Klasse nicht zaubert oder keine Höchstzahlen kennt */
export function spellPlanOf(
  character: LevelUpCharacter,
  context: { readonly comparison: LevelUpComparison; readonly options: readonly SpellOption[] },
): SpellPlan | null {
  const { comparison } = context;
  const after = comparison.after.spellcasting;
  return after === null
    ? null
    : planFor(character, {
        summaries: { after, before: comparison.before?.spellcasting ?? null },
        classLevel: comparison.demands.classLevel,
        options: context.options,
      });
}

/** Ein neuer Charakter wählt alle Zaubertricks und Zauber seiner ersten Stufe auf einmal. */
export function firstLevelSpellPlan(
  resolved: ResolvedBuild,
  context: { readonly sheet: DerivedSheet; readonly edition: Edition; readonly options: readonly SpellOption[] },
): SpellPlan | null {
  const ruleset = rulesetFor(context.edition);
  const [after] = spellcastingSummaries(resolved, { sheet: context.sheet, spells: [], ruleset });
  return after === undefined
    ? null
    : planFor({ spells: [] }, { summaries: { after, before: null }, classLevel: 1, options: context.options });
}

interface Summaries {
  readonly after: SpellcastingClassSummary;
  readonly before: SpellcastingClassSummary | null;
}

function planFor(
  character: Pick<LevelUpCharacter, 'spells'>,
  context: { readonly summaries: Summaries; readonly classLevel: number; readonly options: readonly SpellOption[] },
): SpellPlan | null {
  const { summaries, classLevel } = context;
  const { after } = summaries;
  const mode = after.mode;
  if (mode === null) {
    return null;
  }
  const own = ownSpells(character, { className: after.className, mode });
  const available = availableCounts(context.options, { summary: after, own: own.all });
  const { className, spellList, maxSpellLevel } = after;
  return {
    ...{ className, mode, spellList, maxSpellLevel },
    cantrips: slots(own.cantrips, {
      maximum: after.cantrips.maximum,
      gained: gainedMaximum('cantrips', summaries),
      available: available.cantrips,
    }),
    spells: spellSlotsOf(mode, { own: own.spells, summaries, available, classLevel }),
    swappable: mode === 'known' && own.spells.length > 0,
  };
}

/** Im Zauberbuch zählt jeder Eintrag, sonst nur, was zur Höchstzahl zählt (immer Vorbereitetes nicht). */
function ownSpells(
  character: Pick<LevelUpCharacter, 'spells'>,
  context: { readonly className: string; readonly mode: SpellPreparationMode },
) {
  const all = character.spells.filter((entry) => entry.className === context.className);
  return {
    all,
    cantrips: all.filter((entry) => entry.spell.level === 0).map((entry) => entry.spell),
    spells: all
      .filter((entry) => entry.spell.level > 0 && (context.mode === 'spellbook' || !entry.alwaysPrepared))
      .map((entry) => entry.spell),
  };
}

/** Wie viele noch unbekannte Zauber der Klassenliste es je Art gibt */
function availableCounts(
  options: readonly SpellOption[],
  context: { readonly summary: SpellcastingClassSummary; readonly own: LevelUpCharacter['spells'] },
): { readonly cantrips: number; readonly spells: number } {
  const unknown = options.filter(
    (option) => offeredTo(option, context.summary) && !context.own.some((entry) => entry.spell.id === option.id),
  );
  const cantrips = unknown.filter((option) => option.level === 0).length;
  return { cantrips, spells: unknown.length - cantrips };
}

function gainedMaximum(kind: 'cantrips' | 'spells', summaries: Summaries): number {
  return (summaries.after[kind].maximum ?? 0) - (summaries.before?.[kind].maximum ?? 0);
}

/** Zauberbuch: feste Zahl neuer Einträge; bekannte Zauber: was die Stufe bringt; vorbereitete: keine Pflicht */
function spellSlotsOf(
  mode: SpellPreparationMode,
  context: {
    readonly own: readonly SpellReference[];
    readonly summaries: Summaries;
    readonly available: { readonly spells: number };
    readonly classLevel: number;
  },
): SpellChoiceSlots {
  if (mode === 'spellbook') {
    return {
      current: context.own,
      maximum: null,
      required: Math.min(spellbookSpells(context.classLevel), context.available.spells),
    };
  }
  return slots(context.own, {
    maximum: context.summaries.after.spells.maximum,
    gained: mode === 'known' ? gainedMaximum('spells', context.summaries) : 0,
    available: context.available.spells,
  });
}

function slots(
  current: readonly SpellReference[],
  context: { readonly maximum: number | null; readonly gained: number; readonly available: number },
): SpellChoiceSlots {
  const free = context.maximum === null ? 0 : Math.max(0, context.maximum - current.length);
  return {
    current,
    maximum: context.maximum,
    required: Math.max(0, Math.min(context.gained, free, context.available)),
  };
}

function spellbookSpells(classLevel: number): number {
  return classLevel === 1 ? SPELLBOOK_SPELLS.firstLevel : SPELLBOOK_SPELLS.perLevel;
}

/** Aus der Liste der Klasse (eigene Klassen: alle) bis zum höchsten wirkbaren Grad */
export function offeredTo(
  option: SpellOption,
  summary: Pick<SpellcastingClassSummary, 'spellList' | 'maxSpellLevel'>,
): boolean {
  return (
    (summary.spellList === null || option.classes.includes(summary.spellList)) && option.level <= summary.maxSpellLevel
  );
}

/** Gibt es im Schritt „Zauber“ etwas zu tun? */
export function hasSpellChoices(plan: SpellPlan): boolean {
  const open = ({ current, maximum }: SpellChoiceSlots) => maximum === null || current.length < maximum;
  return open(plan.cantrips) || open(plan.spells) || plan.swappable;
}
