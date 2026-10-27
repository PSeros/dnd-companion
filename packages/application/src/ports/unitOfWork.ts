import type { CampaignRepository } from './campaignRepository';
import type { InviteRepository } from './inviteRepository';

export interface Repositories {
  readonly campaigns: CampaignRepository;
  readonly invites: InviteRepository;
}

/** Alles innerhalb von `run` wird gemeinsam gespeichert oder gemeinsam verworfen (Transaktion). */
export interface UnitOfWork {
  run<T>(work: (repositories: Repositories) => Promise<T>): Promise<T>;
}
