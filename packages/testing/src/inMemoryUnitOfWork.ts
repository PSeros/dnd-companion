import type {
  CampaignItemRepository,
  CampaignRepository,
  CharacterRepository,
  HomebrewRepository,
  InviteRepository,
  PortraitRepository,
  Repositories,
  UnitOfWork,
} from '@dnd/application';
import type {
  Campaign,
  CampaignId,
  CampaignItem,
  CampaignItemId,
  CampaignInvite,
  Character,
  CharacterId,
  HomebrewEntry,
  HomebrewId,
  InviteToken,
  PortraitImage,
  UserId,
} from '@dnd/domain';
import { VersionedTable } from './versionedTable';

interface Tables {
  readonly campaigns: VersionedTable<Campaign>;
  readonly campaignItems: VersionedTable<CampaignItem>;
  readonly invites: VersionedTable<CampaignInvite>;
  readonly homebrew: VersionedTable<HomebrewEntry>;
  readonly characters: VersionedTable<Character>;
  readonly portraits: Map<string, PortraitImage>;
}

/** Transaktionale In-Memory-Persistenz: Wirft `work`, bleibt der vorherige Stand erhalten. */
export class InMemoryUnitOfWork implements UnitOfWork {
  private tables: Tables = {
    campaigns: new VersionedTable<Campaign>('Campaign'),
    campaignItems: new VersionedTable<CampaignItem>('CampaignItem'),
    invites: new VersionedTable<CampaignInvite>('CampaignInvite'),
    homebrew: new VersionedTable<HomebrewEntry>('HomebrewEntry'),
    characters: new VersionedTable<Character>('Character'),
    portraits: new Map(),
  };

  async run<T>(work: (repositories: Repositories) => Promise<T>): Promise<T> {
    const draft: Tables = {
      campaigns: this.tables.campaigns.copy(),
      campaignItems: this.tables.campaignItems.copy(),
      invites: this.tables.invites.copy(),
      homebrew: this.tables.homebrew.copy(),
      characters: this.tables.characters.copy(),
      portraits: new Map(this.tables.portraits),
    };
    const result = await work({
      campaigns: new InMemoryCampaignRepository(draft.campaigns),
      campaignItems: new InMemoryCampaignItemRepository(draft.campaignItems),
      invites: new InMemoryInviteRepository(draft.invites),
      homebrew: new InMemoryHomebrewRepository(draft.homebrew),
      characters: new InMemoryCharacterRepository(draft.characters),
      portraits: new InMemoryPortraitRepository(draft.portraits),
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

class InMemoryCampaignItemRepository implements CampaignItemRepository {
  constructor(private readonly table: VersionedTable<CampaignItem>) {}

  async findById(id: CampaignItemId): Promise<CampaignItem | null> {
    return this.table.get(id);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly CampaignItem[]> {
    return this.table.values().filter((item) => item.campaignId === campaignId);
  }

  async findByIds(ids: readonly CampaignItemId[]): Promise<readonly CampaignItem[]> {
    return this.table.values().filter((item) => ids.includes(item.id));
  }

  async save(item: CampaignItem): Promise<void> {
    this.table.save(item.id, item);
  }

  async delete(id: CampaignItemId): Promise<void> {
    this.table.delete(id);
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

class InMemoryCharacterRepository implements CharacterRepository {
  constructor(private readonly table: VersionedTable<Character>) {}

  async findById(id: CharacterId): Promise<Character | null> {
    return this.table.get(id);
  }

  async findByOwner(ownerId: UserId): Promise<readonly Character[]> {
    return this.table.values().filter((character) => character.ownerId === ownerId);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly Character[]> {
    return this.table.values().filter((character) => character.campaignId === campaignId);
  }

  async save(character: Character): Promise<void> {
    this.table.save(character.id, character);
  }

  async delete(id: CharacterId): Promise<void> {
    this.table.delete(id);
  }
}

class InMemoryPortraitRepository implements PortraitRepository {
  constructor(private readonly images: Map<string, PortraitImage>) {}

  async find(characterId: CharacterId): Promise<PortraitImage | null> {
    return this.images.get(characterId) ?? null;
  }

  async save(characterId: CharacterId, image: PortraitImage): Promise<void> {
    this.images.set(characterId, image);
  }

  async delete(characterId: CharacterId): Promise<void> {
    this.images.delete(characterId);
  }
}
