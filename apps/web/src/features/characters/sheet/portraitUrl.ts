import type { CharacterSummary } from '@dnd/application';

/** Der Link ändert sich mit jedem neuen Bild (`?v=`), daher darf der Browser ihn lange zwischenspeichern. */
export function portraitUrl(character: Pick<CharacterSummary, 'id' | 'portraitVersion'>): string | null {
  return character.portraitVersion === null
    ? null
    : `/api/characters/${character.id}/portrait?v=${character.portraitVersion}`;
}
