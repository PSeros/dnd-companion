import {
  AcceptInvite,
  ChangeMemberRole,
  CreateCampaign,
  CreateInvite,
  GetCampaignOverview,
  InviteOnlyRegistration,
  ListInvites,
  ListMyCampaigns,
  PreviewInvite,
  RemoveMember,
  RevokeInvite,
} from '@dnd/application';
import { type AssignableRole, asUserId, type CampaignId, type UserId } from '@dnd/domain';
import { FixedClock } from './fixedClock';
import { InMemoryUnitOfWork } from './inMemoryUnitOfWork';
import { InMemoryUserDirectory } from './inMemoryUserDirectory';
import { SequentialIdGenerator } from './sequentialIdGenerator';

/**
 * Test-DSL für Abenteuer-Use-Cases: verdrahtet alle Use Cases mit In-Memory-Adaptern.
 * Ändert sich ein Konstruktor, ändert sich nur diese Datei – nicht hunderte Tests.
 */
export class CampaignTestbed {
  readonly clock = new FixedClock(new Date('2026-10-27T18:00:00Z'));
  readonly unitOfWork = new InMemoryUnitOfWork();
  readonly users = new InMemoryUserDirectory();
  private readonly ids = new SequentialIdGenerator();
  private readonly deps = { unitOfWork: this.unitOfWork, ids: this.ids, clock: this.clock, users: this.users };

  readonly createCampaign = new CreateCampaign(this.deps);
  readonly listMyCampaigns = new ListMyCampaigns(this.deps);
  readonly getCampaignOverview = new GetCampaignOverview(this.deps);
  readonly changeMemberRole = new ChangeMemberRole(this.deps);
  readonly removeMember = new RemoveMember(this.deps);
  readonly createInvite = new CreateInvite(this.deps);
  readonly listInvites = new ListInvites(this.deps);
  readonly revokeInvite = new RevokeInvite(this.deps);
  readonly previewInvite = new PreviewInvite(this.deps);
  readonly acceptInvite = new AcceptInvite(this.deps);
  readonly inviteOnlyRegistration = new InviteOnlyRegistration(this.deps);

  user(displayName: string): UserId {
    const id = asUserId(`user-${displayName.toLowerCase()}`);
    this.users.add({ id, displayName });
    return id;
  }

  async campaignLedBy(gameMasterId: UserId, name = 'Grabmal der Vernichtung'): Promise<CampaignId> {
    const { campaignId } = await this.createCampaign.execute({
      actorId: gameMasterId,
      name,
      description: '',
      edition: '2014',
    });
    return campaignId;
  }

  async join(
    campaignId: CampaignId,
    member: { invitedBy: UserId; userId: UserId; role: AssignableRole },
  ): Promise<void> {
    const { token } = await this.createInvite.execute({
      actorId: member.invitedBy,
      campaignId,
      role: member.role,
      validForDays: null,
      maxUses: 1,
    });
    await this.acceptInvite.execute({ actorId: member.userId, token });
  }
}
