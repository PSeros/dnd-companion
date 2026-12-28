import {
  type BoundCreature,
  type BuildCatalog,
  type CampaignId,
  type Character,
  type CharacterId,
  type DerivedSheet,
  castingBlockedByWildShape,
  companionsAfterLongRest,
  concentrationEnded,
  DEFAULT_CAMPAIGN_RULES,
  druidLevelOf,
  endEffectsWithoutTemporaryHitPoints,
  type Edition,
  entryResolver,
  type Item,
  type Monster,
  type RestContext,
  resolveBuild,
  rulesetFor,
  type Spell,
  summonerOf,
  type UserId,
  withAdjustment,
  withBoundCreatures,
  withBuild,
  withCompanions,
  withInventory,
  withoutInactiveItemToggles,
  withState,
} from '@dnd/domain';
import { conditionNamesOf } from '../compendium/conditionNames';
import { type CompendiumDeps, visibleCompendium } from '../compendium/visibleCompendium';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { Repositories } from '../ports/unitOfWork';
import { retryOnConflict } from '../encounters/encounterAccess';
import { changedHeroes, heroTopics } from '../encounters/liveTopics';
import { recordHeroChange } from '../encounters/recordHeroChange';
import { heroStatsOf } from '../campaigns/heroStats';
import { characterCatalogFor, referencedContent } from './homebrewFeatures';
import {
  castEntryNameOf,
  castHeals,
  castReachesAnyone,
  castTargetIdsOf,
  isCast,
  partyAfterChange,
  startsConcentration,
} from './castEffects';
import { equippedSheet } from './equippedSheet';
import { loadOwnCharacter } from './loadOwnCharacter';
import { referencedItems } from './referencedItems';
import { type SpellcastingContext, spellcastingContextOf } from './spellcastingContext';
import { itemAdjustmentOf } from './itemUse';
import { applyStateChange, inventoryAfterChange, type StateChange, type StateChangeContext } from './stateChange';
import { wildShapeRulesOf } from './wildShapeView';

/** Plätze und Ressourcen abhaken, Zauber wirken, TP ändern, Todesrettungswürfe, Rasten – nur der Besitzer */
export class ChangeCharacterState {
  constructor(private readonly deps: CompendiumDeps & { readonly clock: Clock; readonly ids: IdGenerator }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly change: StateChange;
  }): Promise<void> {
    const content = await this.contentFor(input);
    await retryOnConflict(() =>
      this.deps.unitOfWork.run(async (repositories) => {
        const character = await loadOwnCharacter(repositories.characters, input);
        const party = await this.partyInputOf(repositories, { character, change: input.change, content });
        const after = await this.changeParty(repositories, party);
        const { change, context } = party;
        const spellOnTargets = castReachesAnyone(change) ? castEntryNameOf(change, context) : null;
        const conditionName = conditionNamesOf(content.conditionRules, character.edition);
        await recordHeroChange(repositories, { before: character, after, change, spellOnTargets, conditionName });
      }),
    );
  }

  /** Was vor der Transaktion geladen wird */
  private async contentFor(input: { readonly actorId: UserId; readonly change: StateChange }): Promise<Content> {
    const calls = summons(input.change);
    const visible =
      usesSpells(input.change) || calls ? await visibleCompendium(this.deps, { viewerId: input.actorId }) : null;
    const [items, conditionRules] = await Promise.all([this.deps.catalog.items(), this.deps.catalog.conditions()]);
    return {
      spells: spellcastingContextOf(this.deps.catalog, visible?.spells ?? []),
      monsters: calls ? (visible?.monsters ?? []) : [],
      boundCreatures: visible?.boundCreatures ?? [],
      items,
      conditionRules,
    };
  }

  private async partyInputOf(
    repositories: Repositories,
    input: {
      readonly character: Character;
      readonly change: StateChange;
      readonly content: Content;
    },
  ): Promise<PartyInput> {
    const { character, change, content } = input;
    const own = await characterCatalogFor(this.deps.catalog, repositories, character);
    const catalog = { ...own, features: withBoundCreatures(own.features, content.boundCreatures, 'feature') };
    const items = [...content.items, ...(await referencedItems(repositories, [character]))];
    const context = changeContextOf(character, {
      catalog,
      spellById: content.spells.spellOf(character.edition),
      spellNamed: content.spells.spellNamed(character.edition),
      ids: this.deps.ids,
      monsters: content.monsters,
      items,
    });
    return { character, change, context, sheetInput: { catalog, items } };
  }

  /** Speichert den Wirkenden und nur die Helden, die sich wirklich geändert haben; deren Bögen laden per Ereignis neu. */
  private async changeParty(repositories: Repositories, input: PartyInput): Promise<Character> {
    const { character, change, context } = input;
    const now = this.deps.clock.now();
    const state = applyStateChange(character.state, change, context);
    const concentrationBroken = concentrationEnded(character.state, state) || startsConcentration(change, context);
    const caster = casterAfterChange(restedCompanions(character, { change, now }), { ...input, state, now });
    const others =
      concentrationBroken || castTargetIdsOf(change).length > 0 ? await otherHeroes(repositories, caster) : [];
    const party = [caster, ...others];
    const hitPointMaximumOf = await this.hitPointMaximumOf(repositories, {
      party,
      change,
      context,
      edition: caster.edition,
    });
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
    input: {
      readonly party: readonly Character[];
      readonly change: StateChange;
      readonly context: StateChangeContext;
      readonly edition: Edition;
    },
  ): Promise<(hero: Character) => number> {
    const { party, change, context, edition } = input;
    if (!castHeals(change, context)) {
      return (hero) => hero.state.hitPoints;
    }
    const statsOf = await heroStatsOf(this.deps, {
      campaign: { edition, rules: DEFAULT_CAMPAIGN_RULES },
      ...(await referencedContent(repositories, party)),
    });
    return (hero) => statsOf(hero)?.hitPointMaximum ?? hero.state.hitPoints;
  }
}

interface Content {
  readonly spells: SpellcastingContext;
  readonly monsters: readonly Monster[];
  readonly boundCreatures: readonly BoundCreature[];
  readonly items: readonly Item[];
  readonly conditionRules: Awaited<ReturnType<CompendiumDeps['catalog']['conditions']>>;
}

/** Was der Bogen braucht, um ihn nach einer dauerhaften Änderung neu zu berechnen */
interface SheetInput {
  readonly catalog: BuildCatalog;
  readonly items: readonly Item[];
}

interface PartyInput {
  readonly character: Character;
  readonly change: StateChange;
  readonly context: StateChangeContext;
  readonly sheetInput: SheetInput;
}

/**
 * Spielstand und Inventar in einem Speichern. Was nicht mehr wirkt, schaltet seine Schalter ab; ein Handbuch ändert
 * dauerhaft den Aufbau, und die TP folgen dem Maximum.
 */
function casterAfterChange(
  character: Character,
  input: PartyInput & { readonly state: Character['state']; readonly now: Date },
): Character {
  const { change, context, now } = input;
  const inventory = inventoryAfterChange(change, context);
  const state = withoutInactiveItemToggles(input.state, inventory, context.resolveItem);
  const changed = withInventory(withState(character, state, now), inventory, now);
  const adjustment = change.kind === 'useItem' ? itemAdjustmentOf(change, context) : null;
  if (adjustment === null) {
    return changed;
  }
  const build = withAdjustment(changed.build, { id: context.ids.next(), ...adjustment });
  const hitPointMaximum = {
    before: context.rest?.hitPointMaximum ?? 0,
    after: hitPointMaximumWith({ ...changed, build }, input.sheetInput) ?? context.rest?.hitPointMaximum ?? 0,
  };
  return withBuild(changed, { name: changed.name, build, hitPointMaximum }, now);
}

function hitPointMaximumWith(character: Character, input: SheetInput): number | null {
  const { catalog, items } = input;
  return (
    equippedSheet(character, { catalog, items, encumbrance: 'standard', form: null }).sheet?.hitPoints.maximum ?? null
  );
}

async function saveReached(
  repositories: Pick<Repositories, 'characters' | 'events'>,
  input: {
    readonly before: readonly Character[];
    readonly after: readonly Character[];
    readonly campaignId: CampaignId | null;
  },
): Promise<void> {
  const reached = changedHeroes(input.before, input.after);
  for (const { after } of reached) {
    await repositories.characters.save(after);
  }
  if (reached.length > 0 && input.campaignId !== null) {
    await repositories.events.record(input.campaignId, { topics: heroTopics(reached) });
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

/** Nur Wirken und Benutzen schlagen Zauber nach; TP, Ressourcen und Rasten kommen ohne aus. */
function usesSpells(change: StateChange): boolean {
  return change.kind === 'castSpell' || change.kind === 'useItem';
}

function summons(change: StateChange): boolean {
  return isCast(change) && change.summon !== undefined;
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
  readonly spellNamed: (name: string) => Spell | null;
  readonly ids: IdGenerator;
  readonly monsters: readonly Monster[];
  readonly items: readonly Item[];
}

/** Was der berechnete Bogen und die Merkmale für die Änderung beisteuern */
function changeContextOf(character: Character, context: ChangeContextInput): StateChangeContext {
  const { catalog } = context;
  const resolved = resolveBuild(character.build, catalog);
  const sheet = equippedSheet(character, { catalog, items: context.items, encumbrance: 'standard', form: null }).sheet;
  const rest = restContextOf(character, sheet);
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
    summoner: sheet === null ? null : summonerOf(resolved, sheet),
    characterId: character.id,
    inventory: character.inventory,
    resolveItem: entryResolver(lookupIn(context.items), character.edition),
    spellNamed: context.spellNamed,
  };
}

function restContextOf(character: Character, sheet: DerivedSheet | null): RestContext | null {
  return sheet === null
    ? null
    : {
        ruleset: rulesetFor(character.edition),
        resources: sheet.resources.map(({ pool }) => pool),
        hitDice: sheet.hitDice,
        hitPointMaximum: sheet.hitPoints.maximum,
      };
}

function lookupIn(items: readonly Item[]): (id: string) => Item | null {
  const byId = new Map(items.map((item) => [item.id, item]));
  return (id) => byId.get(id) ?? null;
}
