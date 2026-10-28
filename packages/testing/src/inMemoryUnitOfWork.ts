import type {
  CampaignRepository,
  HomebrewRepository,
  InviteRepository,
  Repositories,
  UnitOfWork,
} from '@dnd/application';
import type { Campaign, CampaignId, CampaignInvite, HomebrewEntry, HomebrewId, InviteToken, UserId } from '@dnd/domain';
import { VersionedTable } from './versionedTable';

interface Tables {
  readonly campaigns: VersionedTable<Campaign>;
  readonly invites: VersionedTable<CampaignInvite>;
  readonly homebrew: VersionedTable<HomebrewEntry>;
}

/** Transaktionale In-Memory-Persistenz: Wirft `work`, bleibt der vorherige Stand erhalten. */
export class InMemoryUnitOfWork implements UnitOfWork {
  private tables: Tables = {
    campaigns: new VersionedTable<Campaign>('Campaign'),
    invites: new VersionedTable<CampaignInvite>('CampaignInvite'),
    homebrew: new VersionedTable<HomebrewEntry>('HomebrewEntry'),
  };

  async run<T>(work: (repositories: Repositories) => Promise<T>): Promise<T> {
    const draft: Tables = {
      campaigns: this.tables.campaigns.copy(),
      invites: this.tables.invites.copy(),
      homebrew: this.tables.homebrew.copy(),
    };
    const result = await work({
      campaigns: new InMemoryCampaignRepository(draft.campaigns),
      invites: new InMemoryInviteRepository(draft.invites),
      homebrew: new InMemoryHomebrewRepository(draft.homebrew),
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

class InMemoryHomebrewRepository implements HomebrewRepository {
  constructor(private readonly table: VersionedTable<HomebrewEntry>) {}

  async findById(id: HomebrewId): Promise<HomebrewEntry | null> {
    return this.table.get(id);
  }

  async findByOwner(ownerId: UserId): Promise<readonly HomebrewEntry[]> {
    return this.table.values().filter((entry) => entry.ownerId === ownerId);
  }

  async findVisible(viewer: {
    readonly userId: UserId;
    readonly campaignIds: readonly CampaignId[];
  }): Promise<readonly HomebrewEntry[]> {
    return this.table
      .values()
      .filter(
        (entry) => entry.ownerId === viewer.userId || entry.sharedWith.some((id) => viewer.campaignIds.includes(id)),
      );
  }

  async save(entry: HomebrewEntry): Promise<void> {
    this.table.save(entry.id, entry);
  }

  async delete(id: HomebrewId): Promise<void> {
    this.table.delete(id);
  }
}
