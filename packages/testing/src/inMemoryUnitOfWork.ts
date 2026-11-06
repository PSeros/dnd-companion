import type {
  CampaignEventRepository,
  CampaignItemRepository,
  CampaignRepository,
  CharacterRepository,
  EncounterLogEntry,
  EncounterRepository,
  EventFeed,
  HomebrewRepository,
  InviteRepository,
  PortraitRepository,
  Repositories,
  UnitOfWork,
  WikiImageRepository,
  WikiPageRepository,
  WikiTemplateRepository,
} from '@dnd/application';
import type {
  Campaign,
  CampaignId,
  CampaignItem,
  CampaignItemId,
  CampaignInvite,
  Character,
  CharacterId,
  Encounter,
  EncounterId,
  HomebrewEntry,
  HomebrewId,
  InviteToken,
  PortraitImage,
  UserId,
  WikiPage,
  WikiPageId,
  WikiTemplate,
  WikiTemplateId,
} from '@dnd/domain';
import { VersionedTable } from './versionedTable';

interface Tables {
  readonly campaigns: VersionedTable<Campaign>;
  readonly campaignItems: VersionedTable<CampaignItem>;
  readonly invites: VersionedTable<CampaignInvite>;
  readonly homebrew: VersionedTable<HomebrewEntry>;
  readonly characters: VersionedTable<Character>;
  readonly portraits: Map<string, PortraitImage>;
  readonly encounters: VersionedTable<Encounter>;
  readonly events: StoredEvent[];
  readonly wikiPages: VersionedTable<WikiPage>;
  readonly wikiImages: Map<string, StoredWikiImage>;
  readonly wikiTemplates: VersionedTable<WikiTemplate>;
}

interface StoredWikiImage {
  readonly image: PortraitImage;
  readonly updatedAt: Date;
}

interface StoredEvent {
  readonly id: number;
  readonly campaignId: CampaignId;
  readonly entry: EncounterLogEntry | null;
}

/** Transaktionale In-Memory-Persistenz: Wirft `work`, bleibt der vorherige Stand erhalten. */
export class InMemoryUnitOfWork implements UnitOfWork, EventFeed {
  private tables: Tables = {
    campaigns: new VersionedTable<Campaign>('Campaign'),
    campaignItems: new VersionedTable<CampaignItem>('CampaignItem'),
    invites: new VersionedTable<CampaignInvite>('CampaignInvite'),
    homebrew: new VersionedTable<HomebrewEntry>('HomebrewEntry'),
    characters: new VersionedTable<Character>('Character'),
    portraits: new Map(),
    encounters: new VersionedTable<Encounter>('Encounter'),
    events: [],
    wikiPages: new VersionedTable<WikiPage>('WikiPage'),
    wikiImages: new Map(),
    wikiTemplates: new VersionedTable<WikiTemplate>('WikiTemplate'),
  };
  private readonly nextEventId = { value: 1 };

  async run<T>(work: (repositories: Repositories) => Promise<T>): Promise<T> {
    const draft = copyOf(this.tables);
    const result = await work(repositoriesOver(draft, this.nextEventId));
    this.tables = draft;
    return result;
  }

  async latestEventId(campaignIds: readonly CampaignId[]): Promise<number> {
    return Math.max(
      0,
      ...this.tables.events.filter((event) => campaignIds.includes(event.campaignId)).map((event) => event.id),
    );
  }
}

function copyOf(tables: Tables): Tables {
  return {
    campaigns: tables.campaigns.copy(),
    campaignItems: tables.campaignItems.copy(),
    invites: tables.invites.copy(),
    homebrew: tables.homebrew.copy(),
    characters: tables.characters.copy(),
    portraits: new Map(tables.portraits),
    encounters: tables.encounters.copy(),
    events: [...tables.events],
    wikiPages: tables.wikiPages.copy(),
    wikiImages: new Map(tables.wikiImages),
    wikiTemplates: tables.wikiTemplates.copy(),
  };
}

function repositoriesOver(draft: Tables, nextEventId: { value: number }): Repositories {
  return {
    campaigns: new InMemoryCampaignRepository(draft.campaigns),
    campaignItems: new InMemoryCampaignItemRepository(draft.campaignItems),
    invites: new InMemoryInviteRepository(draft.invites),
    homebrew: new InMemoryHomebrewRepository(draft.homebrew),
    characters: new InMemoryCharacterRepository(draft.characters),
    portraits: new InMemoryPortraitRepository(draft.portraits),
    encounters: new InMemoryEncounterRepository(draft.encounters),
    events: new InMemoryEventRepository(draft.events, nextEventId),
    wikiPages: new InMemoryWikiPageRepository(draft.wikiPages),
    wikiImages: new InMemoryWikiImageRepository(draft.wikiImages),
    wikiTemplates: new InMemoryWikiTemplateRepository(draft.wikiTemplates),
  };
}

class InMemoryEncounterRepository implements EncounterRepository {
  constructor(private readonly table: VersionedTable<Encounter>) {}

  async findById(id: EncounterId): Promise<Encounter | null> {
    return this.table.get(id);
  }

  async findLive(campaignId: CampaignId): Promise<Encounter | null> {
    return (await this.findLiveByCampaigns([campaignId]))[0] ?? null;
  }

  async findLiveByCampaigns(campaignIds: readonly CampaignId[]): Promise<readonly Encounter[]> {
    return this.table
      .values()
      .filter((encounter) => campaignIds.includes(encounter.campaignId) && encounter.status !== 'preparing');
  }

  async findSaved(campaignId: CampaignId): Promise<readonly Encounter[]> {
    return this.table
      .values()
      .filter((encounter) => encounter.campaignId === campaignId && encounter.status === 'preparing')
      .sort((a, b) => a.name.localeCompare(b.name, 'de'));
  }

  async save(encounter: Encounter): Promise<void> {
    this.table.save(encounter.id, encounter);
  }

  async delete(id: EncounterId): Promise<void> {
    this.table.delete(id);
  }
}

class InMemoryEventRepository implements CampaignEventRepository {
  constructor(
    private readonly events: StoredEvent[],
    private readonly nextId: { value: number },
  ) {}

  async record(campaignId: CampaignId, entries: readonly EncounterLogEntry[]): Promise<void> {
    const rows = entries.length === 0 ? [null] : entries;
    for (const entry of rows) {
      this.events.push({ id: this.nextId.value, campaignId, entry });
      this.nextId.value += 1;
    }
  }

  async log(campaignId: CampaignId): Promise<readonly EncounterLogEntry[]> {
    return this.events
      .filter((event) => event.campaignId === campaignId)
      .flatMap((event) => (event.entry === null ? [] : [event.entry]))
      .reverse();
  }

  async clear(campaignId: CampaignId): Promise<void> {
    const kept = this.events.filter((event) => event.campaignId !== campaignId);
    this.events.splice(0, this.events.length, ...kept);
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

class InMemoryWikiPageRepository implements WikiPageRepository {
  constructor(private readonly table: VersionedTable<WikiPage>) {}

  async findById(id: WikiPageId): Promise<WikiPage | null> {
    return this.table.get(id);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly WikiPage[]> {
    return this.table.values().filter((page) => page.campaignId === campaignId);
  }

  async save(page: WikiPage): Promise<void> {
    this.table.save(page.id, page);
  }

  async delete(id: WikiPageId): Promise<void> {
    this.table.delete(id);
  }
}

class InMemoryWikiTemplateRepository implements WikiTemplateRepository {
  constructor(private readonly table: VersionedTable<WikiTemplate>) {}

  async findById(id: WikiTemplateId): Promise<WikiTemplate | null> {
    return this.table.get(id);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly WikiTemplate[]> {
    return this.table.values().filter((template) => template.campaignId === campaignId);
  }

  async save(template: WikiTemplate): Promise<void> {
    this.table.save(template.id, template);
  }

  async delete(id: WikiTemplateId): Promise<void> {
    this.table.delete(id);
  }
}

class InMemoryWikiImageRepository implements WikiImageRepository {
  constructor(private readonly images: Map<string, StoredWikiImage>) {}

  async find(pageId: WikiPageId): Promise<PortraitImage | null> {
    return this.images.get(pageId)?.image ?? null;
  }

  async updatedAt(pageId: WikiPageId): Promise<Date | null> {
    return this.images.get(pageId)?.updatedAt ?? null;
  }

  async save(pageId: WikiPageId, image: PortraitImage, updatedAt: Date): Promise<void> {
    this.images.set(pageId, { image, updatedAt });
  }

  async delete(pageId: WikiPageId): Promise<void> {
    this.images.delete(pageId);
  }
}
