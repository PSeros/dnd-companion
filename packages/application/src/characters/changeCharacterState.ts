import {
  type BuildCatalog,
  type Character,
  type CharacterId,
  castingBlockedByWildShape,
  companionsAfterLongRest,
  concentrationEnded,
  druidLevelOf,
  effectsAfterConcentrationEnds,
  type RestContext,
  resolveBuild,
  rulesetFor,
  type Spell,
  type UserId,
  withCompanions,
  withoutConcentrationEffects,
  withState,
} from '@dnd/domain';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { Repositories } from '../ports/unitOfWork';
import { retryOnConflict } from '../encounters/encounterAccess';
import { recordHeroChange } from '../encounters/recordHeroChange';
import { buildCatalogFor } from './buildOptions';
import { startsConcentration, withCastEffects } from './castEffects';
import { characterSheet } from './characterSheet';
import { loadOwnCharacter } from './loadOwnCharacter';
import { spellcastingContext } from './spellcastingContext';
import { applyStateChange, type StateChange, type StateChangeContext } from './stateChange';
import { wildShapeRulesOf } from './wildShapeView';

/** Plätze und Ressourcen abhaken, Zauber wirken, TP ändern, Todesrettungswürfe, Rasten – nur der Besitzer */
export class ChangeCharacterState {
  constructor(private readonly deps: CompendiumDeps & { readonly clock: Clock; readonly ids: IdGenerator }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly change: StateChange;
  }): Promise<void> {
    const spells = await spellcastingContext(this.deps, input.actorId);
    await retryOnConflict(() =>
      this.deps.unitOfWork.run(async (repositories) => {
        const { characters } = repositories;
        const character = await loadOwnCharacter(characters, input);
        const catalog = await buildCatalogFor(this.deps.catalog, character.edition);
        const context = changeContextOf(character, {
          catalog,
          spellById: spells.spellOf(character.edition),
          ids: this.deps.ids,
        });
        const { state, concentrationBroken } = stateAfterChange(character, input.change, context);
        const now = this.deps.clock.now();
        await characters.save(withState(restedCompanions(character, { change: input.change, now }), state, now));
        if (concentrationBroken) {
          await endEffectsOnOtherTargets(repositories, { caster: character, now });
        }
        await recordHeroChange(repositories, { character, state, change: input.change });
      }),
    );
  }
}

/** Erst endet die alte Konzentration, dann kommt die neue Wirkung: Sonst fiele sie dem Ende gleich mit zum Opfer. */
function stateAfterChange(character: Character, change: StateChange, context: StateChangeContext) {
  const changed = applyStateChange(character.state, change, context);
  const concentrationBroken = concentrationEnded(character.state, changed) || startsConcentration(change, context);
  const cleared = concentrationBroken ? withoutConcentrationEffects(changed, character.id) : changed;
  return { state: withCastEffects(cleared, change, { caster: character, context }), concentrationBroken };
}

/** Die übrigen Ziele im Abenteuer verlieren die gebundenen Wirkungen; das Weck-Ereignis lädt ihre Bögen neu. */
async function endEffectsOnOtherTargets(
  repositories: Pick<Repositories, 'characters' | 'events'>,
  input: { readonly caster: Character; readonly now: Date },
): Promise<void> {
  const { id, campaignId } = input.caster;
  if (campaignId === null) {
    return;
  }
  const targets = (await repositories.characters.findByCampaign(campaignId)).filter(
    (hero) => hero.id !== id && effectsAfterConcentrationEnds(hero.state.effects, id).expired.length > 0,
  );
  for (const target of targets) {
    await repositories.characters.save(withState(target, withoutConcentrationEffects(target.state, id), input.now));
  }
  if (targets.length > 0) {
    await repositories.events.record(campaignId, []);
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
  context: {
    readonly catalog: BuildCatalog;
    readonly spellById: (id: string) => Spell | null;
    readonly ids: IdGenerator;
  },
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
    ids: context.ids,
  };
}
