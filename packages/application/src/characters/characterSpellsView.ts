import {
  boundCandidates,
  type BuildCatalog,
  type Character,
  type CharacterFeature,
  type CharacterSpell,
  type DerivedSheet,
  type Edition,
  type Feature,
  type GrantedSpellUses,
  grantPoolId,
  isSpellPick,
  isSpellReady,
  type Item,
  type ItemPower,
  type Monster,
  picksOf,
  preparedSpellNames,
  type ResolvedBuild,
  resolveBuild,
  rulesetFor,
  type Spell,
  type SpellcastingClassSummary,
  spellcastingSummaries,
  spellSourceOf,
  summonActionOf,
  summonCandidates,
  summonCandidatesFor,
} from '@dnd/domain';
import { type MonsterSummary, monsterSummary } from '../compendium/searchMonsters';

export interface CharacterSpellView {
  readonly entry: CharacterSpell;
  /** null, wenn der Zauber im Kompendium fehlt (etwa ein entferntes Paket) */
  readonly spell: Spell | null;
  /** Ohne Vorbereitung im Zauberbuch wirkbar */
  readonly ready: boolean;
  /** Was der Zauber rufen kann; leer ohne Beschwörung */
  readonly summons: readonly MonsterSummary[];
  /** Das Merkmal, das den Zauber immer vorbereitet hält (Domänenzauber); null bei selbst gewählten */
  readonly grantedBy: string | null;
  /** Der eigene Vorrat, aus dem ein Talent den Zauber ohne Platz wirkt (Eingeweihter der Magie: 1× je lange Rast) */
  readonly freePoolId?: string;
}

export interface CharacterSpellsView {
  /** Die zaubernden Klassen mit Höchstzahlen; leer, wenn der Charakter nicht zaubert */
  readonly classes: readonly SpellcastingClassSummary[];
  /** Nach Grad, dann Name */
  readonly entries: readonly CharacterSpellView[];
}

interface SpellsViewContext {
  readonly catalog: BuildCatalog;
  readonly sheet: DerivedSheet | null;
  readonly spells: readonly Spell[];
  readonly monsters: readonly Monster[];
}

export function characterSpellsView(
  character: Pick<Character, 'build' | 'edition' | 'spells'>,
  context: SpellsViewContext,
): CharacterSpellsView {
  const { sheet } = context;
  const resolved = resolveBuild(character.build, context.catalog);
  const classes =
    sheet === null
      ? []
      : spellcastingSummaries(resolved, { sheet, spells: character.spells, ruleset: rulesetFor(character.edition) });
  const viewOf = spellViewOf(character.edition, { context, classes });
  const entries = [
    ...character.spells.map((entry) => viewOf(entry, null)),
    ...preparedByFeatures(resolved, {
      known: character.spells,
      spells: context.spells,
      edition: character.edition,
    }).map(({ entry, featureName }) => viewOf(entry, featureName)),
    ...chosenByFeatures(resolved).map(({ entry, featureName, freePoolId }) => ({
      ...viewOf(entry, featureName),
      ...(freePoolId === null ? {} : { freePoolId }),
    })),
  ];
  return {
    classes,
    entries: entries.sort(
      (a, b) => a.entry.spell.level - b.entry.spell.level || a.entry.spell.name.localeCompare(b.entry.spell.name, 'de'),
    ),
  };
}

function spellViewOf(
  edition: Edition,
  { context, classes }: { readonly context: SpellsViewContext; readonly classes: readonly SpellcastingClassSummary[] },
) {
  const byId = new Map(context.spells.map((spell) => [spell.id, spell]));
  const modeOf = (className: string) => classes.find((summary) => summary.className === className)?.mode ?? null;
  return (entry: CharacterSpell, grantedBy: string | null): CharacterSpellView => ({
    entry,
    spell: byId.get(entry.spell.id) ?? null,
    ready: isSpellReady(entry, modeOf(entry.className)),
    summons: summonsOf(byId.get(entry.spell.id) ?? null, { monsters: context.monsters, edition }),
    grantedBy,
  });
}

/**
 * Was Merkmale auf ihrer Stufe immer vorbereitet halten, als Eintrag ihrer Klasse; was der Charakter schon selbst führt,
 * steht nicht doppelt da.
 */
function preparedByFeatures(
  resolved: ResolvedBuild,
  context: PreparedContext,
): { readonly entry: CharacterSpell; readonly featureName: string }[] {
  return resolved.features.flatMap(({ feature }) => {
    const className = resolved.classes.find(({ details }) => details?.key === feature.characterClass)?.characterClass
      ?.name;
    return className === undefined
      ? []
      : preparedSpellNames(feature.mechanics.grants).flatMap((name) =>
          preparedEntry(name, { ...context, className }).map((entry) => ({ entry, featureName: feature.name })),
        );
  });
}

/**
 * Zauber aus einer Zauberwahl (Eingeweihter der Magie) stehen unter dem Namen der Wahl, mit dem SG und Angriff ihres
 * Attributs; Zauber ab dem 1. Grad gehen auch aus dem eigenen Vorrat.
 */
function chosenByFeatures(resolved: ResolvedBuild): {
  readonly entry: CharacterSpell;
  readonly featureName: string;
  readonly freePoolId: string | null;
}[] {
  return resolved.features.flatMap(({ feature }) => {
    if (feature.choice?.source.kind !== 'spells') {
      return [];
    }
    const picks = picksOf(resolved.build, feature.id);
    const className = spellSourceOf(feature, { picks, classes: resolved.catalog.classes })?.name ?? feature.name;
    return picks.filter(isSpellPick).map((pick) => {
      const level = pick.level ?? 0;
      return {
        entry: {
          spell: { id: pick.id, name: pick.name, level },
          className,
          prepared: true,
          alwaysPrepared: true,
        },
        featureName: feature.name,
        freePoolId: level > 0 ? grantPoolId(feature.id, pick.name) : null,
      };
    });
  });
}

interface PreparedContext {
  readonly known: readonly CharacterSpell[];
  readonly spells: readonly Spell[];
  readonly edition: Edition;
}

function preparedEntry(name: string, context: PreparedContext & { readonly className: string }): CharacterSpell[] {
  const { className } = context;
  const spell = context.spells.find((candidate) => candidate.name === name && candidate.edition === context.edition);
  const known = context.known.some((entry) => entry.spell.id === spell?.id && entry.className === className);
  return spell === undefined || known
    ? []
    : [
        {
          spell: { id: spell.id, name: spell.name, level: spell.level },
          className,
          prepared: true,
          alwaysPrepared: true,
        },
      ];
}

function summonsOf(
  spell: Spell | null,
  context: { readonly monsters: readonly Monster[]; readonly edition: Edition },
): readonly MonsterSummary[] {
  const action = spell === null ? null : summonActionOf(spell.mechanics);
  return action === null
    ? []
    : summonCandidatesFor(context.monsters, { action, edition: context.edition }).map(monsterSummary);
}

/** Ein Zauber, den ein Merkmal gewährt, samt dem Vorrat, aus dem er kommt */
export interface GrantedSpellView {
  readonly featureId: string;
  /** Eigener Vorrat oder Klassenressource; null, wenn der Zauber beliebig oft geht */
  readonly poolId: string | null;
  readonly name: string;
  /** null, wenn der Zauber im Kompendium fehlt */
  readonly spell: Spell | null;
  readonly summons: readonly MonsterSummary[];
}

export function grantedSpellsView(
  features: readonly Pick<CharacterFeature, 'feature'>[],
  context: { readonly spells: readonly Spell[]; readonly monsters: readonly Monster[]; readonly edition: Edition },
): readonly GrantedSpellView[] {
  const { monsters, edition } = context;
  return features.flatMap(({ feature }) =>
    feature.mechanics.grants.spells.map(({ name, uses }) => {
      const spell =
        context.spells.find((candidate) => candidate.name === name && candidate.edition === edition) ?? null;
      return {
        featureId: feature.id,
        poolId: grantedPoolId({ featureId: feature.id, name, uses }),
        name,
        spell,
        summons: summonsOf(spell, { monsters, edition }),
      };
    }),
  );
}

function grantedPoolId(grant: { readonly featureId: string; readonly name: string; readonly uses: GrantedSpellUses }) {
  const { uses } = grant;
  if (uses === 'atWill') {
    return null;
  }
  return typeof uses === 'object' ? uses.resource : grantPoolId(grant.featureId, grant.name);
}

/** Ein Zauber, den ein Gegenstand wirkt; Gegenstände nennen ihre Zauber beim Namen. */
export interface ItemSpellView {
  readonly name: string;
  /** null, wenn der Zauber im Kompendium fehlt: Dann zählen nur die Kosten. */
  readonly spell: Spell | null;
  readonly summons: readonly MonsterSummary[];
}

/** Je Name einmal, gleich wie viele Exemplare ihn wirken */
export function itemSpellsView(
  items: readonly (Pick<Item, 'mechanics'> | null)[],
  context: { readonly spells: readonly Spell[]; readonly monsters: readonly Monster[]; readonly edition: Edition },
): readonly ItemSpellView[] {
  const { monsters, edition } = context;
  const names = new Set(
    items.flatMap((item) =>
      (item?.mechanics.powers ?? []).flatMap(({ effect }) => (effect.kind === 'spell' ? [effect.spell] : [])),
    ),
  );
  return [...names].map((name) => {
    const spell = context.spells.find((candidate) => candidate.name === name && candidate.edition === edition) ?? null;
    return { name, spell, summons: summonsOf(spell, { monsters, edition }) };
  });
}

/** Wesen, die Eigenschaften der Gegenstände im Inventar rufen (Horn von Walhalla), je Name einmal */
export function itemCreaturesView(
  items: readonly (Pick<Item, 'mechanics'> | null)[],
  context: { readonly monsters: readonly Monster[]; readonly edition: Edition },
): readonly MonsterSummary[] {
  const names = new Set(items.flatMap((item) => (item?.mechanics.powers ?? []).flatMap(summonedBy)));
  return summonCandidates(context.monsters, { names: [...names], edition: context.edition }).map(monsterSummary);
}

/** Wesen, die Merkmale beim Auslösen rufen (Der Begleiter des Waldläufers), je Name einmal */
export function featureCreaturesView(
  features: readonly Pick<Feature, 'mechanics'>[],
  context: { readonly monsters: readonly Monster[]; readonly edition: Edition },
): readonly MonsterSummary[] {
  const actions = features.flatMap((feature) => summonActionOf(feature.mechanics) ?? []);
  const names = [...new Set(actions.flatMap(({ creatures }) => creatures))];
  const candidates = [
    ...summonCandidates(context.monsters, { names, edition: context.edition }),
    ...actions.flatMap((action) => boundCandidates(context.monsters, action)),
  ];
  return [...new Set(candidates)].map(monsterSummary);
}

function summonedBy({ effect }: ItemPower): readonly string[] {
  return effect.kind === 'actions'
    ? effect.actions.flatMap((action) => (action.kind === 'summon' ? action.creatures : []))
    : [];
}
