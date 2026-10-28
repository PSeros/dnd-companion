import { HomebrewEditionMismatchError, InvalidHomebrewError } from '@dnd/domain';
import { aHomebrewSpell, CompendiumTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { HomebrewNotFoundError } from '../errors';

async function aTable() {
  const compendium = new CompendiumTestbed();
  const gameMaster = compendium.user('Morn');
  const player = compendium.user('Lyra');
  const stranger = compendium.user('Fremd');
  const campaignId = await compendium.campaignLedBy(gameMaster);
  await compendium.join(campaignId, { invitedBy: gameMaster, userId: player, role: 'player' });
  return { compendium, gameMaster, player, stranger, campaignId };
}

describe('Homebrew anlegen und bearbeiten', () => {
  it('Given ein neuer Homebrew-Zauber, When der Besitzer sucht, Then findet er ihn als Homebrew', async () => {
    const { compendium, player } = await aTable();
    await compendium.homebrewSpell(player, { name: 'Feenstaub' });

    const result = await compendium.searchSpells.execute({ scope: { viewerId: player }, filter: { query: 'feen' } });

    expect(result.map((spell) => [spell.name, spell.source])).toEqual([['Feenstaub', 'homebrew']]);
  });

  it('Given ein Homebrew-Zauber, When ihn der Besitzer ändert, Then ist die neue Fassung sichtbar', async () => {
    const { compendium, player } = await aTable();
    const id = await compendium.homebrewSpell(player, { name: 'Feenstaub' });

    await compendium.updateHomebrew.execute({
      actorId: player,
      id,
      content: aHomebrewSpell({ name: 'Feenstaub', level: 2 }),
    });

    const result = await compendium.searchSpells.execute({ scope: { viewerId: player }, filter: {} });
    expect(result.map((spell) => spell.level)).toEqual([2]);
  });

  it('lehnt ungültige Inhalte ab', async () => {
    const { compendium, player } = await aTable();

    await expect(compendium.homebrewSpell(player, { name: 'Zu stark', level: 12 })).rejects.toThrow(
      InvalidHomebrewError,
    );
  });

  it('verrät fremde Einträge nicht und lässt sie nicht bearbeiten', async () => {
    const { compendium, player, stranger } = await aTable();
    const id = await compendium.homebrewSpell(player, { name: 'Feenstaub' });

    await expect(compendium.deleteHomebrew.execute({ actorId: stranger, id })).rejects.toThrow(HomebrewNotFoundError);
  });

  it('löscht eigene Einträge', async () => {
    const { compendium, player } = await aTable();
    const id = await compendium.homebrewSpell(player, { name: 'Feenstaub' });

    await compendium.deleteHomebrew.execute({ actorId: player, id });

    expect(await compendium.listMyHomebrew.execute({ actorId: player })).toEqual([]);
  });
});

describe('Homebrew mit Abenteuern teilen', () => {
  it('Given ungeteiltes Homebrew, When die SL im Abenteuer sucht, Then sieht sie es nicht', async () => {
    const { compendium, player, gameMaster, campaignId } = await aTable();
    await compendium.homebrewSpell(player, { name: 'Feenstaub' });

    const result = await compendium.searchSpells.execute({ scope: { viewerId: gameMaster, campaignId }, filter: {} });

    expect(result).toEqual([]);
  });

  it('Given geteiltes Homebrew, When die SL im Abenteuer sucht, Then sieht sie es', async () => {
    const { compendium, player, gameMaster, campaignId } = await aTable();
    const id = await compendium.homebrewSpell(player, { name: 'Feenstaub' });

    await compendium.shareHomebrew.execute({ actorId: player, id, campaignId });

    const result = await compendium.searchSpells.execute({ scope: { viewerId: gameMaster, campaignId }, filter: {} });
    expect(result.map((spell) => spell.name)).toEqual(['Feenstaub']);
  });

  it('Given geteiltes Homebrew, When die Freigabe aufgehoben wird, Then sieht die SL es nicht mehr', async () => {
    const { compendium, player, gameMaster, campaignId } = await aTable();
    const id = await compendium.homebrewSpell(player, { name: 'Feenstaub' });
    await compendium.shareHomebrew.execute({ actorId: player, id, campaignId });

    await compendium.unshareHomebrew.execute({ actorId: player, id, campaignId });

    const result = await compendium.searchSpells.execute({ scope: { viewerId: gameMaster }, filter: {} });
    expect(result).toEqual([]);
  });

  it('lehnt das Teilen mit einem Abenteuer anderer Regelversion ab', async () => {
    const { compendium, player, campaignId } = await aTable();
    const id = await compendium.homebrewSpell(player, { name: 'Feenstaub', edition: '2024' });

    await expect(compendium.shareHomebrew.execute({ actorId: player, id, campaignId })).rejects.toThrow(
      HomebrewEditionMismatchError,
    );
  });
});
