import { describe, expect, it } from 'vitest';
import { parseNextRows } from './catalogRequest';

describe('parseNextRows', () => {
  it('Given eine gültige Anfrage, When sie geprüft wird, Then kommt sie unverändert zurück', () => {
    const input = { request: { kind: 'spell', query: 'regeln=2014' }, offset: 50 };

    const parsed = parseNextRows(input);

    expect(parsed).toEqual({ request: { kind: 'spell', query: 'regeln=2014' }, offset: 50 });
  });

  it.each([
    ['ein unbekannter Katalog', { request: { kind: 'secret', query: '' }, offset: 0 }],
    ['ein negativer Startpunkt', { request: { kind: 'spell', query: '' }, offset: -1 }],
    ['eine falsche Abenteuer-Kennung', { request: { kind: 'spell', query: '', campaignId: 'x' }, offset: 0 }],
  ])('Given %s, When die Anfrage geprüft wird, Then ist sie ungültig', (_name, input) => {
    const parsed = parseNextRows(input);

    expect(parsed).toBeNull();
  });
});
