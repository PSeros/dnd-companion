import { hasCampaignPermission, type CampaignRole } from '../campaign/campaignRole';
import { hasSecretBlocks, restoreSecretBlocks, withoutSecretBlocks } from '../content/secretBlocks';

export const MAX_WIKI_TITLE_LENGTH = 200;
export const MAX_WIKI_BODY_LENGTH = 200_000;
export const MAX_WIKI_PROPERTIES = 40;
export const MAX_WIKI_PROPERTY_LENGTH = 500;

/** Eine Zeile im Steckbrief. Welche Felder es gibt, bestimmt die Vorlage; die Seite trägt die Werte. */
export interface WikiProperty {
  readonly key: string;
  readonly value: string;
}

export class InvalidWikiContentError extends Error {
  constructor(reason: string) {
    super(`Ungültiger Wiki-Inhalt: ${reason}`);
    this.name = 'InvalidWikiContentError';
  }
}

/** Mitspieler sehen Geheimblöcke nicht und könnten selbst geschriebene nie wieder öffnen. */
export class SecretBlockNotAllowedError extends Error {
  constructor() {
    super('Geheimblöcke schreibt nur die Spielleitung');
    this.name = 'SecretBlockNotAllowedError';
  }
}

export function validTitle(title: string): string {
  const trimmed = title.trim();
  if (trimmed === '' || trimmed.length > MAX_WIKI_TITLE_LENGTH) {
    throw new InvalidWikiContentError('Titel');
  }
  return trimmed;
}

/** Zeilen ohne Namen sind noch nicht ausgefüllte Felder und werden nicht gespeichert. */
export function validProperties(properties: readonly WikiProperty[]): readonly WikiProperty[] {
  const filled = properties
    .map((property) => ({ key: property.key.trim(), value: property.value.trim() }))
    .filter((property) => property.key !== '');
  const tooLong = filled.some(
    (property) => property.key.length > MAX_WIKI_PROPERTY_LENGTH || property.value.length > MAX_WIKI_PROPERTY_LENGTH,
  );
  if (tooLong || filled.length > MAX_WIKI_PROPERTIES) {
    throw new InvalidWikiContentError('Steckbrief');
  }
  return filled;
}

export function bodySeenBy(role: CampaignRole, body: string): string {
  return seesSecretBlocks(role) ? body : withoutSecretBlocks(body);
}

export function newBody(role: CampaignRole, body: string): string {
  return validBody(role, body);
}

/** Mitspieler speichern einen Text ohne Geheimblöcke; die vorhandenen kommen wieder an ihren Platz. */
export function bodyAfterEdit(
  role: CampaignRole,
  bodies: { readonly stored: string; readonly edited: string },
): string {
  const edited = validBody(role, bodies.edited);
  return seesSecretBlocks(role) ? edited : restoreSecretBlocks({ stored: bodies.stored, edited });
}

export function seesSecretBlocks(role: CampaignRole): boolean {
  return hasCampaignPermission(role, 'viewSecretBlocks');
}

function validBody(role: CampaignRole, body: string): string {
  if (body.length > MAX_WIKI_BODY_LENGTH) {
    throw new InvalidWikiContentError('Text');
  }
  if (!seesSecretBlocks(role) && hasSecretBlocks(body)) {
    throw new SecretBlockNotAllowedError();
  }
  return body;
}
