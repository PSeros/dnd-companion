import {
  asCharacterId,
  buildProblems,
  type Character,
  type CharacterBuild,
  type CharacterId,
  type CharacterSpell,
  createCharacter,
  type Edition,
  freshCharacterState,
  resolveBuild,
  type UserId,
  withSpells,
} from '@dnd/domain';
import { InvalidCharacterBuildError } from '../errors';
import type { Clock } from '../ports/clock';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';
import type { IdGenerator } from '../ports/idGenerator';
import type { UnitOfWork } from '../ports/unitOfWork';
import { buildCatalogFor } from './buildOptions';
import { characterSheet } from './characterSheet';
import { applySpellChange } from './spellChange';
import { type SpellcastingContext, spellcastingContext } from './spellcastingContext';

export interface CreateCharacterInput {
  readonly actorId: UserId;
  readonly name: string;
  readonly edition: Edition;
  readonly build: CharacterBuild;
  /** Zaubertricks und Zauber der ersten Klasse (Kennungen), gewählt im Schritt „Zauber“ */
  readonly spells?: readonly string[];
}

/** Legt einen vollständig gebauten Charakter an; Unvollständiges wird mit den offenen Punkten abgelehnt. */
export class CreateCharacter {
  constructor(
    private readonly deps: {
      readonly unitOfWork: UnitOfWork;
      readonly clock: Clock;
      readonly ids: IdGenerator;
      readonly catalog: CompendiumCatalog;
    },
  ) {}

  async execute(input: CreateCharacterInput): Promise<{ readonly characterId: CharacterId }> {
    const [catalog, context] = await Promise.all([
      buildCatalogFor(this.deps.catalog, input.edition),
      spellcastingContext(this.deps, input.actorId),
    ]);
    const problems = buildProblems(resolveBuild(input.build, catalog));
    const sheet = characterSheet({ ...input, state: freshCharacterState(0) }, catalog);
    if (problems.length > 0 || sheet === null) {
      throw new InvalidCharacterBuildError(problems);
    }
    const character = createCharacter({
      id: asCharacterId(this.deps.ids.next()),
      ownerId: input.actorId,
      name: input.name,
      edition: input.edition,
      build: input.build,
      hitPointMaximum: sheet.hitPoints.maximum,
      now: this.deps.clock.now(),
    });
    const spells = await learnedSpells(character, { spellIds: input.spells ?? [], context });
    await this.deps.unitOfWork.run(({ characters }) =>
      characters.save(withSpells(character, spells, this.deps.clock.now())),
    );
    return { characterId: character.id };
  }
}

/** Die Zauber gehören zur ersten zaubernden Klasse – bei einem neuen Charakter gibt es nur eine. */
async function learnedSpells(
  character: Character,
  change: { readonly spellIds: readonly string[]; readonly context: SpellcastingContext },
): Promise<CharacterSpell[]> {
  const classNames = await change.context.spellcastingClassNames(character);
  const className = classNames[0] ?? '';
  const context = { spellById: change.context.spellOf(character.edition), classNames };
  return change.spellIds.reduce<CharacterSpell[]>(
    (spells, spellId) => applySpellChange(spells, { kind: 'learn', spellId, className }, context),
    [],
  );
}
