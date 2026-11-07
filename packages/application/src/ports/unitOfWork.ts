import type { CampaignEventRepository } from './campaignEventRepository';
import type { CampaignItemRepository } from './campaignItemRepository';
import type { CampaignRepository } from './campaignRepository';
import type { CharacterRepository } from './characterRepository';
import type { EncounterRepository } from './encounterRepository';
import type { HomebrewRepository } from './homebrewRepository';
import type { InviteRepository } from './inviteRepository';
import type { NoteRepository } from './noteRepository';
import type { PasswordResetLinkRepository } from './passwordResetLinkRepository';
import type { PlaySessionRepository } from './playSessionRepository';
import type { PortraitRepository } from './portraitRepository';
import type { RegistrationInviteRepository } from './registrationInviteRepository';
import type { SessionContributionRepository } from './sessionContributionRepository';
import type { WikiImageRepository } from './wikiImageRepository';
import type { WikiPageRepository } from './wikiPageRepository';
import type { WikiTemplateRepository } from './wikiTemplateRepository';

export interface Repositories {
  readonly campaigns: CampaignRepository;
  readonly campaignItems: CampaignItemRepository;
  readonly invites: InviteRepository;
  readonly registrationInvites: RegistrationInviteRepository;
  readonly passwordResetLinks: PasswordResetLinkRepository;
  readonly homebrew: HomebrewRepository;
  readonly characters: CharacterRepository;
  readonly portraits: PortraitRepository;
  readonly encounters: EncounterRepository;
  readonly events: CampaignEventRepository;
  readonly notes: NoteRepository;
  readonly playSessions: PlaySessionRepository;
  readonly sessionContributions: SessionContributionRepository;
  readonly wikiPages: WikiPageRepository;
  readonly wikiImages: WikiImageRepository;
  readonly wikiTemplates: WikiTemplateRepository;
}

/** Alles innerhalb von `run` wird gemeinsam gespeichert oder gemeinsam verworfen (Transaktion). */
export interface UnitOfWork {
  run<T>(work: (repositories: Repositories) => Promise<T>): Promise<T>;
}
