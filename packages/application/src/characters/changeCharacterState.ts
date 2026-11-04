import {
  type CharacterId,
  castingBlockedByWildShape,
  druidLevelOf,
  resolveBuild,
  rulesetFor,
  type UserId,
  withState,
} from '@dnd/domain';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { Clock } from '../ports/clock';
import { buildCatalogFor } from './buildOptions';
import { characterSheet } from './characterSheet';
import { loadOwnCharacter } from './loadOwnCharacter';
import { spellcastingContext } from './spellcastingContext';
import { applyStateChange, type StateChange } from './stateChange';

/** Plätze und Ressourcen abhaken, Zauber wirken, TP ändern, Todesrettungswürfe, Rasten – nur der Besitzer */
export class ChangeCharacterState {
  constructor(private readonly deps: CompendiumDeps & { readonly clock: Clock }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly change: StateChange;
  }): Promise<void> {
    const context = await spellcastingContext(this.deps, input.actorId);
    await this.deps.unitOfWork.run(async ({ characters }) => {
      const character = await loadOwnCharacter(characters, input);
      const catalog = await buildCatalogFor(this.deps.catalog, character.edition);
      const sheet = characterSheet(character, catalog);
      const druidLevel = druidLevelOf(resolveBuild(character.build, catalog));
      const state = applyStateChange(character.state, input.change, {
        pools: sheet?.resources.map(({ pool }) => pool) ?? [],
        spells: character.spells,
        spellById: context.spellOf(character.edition),
        castingBlocked: castingBlockedByWildShape(character.state, druidLevel),
        rest:
          sheet === null
            ? null
            : {
                ruleset: rulesetFor(character.edition),
                resources: sheet.resources.map(({ pool }) => pool),
                hitDice: sheet.hitDice,
                hitPointMaximum: sheet.hitPoints.maximum,
              },
        constitutionModifier: sheet?.abilities.constitution.modifier ?? 0,
      });
      await characters.save(withState(character, state, this.deps.clock.now()));
    });
  }
}
