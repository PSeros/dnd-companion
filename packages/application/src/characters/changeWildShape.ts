import {
  type Character,
  type CharacterId,
  type CharacterState,
  enterWildShape,
  leaveWildShape,
  type Monster,
  rulesetFor,
  type UserId,
  WILD_SHAPE_POOL_ID,
  WildShapeError,
  withoutWildShapeForm,
  withState,
  withWildShapeForm,
  withWildShapeForms,
} from '@dnd/domain';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import { CompendiumEntryNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { Repositories } from '../ports/unitOfWork';
import { buildCatalogFor } from './buildOptions';
import { characterSheet } from './characterSheet';
import { loadOwnCharacter } from './loadOwnCharacter';
import { type AllowedWildShape, type WildShapeContext, wildShapeRulesOf } from './wildShapeView';

/** Gestalten merken (2024 bekannte, 2014 Favoriten) und verwandeln – als Kommandos, wie am Tisch */
export type WildShapeChange =
  | { readonly kind: 'addForm'; readonly formId: string }
  | { readonly kind: 'removeForm'; readonly formId: string }
  | { readonly kind: 'transform'; readonly formId: string }
  | { readonly kind: 'revert' };

/** Nur der Besitzer; was erlaubt ist, bestimmen Druidenstufe, Regelversion und die Regeln des Abenteuers. */
export class ChangeWildShape {
  constructor(private readonly deps: CompendiumDeps & { readonly clock: Clock }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly change: WildShapeChange;
  }): Promise<void> {
    const monsters = await this.deps.catalog.monsters();
    await this.deps.unitOfWork.run(async (repositories) => {
      const character = await loadOwnCharacter(repositories.characters, input);
      const context = await this.contextFor(character, { repositories, monsters });
      await repositories.characters.save(
        changed(character, { change: input.change, context, now: this.deps.clock.now() }),
      );
    });
  }

  private async contextFor(
    character: Character,
    loaded: { readonly repositories: Repositories; readonly monsters: readonly Monster[] },
  ): Promise<WildShapeContext> {
    const campaign =
      character.campaignId === null ? null : await loaded.repositories.campaigns.findById(character.campaignId);
    return {
      catalog: await buildCatalogFor(this.deps.catalog, character.edition),
      monsters: loaded.monsters,
      campaignRules: campaign?.rules ?? null,
    };
  }
}

function changed(
  character: Character,
  input: { readonly change: WildShapeChange; readonly context: WildShapeContext; readonly now: Date },
): Character {
  const { change, context, now } = input;
  if (change.kind === 'revert') {
    return withState(character, leaveWildShape(character.state), now);
  }
  if (change.kind === 'removeForm') {
    return withWildShapeForms(character, withoutWildShapeForm(character.wildShapeForms, change.formId), now);
  }
  const allowed = wildShapeRulesOf(character, context);
  if (allowed === null) {
    throw new WildShapeError('unavailable');
  }
  const form = formOf(change.formId, { character, monsters: context.monsters });
  if (change.kind === 'addForm') {
    const forms = withWildShapeForm(character.wildShapeForms, { form, rules: allowed.rules });
    return withWildShapeForms(character, forms, now);
  }
  return withState(character, transformed(character, { form, allowed, context }), now);
}

function transformed(
  character: Character,
  input: {
    readonly form: Monster;
    readonly allowed: AllowedWildShape;
    readonly context: WildShapeContext;
  },
): CharacterState {
  const { form, allowed } = input;
  const sheet = characterSheet(character, input.context.catalog);
  const pool = sheet?.resources.find((resource) => resource.pool.id === WILD_SHAPE_POOL_ID)?.pool ?? null;
  return enterWildShape(character.state, {
    form,
    rules: allowed.rules,
    forms: character.wildShapeForms,
    pool,
    druidLevel: allowed.druidLevel,
    temporaryHitPointsPerLevel: allowed.boosts.temporaryHitPointsPerLevel,
    ruleset: rulesetFor(character.edition),
  });
}

function formOf(formId: string, context: { readonly character: Character; readonly monsters: readonly Monster[] }) {
  const form = context.monsters.find(
    (monster) => monster.id === formId && monster.edition === context.character.edition,
  );
  if (form === undefined) {
    throw new CompendiumEntryNotFoundError('monster', formId);
  }
  return form;
}
