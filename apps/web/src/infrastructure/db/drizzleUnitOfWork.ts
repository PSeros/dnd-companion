import type { ReadRepositories, Repositories, UnitOfWork } from '@dnd/application';
import { DrizzlePasswordResetLinkRepository } from '../admin/drizzlePasswordResetLinkRepository';
import { DrizzleRegistrationInviteRepository } from '../admin/drizzleRegistrationInviteRepository';
import { DrizzleCampaignItemRepository } from '../campaignItems/drizzleCampaignItemRepository';
import { DrizzleCampaignRepository } from '../campaigns/drizzleCampaignRepository';
import { DrizzleInviteRepository } from '../campaigns/drizzleInviteRepository';
import { DrizzleCharacterRepository } from '../characters/drizzleCharacterRepository';
import { DrizzlePortraitRepository } from '../characters/drizzlePortraitRepository';
import { DrizzleCampaignEventRepository } from '../encounters/drizzleCampaignEventRepository';
import { DrizzleEncounterRepository } from '../encounters/drizzleEncounterRepository';
import { DrizzleHomebrewRepository } from '../homebrew/drizzleHomebrewRepository';
import { DrizzleNoteRepository } from '../notes/drizzleNoteRepository';
import { DrizzlePlaySessionRepository } from '../sessions/drizzlePlaySessionRepository';
import { DrizzleSessionContributionRepository } from '../sessions/drizzleSessionContributionRepository';
import { DrizzleWikiImageRepository } from '../wiki/drizzleWikiImageRepository';
import { DrizzleWikiPageRepository } from '../wiki/drizzleWikiPageRepository';
import { DrizzleWikiTemplateRepository } from '../wiki/drizzleWikiTemplateRepository';
import type { Database, QueryExecutor } from './database';

export class DrizzleUnitOfWork implements UnitOfWork {
  constructor(private readonly database: Database) {}

  read<T>(work: (repositories: ReadRepositories) => Promise<T>): Promise<T> {
    return work(repositoriesOver(this.database));
  }

  run<T>(work: (repositories: Repositories) => Promise<T>): Promise<T> {
    return this.database.transaction((tx) => work(repositoriesOver(tx)));
  }
}

function repositoriesOver(db: QueryExecutor): Repositories {
  return {
    campaigns: new DrizzleCampaignRepository(db),
    campaignItems: new DrizzleCampaignItemRepository(db),
    invites: new DrizzleInviteRepository(db),
    registrationInvites: new DrizzleRegistrationInviteRepository(db),
    passwordResetLinks: new DrizzlePasswordResetLinkRepository(db),
    homebrew: new DrizzleHomebrewRepository(db),
    characters: new DrizzleCharacterRepository(db),
    portraits: new DrizzlePortraitRepository(db),
    encounters: new DrizzleEncounterRepository(db),
    events: new DrizzleCampaignEventRepository(db),
    notes: new DrizzleNoteRepository(db),
    playSessions: new DrizzlePlaySessionRepository(db),
    sessionContributions: new DrizzleSessionContributionRepository(db),
    wikiPages: new DrizzleWikiPageRepository(db),
    wikiImages: new DrizzleWikiImageRepository(db),
    wikiTemplates: new DrizzleWikiTemplateRepository(db),
  };
}
