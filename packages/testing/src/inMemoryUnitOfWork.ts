import type { CampaignRepository, InviteRepository, Repositories, UnitOfWork } from '@dnd/application';
import type { Campaign, CampaignId, CampaignInvite, InviteToken, UserId } from '@dnd/domain';
import { VersionedTable } from './versionedTable';

interface Tables {
  readonly campaigns: VersionedTable<Campaign>;
  readonly invites: VersionedTable<CampaignInvite>;
}

/** Transaktionale In-Memory-Persistenz: Wirft `work`, bleibt der vorherige Stand erhalten. */
export class InMemoryUnitOfWork implements UnitOfWork {
  private tables: Tables = {
    campaigns: new VersionedTable<Campaign>('Campaign'),
    invites: new VersionedTable<CampaignInvite>('CampaignInvite'),
  };

  async run<T>(work: (repositories: Repositories) => Promise<T>): Promise<T> {
    const draft: Tables = { campaigns: this.tables.campaigns.copy(), invites: this.tables.invites.copy() };
    const result = await work({
      campaigns: new InMemoryCampaignRepository(draft.campaigns),
      invites: new InMemoryInviteRepository(draft.invites),
    });
    this.tables = draft;
    return result;
  }
}

class InMemoryCampaignRepository implements CampaignRepository {
  constructor(private readonly table: VersionedTable<Campaign>) {}

  async findById(id: CampaignId): Promise<Campaign | null> {
    return this.table.get(id);
  }

  async findByMember(userId: UserId): Promise<readonly Campaign[]> {
    return this.table.values().filter((campaign) => campaign.members.some((member) => member.userId === userId));
  }

  async save(campaign: Campaign): Promise<void> {
    this.table.save(campaign.id, campaign);
  }
}

class InMemoryInviteRepository implements InviteRepository {
  constructor(private readonly table: VersionedTable<CampaignInvite>) {}

  async findByToken(token: InviteToken): Promise<CampaignInvite | null> {
    return this.table.get(token);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly CampaignInvite[]> {
    return this.table.values().filter((invite) => invite.campaignId === campaignId);
  }

  async save(invite: CampaignInvite): Promise<void> {
    this.table.save(invite.token, invite);
  }
}
