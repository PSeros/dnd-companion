import type { CoinAmount } from '@dnd/domain';

const COIN_CODES: Readonly<Record<string, CoinAmount['coin']>> = { km: 'cp', sm: 'sp', em: 'ep', gm: 'gp', pm: 'pp' };
const BOOKING = /^\s*([+\-−]?)\s*(\d{1,3}(?:\.\d{3})+|\d+)\s*(km|sm|em|gm|pm)\s*$/i;

/** Eine Buchung wie im Geldbeutel: „−12 GM“ zahlt, „30 SM“ oder „+30 SM“ nimmt ein. */
export interface CoinBooking {
  readonly direction: 'add' | 'pay';
  readonly amount: CoinAmount;
}

export function parseCoinBooking(text: string): CoinBooking | null {
  const match = BOOKING.exec(text);
  const coin = COIN_CODES[(match?.[3] ?? '').toLowerCase()];
  const amount = Number((match?.[2] ?? '').replaceAll('.', ''));
  if (match === null || coin === undefined || !(amount > 0)) {
    return null;
  }
  const pays = match[1] === '-' || match[1] === '−';
  return { direction: pays ? 'pay' : 'add', amount: { coin, amount } };
}
