import { describe, expect, it } from 'vitest';
import {
  addCoins,
  coinWeight,
  InvalidCoinAmountError,
  NO_COINS,
  NotEnoughCoinsError,
  payCoins,
  payCoinsWithChange,
} from './coins';

const purse = { ...NO_COINS, pp: 2, gp: 87, sp: 23, cp: 15 };

describe('addCoins', () => {
  it('Given ein Geldbeutel, When 25 GM dazukommen, Then hat er 112 GM', () => {
    const result = addCoins(purse, { coin: 'gp', amount: 25 });

    expect(result).toEqual({ pp: 2, gp: 112, ep: 0, sp: 23, cp: 15 });
  });

  it('Given ein Betrag von 0, When er gebucht wird, Then ist das ein Fehler', () => {
    expect(() => addCoins(purse, { coin: 'gp', amount: 0 })).toThrow(InvalidCoinAmountError);
  });
});

describe('payCoins', () => {
  it('Given 87 GM, When 12 GM gezahlt werden, Then bleiben 75 GM', () => {
    const result = payCoins(purse, { coin: 'gp', amount: 12 });

    expect(result.gp).toBe(75);
  });

  it('Given 87 GM, When 95 GM gezahlt werden sollen, Then reicht es ohne Wechseln nicht', () => {
    expect(() => payCoins(purse, { coin: 'gp', amount: 95 })).toThrow(NotEnoughCoinsError);
  });
});

describe('payCoinsWithChange', () => {
  it('Given 87 GM und 2 PM, When 95 GM gezahlt werden, Then wird ein PM gewechselt', () => {
    const result = payCoinsWithChange(purse, { coin: 'gp', amount: 95 });

    expect(result).toEqual({ pp: 1, gp: 2, ep: 0, sp: 23, cp: 15 });
  });

  it('Given nur 1 GM, When 3 KM gezahlt werden, Then kommt das Wechselgeld in Silber und Kupfer', () => {
    const result = payCoinsWithChange({ ...NO_COINS, gp: 1 }, { coin: 'cp', amount: 3 });

    expect(result).toEqual({ pp: 0, gp: 0, ep: 0, sp: 9, cp: 7 });
  });

  it('Given nur Gold, When Elektrum gezahlt wird, Then wird ein GM in 2 EM gewechselt', () => {
    const result = payCoinsWithChange({ ...NO_COINS, gp: 3 }, { coin: 'ep', amount: 1 });

    expect(result).toEqual({ pp: 0, gp: 2, ep: 1, sp: 0, cp: 0 });
  });

  it('Given nur Kupfer, When Gold gezahlt wird, Then lässt sich nicht nach oben wechseln', () => {
    expect(() => payCoinsWithChange({ ...NO_COINS, cp: 500 }, { coin: 'gp', amount: 1 })).toThrow(NotEnoughCoinsError);
  });
});

describe('coinWeight', () => {
  it('Given 127 Münzen, When gewogen wird, Then wiegen sie 1,27 kg', () => {
    expect(coinWeight(purse)).toBeCloseTo(1.27);
  });
});
