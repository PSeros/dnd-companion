import {
  type CharacterSpell,
  forgetSpell,
  learnSpell,
  NotASpellcastingClassError,
  setSpellAlwaysPrepared,
  setSpellPrepared,
  type Spell,
} from '@dnd/domain';
import { CompendiumEntryNotFoundError } from '../errors';

interface SpellKeyFields {
  readonly spellId: string;
  /** Die Klasse, für die der Zauber gilt (Name wie im Aufbau) */
  readonly className: string;
}

/** Was ein Spieler an seinen Zaubern ändern kann – als Delta-Kommandos wie beim Inventar */
export type SpellChange =
  | (SpellKeyFields & { readonly kind: 'learn' })
  | (SpellKeyFields & { readonly kind: 'forget' })
  | (SpellKeyFields & { readonly kind: 'setPrepared'; readonly prepared: boolean })
  | (SpellKeyFields & { readonly kind: 'setAlwaysPrepared'; readonly alwaysPrepared: boolean });

export interface SpellChangeContext {
  /** Zauber der Regelversion des Charakters, die der Besitzer sehen darf (SRD, Pakete, Homebrew) */
  readonly spellById: (id: string) => Spell | null;
  /** Die zaubernden Klassen des Charakters */
  readonly classNames: readonly string[];
}

export function applySpellChange(
  spells: readonly CharacterSpell[],
  change: SpellChange,
  context: SpellChangeContext,
): CharacterSpell[] {
  switch (change.kind) {
    case 'learn':
      return learnSpell(spells, { spell: referenceTo(change, context), className: spellcastingClass(change, context) });
    case 'forget':
      return forgetSpell(spells, change);
    case 'setPrepared':
      return setSpellPrepared(spells, change);
    case 'setAlwaysPrepared':
      return setSpellAlwaysPrepared(spells, change);
  }
}

function referenceTo(change: SpellKeyFields, context: SpellChangeContext): CharacterSpell['spell'] {
  const spell = context.spellById(change.spellId);
  if (spell === null) {
    throw new CompendiumEntryNotFoundError('spell', change.spellId);
  }
  return { id: spell.id, name: spell.name, level: spell.level };
}

function spellcastingClass(change: SpellKeyFields, context: SpellChangeContext): string {
  if (!context.classNames.includes(change.className)) {
    throw new NotASpellcastingClassError(change.className);
  }
  return change.className;
}
