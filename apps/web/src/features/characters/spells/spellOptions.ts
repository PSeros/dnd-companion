import type { SpellSummary } from '@dnd/application';
import type { Edition } from '@dnd/domain';
import type { SpellOption } from './PrepareSpellsDialog';

/** Nur was die Zauberwahl anzeigt */
export function spellOptionsOf(spells: readonly SpellSummary[], edition: Edition): SpellOption[] {
  return spells
    .filter((spell) => spell.edition === edition)
    .map(({ id, name, level, classes, ritual, concentration }) => ({
      id,
      name,
      level,
      classes,
      ritual,
      concentration,
    }));
}
