import type {
  Ability,
  CharacterClass,
  ClassDescription,
  ClassTable,
  SpellcastingProgression,
  SpellPreparation,
} from '@dnd/domain';
import { progressionOf } from './progressionTable';

const KNOWN_SPELLS = 'Bekannte Zauber';
const PREPARED_SPELLS = 'Vorbereitete Zauber';
const CANTRIP_COLUMNS = ['Bekannte Zaubertricks', 'Zaubertricks'];

/**
 * Wie eine Klasse ihre Zauber führt, abgelesen an der Klassentabelle: „Bekannte Zauber“ (2014: Barde, Zauberer …),
 * „Vorbereitete Zauber“ (2024) oder – ohne Spalte – Stufe plus Modifikator (2014: Kleriker, Druide, Paladin, Magier).
 * Nur der Magier führt ein Zauberbuch.
 */
export function spellPreparationOf(
  table: ClassTable,
  key: CharacterClass,
  progression: SpellcastingProgression,
): SpellPreparation {
  const cantripsColumn = CANTRIP_COLUMNS.find((column) => table.columns.includes(column)) ?? null;
  const preparingMode = key === 'wizard' ? 'spellbook' : 'prepared';
  if (table.columns.includes(KNOWN_SPELLS)) {
    return { mode: 'known', spells: { kind: 'column', column: KNOWN_SPELLS }, cantripsColumn };
  }
  if (table.columns.includes(PREPARED_SPELLS)) {
    return { mode: preparingMode, spells: { kind: 'column', column: PREPARED_SPELLS }, cantripsColumn };
  }
  return {
    mode: preparingMode,
    spells: { kind: 'levelPlusModifier', divisor: progression === 'half' ? 2 : 1 },
    cantripsColumn,
  };
}

/** Zauberwirken einer Klasse: Attribut aus dem Text, Fortschritt und Vorbereitung aus der Klassentabelle */
export function spellcastingFields(
  table: ClassTable,
  key: CharacterClass,
  ability: Ability | null,
): Pick<ClassDescription, 'spellcasting' | 'spellPreparation'> {
  const progression = progressionOf(table);
  if (ability === null || progression === null) {
    return { spellcasting: null, spellPreparation: null };
  }
  return { spellcasting: { ability, progression }, spellPreparation: spellPreparationOf(table, key, progression) };
}
