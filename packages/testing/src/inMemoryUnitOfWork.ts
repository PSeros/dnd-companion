import type {
  CampaignEventRepository,
  CampaignItemRepository,
  CampaignRepository,
  CharacterName,
  CharacterRepository,
  EncounterLogEntry,
  EncounterRepository,
  EventFeed,
  HomebrewRepository,
  InviteRepository,
  PasswordResetLinkRepository,
  RegistrationInviteRepository,
  NoteRepository,
  PlaySessionRepository,
  PlaySessionSummary,
  PortraitRepository,
  ReadRepositories,
  Repositories,
  SessionContributionRepository,
  UnitOfWork,
  WikiImageRepository,
  WikiPageOutline,
  WikiPageRepository,
  WikiTemplateRepository,
} from '@dnd/application';
import {
  type Campaign,
  type CampaignId,
  type CampaignItem,
  type CampaignItemId,
  type CampaignInvite,
  type Character,
  type CharacterId,
  type Encounter,
  type EncounterId,
  type EncounterStatus,
  type HomebrewEntry,
  type HomebrewId,
  type InviteToken,
  type PasswordResetLink,
  type PasswordResetToken,
  type RegistrationInvite,
  type Note,
  type NoteId,
  type PlaySession,
  type PlaySessionId,
  type PortraitImage,
  type SessionContribution,
  type SessionContributionId,
  type UserId,
  type WikiPage,
  type WikiPageId,
  type WikiTemplate,
  type WikiTemplateId,
  wikilinkKey,
} from '@dnd/domain';
import { VersionedTable } from './versionedTable';

interface Tables {
  readonly campaigns: VersionedTable<Campaign>;
  readonly campaignItems: VersionedTable<CampaignItem>;
  readonly invites: VersionedTable<CampaignInvite>;
  readonly registrationInvites: VersionedTable<RegistrationInvite>;
  readonly passwordResetLinks: VersionedTable<PasswordResetLink>;
  readonly homebrew: VersionedTable<HomebrewEntry>;
  readonly characters: VersionedTable<Character>;
  readonly portraits: Map<string, PortraitImage>;
  readonly encounters: VersionedTable<Encounter>;
  readonly events: StoredEvent[];
  readonly notes: VersionedTable<Note>;
  readonly playSessions: VersionedTable<PlaySession>;
  readonly sessionContributions: VersionedTable<SessionContribution>;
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
    registrationInvites: new VersionedTable<RegistrationInvite>('RegistrationInvite'),
    passwordResetLinks: new VersionedTable<PasswordResetLink>('PasswordResetLink'),
    homebrew: new VersionedTable<HomebrewEntry>('HomebrewEntry'),
    characters: new VersionedTable<Character>('Character'),
    portraits: new Map(),
    encounters: new VersionedTable<Encounter>('Encounter'),
    events: [],
    notes: new VersionedTable<Note>('Note'),
    playSessions: new VersionedTable<PlaySession>('PlaySession'),
    sessionContributions: new VersionedTable<SessionContribution>('SessionContribution'),
    wikiPages: new VersionedTable<WikiPage>('WikiPage'),
    wikiImages: new Map(),
    wikiTemplates: new VersionedTable<WikiTemplate>('WikiTemplate'),
  };
  private readonly nextEventId = { value: 1 };

  /** Ohne Arbeitskopie, wie das Lesen aus dem Pool: Es sieht den zuletzt gespeicherten Stand. */
  async read<T>(work: (repositories: ReadRepositories) => Promise<T>): Promise<T> {
    return work(repositoriesOver(this.tables, this.nextEventId));
  }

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
    registrationInvites: tables.registrationInvites.copy(),
    passwordResetLinks: tables.passwordResetLinks.copy(),
    homebrew: tables.homebrew.copy(),
    characters: tables.characters.copy(),
    portraits: new Map(tables.portraits),
    encounters: tables.encounters.copy(),
    events: [...tables.events],
    notes: tables.notes.copy(),
    playSessions: tables.playSessions.copy(),
    sessionContributions: tables.sessionContributions.copy(),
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
    registrationInvites: new InMemoryRegistrationInviteRepository(draft.registrationInvites),
    passwordResetLinks: new InMemoryPasswordResetLinkRepository(draft.passwordResetLinks),
    homebrew: new InMemoryHomebrewRepository(draft.homebrew),
    characters: new InMemoryCharacterRepository(draft.characters),
    portraits: new InMemoryPortraitRepository(draft.portraits),
    encounters: new InMemoryEncounterRepository(draft.encounters),
    events: new InMemoryEventRepository(draft.events, nextEventId),
    notes: new InMemoryNoteRepository(draft.notes),
    playSessions: new InMemoryPlaySessionRepository(draft.playSessions, draft.sessionContributions),
    sessionContributions: new InMemorySessionContributionRepository(draft.sessionContributions),
    wikiPages: new InMemoryWikiPageRepository(draft.wikiPages, draft.wikiTemplates),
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

  async liveStatus(campaignId: CampaignId): Promise<EncounterStatus | null> {
    return (await this.findLive(campaignId))?.status ?? null;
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

class InMemoryRegistrationInviteRepository implements RegistrationInviteRepository {
  constructor(private readonly table: VersionedTable<RegistrationInvite>) {}

  async findByToken(token: InviteToken): Promise<RegistrationInvite | null> {
    return this.table.get(token);
  }

  async findAll(): Promise<readonly RegistrationInvite[]> {
    return this.table.values();
  }

  async save(invite: RegistrationInvite): Promise<void> {
    this.table.save(invite.token, invite);
  }
}

class InMemoryPasswordResetLinkRepository implements PasswordResetLinkRepository {
  constructor(private readonly table: VersionedTable<PasswordResetLink>) {}

  async findByToken(token: PasswordResetToken): Promise<PasswordResetLink | null> {
    return this.table.get(token);
  }

  async findAll(): Promise<readonly PasswordResetLink[]> {
    return this.table.values();
  }

  async save(link: PasswordResetLink): Promise<void> {
    this.table.save(link.token, link);
  }
}

class InMemoryHomebrewRepository implements HomebrewRepository {
  constructor(private readonly table: VersionedTable<HomebrewEntry>) {}

  async findById(id: HomebrewId): Promise<HomebrewEntry | null> {
    return this.table.get(id);
  }

  async findByIds(ids: readonly HomebrewId[]): Promise<readonly HomebrewEntry[]> {
    return this.table.values().filter((entry) => ids.includes(entry.id));
  }

  async findByOwner(ownerId: UserId): Promise<readonly HomebrewEntry[]> {
    return this.table.values().filter((entry) => entry.ownerId === ownerId);
  }

  async findVisible(viewers: {
    readonly ownerIds: readonly UserId[];
    readonly campaignIds: readonly CampaignId[];
  }): Promise<readonly HomebrewEntry[]> {
    return this.table
      .values()
      .filter(
        (entry) =>
          viewers.ownerIds.includes(entry.ownerId) || entry.sharedWith.some((id) => viewers.campaignIds.includes(id)),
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

  async namesByCampaign(campaignId: CampaignId): Promise<readonly CharacterName[]> {
    return (await this.findByCampaign(campaignId)).map(({ id, name }) => ({ id, name }));
  }

  async idsOwnedIn(campaignId: CampaignId, ownerId: UserId): Promise<readonly CharacterId[]> {
    return (await this.findByCampaign(campaignId))
      .filter((character) => character.ownerId === ownerId)
      .map((character) => character.id);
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
  constructor(
    private readonly table: VersionedTable<WikiPage>,
    private readonly templates: VersionedTable<WikiTemplate>,
  ) {}

  async findById(id: WikiPageId): Promise<WikiPage | null> {
    return this.table.get(id);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly WikiPage[]> {
    return this.table.values().filter((page) => page.campaignId === campaignId);
  }

  async outlinesByCampaign(campaignId: CampaignId): Promise<readonly WikiPageOutline[]> {
    return (await this.findByCampaign(campaignId)).map(
      ({ id, title, type, parentId, visibility, authorId, sharedWith }) => ({
        id,
        title,
        type,
        parentId,
        visibility,
        authorId,
        sharedWith,
      }),
    );
  }

  async findMentioning(campaignId: CampaignId, title: string): Promise<readonly WikiPage[]> {
    return (await this.findByCampaign(campaignId)).filter((page) => {
      const template = page.templateId === null ? null : this.templates.get(page.templateId);
      const fields = [...page.properties, ...(template?.properties ?? [])];
      return mentions([page.body, ...fields.map((field) => field.value)], title);
    });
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

class InMemoryNoteRepository implements NoteRepository {
  constructor(private readonly table: VersionedTable<Note>) {}

  async findById(id: NoteId): Promise<Note | null> {
    return this.table.get(id);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly Note[]> {
    return this.table.values().filter((note) => note.campaignId === campaignId);
  }

  async save(note: Note): Promise<void> {
    this.table.save(note.id, note);
  }

  async delete(id: NoteId): Promise<void> {
    this.table.delete(id);
  }
}

class InMemoryPlaySessionRepository implements PlaySessionRepository {
  constructor(
    private readonly table: VersionedTable<PlaySession>,
    private readonly contributions: VersionedTable<SessionContribution>,
  ) {}

  async findById(id: PlaySessionId): Promise<PlaySession | null> {
    return this.table.get(id);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly PlaySession[]> {
    return this.table.values().filter((session) => session.campaignId === campaignId);
  }

  async summariesByCampaign(campaignId: CampaignId): Promise<readonly PlaySessionSummary[]> {
    return (await this.findByCampaign(campaignId)).map(({ id, number, title, playedOn, inGameDay }) => ({
      id,
      number,
      title,
      playedOn,
      inGameDay,
    }));
  }

  async findMentioning(campaignId: CampaignId, title: string): Promise<readonly PlaySession[]> {
    return (await this.findByCampaign(campaignId)).filter((session) => {
      const contributions = this.contributions.values().filter((contribution) => contribution.sessionId === session.id);
      return mentions([session.recap, session.report, ...contributions.map(({ body }) => body)], title);
    });
  }

  async save(session: PlaySession): Promise<void> {
    this.table.save(session.id, session);
  }

  /** Wie der Fremdschlüssel in der Datenbank: Beiträge gehen mit. */
  async delete(id: PlaySessionId): Promise<void> {
    this.table.delete(id);
    for (const contribution of this.contributions.values()) {
      if (contribution.sessionId === id) {
        this.contributions.delete(contribution.id);
      }
    }
  }
}

class InMemorySessionContributionRepository implements SessionContributionRepository {
  constructor(private readonly table: VersionedTable<SessionContribution>) {}

  async findById(id: SessionContributionId): Promise<SessionContribution | null> {
    return this.table.get(id);
  }

  async findBySession(sessionId: PlaySessionId): Promise<readonly SessionContribution[]> {
    return this.findBySessions([sessionId]);
  }

  async findBySessions(sessionIds: readonly PlaySessionId[]): Promise<readonly SessionContribution[]> {
    return this.table.values().filter((contribution) => sessionIds.includes(contribution.sessionId));
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly SessionContribution[]> {
    return this.table.values().filter((contribution) => contribution.campaignId === campaignId);
  }

  async save(contribution: SessionContribution): Promise<void> {
    this.table.save(contribution.id, contribution);
  }

  async delete(id: SessionContributionId): Promise<void> {
    this.table.delete(id);
  }
}

/** Wie die Vorauswahl der Datenbank: Der Titel kommt vor; ob als Link, prüft erst der Use Case. */
function mentions(texts: readonly string[], title: string): boolean {
  return texts.some((text) => wikilinkKey(text).includes(wikilinkKey(title)));
}
