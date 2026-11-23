import {
  type BuildCatalog,
  type Character,
  type CharacterBuild,
  type CharacterId,
  type CharacterSpell,
  classGroupsOf,
  type Edition,
  type Feature,
  type LevelUp,
  type LevelUpDemands,
  levelUpDemands,
  levelUpProblems,
  resolveBuild,
  type UserId,
  withBuild,
  withLevelUp,
  withSpells,
} from '@dnd/domain';
import { type CompendiumDeps, visibleCompendium } from '../compendium/visibleCompendium';
import { CompendiumEntryNotFoundError, InvalidLevelUpError } from '../errors';
import type { Clock } from '../ports/clock';
import { characterSheet } from './characterSheet';
import { characterCatalogFor } from './homebrewFeatures';
import { loadOwnCharacter } from './loadOwnCharacter';
import { applySpellChange } from './spellChange';
import { type SpellcastingContext, spellcastingContext } from './spellcastingContext';

/** Zauber, die mit der neuen Stufe in die aufsteigende Klasse kommen bzw. getauscht werden (Kennungen) */
export interface LevelUpSpells {
  readonly learn: readonly string[];
  readonly forget: readonly string[];
}

export interface LevelUpCharacterInput {
  readonly actorId: UserId;
  readonly characterId: CharacterId;
  readonly levelUp: LevelUp;
  readonly spells: LevelUpSpells;
}

/** Eine Stufe aufsteigen: Aufbau, Trefferpunkte und Zauber ändern sich in einem Schritt – nur durch den Besitzer. */
export class LevelUpCharacter {
  constructor(private readonly deps: CompendiumDeps & { readonly clock: Clock }) {}

  async execute(input: LevelUpCharacterInput): Promise<void> {
    const [context, { features }] = await Promise.all([
      spellcastingContext(this.deps, input.actorId),
      visibleCompendium(this.deps, { viewerId: input.actorId }),
    ]);
    await this.deps.unitOfWork.run(async (repositories) => {
      const { characters } = repositories;
      const character = await loadOwnCharacter(characters, input);
      const catalog = await characterCatalogFor(this.deps.catalog, repositories, character);
      const demands = checkedDemands(character, { levelUp: input.levelUp, catalog, features });
      const leveled = leveledCharacter(character, {
        build: withLevelUp(character.build, input.levelUp),
        catalog,
        now: this.deps.clock.now(),
      });
      const spells = await changedSpells(leveled, { ...input.spells, className: demands.characterClass.name, context });
      await characters.save(withSpells(leveled, spells, this.deps.clock.now()));
    });
  }
}

/** Erst die Regeln, dann ob gewähltes Talent und gewählte Unterklasse im Kompendium stehen */
function checkedDemands(
  character: Character,
  context: { readonly levelUp: LevelUp; readonly catalog: BuildCatalog; readonly features: readonly Feature[] },
): LevelUpDemands {
  const { levelUp, catalog, features } = context;
  const resolved = resolveBuild(character.build, catalog);
  const problems = levelUpProblems(resolved, levelUp, catalog);
  const demands = levelUpDemands(resolved, levelUp.target, catalog);
  if (problems.length > 0 || demands === null) {
    throw new InvalidLevelUpError(problems);
  }
  const { feat, subclass } = levelUp;
  if (feat?.kind === 'feat' && !features.some((entry) => isFeatOf(entry, feat.id, character))) {
    throw new CompendiumEntryNotFoundError('feat', feat.id);
  }
  if (subclass !== null && !subclassesOf(demands, { features, edition: character.edition }).includes(subclass)) {
    throw new CompendiumEntryNotFoundError('subclass', subclass);
  }
  return demands;
}

function isFeatOf(feature: Feature, id: string, character: Character): boolean {
  return feature.id === id && feature.kind === 'feat' && feature.edition === character.edition;
}

function subclassesOf(
  demands: LevelUpDemands,
  context: { readonly features: readonly Feature[]; readonly edition: Edition },
): readonly string[] {
  const { details, characterClass } = demands;
  return details === null
    ? []
    : classGroupsOf(context.features, { key: details.key, name: characterClass.name, edition: context.edition })
        .subclasses;
}

/** Die aktuellen TP wachsen um das, was das Maximum mit der Stufe gewinnt. */
function leveledCharacter(
  character: Character,
  change: { readonly build: CharacterBuild; readonly catalog: BuildCatalog; readonly now: Date },
): Character {
  const before = characterSheet(character, change.catalog)?.hitPoints.maximum ?? 0;
  const after = characterSheet({ ...character, build: change.build }, change.catalog)?.hitPoints.maximum ?? before;
  return withBuild(
    character,
    { name: character.name, build: change.build, hitPointMaximum: { before, after } },
    change.now,
  );
}

async function changedSpells(
  character: Character,
  change: LevelUpSpells & { readonly className: string; readonly context: SpellcastingContext },
): Promise<CharacterSpell[]> {
  const context = {
    spellById: change.context.spellOf(character.edition),
    classNames: await change.context.spellcastingClassNames(character),
  };
  const key = (spellId: string) => ({ spellId, className: change.className });
  const forgotten = change.forget.reduce<CharacterSpell[]>(
    (spells, spellId) => applySpellChange(spells, { kind: 'forget', ...key(spellId) }, context),
    [...character.spells],
  );
  return change.learn.reduce(
    (spells, spellId) => applySpellChange(spells, { kind: 'learn', ...key(spellId) }, context),
    forgotten,
  );
}
