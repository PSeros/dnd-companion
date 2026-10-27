import { CampaignNotFoundError, ConcurrentModificationError } from '@dnd/application';
import { CampaignPermissionError, InviteNotUsableError } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { userFacingMessageKey } from './userFacingError';

describe('userFacingMessageKey', () => {
  it('übersetzt bekannte Fehler in Meldungsschlüssel', () => {
    expect(userFacingMessageKey(new CampaignNotFoundError('c-1'))).toBe('errors.campaignNotFound');
    expect(userFacingMessageKey(new CampaignPermissionError('removeMember'))).toBe('errors.permissionDenied');
    expect(userFacingMessageKey(new ConcurrentModificationError('Campaign', 'c-1'))).toBe(
      'errors.concurrentModification',
    );
  });

  it('unterscheidet bei unbrauchbaren Einladungen den Grund', () => {
    expect(userFacingMessageKey(new InviteNotUsableError('expired'))).toBe('invite.unusable.expired');
  });

  it('lässt unbekannte Fehler unbehandelt', () => {
    expect(userFacingMessageKey(new Error('Datenbank weg'))).toBeNull();
  });
});
