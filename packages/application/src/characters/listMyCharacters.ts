import { type Character, type CharacterId, choiceName, type Edition, type UserId } from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';

export interface CharacterSummary {
  readonly id: CharacterId;
  readonly name: string;
  readonly edition: Edition;
  /** Unterart, sonst Volk bzw. Spezies */
  readonly species: string | null;
  /** z. B. „Magier 1“; bei Klassenkombination mehrere */
  readonly classes: readonly { readonly name: string; readonly level: number }[];
  readonly level: number;
  /** Ändert sich mit jedem neuen Bild, damit Links darauf nicht das alte aus dem Cache zeigen; null = kein Bild */
  readonly portraitVersion: string | null;
  readonly updatedAt: Date;
}

export class ListMyCharacters {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: { readonly actorId: UserId }): Promise<readonly CharacterSummary[]> {
    const characters = await this.deps.unitOfWork.run(({ characters }) => characters.findByOwner(input.actorId));
    return characters.map(summaryOf).sort((a, b) => a.name.localeCompare(b.name, 'de'));
  }
}

export function summaryOf(character: Character): CharacterSummary {
  const { build } = character;
  const classes = build.classes.map((levels) => ({ name: choiceName(levels.characterClass), level: levels.level }));
  return {
    id: character.id,
    name: character.name,
    edition: character.edition,
    species: build.subspecies?.name ?? (build.species === null ? null : choiceName(build.species)),
    classes,
    level: classes.reduce((sum, levels) => sum + levels.level, 0),
    portraitVersion: character.portraitUpdatedAt === null ? null : String(character.portraitUpdatedAt.getTime()),
    updatedAt: character.updatedAt,
  };
}
