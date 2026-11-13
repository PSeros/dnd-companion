/** Persönlichkeit nach dem Hintergrund, Sprachen als freier Text (auch Homebrew-Sprachen) und freie Notizen */
export const CHARACTER_NOTE_FIELDS = ['personalityTraits', 'ideals', 'bonds', 'flaws', 'languages', 'notes'] as const;
export type CharacterNoteField = (typeof CHARACTER_NOTE_FIELDS)[number];
export type CharacterNotes = Readonly<Record<CharacterNoteField, string>>;

export const EMPTY_NOTES: CharacterNotes = {
  personalityTraits: '',
  ideals: '',
  bonds: '',
  flaws: '',
  languages: '',
  notes: '',
};

export const MAX_NOTE_LENGTH = 10_000;

export class InvalidCharacterNotesError extends Error {
  constructor(field: CharacterNoteField) {
    super(`Notizfeld ${field} ist länger als ${MAX_NOTE_LENGTH} Zeichen`);
    this.name = 'InvalidCharacterNotesError';
  }
}

/** Fehlende Felder bleiben leer; Leerraum am Rand fällt weg. */
export function characterNotes(input: Readonly<Partial<Record<CharacterNoteField, string>>>): CharacterNotes {
  return CHARACTER_NOTE_FIELDS.reduce<CharacterNotes>((notes, field) => {
    const value = (input[field] ?? '').trim();
    if (value.length > MAX_NOTE_LENGTH) {
      throw new InvalidCharacterNotesError(field);
    }
    return { ...notes, [field]: value };
  }, EMPTY_NOTES);
}
