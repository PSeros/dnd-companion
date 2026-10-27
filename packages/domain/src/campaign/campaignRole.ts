export const CAMPAIGN_ROLES = ['gm', 'co_gm', 'player', 'spectator'] as const;
export type CampaignRole = (typeof CAMPAIGN_ROLES)[number];

/** Rollen, die per Einladung oder Rollenwechsel vergeben werden können – SL gibt es genau einmal. */
export const ASSIGNABLE_ROLES = ['co_gm', 'player', 'spectator'] as const;
export type AssignableRole = (typeof ASSIGNABLE_ROLES)[number];

export type CampaignPermission = 'manageInvites' | 'manageMembers' | 'editSettings';

const ROLES_WITH_PERMISSION: Readonly<Record<CampaignPermission, readonly CampaignRole[]>> = {
  manageInvites: ['gm', 'co_gm'],
  manageMembers: ['gm', 'co_gm'],
  editSettings: ['gm'],
};

const RANK: Readonly<Record<CampaignRole, number>> = { gm: 3, co_gm: 2, player: 1, spectator: 0 };

export function hasCampaignPermission(role: CampaignRole, permission: CampaignPermission): boolean {
  return ROLES_WITH_PERMISSION[permission].includes(role);
}

export function outranks(role: CampaignRole, other: CampaignRole): boolean {
  return RANK[role] > RANK[other];
}

export function isAssignableRole(value: string): value is AssignableRole {
  return (ASSIGNABLE_ROLES as readonly string[]).includes(value);
}

/** Rollen, die ein Mitglied mit dieser Rolle vergeben darf – nur Rollen unterhalb der eigenen. */
export function rolesAssignableBy(role: CampaignRole): readonly AssignableRole[] {
  if (!hasCampaignPermission(role, 'manageMembers')) {
    return [];
  }
  return ASSIGNABLE_ROLES.filter((assignable) => outranks(role, assignable));
}
