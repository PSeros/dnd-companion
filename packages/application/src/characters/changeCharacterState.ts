import {
  type BuildCatalog,
  type CampaignId,
  type Character,
  type CharacterId,
  castingBlockedByWildShape,
  companionsAfterLongRest,
  concentrationEnded,
  DEFAULT_CAMPAIGN_RULES,
  druidLevelOf,
  endEffectsWithoutTemporaryHitPoints,
  type Edition,
  type Item,
  type Monster,
  type RestContext,
  resolveBuild,
  rulesetFor,
  type Spell,
  type UserId,
  withCompanions,
  withState,
} from '@dnd/domain';
import { conditionNamesOf } from '../compendium/conditionNames';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { Repositories } from '../ports/unitOfWork';
import { retryOnConflict } from '../encounters/encounterAccess';
import { recordHeroChange } from '../encounters/recordHeroChange';
import { heroStatsOf } from '../campaigns/heroStats';
import { characterCatalogFor, referencedContent } from './homebrewFeatures';
import {
  castEntryNameOf,
  castReachesAnyone,
  castTargetIdsOf,
  partyAfterChange,
  startsConcentration,
} from './castEffects';
import { equippedSheet } from './equippedSheet';
import { loadOwnCharacter } from './loadOwnCharacter';
import { referencedItems } from './referencedItems';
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
    const monsters = summons(input.change) ? await this.deps.catalog.monsters() : [];
    const [catalogItems, conditionRules] = await Promise.all([
      this.deps.catalog.items(),
      this.deps.catalog.conditions(),
    ]);
    await retryOnConflict(() =>
      this.deps.unitOfWork.run(async (repositories) => {
        const character = await loadOwnCharacter(repositories.characters, input);
        const catalog = await characterCatalogFor(this.deps.catalog, repositories, character);
        const context = changeContextOf(character, {
          catalog,
          spellById: spells.spellOf(character.edition),
          ids: this.deps.ids,
          monsters,
          items: [...catalogItems, ...(await referencedItems(repositories, [character]))],
        });
        const { change } = input;
        const after = await this.changeParty(repositories, { character, change, context });
        const spellOnTargets = castReachesAnyone(change) ? castEntryNameOf(change, context) : null;
        const conditionName = conditionNamesOf(conditionRules, character.edition);
        await recordHeroChange(repositories, { before: character, after, change, spellOnTargets, conditionName });
      }),
    );
  }

  /** Speichert den Wirkenden und nur die Helden, die sich wirklich geändert haben; deren Bögen laden per Ereignis neu. */
  private async changeParty(repositories: Repositories, input: PartyInput): Promise<Character> {
    const { character, change, context } = input;
    const now = this.deps.clock.now();
    const state = applyStateChange(character.state, change, context);
    const concentrationBroken = concentrationEnded(character.state, state) || startsConcentration(change, context);
    const caster = withState(restedCompanions(character, { change, now }), state, now);
    const others =
      concentrationBroken || castTargetIdsOf(change).length > 0 ? await otherHeroes(repositories, caster) : [];
    const party = [caster, ...others];
    const hitPointMaximumOf = await this.hitPointMaximumOf(repositories, { party, change, edition: caster.edition });
    const [changedCaster = caster, ...changedOthers] = partyAfterChange(party, {
      caster,
      concentrationBroken,
      change,
      context,
      hitPointMaximumOf,
      now,
    }).map((hero) => endEffectsWithoutTemporaryHitPoints(hero, now));
    await repositories.characters.save(changedCaster);
    await saveReached(repositories, { before: others, after: changedOthers, campaignId: caster.campaignId });
    return changedCaster;
  }

  /** Mit Ausrüstung: Mit dem nackten Maximum könnte Heilung die TP eines Helden mit passendem Gegenstand sogar senken. */
  private async hitPointMaximumOf(
    repositories: Repositories,
    input: { readonly party: readonly Character[]; readonly change: StateChange; readonly edition: Edition },
  ): Promise<(hero: Character) => number> {
    const { party, change, edition } = input;
    if ((change.kind !== 'castSpell' && change.kind !== 'useFeature') || change.healing === undefined) {
      return (hero) => hero.state.hitPoints;
    }
    const statsOf = await heroStatsOf(this.deps, {
      campaign: { edition, rules: DEFAULT_CAMPAIGN_RULES },
      ...(await referencedContent(repositories, party)),
    });
    return (hero) => statsOf(hero)?.hitPointMaximum ?? hero.state.hitPoints;
  }
}

interface PartyInput {
  readonly character: Character;
  readonly change: StateChange;
  readonly context: StateChangeContext;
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

function summons(change: StateChange): boolean {
  return (change.kind === 'castSpell' || change.kind === 'useFeature') && change.summon !== undefined;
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

interface ChangeContextInput {
  readonly catalog: BuildCatalog;
  readonly spellById: (id: string) => Spell | null;
  readonly ids: IdGenerator;
  readonly monsters: readonly Monster[];
  readonly items: readonly Item[];
}

/** Was der berechnete Bogen und die Merkmale für die Änderung beisteuern */
function changeContextOf(character: Character, context: ChangeContextInput): StateChangeContext {
  const { catalog } = context;
  const resolved = resolveBuild(character.build, catalog);
  const sheet = equippedSheet(character, { catalog, items: context.items, encumbrance: 'standard', form: null }).sheet;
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
    castingBlocked: castingBlockedByWildShape(character.state, druidLevelOf(resolved)),
    rest,
    constitutionModifier: sheet?.abilities.constitution.modifier ?? 0,
    slotHealing: wildShapeRulesOf(character, { catalog, campaignRules: null })?.boosts.slotHealing ?? null,
    ids: context.ids,
    monsters: context.monsters,
    features: resolved.features.map(({ feature }) => feature),
    casterSheet: sheet,
  };
}
