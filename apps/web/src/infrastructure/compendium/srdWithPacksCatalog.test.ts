import { FixedClock } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import type { ContentPackStore } from './contentPacks/contentPackStore';
import type { PackFolder } from './contentPacks/parseContentPack';
import { SrdWithPacksCatalog } from './srdWithPacksCatalog';

class InMemoryContentPackStore implements ContentPackStore {
  private stored: { revision: number; folders: PackFolder[] } = { revision: 0, folders: [] };
  reads = 0;

  upload(folders: PackFolder[]): void {
    this.stored = { revision: this.stored.revision + 1, folders };
  }

  revision(): Promise<string> {
    return Promise.resolve(String(this.stored.revision));
  }

  folders(): Promise<PackFolder[]> {
    this.reads += 1;
    return Promise.resolve(this.stored.folders);
  }
}

const aPack = (name: string): PackFolder => ({ name, manifest: `name: ${name}\nedition: 2024`, files: [] });

function aCatalog(...packs: PackFolder[]) {
  const store = new InMemoryContentPackStore();
  store.upload(packs);
  const clock = new FixedClock(new Date('2026-10-29T18:00:00Z'));
  return { store, clock, catalog: new SrdWithPacksCatalog({ store, clock }) };
}

const AMULET = '---\ntype: item\nname: Amulett der Tiefe\ncategory: wondrous\nrarity: uncommon\n---\nText.';

const packNames = async (catalog: SrdWithPacksCatalog) => (await catalog.packs()).map((pack) => pack.name);

describe('SrdWithPacksCatalog', () => {
  it('Given geladene Pakete, When kurz darauf neue hochgeladen werden, Then gilt noch der bisherige Stand', async () => {
    const { store, clock, catalog } = aCatalog(aPack('Alt'));
    await catalog.packs();
    store.upload([aPack('Neu')]);
    clock.advanceBy(29_000);

    const names = await packNames(catalog);

    expect(names).toEqual(['Alt']);
  });

  it('Given neue Pakete, When das Intervall vorbei ist, Then gelten die neuen', async () => {
    const { store, clock, catalog } = aCatalog(aPack('Alt'));
    await catalog.packs();
    store.upload([aPack('Neu')]);
    clock.advanceBy(30_000);

    const names = await packNames(catalog);

    expect(names).toEqual(['Neu']);
  });

  it('Given unveränderte Pakete, When das Intervall vorbei ist, Then werden sie nicht erneut gelesen', async () => {
    const { store, clock, catalog } = aCatalog(aPack('Alt'));
    await catalog.packs();
    clock.advanceBy(30_000);

    await catalog.packs();

    expect(store.reads).toBe(1);
  });

  it('Given derselbe Paketstand, When die Gegenstände zweimal geladen werden, Then wird die Liste nur einmal gebaut', async () => {
    const { catalog } = aCatalog(aPack('Buch'));
    const first = await catalog.items();

    const second = await catalog.items();

    expect(second).toBe(first);
  });

  it('Given ein neuer Paketstand, When das Intervall vorbei ist, Then stehen seine Gegenstände in der Liste', async () => {
    const { store, clock, catalog } = aCatalog(aPack('Buch'));
    await catalog.items();
    store.upload([{ ...aPack('Buch'), files: [{ path: 'amulett.md', text: AMULET }] }]);
    clock.advanceBy(30_000);

    const items = await catalog.items();

    expect(items.filter((item) => item.source === 'pack:buch').map((item) => item.name)).toEqual(['Amulett der Tiefe']);
  });

  it('Given ein Paketgegenstand mit Grundwaffe als Kennung, When die Schatzkammer geladen wird, Then hat er deren Werte', async () => {
    const hammer = {
      path: 'hammer.md',
      text: '---\ntype: item\nname: Hammer der Bergfeste\ncategory: weapon\nrarity: uncommon\nbase: kriegshammer\n---\nText.',
    };
    const { catalog } = aCatalog({ ...aPack('Buch'), files: [hammer] });

    const items = await catalog.items();

    expect(items.find((item) => item.name === 'Hammer der Bergfeste')).toMatchObject({
      weapon: { damage: { dice: '1W8' } },
    });
  });

  it('Given ein Paketgegenstand mit Grundwaffe, When die Schatzkammer geladen wird, Then hat er deren Werte aus dem SRD', async () => {
    const hammer = {
      path: 'hammer.md',
      text: '---\ntype: item\nname: Hammer der Bergfeste\ncategory: weapon\nrarity: uncommon\nbase: Kriegshammer\n---\nText.',
    };
    const { catalog } = aCatalog({ ...aPack('Buch'), files: [hammer] });

    const items = await catalog.items();

    expect(items.find((item) => item.name === 'Hammer der Bergfeste')).toMatchObject({
      source: 'pack:buch',
      weight: 2.5,
      weapon: { damage: { dice: '1W8', type: 'bludgeoning' }, mastery: 'Stoßen' },
    });
  });
});
