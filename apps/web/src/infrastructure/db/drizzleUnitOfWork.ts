import type { Repositories, UnitOfWork } from '@dnd/application';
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
import type { Database } from './database';

export class DrizzleUnitOfWork implements UnitOfWork {
  constructor(private readonly database: Database) {}

  run<T>(work: (repositories: Repositories) => Promise<T>): Promise<T> {
    return this.database.transaction((tx) =>
      work({
        campaigns: new DrizzleCampaignRepository(tx),
        campaignItems: new DrizzleCampaignItemRepository(tx),
        invites: new DrizzleInviteRepository(tx),
        registrationInvites: new DrizzleRegistrationInviteRepository(tx),
        passwordResetLinks: new DrizzlePasswordResetLinkRepository(tx),
        homebrew: new DrizzleHomebrewRepository(tx),
        characters: new DrizzleCharacterRepository(tx),
        portraits: new DrizzlePortraitRepository(tx),
        encounters: new DrizzleEncounterRepository(tx),
        events: new DrizzleCampaignEventRepository(tx),
        notes: new DrizzleNoteRepository(tx),
        playSessions: new DrizzlePlaySessionRepository(tx),
        sessionContributions: new DrizzleSessionContributionRepository(tx),
        wikiPages: new DrizzleWikiPageRepository(tx),
        wikiImages: new DrizzleWikiImageRepository(tx),
        wikiTemplates: new DrizzleWikiTemplateRepository(tx),
      }),
    );
  }
}
