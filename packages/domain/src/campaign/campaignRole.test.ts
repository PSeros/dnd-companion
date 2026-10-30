import { describe, expect, it } from 'vitest';
import { hasCampaignPermission } from './campaignRole';

describe('hasCampaignPermission', () => {
  it.each(['manageInvites', 'manageMembers', 'editSettings', 'viewCharacterSheets'] as const)(
    'Given die Spielleitung, When sie %s will, Then darf sie das',
    (permission) => {
      expect(hasCampaignPermission('gm', permission)).toBe(true);
    },
  );

  it.each(['manageInvites', 'manageMembers', 'editSettings', 'viewCharacterSheets'] as const)(
    'Given ein Mitspieler, When er %s will, Then darf er das nicht',
    (permission) => {
      expect(hasCampaignPermission('player', permission)).toBe(false);
    },
  );
});
