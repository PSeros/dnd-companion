import { type CharacterId, type UserId, withSpells } from '@dnd/domain';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { Clock } from '../ports/clock';
import { loadOwnCharacter } from './loadOwnCharacter';
import { applySpellChange, type SpellChange } from './spellChange';
import { spellcastingContext } from './spellcastingContext';

/** Zauber lernen, vergessen und vorbereiten – nur der Besitzer, nur für seine zaubernden Klassen */
export class ChangeSpells {
  constructor(private readonly deps: CompendiumDeps & { readonly clock: Clock }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly change: SpellChange;
  }): Promise<void> {
    const context = await spellcastingContext(this.deps, input.actorId);
    await this.deps.unitOfWork.run(async ({ characters }) => {
      const character = await loadOwnCharacter(characters, input);
      const spells = applySpellChange(character.spells, input.change, {
        spellById: context.spellOf(character.edition),
        classNames: await context.spellcastingClassNames(character),
      });
      await characters.save(withSpells(character, spells, this.deps.clock.now()));
    });
  }
}
