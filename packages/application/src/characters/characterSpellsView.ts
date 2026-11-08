import {
  type BuildCatalog,
  type Character,
  type CharacterFeature,
  type CharacterSpell,
  type DerivedSheet,
  type Edition,
  grantPoolId,
  isSpellReady,
  type Monster,
  resolveBuild,
  rulesetFor,
  type Spell,
  type SpellcastingClassSummary,
  spellcastingSummaries,
  summonActionOf,
  summonCandidates,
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
  const classes =
    sheet === null
      ? []
      : spellcastingSummaries(resolveBuild(character.build, context.catalog), {
          sheet,
          spells: character.spells,
          ruleset: rulesetFor(character.edition),
        });
  const byId = new Map(context.spells.map((spell) => [spell.id, spell]));
  const modeOf = (className: string) => classes.find((summary) => summary.className === className)?.mode ?? null;
  const { monsters } = context;
  const entries = character.spells.map((entry) => ({
    entry,
    spell: byId.get(entry.spell.id) ?? null,
    ready: isSpellReady(entry, modeOf(entry.className)),
    summons: summonsOf(byId.get(entry.spell.id) ?? null, { monsters, edition: character.edition }),
  }));
  return {
    classes,
    entries: entries.sort(
      (a, b) => a.entry.spell.level - b.entry.spell.level || a.entry.spell.name.localeCompare(b.entry.spell.name, 'de'),
    ),
  };
}

function summonsOf(
  spell: Spell | null,
  context: { readonly monsters: readonly Monster[]; readonly edition: Edition },
): readonly MonsterSummary[] {
  const action = spell === null ? null : summonActionOf(spell.mechanics);
  return action === null
    ? []
    : summonCandidates(context.monsters, { names: action.creatures, edition: context.edition }).map(monsterSummary);
}

/** Ein Zauber, den ein Merkmal gewährt, samt dem Vorrat, aus dem er kommt */
export interface GrantedSpellView {
  readonly featureId: string;
  readonly poolId: string;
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
    feature.mechanics.grants.spells.map(({ name }) => {
      const spell =
        context.spells.find((candidate) => candidate.name === name && candidate.edition === edition) ?? null;
      return {
        featureId: feature.id,
        poolId: grantPoolId(feature.id, name),
        name,
        spell,
        summons: summonsOf(spell, { monsters, edition }),
      };
    }),
  );
}
