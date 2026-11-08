import {
  type BuildCatalog,
  type Character,
  type CharacterId,
  castingBlockedByWildShape,
  companionsAfterLongRest,
  druidLevelOf,
  type RestContext,
  resolveBuild,
  rulesetFor,
  type Spell,
  type UserId,
  withCompanions,
  withState,
} from '@dnd/domain';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { Clock } from '../ports/clock';
import { recordHeroChange } from '../encounters/recordHeroChange';
import { buildCatalogFor } from './buildOptions';
import { characterSheet } from './characterSheet';
import { loadOwnCharacter } from './loadOwnCharacter';
import { spellcastingContext } from './spellcastingContext';
import { applyStateChange, type StateChange, type StateChangeContext } from './stateChange';
import { wildShapeRulesOf } from './wildShapeView';

/** Plätze und Ressourcen abhaken, Zauber wirken, TP ändern, Todesrettungswürfe, Rasten – nur der Besitzer */
export class ChangeCharacterState {
  constructor(private readonly deps: CompendiumDeps & { readonly clock: Clock }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly change: StateChange;
  }): Promise<void> {
    const spells = await spellcastingContext(this.deps, input.actorId);
    await this.deps.unitOfWork.run(async (repositories) => {
      const { characters } = repositories;
      const character = await loadOwnCharacter(characters, input);
      const catalog = await buildCatalogFor(this.deps.catalog, character.edition);
      const context = changeContextOf(character, { catalog, spellById: spells.spellOf(character.edition) });
      const state = applyStateChange(character.state, input.change, context);
      const now = this.deps.clock.now();
      await characters.save(withState(restedCompanions(character, { change: input.change, now }), state, now));
      await recordHeroChange(repositories, { character, state, change: input.change });
    });
  }
}

/** Nach einer langen Rast kommen auch gebundene Gefährten heil zurück. */
function restedCompanions(
  character: Character,
  input: { readonly change: StateChange; readonly now: Date },
): Character {
  return input.change.kind === 'longRest'
    ? withCompanions(character, companionsAfterLongRest(character.companions), input.now)
    : character;
}

/** Was der berechnete Bogen und die Merkmale für die Änderung beisteuern */
function changeContextOf(
  character: Character,
  context: { readonly catalog: BuildCatalog; readonly spellById: (id: string) => Spell | null },
): StateChangeContext {
  const { catalog } = context;
  const sheet = characterSheet(character, catalog);
  const rest: RestContext | null =
    sheet === null
      ? null
      : {
          ruleset: rulesetFor(character.edition),
          resources: sheet.resources.map(({ pool }) => pool),
          hitDice: sheet.hitDice,
          hitPointMaximum: sheet.hitPoints.maximum,
        };
  return {
    pools: rest?.resources ?? [],
    spells: character.spells,
    spellById: context.spellById,
    castingBlocked: castingBlockedByWildShape(character.state, druidLevelOf(resolveBuild(character.build, catalog))),
    rest,
    constitutionModifier: sheet?.abilities.constitution.modifier ?? 0,
    slotHealing: wildShapeRulesOf(character, { catalog, campaignRules: null })?.boosts.slotHealing ?? null,
  };
}
