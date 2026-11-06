import type { CampaignOverview } from '@dnd/application';

/** Die Spielleitung, wenn der Benutzer sie auswählen kann; sie selbst braucht „Privat + SL“ nicht. */
export function gmToChoose(campaign: Pick<CampaignOverview, 'members'>, viewerId: string): string | null {
  const gm = campaign.members.find((member) => member.role === 'gm');
  return gm === undefined || gm.userId === viewerId ? null : gm.userId;
}
