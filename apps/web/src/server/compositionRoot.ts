import 'server-only';
import {
  AcceptInvite,
  CheckInstanceAdmin,
  ClaimPasswordResetLink,
  ClaimRegistrationInvite,
  CreatePasswordResetLink,
  CreateRegistrationInvite,
  ListAccounts,
  ListRegistrationInvites,
  PreviewPasswordReset,
  ReleasePasswordResetLink,
  ReleaseRegistrationInvite,
  RevokeRegistrationInvite,
  AssignCharacterToCampaign,
  ChangeAdjustments,
  ChangeCharacterState,
  ChangeEncounter,
  CreateEncounter,
  DeleteEncounter,
  ChangeInventory,
  ChangeSpells,
  ChangeCompanions,
  ChangeWildShape,
  AddSessionContribution,
  ChangeWikiPageAudience,
  CreatePlaySession,
  DeletePlaySession,
  DeleteSessionContribution,
  GetPlaySession,
  CreateNote,
  DeleteNote,
  ListNotes,
  OverwriteNote,
  SetNotePinned,
  SetNoteTask,
  UpdateNote,
  ListPlaySessions,
  SearchCampaignContent,
  UpdatePlaySession,
  UpdateSessionContribution,
  CreateCampaign,
  CreateWikiPage,
  CreateWikiPageFromTemplate,
  CreateWikiTemplate,
  DeleteWikiPage,
  DeleteWikiTemplate,
  GetWikiPage,
  GetWikiPageExcerpt,
  GetWikiPageImage,
  RemoveWikiPageImage,
  SetWikiPageImage,
  ListWikiPages,
  ListWikiTemplates,
  ResolveWikiLinks,
  UpdateWikiPage,
  UpdateWikiTemplate,
  CreateCampaignItem,
  CreateCharacter,
  CreateHomebrewEntry,
  CreateInvite,
  DeleteCampaignItem,
  DeleteCharacter,
  DeleteHomebrewEntry,
  EndEncounter,
  EnterInitiative,
  GetBattleBar,
  GetLiveCursor,
  CampaignNewsSince,
  GetCampaignNavigation,
  GetEncounter,
  GetSavedEncounter,
  LatestCampaignEvent,
  ListLiveCampaigns,
  ListSavedEncounters,
  RecallEncounter,
  SearchFoes,
  PreviewEncounterImport,
  ImportEncounter,
  ExportEncounter,
  GetBackground,
  GetCampaignItem,
  GiveItem,
  PassTime,
  ListCampaignItems,
  UpdateCampaignItem,
  GetCampaignHeroes,
  GetComrades,
  GetCampaignOverview,
  GetCharacter,
  GetCharacterPortrait,
  GetCharacterProfile,
  GetClass,
  GetFeature,
  GetHomebrewEntry,
  GetItem,
  GetMonster,
  GetLevelUpOptions,
  GetSpecies,
  GetSpell,
  InviteOnlyRegistration,
  LevelUpCharacter,
  ListBackgrounds,
  ListBuildOptions,
  ListClasses,
  ListConditions,
  ListContentPacks,
  ListInvites,
  ListMyCampaigns,
  ListMyCharacters,
  ListMyHomebrew,
  ListSpecies,
  OpenRegistration,
  PreviewInvite,
  RemoveCharacterPortrait,
  RemoveMember,
  RevokeInvite,
  RollAbilityScores,
  RollHitPoints,
  DiceRoller,
  SearchCompendium,
  SearchFeatures,
  SearchItems,
  SearchMonsters,
  SearchSpells,
  SetCharacterPortrait,
  ShareHomebrewEntry,
  UnassignCharacter,
  UnshareHomebrewEntry,
  UpdateCampaignDetails,
  UpdateCampaignRules,
  UpdateCharacter,
  UpdateCharacterNotes,
  UpdateCharacterProfile,
  UpdateHomebrewEntry,
} from '@dnd/application';
import { createBetterAuth } from '@/infrastructure/auth/betterAuth';
import { BetterAuthService } from '@/infrastructure/auth/betterAuthService';
import { DrizzleUserDirectory } from '@/infrastructure/auth/drizzleUserDirectory';
import { DrizzleContentPackStore } from '@/infrastructure/compendium/contentPacks/drizzleContentPackStore';
import { SrdWithPacksCatalog } from '@/infrastructure/compendium/srdWithPacksCatalog';
import type { Database } from '@/infrastructure/db/database';
import { DrizzleUnitOfWork } from '@/infrastructure/db/drizzleUnitOfWork';
import { DrizzleEventFeed } from '@/infrastructure/encounters/drizzleCampaignEventRepository';
import { SharpImageProcessor } from '@/infrastructure/images/sharpImageProcessor';
import { CryptoRandomSource } from '@/infrastructure/system/cryptoRandomSource';
import { SystemClock } from '@/infrastructure/system/systemClock';
import { UuidIdGenerator } from '@/infrastructure/system/uuidIdGenerator';
import type { AuthService } from './authService';
import { type ServerEnv, serverEnv, vercelPreviewOrigins } from './env';
import { serverDatabase } from './serverDatabase';

/** Einzige Stelle, an der konkrete Adapter erzeugt und mit den Use Cases verdrahtet werden. */
export interface ServerContainer {
  readonly database: Database;
  readonly auth: AuthService;
  readonly authHttpHandler: (request: Request) => Promise<Response>;
  readonly useCases: ReturnType<typeof createUseCases>;
}

let container: ServerContainer | undefined;

/** Bewusst pro Modul-Instanz (nicht global): siehe sharedConnectionPool in infrastructure/db/database.ts. */
export function serverContainer(): ServerContainer {
  container ??= createServerContainer();
  return container;
}

function createServerContainer(): ServerContainer {
  const env = serverEnv();
  const database = serverDatabase();
  const betterAuth = createBetterAuth({
    database,
    secret: env.BETTER_AUTH_SECRET,
    baseUrl: env.BETTER_AUTH_URL,
    trustedOrigins: vercelPreviewOrigins(),
  });
  return {
    database,
    auth: new BetterAuthService(betterAuth),
    authHttpHandler: (request) => betterAuth.handler(request),
    useCases: createUseCases(database, env),
  };
}

function createUseCases(database: Database, env: ServerEnv) {
  const deps = createDeps(database);
  return {
    registration: env.REGISTRATION === 'open' ? new OpenRegistration() : new InviteOnlyRegistration(deps),
    ...adminUseCases(deps),
    ...campaignUseCases(deps),
    ...compendiumUseCases(deps),
    ...homebrewUseCases(deps),
    ...characterUseCases(deps),
    ...encounterUseCases(deps),
    ...wikiUseCases(deps),
    ...sessionUseCases(deps),
    ...noteUseCases(deps),
  };
}

function createDeps(database: Database) {
  const clock = new SystemClock();
  return {
    unitOfWork: new DrizzleUnitOfWork(database),
    users: new DrizzleUserDirectory(database),
    eventFeed: new DrizzleEventFeed(database),
    clock,
    ids: new UuidIdGenerator(),
    random: new CryptoRandomSource(),
    catalog: new SrdWithPacksCatalog({ store: new DrizzleContentPackStore(database), clock }),
    images: new SharpImageProcessor(),
  };
}

type Deps = ReturnType<typeof createDeps>;

function adminUseCases(deps: Deps) {
  return {
    checkInstanceAdmin: new CheckInstanceAdmin(deps),
    listAccounts: new ListAccounts(deps),
    createRegistrationInvite: new CreateRegistrationInvite(deps),
    listRegistrationInvites: new ListRegistrationInvites(deps),
    revokeRegistrationInvite: new RevokeRegistrationInvite(deps),
    claimRegistrationInvite: new ClaimRegistrationInvite(deps),
    releaseRegistrationInvite: new ReleaseRegistrationInvite(deps),
    createPasswordResetLink: new CreatePasswordResetLink(deps),
    previewPasswordReset: new PreviewPasswordReset(deps),
    claimPasswordResetLink: new ClaimPasswordResetLink(deps),
    releasePasswordResetLink: new ReleasePasswordResetLink(deps),
  };
}

function campaignUseCases(deps: Deps) {
  return {
    createCampaign: new CreateCampaign(deps),
    listMyCampaigns: new ListMyCampaigns(deps),
    getCampaignOverview: new GetCampaignOverview(deps),
    getCampaignHeroes: new GetCampaignHeroes(deps),
    getComrades: new GetComrades(deps),
    removeMember: new RemoveMember(deps),
    updateCampaignRules: new UpdateCampaignRules(deps),
    updateCampaignDetails: new UpdateCampaignDetails(deps),
    listCampaignItems: new ListCampaignItems(deps),
    getCampaignItem: new GetCampaignItem(deps),
    createCampaignItem: new CreateCampaignItem(deps),
    updateCampaignItem: new UpdateCampaignItem(deps),
    deleteCampaignItem: new DeleteCampaignItem(deps),
    giveItem: new GiveItem(deps),
    passTime: new PassTime(deps),
    createInvite: new CreateInvite(deps),
    listInvites: new ListInvites(deps),
    revokeInvite: new RevokeInvite(deps),
    previewInvite: new PreviewInvite(deps),
    acceptInvite: new AcceptInvite(deps),
  };
}

function wikiUseCases(deps: Deps) {
  return {
    listWikiPages: new ListWikiPages(deps),
    getWikiPage: new GetWikiPage(deps),
    getWikiPageExcerpt: new GetWikiPageExcerpt(deps),
    createWikiPage: new CreateWikiPage(deps),
    createWikiPageFromTemplate: new CreateWikiPageFromTemplate(deps),
    updateWikiPage: new UpdateWikiPage(deps),
    changeWikiPageAudience: new ChangeWikiPageAudience(deps),
    deleteWikiPage: new DeleteWikiPage(deps),
    resolveWikiLinks: new ResolveWikiLinks(deps),
    setWikiPageImage: new SetWikiPageImage(deps),
    removeWikiPageImage: new RemoveWikiPageImage(deps),
    getWikiPageImage: new GetWikiPageImage(deps),
    listWikiTemplates: new ListWikiTemplates(deps),
    createWikiTemplate: new CreateWikiTemplate(deps),
    updateWikiTemplate: new UpdateWikiTemplate(deps),
    deleteWikiTemplate: new DeleteWikiTemplate(deps),
  };
}

function noteUseCases(deps: Deps) {
  return {
    listNotes: new ListNotes(deps),
    createNote: new CreateNote(deps),
    updateNote: new UpdateNote(deps),
    overwriteNote: new OverwriteNote(deps),
    setNotePinned: new SetNotePinned(deps),
    setNoteTask: new SetNoteTask(deps),
    deleteNote: new DeleteNote(deps),
  };
}

function sessionUseCases(deps: Deps) {
  return {
    listPlaySessions: new ListPlaySessions(deps),
    getPlaySession: new GetPlaySession(deps),
    createPlaySession: new CreatePlaySession(deps),
    updatePlaySession: new UpdatePlaySession(deps),
    deletePlaySession: new DeletePlaySession(deps),
    addSessionContribution: new AddSessionContribution(deps),
    updateSessionContribution: new UpdateSessionContribution(deps),
    deleteSessionContribution: new DeleteSessionContribution(deps),
  };
}

function compendiumUseCases(deps: Deps) {
  return {
    searchSpells: new SearchSpells(deps),
    getSpell: new GetSpell(deps),
    searchFeatures: new SearchFeatures(deps),
    getFeature: new GetFeature(deps),
    listConditions: new ListConditions(deps),
    listClasses: new ListClasses(deps),
    getClass: new GetClass(deps),
    listSpecies: new ListSpecies(deps),
    getSpecies: new GetSpecies(deps),
    listBackgrounds: new ListBackgrounds(deps),
    getBackground: new GetBackground(deps),
    listContentPacks: new ListContentPacks(deps),
    searchCompendium: new SearchCompendium(deps),
    searchCampaignContent: new SearchCampaignContent(deps),
    searchItems: new SearchItems(deps),
    getItem: new GetItem(deps),
    searchMonsters: new SearchMonsters(deps),
    getMonster: new GetMonster(deps),
  };
}

function homebrewUseCases(deps: Deps) {
  return {
    createHomebrew: new CreateHomebrewEntry(deps),
    updateHomebrew: new UpdateHomebrewEntry(deps),
    deleteHomebrew: new DeleteHomebrewEntry(deps),
    getHomebrew: new GetHomebrewEntry(deps),
    listMyHomebrew: new ListMyHomebrew(deps),
    shareHomebrew: new ShareHomebrewEntry(deps),
    unshareHomebrew: new UnshareHomebrewEntry(deps),
  };
}

function characterUseCases(deps: Deps) {
  return {
    listBuildOptions: new ListBuildOptions(deps),
    createCharacter: new CreateCharacter(deps),
    listMyCharacters: new ListMyCharacters(deps),
    getCharacter: new GetCharacter(deps),
    deleteCharacter: new DeleteCharacter(deps),
    rollAbilityScores: new RollAbilityScores(deps),
    rollHitPoints: new RollHitPoints(deps),
    diceRoller: new DiceRoller(deps),
    updateCharacter: new UpdateCharacter(deps),
    getLevelUpOptions: new GetLevelUpOptions(deps),
    levelUpCharacter: new LevelUpCharacter(deps),
    changeAdjustments: new ChangeAdjustments(deps),
    setCharacterPortrait: new SetCharacterPortrait(deps),
    removeCharacterPortrait: new RemoveCharacterPortrait(deps),
    getCharacterPortrait: new GetCharacterPortrait(deps),
    updateCharacterNotes: new UpdateCharacterNotes(deps),
    changeInventory: new ChangeInventory(deps),
    changeSpells: new ChangeSpells(deps),
    changeWildShape: new ChangeWildShape(deps),
    changeCompanions: new ChangeCompanions(deps),
    changeCharacterState: new ChangeCharacterState(deps),
    assignCharacterToCampaign: new AssignCharacterToCampaign(deps),
    unassignCharacter: new UnassignCharacter(deps),
    getCharacterProfile: new GetCharacterProfile(deps),
    updateCharacterProfile: new UpdateCharacterProfile(deps),
  };
}

function encounterUseCases(deps: Deps) {
  return {
    createEncounter: new CreateEncounter(deps),
    recallEncounter: new RecallEncounter(deps),
    deleteEncounter: new DeleteEncounter(deps),
    listSavedEncounters: new ListSavedEncounters(deps),
    getSavedEncounter: new GetSavedEncounter(deps),
    changeEncounter: new ChangeEncounter(deps),
    endEncounter: new EndEncounter(deps),
    enterInitiative: new EnterInitiative(deps),
    getEncounter: new GetEncounter(deps),
    getBattleBar: new GetBattleBar(deps),
    getCampaignNavigation: new GetCampaignNavigation(deps),
    searchFoes: new SearchFoes(deps),
    previewEncounterImport: new PreviewEncounterImport(deps),
    importEncounter: new ImportEncounter(deps),
    exportEncounter: new ExportEncounter(deps),
    listLiveCampaigns: new ListLiveCampaigns(deps),
    latestCampaignEvent: new LatestCampaignEvent(deps),
    getLiveCursor: new GetLiveCursor(deps),
    campaignNewsSince: new CampaignNewsSince(deps),
  };
}
