import { describe, expect, it } from 'vitest';
import { scopeApplies, scopeAppliesAgainst } from './d20Scope';

describe('scopeApplies', () => {
  it('gilt mit leerem Geltungsbereich für jede W20-Prüfung', () => {
    expect(scopeApplies({}, { test: 'savingThrow', ability: 'wisdom' })).toBe(true);
  });

  it('gilt für Rettungswürfe nur beim passenden Attribut', () => {
    expect(
      scopeApplies({ test: 'savingThrow', ability: 'dexterity' }, { test: 'savingThrow', ability: 'wisdom' }),
    ).toBe(false);
  });

  it('gilt für Attributswürfe auch bei Fertigkeitswürfen dieses Attributs', () => {
    const scope = { test: 'abilityCheck', ability: 'dexterity' } as const;

    expect(scopeApplies(scope, { test: 'abilityCheck', ability: 'dexterity', skill: 'stealth' })).toBe(true);
  });

  it('gilt für eine Fertigkeit nicht bei anderen Fertigkeiten', () => {
    const scope = { test: 'abilityCheck', skill: 'stealth' } as const;

    expect(scopeApplies(scope, { test: 'abilityCheck', ability: 'dexterity', skill: 'acrobatics' })).toBe(false);
  });

  it('behandelt Initiative als Geschicklichkeitswurf', () => {
    expect(scopeApplies({ test: 'abilityCheck' }, { test: 'initiative' })).toBe(true);
  });

  it('wendet Initiative-Modifikatoren nicht auf andere Attributswürfe an', () => {
    expect(scopeApplies({ test: 'initiative' }, { test: 'abilityCheck', ability: 'dexterity' })).toBe(false);
  });

  it('gilt bei Angriffen mit Attribut nur für passende Angriffe', () => {
    expect(scopeApplies({ test: 'attackRoll', ability: 'strength' }, { test: 'attackRoll' })).toBe(false);
  });

  it('Given ein Vorteil gegen Gift, Then gilt er nicht für jeden Rettungswurf', () => {
    expect(
      scopeApplies({ test: 'savingThrow', against: 'poison' }, { test: 'savingThrow', ability: 'constitution' }),
    ).toBe(false);
  });
});

describe('scopeAppliesAgainst', () => {
  it('Given ein Vorteil gegen Gift, Then gilt er bei Rettungswürfen als Hinweis', () => {
    expect(
      scopeAppliesAgainst({ test: 'savingThrow', against: 'poison' }, { test: 'savingThrow', ability: 'constitution' }),
    ).toBe(true);
  });

  it('Given ein Vorteil ohne Gegner, Then ist er kein Hinweis', () => {
    expect(scopeAppliesAgainst({ test: 'savingThrow' }, { test: 'savingThrow', ability: 'constitution' })).toBe(false);
  });

  it('Given ein Vorteil gegen Bezauberung auf Weisheit, Then ist er bei Stärke kein Hinweis', () => {
    const scope = { test: 'savingThrow', ability: 'wisdom', against: 'charmed' } as const;

    expect(scopeAppliesAgainst(scope, { test: 'savingThrow', ability: 'strength' })).toBe(false);
  });
});
