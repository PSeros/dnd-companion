import { describe, expect, it } from 'vitest';
import { NO_ITEM_MECHANICS } from '../compendium/itemMechanics';
import type { CustomItem, Inventory } from '../inventory/inventory';
import { asCampaignId, asCampaignItemId, asInventoryEntryId, asUserId } from '../shared/ids';
import { addMember, CampaignPermissionError, createCampaign } from './campaign';
import {
  campaignItemIdOf,
  createCampaignItem,
  isCampaignItemVisibleTo,
  itemOfCampaignItem,
  referencedCampaignItemIds,
} from './campaignItem';

const GM = asUserId('gm');
const PLAYER = asUserId('player');
const NOW = new Date('2026-11-04T18:00:00Z');

const campaign = addMember(
  createCampaign({
    id: asCampaignId('c-1'),
    name: 'Der Schwarze Turm',
    description: '',
    edition: '2024',
    gameMasterId: GM,
    createdAt: NOW,
  }),
  { userId: PLAYER, role: 'player', joinedAt: NOW },
);

const key: CustomItem = {
  name: ' Schlüssel zum Turm ',
  category: 'wondrous',
  rarity: 'artifact',
  weight: null,
  cost: { amount: 250, coin: 'gp' },
  attunement: false,
  charges: null,
  container: false,
  weapon: null,
  armor: null,
  bonus: null,
  mechanics: NO_ITEM_MECHANICS,
  description: '',
};

const draft = { id: asCampaignItemId('i-1'), actorId: GM, item: key, visibility: 'secret', now: NOW } as const;

describe('createCampaignItem', () => {
  it('Given die Spielleitung, When sie einen Gegenstand anlegt, Then gilt die Regelversion des Abenteuers und der Name ist gekürzt', () => {
    const created = createCampaignItem(campaign, draft);

    expect([created.edition, created.item.name]).toEqual(['2024', 'Schlüssel zum Turm']);
  });

  it('Given ein Mitspieler, When er einen Gegenstand anlegen will, Then fehlt ihm die Berechtigung', () => {
    expect(() => createCampaignItem(campaign, { ...draft, actorId: PLAYER })).toThrow(CampaignPermissionError);
  });
});

describe('isCampaignItemVisibleTo', () => {
  const secret = createCampaignItem(campaign, draft);

  it.each([
    [GM, 'secret', true],
    [PLAYER, 'secret', false],
    [PLAYER, 'public', true],
  ] as const)(
    'Given %s und ein %s Gegenstand, When geprüft wird, Then sichtbar = %s',
    (userId, visibility, visible) => {
      expect(isCampaignItemVisibleTo(campaign, { ...secret, visibility }, userId)).toBe(visible);
    },
  );
});

describe('itemOfCampaignItem', () => {
  it('Given ein Gegenstand des Abenteuers, When er als Gegenstand gelesen wird, Then trägt er die Kennung campaign:<id> samt Preis', () => {
    const item = itemOfCampaignItem(createCampaignItem(campaign, draft));

    expect([item.id, item.source, item.cost]).toEqual(['campaign:i-1', 'homebrew', { amount: 250, coin: 'gp' }]);
  });
});

describe('referencedCampaignItemIds', () => {
  it('Given zwei Einträge desselben Abenteuer-Gegenstands und ein SRD-Seil, When gesammelt wird, Then bleibt eine Kennung', () => {
    const entry = (id: string, itemId: string) => ({
      id: asInventoryEntryId(id),
      item: { source: 'compendium' as const, reference: { id: itemId, name: id } },
      baseItem: null,
      quantity: 1,
      containerId: null,
      equipped: false,
      attuned: false,
      favorite: false,
      chargesUsed: 0,
      powersUsed: {},
      variant: null,
      scroll: null,
      received: false,
    });
    const inventory: Inventory = {
      entries: [entry('a', 'campaign:i-1'), entry('b', 'campaign:i-1'), entry('c', '2024:seil')],
      coins: { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 },
    };

    expect(referencedCampaignItemIds(inventory)).toEqual(['i-1']);
  });

  it('Given eine Kennung aus dem Kompendium, When sie gelesen wird, Then ist es kein Abenteuer-Gegenstand', () => {
    expect(campaignItemIdOf('2024:seil')).toBeNull();
  });
});
