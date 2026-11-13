import { describe, expect, it } from 'vitest';
import { characterNotes, InvalidCharacterNotesError, MAX_NOTE_LENGTH } from './characterNotes';

describe('characterNotes', () => {
  it('Given nur ein Ideal mit Leerraum, When die Notizen entstehen, Then sind die übrigen Felder leer', () => {
    const notes = characterNotes({ ideals: '  Wohltätigkeit  ' });

    expect(notes).toEqual({
      personalityTraits: '',
      ideals: 'Wohltätigkeit',
      bonds: '',
      flaws: '',
      languages: '',
      notes: '',
    });
  });

  it('Given einen zu langen Text, When die Notizen entstehen, Then wird das abgelehnt', () => {
    expect(() => characterNotes({ notes: 'x'.repeat(MAX_NOTE_LENGTH + 1) })).toThrow(InvalidCharacterNotesError);
  });
});
