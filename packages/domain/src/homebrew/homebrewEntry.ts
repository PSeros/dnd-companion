import type { Campaign } from '../campaign/campaign';
import { roleOf } from '../campaign/campaign';
import type { Edition } from '../campaign/edition';
import { contentId } from '../compendium/contentSource';
import { type Feature, NO_MECHANICS } from '../compendium/feature';
import { slugify } from '../compendium/slug';
import type { Spell } from '../compendium/spell';
import type { CampaignId, HomebrewId, UserId } from '../shared/ids';
import type { HomebrewContent } from './homebrewContent';
import { validateHomebrewContent } from './homebrewValidation';

/** Eigener Zauber oder eigene Fähigkeit eines Benutzers; sichtbar für ihn und die Abenteuer, mit denen er sie teilt. */
export interface HomebrewEntry {
  readonly id: HomebrewId;
  readonly ownerId: UserId;
  readonly edition: Edition;
  readonly content: HomebrewContent;
  readonly sharedWith: readonly CampaignId[];
  readonly updatedAt: Date;
  /** Für optimistisches Locking – wird ausschließlich von Repositories erhöht. */
  readonly version: number;
}

export class HomebrewPermissionError extends Error {
  constructor(action: string) {
    super(`Keine Berechtigung für Homebrew: ${action}`);
    this.name = 'HomebrewPermissionError';
  }
}

export class HomebrewEditionMismatchError extends Error {
  constructor(entryEdition: Edition, campaignEdition: Edition) {
    super(`Homebrew für ${entryEdition} passt nicht zu einem Abenteuer nach ${campaignEdition}`);
    this.name = 'HomebrewEditionMismatchError';
  }
}

export interface NewHomebrewEntry {
  readonly id: HomebrewId;
  readonly ownerId: UserId;
  readonly edition: Edition;
  readonly content: HomebrewContent;
  readonly now: Date;
}

export function createHomebrewEntry(input: NewHomebrewEntry): HomebrewEntry {
  return {
    id: input.id,
    ownerId: input.ownerId,
    edition: input.edition,
    content: validateHomebrewContent(input.content),
    sharedWith: [],
    updatedAt: input.now,
    version: 0,
  };
}

export interface HomebrewRevision {
  readonly actorId: UserId;
  readonly content: HomebrewContent;
  readonly now: Date;
}

/** Die Art (Zauber/Fähigkeit) bleibt, die Regelversion auch – geteilte Abenteuer verlassen sich darauf. */
export function reviseHomebrewEntry(entry: HomebrewEntry, revision: HomebrewRevision): HomebrewEntry {
  assertHomebrewOwner(entry, revision.actorId);
  if (revision.content.kind !== entry.content.kind) {
    throw new HomebrewPermissionError('changeKind');
  }
  return { ...entry, content: validateHomebrewContent(revision.content), updatedAt: revision.now };
}

/** Teilen darf nur der Besitzer, nur mit eigenen Abenteuern und nur bei passender Regelversion. */
export function shareHomebrewEntry(
  entry: HomebrewEntry,
  share: { readonly actorId: UserId; readonly campaign: Campaign },
): HomebrewEntry {
  assertHomebrewOwner(entry, share.actorId);
  if (roleOf(share.campaign, share.actorId) === undefined) {
    throw new HomebrewPermissionError('shareWithForeignCampaign');
  }
  if (share.campaign.edition !== entry.edition) {
    throw new HomebrewEditionMismatchError(entry.edition, share.campaign.edition);
  }
  return entry.sharedWith.includes(share.campaign.id)
    ? entry
    : { ...entry, sharedWith: [...entry.sharedWith, share.campaign.id] };
}

export function unshareHomebrewEntry(
  entry: HomebrewEntry,
  unshare: { readonly actorId: UserId; readonly campaignId: CampaignId },
): HomebrewEntry {
  assertHomebrewOwner(entry, unshare.actorId);
  return { ...entry, sharedWith: entry.sharedWith.filter((campaignId) => campaignId !== unshare.campaignId) };
}

export function assertHomebrewOwner(entry: HomebrewEntry, actorId: UserId): void {
  if (entry.ownerId !== actorId) {
    throw new HomebrewPermissionError('edit');
  }
}

/** Sichtbar für den Besitzer und für Mitglieder der Abenteuer, mit denen der Eintrag geteilt ist. */
export function isHomebrewVisibleTo(
  entry: HomebrewEntry,
  viewer: { readonly userId: UserId; readonly campaignIds: readonly CampaignId[] },
): boolean {
  return entry.ownerId === viewer.userId || entry.sharedWith.some((id) => viewer.campaignIds.includes(id));
}

export function homebrewName(entry: HomebrewEntry): string {
  return entry.content.kind === 'spell' ? entry.content.spell.name : entry.content.feature.name;
}

/** Lesbar und trotzdem eindeutig, auch wenn Homebrew wie ein SRD-Eintrag heißt: „feenstaub-1a2b3c4d“ */
export function homebrewSlug(entry: HomebrewEntry): string {
  return `${slugify(homebrewName(entry))}-${entry.id.replaceAll('-', '').slice(0, 8)}`;
}

export function homebrewSpell(entry: HomebrewEntry): Spell | null {
  if (entry.content.kind !== 'spell') {
    return null;
  }
  return { ...entry.content.spell, ...identity(entry) };
}

export function homebrewFeature(entry: HomebrewEntry): Feature | null {
  if (entry.content.kind !== 'feature') {
    return null;
  }
  const feature = entry.content.feature;
  return {
    ...feature,
    ...NO_MECHANICS,
    species: feature.kind === 'speciesTrait' ? feature.origin : null,
    ...identity(entry),
  };
}

function identity(entry: HomebrewEntry) {
  const slug = homebrewSlug(entry);
  return { id: contentId('homebrew', slug), slug, source: 'homebrew', edition: entry.edition } as const;
}
