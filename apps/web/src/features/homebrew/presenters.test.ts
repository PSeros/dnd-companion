import type { CampaignSummary } from '@dnd/application';
import { asCampaignId, asHomebrewId, asUserId, createHomebrewEntry, type HomebrewEntry } from '@dnd/domain';
import { aHomebrewSpell } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { homebrewListItem, shareOptions } from './presenters';

const campaign = (id: string, name: string, edition: CampaignSummary['edition']): CampaignSummary => ({
  id: asCampaignId(id),
  name,
  edition,
  role: 'player',
  memberCount: 3,
  createdAt: new Date('2026-10-01T00:00:00Z'),
});

const CAMPAIGNS = [campaign('feywild', 'Feenwild', '2014'), campaign('neu', 'Neue Welt', '2024')];

const entry: HomebrewEntry = {
  ...createHomebrewEntry({
    id: asHomebrewId('1a2b3c4d-0000-4000-8000-000000000000'),
    ownerId: asUserId('lyra'),
    edition: '2014',
    content: aHomebrewSpell({ name: 'Feenstaub' }),
    now: new Date('2026-10-28T00:00:00Z'),
  }),
  sharedWith: [asCampaignId('feywild')],
};

describe('homebrewListItem', () => {
  it('nennt geteilte Abenteuer und verlinkt den Eintrag im Kompendium', () => {
    expect(homebrewListItem(entry, CAMPAIGNS)).toMatchObject({
      name: 'Feenstaub',
      sharedWith: ['Feenwild'],
      compendiumHref: '/compendium/spells/feenstaub-1a2b3c4d',
    });
  });
});

describe('shareOptions', () => {
  it('markiert geteilte und unpassende Abenteuer', () => {
    expect(shareOptions(entry, CAMPAIGNS).map(({ name, shared, compatible }) => [name, shared, compatible])).toEqual([
      ['Feenwild', true, true],
      ['Neue Welt', false, false],
    ]);
  });
});
