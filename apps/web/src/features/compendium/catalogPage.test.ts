import { describe, expect, it } from 'vitest';
import { catalogPage } from './catalogPage';

const entries = Array.from({ length: 120 }, (_, index) => index);

describe('catalogPage', () => {
  it('Given 120 Treffer, When die erste Seite gefragt ist, Then sind es die ersten 50', () => {
    const page = catalogPage(entries, 0);

    expect([page.length, page[0], page.at(-1)]).toEqual([50, 0, 49]);
  });

  it('Given 120 Treffer, When ab dem 100. geladen wird, Then bleiben die letzten 20', () => {
    const page = catalogPage(entries, 100);

    expect([page.length, page[0], page.at(-1)]).toEqual([20, 100, 119]);
  });
});
