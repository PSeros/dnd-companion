import { describe, expect, it } from 'vitest';
import { asUserId } from '../shared/ids';
import { type Audience, isVisibleTo } from './visibility';

const AUTHOR = asUserId('author');
const FRIEND = asUserId('friend');
const OTHER = asUserId('other');

function audience(overrides: Partial<Audience>): Audience {
  return { visibility: 'party', authorId: AUTHOR, sharedWith: [], ...overrides };
}

describe('isVisibleTo', () => {
  it('zeigt Gruppenbeiträge allen', () => {
    expect(isVisibleTo(audience({ visibility: 'party' }), OTHER)).toBe(true);
  });

  it('zeigt Private nur dem Verfasser', () => {
    expect(isVisibleTo(audience({ visibility: 'private' }), AUTHOR)).toBe(true);
  });

  it('verbirgt Private vor allen anderen', () => {
    expect(isVisibleTo(audience({ visibility: 'private' }), OTHER)).toBe(false);
  });

  it('ignoriert die Personenliste bei privaten Beiträgen', () => {
    expect(isVisibleTo(audience({ visibility: 'private', sharedWith: [FRIEND] }), FRIEND)).toBe(false);
  });

  it('zeigt Ausgewähltes dem Verfasser', () => {
    expect(isVisibleTo(audience({ visibility: 'selected_users', sharedWith: [FRIEND] }), AUTHOR)).toBe(true);
  });

  it('zeigt Ausgewähltes den genannten Personen', () => {
    expect(isVisibleTo(audience({ visibility: 'selected_users', sharedWith: [FRIEND] }), FRIEND)).toBe(true);
  });

  it('verbirgt Ausgewähltes vor allen anderen', () => {
    expect(isVisibleTo(audience({ visibility: 'selected_users', sharedWith: [FRIEND] }), OTHER)).toBe(false);
  });
});
