import { describe, expect, it } from 'vitest';
import {
  type CharacterSpell,
  CharacterSpellNotFoundError,
  countsTowardSpellLimit,
  DuplicateSpellError,
  forgetSpell,
  isSpellReady,
  learnSpell,
  setSpellAlwaysPrepared,
  setSpellPrepared,
} from './characterSpells';

const cureWounds = { id: 'srd51:wunden-heilen', name: 'Wunden heilen', level: 1 };
const light = { id: 'srd51:licht', name: 'Licht', level: 0 };

const entry = (changes: Partial<CharacterSpell>): CharacterSpell => ({
  spell: cureWounds,
  className: 'Kleriker',
  prepared: false,
  alwaysPrepared: false,
  ...changes,
});

describe('learnSpell', () => {
  it('Given keine Zauber, When einer gelernt wird, Then steht er für die Klasse in der Liste', () => {
    const spells = learnSpell([], { spell: cureWounds, className: 'Kleriker' });

    expect(spells).toEqual([entry({})]);
  });

  it('Given den Zauber schon für dieselbe Klasse, When er erneut gelernt wird, Then wird abgelehnt', () => {
    expect(() => learnSpell([entry({})], { spell: cureWounds, className: 'Kleriker' })).toThrow(DuplicateSpellError);
  });

  it('Given den Zauber für eine andere Klasse, When er für die zweite gelernt wird, Then stehen beide in der Liste', () => {
    const spells = learnSpell([entry({})], { spell: cureWounds, className: 'Barde' });

    expect(spells.map((spell) => spell.className)).toEqual(['Kleriker', 'Barde']);
  });
});

describe('forgetSpell', () => {
  it('Given einen gelernten Zauber, When er vergessen wird, Then fehlt er', () => {
    const spells = forgetSpell([entry({})], { spellId: cureWounds.id, className: 'Kleriker' });

    expect(spells).toEqual([]);
  });

  it('Given einen unbekannten Zauber, When er vergessen werden soll, Then wird abgelehnt', () => {
    expect(() => forgetSpell([], { spellId: cureWounds.id, className: 'Kleriker' })).toThrow(
      CharacterSpellNotFoundError,
    );
  });
});

describe('setSpellPrepared und setSpellAlwaysPrepared', () => {
  it('Given einen Zauber im Zauberbuch, When er vorbereitet wird, Then ist er markiert', () => {
    const spells = setSpellPrepared([entry({})], { spellId: cureWounds.id, className: 'Kleriker', prepared: true });

    expect(spells).toEqual([entry({ prepared: true })]);
  });

  it('Given einen Domänenzauber, When er als immer vorbereitet markiert wird, Then ist er es', () => {
    const spells = setSpellAlwaysPrepared([entry({})], {
      spellId: cureWounds.id,
      className: 'Kleriker',
      alwaysPrepared: true,
    });

    expect(spells).toEqual([entry({ alwaysPrepared: true })]);
  });
});

describe('isSpellReady', () => {
  it.each([
    { label: 'ein Zaubertrick im Zauberbuch', spell: entry({ spell: light }), mode: 'spellbook', expected: true },
    { label: 'ein nicht vorbereiteter Zauberbuch-Zauber', spell: entry({}), mode: 'spellbook', expected: false },
    {
      label: 'ein vorbereiteter Zauberbuch-Zauber',
      spell: entry({ prepared: true }),
      mode: 'spellbook',
      expected: true,
    },
    {
      label: 'ein immer vorbereiteter Zauber',
      spell: entry({ alwaysPrepared: true }),
      mode: 'spellbook',
      expected: true,
    },
    { label: 'ein vorbereiteter Klerikerzauber', spell: entry({}), mode: 'prepared', expected: true },
    { label: 'ein bekannter Zauber', spell: entry({}), mode: 'known', expected: true },
  ] as const)('Given $label, When gefragt wird, Then ist er bereit: $expected', ({ spell, mode, expected }) => {
    const ready = isSpellReady(spell, mode);

    expect(ready).toBe(expected);
  });
});

describe('countsTowardSpellLimit', () => {
  it.each([
    { label: 'ein Zaubertrick', spell: entry({ spell: light }), mode: 'prepared', expected: false },
    {
      label: 'ein immer vorbereiteter Zauber',
      spell: entry({ alwaysPrepared: true }),
      mode: 'prepared',
      expected: false,
    },
    { label: 'ein vorbereiteter Klerikerzauber', spell: entry({}), mode: 'prepared', expected: true },
    { label: 'ein nicht vorbereiteter Zauberbuch-Zauber', spell: entry({}), mode: 'spellbook', expected: false },
    {
      label: 'ein vorbereiteter Zauberbuch-Zauber',
      spell: entry({ prepared: true }),
      mode: 'spellbook',
      expected: true,
    },
  ] as const)('Given $label, When gezählt wird, Then zählt er mit: $expected', ({ spell, mode, expected }) => {
    const counts = countsTowardSpellLimit(spell, mode);

    expect(counts).toBe(expected);
  });
});
