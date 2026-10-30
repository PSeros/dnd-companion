import { describe, expect, it } from 'vitest';
import { addMember, createCampaign, NotCampaignMemberError } from '../campaign/campaign';
import { asCampaignId, asCharacterId, asUserId } from '../shared/ids';
import {
  assertOwnedBy,
  CampaignEditionMismatchError,
  CharacterPermissionError,
  createCharacter,
  InvalidCharacterNameError,
  joinCampaign,
  type NewCharacter,
  withProfile,
} from './character';
import { characterAccess } from './characterAccess';
import { EMPTY_BUILD } from './characterBuild';
import { InvalidCharacterProfileError } from './characterProfile';

const lyra = asUserId('lyra');

const aNewCharacter = (changes: Partial<NewCharacter> = {}): NewCharacter => ({
  id: asCharacterId('c1'),
  ownerId: lyra,
  name: 'Elaria',
  edition: '2014',
  build: EMPTY_BUILD,
  hitPointMaximum: 7,
  now: new Date('2026-10-28T20:00:00Z'),
  ...changes,
});

describe('createCharacter', () => {
  it('Given einen Namen mit Leerzeichen, When der Charakter entsteht, Then ist er getrimmt und unverletzt', () => {
    const character = createCharacter(aNewCharacter({ name: '  Elaria  ' }));

    expect([character.name, character.state.hitPoints, character.version]).toEqual(['Elaria', 7, 0]);
  });

  it('Given einen leeren Namen, When der Charakter entsteht, Then wird das abgelehnt', () => {
    expect(() => createCharacter(aNewCharacter({ name: '   ' }))).toThrow(InvalidCharacterNameError);
  });
});

describe('assertOwnedBy', () => {
  it('Given einen fremden Charakter, When ein anderer ihn ändern will, Then fehlt die Berechtigung', () => {
    const character = createCharacter(aNewCharacter());

    expect(() => assertOwnedBy(character, asUserId('morn'), 'löschen')).toThrow(CharacterPermissionError);
  });
});

const mira = asUserId('mira');
const morn = asUserId('morn');
const NOW = new Date('2026-10-30T20:00:00Z');

function aCampaign(edition: '2014' | '2024' = '2014') {
  const campaign = createCampaign({
    id: asCampaignId('grabmal'),
    name: 'Grabmal der Vernichtung',
    description: '',
    edition,
    gameMasterId: mira,
    createdAt: NOW,
  });
  return [lyra, morn].reduce(
    (current, userId) => addMember(current, { userId, role: 'player', joinedAt: NOW }),
    campaign,
  );
}

describe('joinCampaign', () => {
  it('Given eine Mitspielerin, When sie ihren Charakter einbringt, Then spielt er im Abenteuer', () => {
    const character = joinCampaign(createCharacter(aNewCharacter()), aCampaign(), { actorId: lyra, now: NOW });

    expect(character.campaignId).toBe('grabmal');
  });

  it('Given ein Abenteuer nach 2024er Regeln, When ein 2014er Charakter hinein soll, Then passt die Regelversion nicht', () => {
    const join = () => joinCampaign(createCharacter(aNewCharacter()), aCampaign('2024'), { actorId: lyra, now: NOW });

    expect(join).toThrow(CampaignEditionMismatchError);
  });

  it('Given ein fremdes Abenteuer, When der Charakter hinein soll, Then ist der Besitzer kein Mitglied', () => {
    const stranger = createCharacter(aNewCharacter({ ownerId: asUserId('fremd') }));

    const join = () => joinCampaign(stranger, aCampaign(), { actorId: asUserId('fremd'), now: NOW });

    expect(join).toThrow(NotCampaignMemberError);
  });
});

describe('characterAccess', () => {
  const campaign = aCampaign();
  const character = joinCampaign(createCharacter(aNewCharacter()), campaign, { actorId: lyra, now: NOW });

  it('Given ein Charakter im Abenteuer, When Besitzerin, SL, Mitspieler und Fremde schauen, Then sieht jeder so viel, wie ihm zusteht', () => {
    const viewers = [lyra, mira, morn, asUserId('fremd')];

    const access = viewers.map((viewer) => characterAccess(character, campaign, viewer));

    expect(access).toEqual(['owner', 'gameMaster', 'fellowPlayer', null]);
  });

  it('Given ein Charakter ohne Abenteuer, When die SL eines anderen Abenteuers schaut, Then sieht sie nichts', () => {
    const access = characterAccess(createCharacter(aNewCharacter()), campaign, mira);

    expect(access).toBeNull();
  });
});

describe('withProfile', () => {
  it('Given ein zu langes Profil, When es gespeichert wird, Then wird es abgelehnt', () => {
    const save = () => withProfile(createCharacter(aNewCharacter()), 'x'.repeat(4001), NOW);

    expect(save).toThrow(InvalidCharacterProfileError);
  });
});
