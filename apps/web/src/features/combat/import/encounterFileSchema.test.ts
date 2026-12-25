import { describe, expect, it } from 'vitest';
import { parseEncounterFile } from './encounterFileSchema';

const CLERIC = { unitName: 'Evil Cleric', maxHP: 18, armorClass: 15 };

describe('parseEncounterFile', () => {
  it('Given das eigene Format, When gelesen, Then Bestiarium und eigene Wesen mit Anzahl und Initiative-Art', () => {
    const parsed = parseEncounterFile(
      JSON.stringify({
        name: 'Überfall',
        foes: [
          { monster: 'Wolf', count: 3, initiative: 'individual' },
          { custom: CLERIC, hidden: true },
        ],
      }),
    );

    expect(parsed).toEqual({
      ok: true,
      file: {
        name: 'Überfall',
        foes: [
          { source: { kind: 'bestiary', name: 'Wolf' }, count: 3, hidden: false, individualInitiative: true },
          { source: { kind: 'custom', entity: CLERIC }, count: 1, hidden: true, individualInitiative: false },
        ],
      },
    });
  });

  it('Given einen einzelnen CLASH!-Wertekasten, When gelesen, Then ein Gegner ohne Kampfnamen', () => {
    expect(parseEncounterFile(JSON.stringify(CLERIC))).toEqual({
      ok: true,
      file: {
        name: null,
        foes: [{ source: { kind: 'custom', entity: CLERIC }, count: 1, hidden: false, individualInitiative: false }],
      },
    });
  });

  it('Given eine Liste von CLASH!-Wertekästen, When gelesen, Then je einer', () => {
    const parsed = parseEncounterFile(JSON.stringify([CLERIC, { ...CLERIC, unitName: 'Acolyte' }]));

    expect(parsed.ok && parsed.file.foes.map((foe) => foe.count)).toEqual([1, 1]);
  });

  it('Given Zahlen als Text, unbekannte Felder und null, When gelesen, Then Zahlen und keine Zusätze', () => {
    const parsed = parseEncounterFile(
      JSON.stringify({ ...CLERIC, maxHP: '18', dataSlug: 'ChatGPT', senses: null, spellList: [] }),
    );

    expect(parsed.ok && parsed.file.foes[0]?.source).toEqual({ kind: 'custom', entity: CLERIC });
  });

  it('Given kaputtes JSON, When gelesen, Then ein JSON-Fehler', () => {
    expect(parseEncounterFile('{ "name": ')).toEqual({ ok: false, error: { kind: 'json' } });
  });

  it('Given eine zu große Gruppe, When gelesen, Then nennt der Fehler das Feld', () => {
    expect(parseEncounterFile(JSON.stringify({ foes: [{ monster: 'Wolf', count: 25 }] }))).toEqual({
      ok: false,
      error: { kind: 'field', path: 'foes.0.count' },
    });
  });

  it('Given einen Eintrag mit „monster“ und „custom“, When gelesen, Then nennt der Fehler den Eintrag', () => {
    expect(
      parseEncounterFile(JSON.stringify({ foes: [{ monster: 'Wolf' }, { monster: 'Oger', custom: CLERIC }] })),
    ).toEqual({ ok: false, error: { kind: 'monsterOrCustom', entry: 2 } });
  });

  it('Given mehr als 60 Gegner, When gelesen, Then zu viele', () => {
    const foes = [1, 2, 3, 4].map(() => ({ monster: 'Wolf', count: 20 }));

    expect(parseEncounterFile(JSON.stringify({ foes }))).toEqual({ ok: false, error: { kind: 'tooManyFoes' } });
  });

  it('Given einen Wertekasten ohne TP, When gelesen, Then nennt der Fehler das Feld', () => {
    expect(parseEncounterFile(JSON.stringify({ unitName: 'Geist', armorClass: 11 }))).toEqual({
      ok: false,
      error: { kind: 'field', path: 'maxHP' },
    });
  });

  it('Given null bei den Angaben zur Gruppe, When gelesen, Then gelten die Standardwerte', () => {
    const parsed = parseEncounterFile(
      '{"name":null,"foes":[{"monster":"Wolf","custom":null,"count":null,"hidden":null,"initiative":null}]}',
    );

    expect(parsed).toEqual({
      ok: true,
      file: {
        name: null,
        foes: [{ source: { kind: 'bestiary', name: 'Wolf' }, count: 1, hidden: false, individualInitiative: false }],
      },
    });
  });
});
