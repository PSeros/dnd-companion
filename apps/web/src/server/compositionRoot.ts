import 'server-only';
import {
  AcceptInvite,
  ChangeMemberRole,
  CreateCampaign,
  CreateHomebrewEntry,
  CreateInvite,
  DeleteHomebrewEntry,
  GetCampaignOverview,
  GetFeature,
  GetHomebrewEntry,
  GetSpell,
  ListConditions,
  ListContentPacks,
  ListInvites,
  ListMyCampaigns,
  ListMyHomebrew,
  PreviewInvite,
  RemoveMember,
  RevokeInvite,
  SearchCompendium,
  SearchFeatures,
  SearchSpells,
  ShareHomebrewEntry,
  UnshareHomebrewEntry,
  UpdateHomebrewEntry,
} from '@dnd/application';
import { createBetterAuth } from '@/infrastructure/auth/betterAuth';
import { BetterAuthService } from '@/infrastructure/auth/betterAuthService';
import { DrizzleUserDirectory } from '@/infrastructure/auth/drizzleUserDirectory';
import { StaticCompendiumCatalog } from '@/infrastructure/compendium/staticCompendiumCatalog';
import { createDatabase, type Database } from '@/infrastructure/db/database';
import { DrizzleUnitOfWork } from '@/infrastructure/db/drizzleUnitOfWork';
import { CryptoRandomSource } from '@/infrastructure/system/cryptoRandomSource';
import { SystemClock } from '@/infrastructure/system/systemClock';
import { UuidIdGenerator } from '@/infrastructure/system/uuidIdGenerator';
import type { AuthService } from './authService';
import { type ServerEnv, serverEnv } from './env';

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
  const database = createDatabase(env.DATABASE_URL);
  const betterAuth = createBetterAuth({ database, secret: env.BETTER_AUTH_SECRET, baseUrl: env.BETTER_AUTH_URL });
  return {
    database,
    auth: new BetterAuthService(betterAuth),
    authHttpHandler: (request) => betterAuth.handler(request),
    useCases: createUseCases(database, env),
  };
}

function createUseCases(database: Database, env: ServerEnv) {
  const deps = createDeps(database, env);
  return { ...campaignUseCases(deps), ...compendiumUseCases(deps), ...homebrewUseCases(deps) };
}

function createDeps(database: Database, env: ServerEnv) {
  return {
    unitOfWork: new DrizzleUnitOfWork(database),
    users: new DrizzleUserDirectory(database),
    clock: new SystemClock(),
    ids: new UuidIdGenerator(),
    random: new CryptoRandomSource(),
    catalog: new StaticCompendiumCatalog(env.CONTENT_PACKS_DIR),
  };
}

type Deps = ReturnType<typeof createDeps>;

function campaignUseCases(deps: Deps) {
  return {
    createCampaign: new CreateCampaign(deps),
    listMyCampaigns: new ListMyCampaigns(deps),
    getCampaignOverview: new GetCampaignOverview(deps),
    changeMemberRole: new ChangeMemberRole(deps),
    removeMember: new RemoveMember(deps),
    createInvite: new CreateInvite(deps),
    listInvites: new ListInvites(deps),
    revokeInvite: new RevokeInvite(deps),
    previewInvite: new PreviewInvite(deps),
    acceptInvite: new AcceptInvite(deps),
  };
}

function compendiumUseCases(deps: Deps) {
  return {
    searchSpells: new SearchSpells(deps),
    getSpell: new GetSpell(deps),
    searchFeatures: new SearchFeatures(deps),
    getFeature: new GetFeature(deps),
    listConditions: new ListConditions(deps),
    listContentPacks: new ListContentPacks(deps),
    searchCompendium: new SearchCompendium(deps),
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
