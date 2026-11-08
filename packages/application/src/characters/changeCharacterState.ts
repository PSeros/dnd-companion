import {
  type BuildCatalog,
  type CampaignId,
  type Character,
  type CharacterId,
  castingBlockedByWildShape,
  companionsAfterLongRest,
  concentrationEnded,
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
import type { IdGenerator } from '../ports/idGenerator';
import type { Repositories } from '../ports/unitOfWork';
import { retryOnConflict } from '../encounters/encounterAccess';
import { recordHeroChange } from '../encounters/recordHeroChange';
import { buildCatalogFor } from './buildOptions';
import { castTargetIdsOf, partyAfterChange, startsConcentration } from './castEffects';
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
        const character = await loadOwnCharacter(repositories.characters, input);
        const catalog = await buildCatalogFor(this.deps.catalog, character.edition);
        const context = changeContextOf(character, {
          catalog,
          spellById: spells.spellOf(character.edition),
          ids: this.deps.ids,
        });
        const { change } = input;
        const caster = await changeParty(repositories, { character, change, context, now: this.deps.clock.now() });
        const spellOnTargets = castTargetIdsOf(change).length > 0 ? spellNameOf(change, context) : null;
        await recordHeroChange(repositories, { character, state: caster.state, change, spellOnTargets });
      }),
    );
  }
}

/** Speichert den Wirkenden und nur die Helden, die sich wirklich geändert haben; deren Bögen laden per Ereignis neu. */
async function changeParty(
  repositories: Pick<Repositories, 'characters' | 'events'>,
  input: {
    readonly character: Character;
    readonly change: StateChange;
    readonly context: StateChangeContext;
    readonly now: Date;
  },
): Promise<Character> {
  const { character, change, context, now } = input;
  const state = applyStateChange(character.state, change, context);
  const concentrationBroken = concentrationEnded(character.state, state) || startsConcentration(change, context);
  const caster = withState(restedCompanions(character, { change, now }), state, now);
  const others =
    concentrationBroken || castTargetIdsOf(change).length > 0 ? await otherHeroes(repositories, caster) : [];
  const [changedCaster = caster, ...changedOthers] = partyAfterChange([caster, ...others], {
    caster,
    concentrationBroken,
    change,
    context,
    now,
  });
  await repositories.characters.save(changedCaster);
  await saveReached(repositories, { before: others, after: changedOthers, campaignId: caster.campaignId });
  return changedCaster;
}

async function saveReached(
  repositories: Pick<Repositories, 'characters' | 'events'>,
  input: {
    readonly before: readonly Character[];
    readonly after: readonly Character[];
    readonly campaignId: CampaignId | null;
  },
): Promise<void> {
  const reached = input.after.filter((hero, index) => hero !== input.before[index]);
  for (const hero of reached) {
    await repositories.characters.save(hero);
  }
  if (reached.length > 0 && input.campaignId !== null) {
    await repositories.events.record(input.campaignId, []);
  }
}

async function otherHeroes(
  repositories: Pick<Repositories, 'characters'>,
  caster: Character,
): Promise<readonly Character[]> {
  if (caster.campaignId === null) {
    return [];
  }
  return (await repositories.characters.findByCampaign(caster.campaignId)).filter((hero) => hero.id !== caster.id);
}

function spellNameOf(change: StateChange, context: StateChangeContext): string | null {
  return change.kind === 'castSpell' ? (context.spellById(change.spellId)?.name ?? null) : null;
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
