/** Eine Spielleitung je Abenteuer, alle anderen spielen mit. */
export const CAMPAIGN_ROLES = ['gm', 'player'] as const;
export type CampaignRole = (typeof CAMPAIGN_ROLES)[number];

export type CampaignPermission =
  | 'manageInvites'
  | 'manageMembers'
  | 'editSettings'
  | 'viewCharacterSheets'
  /** Gegenstände des Abenteuers anlegen, ändern, geheim halten und an Charaktere geben */
  | 'manageItems'
  /** Kämpfe vorbereiten und leiten, Gegner verwalten */
  | 'manageEncounters'
  /** Rückblick schreiben und Sessions löschen */
  | 'manageSessions'
  /** `> [!sl]`-Blöcke lesen und schreiben */
  | 'viewSecretBlocks'
  /** Verstrichene Zeit eintragen: Wirkungen der Helden laufen herunter. */
  | 'trackTime';

const ROLES_WITH_PERMISSION: Readonly<Record<CampaignPermission, readonly CampaignRole[]>> = {
  manageInvites: ['gm'],
  manageMembers: ['gm'],
  editSettings: ['gm'],
  viewCharacterSheets: ['gm'],
  manageItems: ['gm'],
  manageEncounters: ['gm'],
  manageSessions: ['gm'],
  viewSecretBlocks: ['gm'],
  trackTime: ['gm'],
};

export function hasCampaignPermission(role: CampaignRole, permission: CampaignPermission): boolean {
  return ROLES_WITH_PERMISSION[permission].includes(role);
}
