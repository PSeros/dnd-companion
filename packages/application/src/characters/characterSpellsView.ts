import {
  type BuildCatalog,
  type Character,
  type CharacterSpell,
  type DerivedSheet,
  isSpellReady,
  resolveBuild,
  rulesetFor,
  type Spell,
  type SpellcastingClassSummary,
  spellcastingSummaries,
} from '@dnd/domain';

export interface CharacterSpellView {
  readonly entry: CharacterSpell;
  /** null, wenn der Zauber im Kompendium fehlt (etwa ein entferntes Paket) */
  readonly spell: Spell | null;
  /** Ohne Vorbereitung im Zauberbuch wirkbar */
  readonly ready: boolean;
}

export interface CharacterSpellsView {
  /** Die zaubernden Klassen mit Höchstzahlen; leer, wenn der Charakter nicht zaubert */
  readonly classes: readonly SpellcastingClassSummary[];
  /** Nach Grad, dann Name */
  readonly entries: readonly CharacterSpellView[];
}

export function characterSpellsView(
  character: Pick<Character, 'build' | 'edition' | 'spells'>,
  context: { readonly catalog: BuildCatalog; readonly sheet: DerivedSheet | null; readonly spells: readonly Spell[] },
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
  const entries = character.spells.map((entry) => ({
    entry,
    spell: byId.get(entry.spell.id) ?? null,
    ready: isSpellReady(entry, modeOf(entry.className)),
  }));
  return {
    classes,
    entries: entries.sort(
      (a, b) => a.entry.spell.level - b.entry.spell.level || a.entry.spell.name.localeCompare(b.entry.spell.name, 'de'),
    ),
  };
}
