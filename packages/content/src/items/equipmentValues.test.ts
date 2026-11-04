import { describe, expect, it } from 'vitest';
import {
  parseArmorClass,
  parseCost,
  parseDamage,
  parseDamageParts,
  parseStrength,
  parseWeaponProperties,
  parseWeight,
} from './equipmentValues';

describe('Ausrüstungswerte', () => {
  it.each([
    ['5 GM', { amount: 5, coin: 'gp' }],
    ['1.500 GM', { amount: 1500, coin: 'gp' }],
    ['2 SM', { amount: 2, coin: 'sp' }],
    ['−', null],
    ['Variiert', null],
  ])('Given die Kosten „%s“, When gelesen, Then %o', (text, expected) => {
    expect(parseCost(text)).toEqual(expected);
  });

  it.each([
    ['0,5 kg', 0.5],
    ['125 g', 0.125],
    ['2,5 kg (voll)', 2.5],
    ['−', null],
  ])('Given das Gewicht „%s“, When gelesen, Then %o', (text, expected) => {
    expect(parseWeight(text)).toEqual(expected);
  });

  it.each([
    ['1W6 Hieb', { dice: '1W6', type: 'slashing' }],
    ['2W6 Wucht', { dice: '2W6', type: 'bludgeoning' }],
    ['1 Stich', { dice: '1', type: 'piercing' }],
    ['2w6 Feuerschaden', { dice: '2W6', type: 'fire' }],
    ['−', null],
  ])('Given der Schaden „%s“, When gelesen, Then %o', (text, expected) => {
    expect(parseDamage(text)).toEqual(expected);
  });

  it.each([
    [
      '1W8 Hieb + 1W4 Gift',
      { damage: { dice: '1W8', type: 'slashing' }, extraDamage: [{ dice: '1W4', type: 'poison' }] },
    ],
    ['1W6 Stich', { damage: { dice: '1W6', type: 'piercing' }, extraDamage: [] }],
    ['−', { damage: null, extraDamage: [] }],
    ['1W8 Hieb + viel Gift', null],
  ])('Given der Schaden „%s“, When in Teile zerlegt, Then %o', (text, expected) => {
    expect(parseDamageParts(text)).toEqual(expected);
  });

  it('Given „Pakt der Klinge“ als Eigenschaft, When gelesen, Then zählt sie wie im Editor', () => {
    expect(parseWeaponProperties('Leicht, Pakt der Klinge').properties).toEqual(['light', 'pactOfTheBlade']);
  });

  it('Given Eigenschaften von 2014, When gelesen, Then mit Vielseitig-Würfel und Reichweite', () => {
    expect(parseWeaponProperties('Vielseitig (1W8), Wurfwaffe (Reichweite 6/18)')).toEqual({
      properties: ['versatile', 'thrown'],
      versatileDice: '1W8',
      range: { normal: 6, long: 18 },
    });
  });

  it('Given Eigenschaften von 2024 mit Munition, When gelesen, Then ohne die Munition', () => {
    expect(parseWeaponProperties('Geschosse (Reichweite 7,5/30, Blasrohrpfeil), Laden')).toEqual({
      properties: ['ammunition', 'loading'],
      versatileDice: null,
      range: { normal: 7.5, long: 30 },
    });
  });

  it.each([
    ['11 + GES-Modifikator', 11],
    ['12 + GES-Modifikator (max. 2)', 12],
    ['16', 16],
    ['+2', 2],
  ])('Given die RK „%s“, When gelesen, Then %d', (text, expected) => {
    expect(parseArmorClass(text)).toBe(expected);
  });

  it.each([
    ['STR 13', 13],
    ['Stä. 15', 15],
    ['−', null],
  ])('Given die Stärke „%s“, When gelesen, Then %o', (text, expected) => {
    expect(parseStrength(text)).toEqual(expected);
  });
});
