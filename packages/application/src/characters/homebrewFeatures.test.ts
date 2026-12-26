import { asCampaignId, asHomebrewId, asUserId, type Character, type HomebrewEntry } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { homebrewFeaturesFrom } from './homebrewFeatures';

const lyra = asUserId('lyra');
const mira = asUserId('mira');
const tomb = asCampaignId('grabmal');
const forest = asCampaignId('feenwald');

function aFeat(name: string, entry: Partial<HomebrewEntry>): HomebrewEntry {
  return {
    id: asHomebrewId(name),
    ownerId: mira,
    edition: '2014',
    sharedWith: [],
    updatedAt: new Date('2026-12-26T12:00:00Z'),
    version: 1,
    content: {
      kind: 'feature',
      feature: { kind: 'feat', name, origin: '', level: null, prerequisite: null, description: '' },
    },
    ...entry,
  } as HomebrewEntry;
}

const elaria = { ownerId: lyra, campaignId: tomb, edition: '2014' } as Character;
const marik = { ownerId: mira, campaignId: tomb, edition: '2014' } as Character;

const ENTRIES = [
  aFeat('Eigenes', { ownerId: lyra }),
  aFeat('Eigenes von 2024', { ownerId: lyra, edition: '2024' }),
  aFeat('Im Grabmal geteilt', { sharedWith: [tomb] }),
  aFeat('Im Feenwald geteilt', { sharedWith: [forest] }),
  aFeat('Ungeteilt von Mira', {}),
];

describe('homebrewFeaturesFrom', () => {
  it('Given Homebrew aus mehreren Abenteuern, When Elarias Bogen rechnet, Then zählen nur Eigenes und im Abenteuer Geteiltes ihrer Regelversion', () => {
    const features = homebrewFeaturesFrom(ENTRIES, [elaria]);

    expect(features.map(({ name }) => name)).toEqual(['Eigenes', 'Im Grabmal geteilt']);
  });

  it('Given zwei Helden desselben Abenteuers, When ihre Bögen rechnen, Then steht Geteiltes nur einmal da', () => {
    const features = homebrewFeaturesFrom(ENTRIES, [elaria, marik]);

    expect(features.map(({ name }) => name)).toEqual([
      'Eigenes',
      'Im Grabmal geteilt',
      'Im Feenwald geteilt',
      'Ungeteilt von Mira',
    ]);
  });
});
