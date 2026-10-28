import { describe, expect, it } from 'vitest';
import { parseSchoolLine, parseSchoolLineWithClasses } from './schoolLine';

describe('parseSchoolLine', () => {
  it('liest Schule, Grad und Ritual', () => {
    expect(parseSchoolLine('Erkenntniszauber 1. Grades (Ritual)')).toEqual({
      school: 'divination',
      level: 1,
      ritual: true,
    });
  });

  it('liest Zaubertricks', () => {
    expect(parseSchoolLine('Zaubertrick des Banns')).toEqual({ school: 'abjuration', level: 0, ritual: false });
  });

  it('erkennt Zeilen, die keine Schulzeile sind', () => {
    expect(parseSchoolLine('Du wirst unsichtbar.')).toBeNull();
  });
});

describe('parseSchoolLineWithClasses', () => {
  it('liest die Klassen aus der Klammer', () => {
    expect(parseSchoolLineWithClasses('Illusionszauber 5. Grades (Barde, Hexenmeister, Magier)')).toEqual({
      school: 'illusion',
      level: 5,
      classes: ['bard', 'warlock', 'wizard'],
    });
  });

  it('lehnt unbekannte Klassen ab', () => {
    expect(parseSchoolLineWithClasses('Zaubertrick der Hervorrufung (Barbar)')).toBeNull();
  });
});
