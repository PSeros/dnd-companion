import { asCharacterId, type CharacterId } from '@dnd/domain';
import { z } from 'zod';

/** Kennungen aus Formularen und Aktionen sind ungeprüfte Eingaben. */
export function parseCharacterId(id: string): CharacterId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asCharacterId(parsed.data) : null;
}
