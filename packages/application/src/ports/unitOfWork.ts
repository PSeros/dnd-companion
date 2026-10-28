import type { CampaignRepository } from './campaignRepository';
import type { HomebrewRepository } from './homebrewRepository';
import type { InviteRepository } from './inviteRepository';

export interface Repositories {
  readonly campaigns: CampaignRepository;
  readonly invites: InviteRepository;
  readonly homebrew: HomebrewRepository;
}

/** Alles innerhalb von `run` wird gemeinsam gespeichert oder gemeinsam verworfen (Transaktion). */
export interface UnitOfWork {
  run<T>(work: (repositories: Repositories) => Promise<T>): Promise<T>;
}
