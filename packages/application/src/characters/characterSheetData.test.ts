import { InvalidCharacterNotesError, InvalidPortraitError } from '@dnd/domain';
import { CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CharacterNotFoundError } from '../errors';

const PNG = { bytes: new Uint8Array([137, 80, 78, 71]), contentType: 'image/png' };

describe('SetCharacterPortrait', () => {
  it('Given ein eigener Charakter, When ein Bild hochgeladen wird, Then ist es verkleinert abrufbar und die Liste kennt es', async () => {
    const characters = new CharacterTestbed();
    const lyra = characters.user('Lyra');
    const characterId = await characters.characterOf(lyra);
    await characters.setPortrait.execute({ actorId: lyra, characterId, image: PNG });

    const [portrait, list] = await Promise.all([
      characters.getPortrait.execute({ actorId: lyra, characterId }),
      characters.listMyCharacters.execute({ actorId: lyra }),
    ]);

    expect([portrait.contentType, list[0]?.portraitVersion]).toEqual([
      'image/webp',
      String(characters.clock.now().getTime()),
    ]);
  });

  it('Given ein GIF, When es hochgeladen wird, Then wird es abgelehnt', async () => {
    const characters = new CharacterTestbed();
    const lyra = characters.user('Lyra');
    const characterId = await characters.characterOf(lyra);

    const uploading = characters.setPortrait.execute({
      actorId: lyra,
      characterId,
      image: { ...PNG, contentType: 'image/gif' },
    });

    await expect(uploading).rejects.toThrow(InvalidPortraitError);
  });

  it('Given ein fremder Charakter, When jemand ein Bild hochlädt, Then gibt es den Charakter für ihn nicht', async () => {
    const characters = new CharacterTestbed();
    const characterId = await characters.characterOf(characters.user('Lyra'));

    const uploading = characters.setPortrait.execute({ actorId: characters.user('Morn'), characterId, image: PNG });

    await expect(uploading).rejects.toThrow(CharacterNotFoundError);
  });
});

describe('RemoveCharacterPortrait', () => {
  it('Given ein Bild, When es entfernt wird, Then ist keines mehr da', async () => {
    const characters = new CharacterTestbed();
    const lyra = characters.user('Lyra');
    const characterId = await characters.characterOf(lyra);
    await characters.setPortrait.execute({ actorId: lyra, characterId, image: PNG });
    await characters.removePortrait.execute({ actorId: lyra, characterId });

    const loading = characters.getPortrait.execute({ actorId: lyra, characterId });

    await expect(loading).rejects.toThrow(CharacterNotFoundError);
  });
});

describe('UpdateCharacterNotes', () => {
  it('Given Notizen, When sie gespeichert werden, Then stehen sie am Charakter', async () => {
    const characters = new CharacterTestbed();
    const lyra = characters.user('Lyra');
    const characterId = await characters.characterOf(lyra);
    await characters.updateNotes.execute({
      actorId: lyra,
      characterId,
      notes: { bonds: 'Der Tempel', notes: 'Schuldet Aldric etwas.' },
    });

    const view = await characters.getCharacter.execute({ actorId: lyra, characterId });

    expect([view.character.notes.bonds, view.character.notes.notes]).toEqual(['Der Tempel', 'Schuldet Aldric etwas.']);
  });

  it('Given zu lange Notizen, When gespeichert wird, Then wird abgelehnt', async () => {
    const characters = new CharacterTestbed();
    const lyra = characters.user('Lyra');
    const characterId = await characters.characterOf(lyra);

    const saving = characters.updateNotes.execute({ actorId: lyra, characterId, notes: { notes: 'x'.repeat(10_001) } });

    await expect(saving).rejects.toThrow(InvalidCharacterNotesError);
  });
});

describe('GetCharacter', () => {
  it('Given einen Hochelf-Magier, When er geladen wird, Then hat er die Merkmale seines Volkes und seiner Stufe', async () => {
    const characters = new CharacterTestbed();
    const lyra = characters.user('Lyra');
    const characterId = await characters.characterOf(lyra);

    const view = await characters.getCharacter.execute({ actorId: lyra, characterId });

    expect(view.features.map(({ group, feature }) => [group, feature.name])).toEqual([['species', 'Dunkelsicht']]);
  });
});
