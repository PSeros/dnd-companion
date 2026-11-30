import { describe, expect, it } from 'vitest';
import type { CheckedEntry } from './encounterFile';
import { importPreviewOf } from './importPreviewPresenter';

const t = (key: string, values?: Record<string, string | number>) =>
  values === undefined ? key : `${key}(${Object.values(values).join(',')})`;

const CLERICS: CheckedEntry = {
  kind: 'foe',
  name: 'Evil Cleric',
  count: 2,
  hidden: true,
  individualInitiative: true,
  custom: true,
  armorClass: 15,
  hitPoints: 18,
  challengeRating: 0.25,
  attacks: [
    {
      name: 'Bite',
      attack: {
        kind: 'melee',
        attackBonus: 3,
        reach: '1,5 m',
        damage: [{ average: 4, dice: '1W6+1', type: 'piercing' }],
      },
    },
  ],
};

describe('importPreviewOf', () => {
  it('Given ein eigenes Wesen, When die Vorschau entsteht, Then mit Anzahl, Quelle, HG und Angriff', () => {
    const preview = importPreviewOf({ ok: true, name: null, entries: [CLERICS] }, t);

    expect(preview.rows).toEqual([
      {
        kind: 'foe',
        key: '0',
        count: 'combat.import.count(2)',
        name: 'Evil Cleric',
        custom: true,
        source: 'combat.import.custom',
        hidden: true,
        individualInitiative: true,
        armorClass: 15,
        hitPoints: 18,
        challenge: 'monsters.challenge(1/4)',
        attacks: [{ name: 'Bite', bonus: '+3', reach: '1,5 m', damage: ['4 (1W6+1) items.damageTypes.piercing'] }],
      },
    ]);
  });

  it('Given nur erkannte Gegner, When die Vorschau entsteht, Then lässt sich der Kampf anlegen', () => {
    expect(importPreviewOf({ ok: true, name: null, entries: [CLERICS] }, t).canCreate).toBe(true);
  });

  it('Given einen unbekannten Namen, When die Vorschau entsteht, Then eine Fehlerzeile und kein Anlegen', () => {
    const preview = importPreviewOf(
      { ok: true, name: null, entries: [CLERICS, { kind: 'unknownMonster', name: 'Owlbear' }] },
      t,
    );

    expect([preview.rows[1], preview.canCreate]).toEqual([
      { kind: 'problem', key: '1', name: 'Owlbear', message: 'combat.import.unknownMonster' },
      false,
    ]);
  });

  it('Given einen Formatfehler an einem Feld, When die Vorschau entsteht, Then nennt sie das Feld', () => {
    expect(importPreviewOf({ ok: false, error: { kind: 'field', path: 'foes.0.count' } }, t).error).toBe(
      'combat.import.errors.field(foes.0.count)',
    );
  });

  it('Given noch keinen Text, When die Vorschau entsteht, Then ist sie leer', () => {
    expect(importPreviewOf(null, t)).toEqual({ rows: [], error: null, canCreate: false });
  });
});
