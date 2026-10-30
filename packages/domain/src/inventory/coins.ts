/** Kupfer, Silber, Elektrum, Gold und Platin (KM, SM, EM, GM, PM) */
export const COINS = ['cp', 'sp', 'ep', 'gp', 'pp'] as const;
export type Coin = (typeof COINS)[number];

export type Coins = Readonly<Record<Coin, number>>;

export const NO_COINS: Coins = { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 };

/** Wert in Kupfermünzen */
export const COIN_VALUES: Readonly<Record<Coin, number>> = { cp: 1, sp: 10, ep: 50, gp: 100, pp: 1000 };

/** 50 Münzen wiegen ein halbes Kilogramm (beide Regelversionen). */
const COIN_WEIGHT_KG = 0.01;

/** Eine Anzahl Münzen einer Art; beim Buchen und Zahlen immer positiv */
export interface CoinAmount {
  readonly coin: Coin;
  readonly amount: number;
}

export class InvalidCoinAmountError extends Error {
  constructor(amount: number) {
    super(`Ungültige Münzanzahl: ${amount}`);
    this.name = 'InvalidCoinAmountError';
  }
}

export class NotEnoughCoinsError extends Error {
  constructor(wanted: CoinAmount) {
    super(`Nicht genug Münzen für ${wanted.amount} ${wanted.coin}`);
    this.name = 'NotEnoughCoinsError';
  }
}

export function addCoins(coins: Coins, amount: CoinAmount): Coins {
  assertValid(amount);
  return { ...coins, [amount.coin]: coins[amount.coin] + amount.amount };
}

/** Zahlt nur mit Münzen der genannten Art; zum Wechseln siehe `payCoinsWithChange`. */
export function payCoins(coins: Coins, amount: CoinAmount): Coins {
  assertValid(amount);
  if (coins[amount.coin] < amount.amount) {
    throw new NotEnoughCoinsError(amount);
  }
  return { ...coins, [amount.coin]: coins[amount.coin] - amount.amount };
}

/**
 * Fehlt es an der Münzart, wird jeweils die nächstgrößere Münze angebrochen – wie beim Händler, der Wechselgeld
 * herausgibt (1 GM für 3 KM ergibt 9 SM und 7 KM). Elektrum dient dabei nur als Ziel, nie als Wechselgeld.
 */
export function payCoinsWithChange(coins: Coins, amount: CoinAmount): Coins {
  assertValid(amount);
  let current = coins;
  while (current[amount.coin] < amount.amount) {
    const changed = breakLargerCoin(current, amount.coin);
    if (changed === null) {
      throw new NotEnoughCoinsError(amount);
    }
    current = changed;
  }
  return payCoins(current, amount);
}

export function coinCount(coins: Coins): number {
  return COINS.reduce((sum, coin) => sum + coins[coin], 0);
}

export function coinWeight(coins: Coins): number {
  return coinCount(coins) * COIN_WEIGHT_KG;
}

/** Gesamtwert in Kupfermünzen */
export function coinValue(coins: Coins): number {
  return COINS.reduce((sum, coin) => sum + coins[coin] * COIN_VALUES[coin], 0);
}

/** Welche Münze beim Wechseln als nächste angebrochen wird */
const NEXT_LARGER: Readonly<Record<Coin, Coin | null>> = { cp: 'sp', sp: 'gp', ep: 'gp', gp: 'pp', pp: null };

function breakLargerCoin(coins: Coins, coin: Coin): Coins | null {
  const larger = NEXT_LARGER[coin];
  if (larger === null) {
    return null;
  }
  const withLarger = coins[larger] > 0 ? coins : breakLargerCoin(coins, larger);
  if (withLarger === null) {
    return null;
  }
  const change = COIN_VALUES[larger] / COIN_VALUES[coin];
  return { ...withLarger, [larger]: withLarger[larger] - 1, [coin]: withLarger[coin] + change };
}

function assertValid(amount: CoinAmount): void {
  if (!Number.isInteger(amount.amount) || amount.amount <= 0) {
    throw new InvalidCoinAmountError(amount.amount);
  }
}
