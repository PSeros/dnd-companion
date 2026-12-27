import {
  assertPortraitUpload,
  type CharacterId,
  type PortraitImage,
  type UserId,
  withoutPortrait,
  withPortrait,
} from '@dnd/domain';
import { CharacterNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { ImageProcessor } from '../ports/imageProcessor';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadOwnCharacter } from './loadOwnCharacter';
import { loadVisibleCharacter } from './loadVisibleCharacter';

type CharacterInput = { readonly actorId: UserId; readonly characterId: CharacterId };

/** Prüft den Upload, verkleinert ihn und ersetzt das bisherige Bild. */
export class SetCharacterPortrait {
  constructor(
    private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock; readonly images: ImageProcessor },
  ) {}

  async execute(input: CharacterInput & { readonly image: PortraitImage }): Promise<void> {
    assertPortraitUpload(input.image);
    const portrait = await this.deps.images.toPortrait(input.image);
    await this.deps.unitOfWork.run(async ({ characters, portraits }) => {
      const character = await loadOwnCharacter(characters, input);
      await portraits.save(character.id, portrait);
      await characters.save(withPortrait(character, this.deps.clock.now()));
    });
  }
}

export class RemoveCharacterPortrait {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(input: CharacterInput): Promise<void> {
    await this.deps.unitOfWork.run(async ({ characters, portraits }) => {
      const character = await loadOwnCharacter(characters, input);
      await portraits.delete(character.id);
      await characters.save(withoutPortrait(character, this.deps.clock.now()));
    });
  }
}

/** Das Bild sieht jeder, der den Charakter sieht: Besitzer und die Gruppe seines Abenteuers. */
export class GetCharacterPortrait {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: CharacterInput): Promise<PortraitImage> {
    return this.deps.unitOfWork.read(async (repositories) => {
      const { portraits } = repositories;
      const { character } = await loadVisibleCharacter(repositories, input);
      const portrait = await portraits.find(character.id);
      if (portrait === null) {
        throw new CharacterNotFoundError(character.id);
      }
      return portrait;
    });
  }
}
