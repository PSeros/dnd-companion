import type { Campaign } from '../campaign/campaign';
import { roleOf } from '../campaign/campaign';
import type { Edition } from '../campaign/edition';
import type { Character } from '../character/character';
import { homebrewId } from '../compendium/contentSource';
import { NO_ENTRY_MECHANICS } from '../compendium/entryMechanics';
import { type Feature, NO_MECHANICS } from '../compendium/feature';
import { slugify } from '../compendium/slug';
import type { Spell } from '../compendium/spell';
import type { Item } from '../compendium/item';
import type { Monster } from '../compendium/monster';
import { type Inventory, itemFromCustom } from '../inventory/inventory';
import { asHomebrewId, type CampaignId, type HomebrewId, type UserId } from '../shared/ids';
import type { BoundCreature } from './creatureBindings';
import type { HomebrewContent } from './homebrewContent';
import { validateHomebrewContent } from './homebrewValidation';

/** Eigener Zauber, eigene Fähigkeit, eigener Gegenstand oder eigene Kreatur; sichtbar für den Besitzer und die Abenteuer, mit denen er sie teilt. */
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

/** Die Art (Zauber/Fähigkeit/Gegenstand/Kreatur) bleibt, die Regelversion auch – geteilte Abenteuer verlassen sich darauf. */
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

/** Geheime Kreaturen sehen im geteilten Abenteuer nur ihr Besitzer und dessen Spielleitung. */
export function isSecretFrom(
  entry: HomebrewEntry,
  viewer: { readonly userId: UserId; readonly gameMasterOf: readonly CampaignId[] },
): boolean {
  return (
    entry.content.kind === 'creature' &&
    entry.content.creature.visibility === 'secret' &&
    entry.ownerId !== viewer.userId &&
    !entry.sharedWith.some((id) => viewer.gameMasterOf.includes(id))
  );
}

export function homebrewName(entry: HomebrewEntry): string {
  switch (entry.content.kind) {
    case 'spell':
      return entry.content.spell.name;
    case 'feature':
      return entry.content.feature.name;
    case 'item':
      return entry.content.item.name;
    case 'creature':
      return entry.content.creature.monster.name;
  }
}

/** Lesbar und trotzdem eindeutig, auch wenn Homebrew wie ein SRD-Eintrag heißt: „feenstaub-1a2b3c4d“ */
export function homebrewSlug(entry: HomebrewEntry): string {
  return `${slugify(homebrewName(entry))}-${entry.id.replaceAll('-', '').slice(0, 8)}`;
}

export function homebrewSpell(entry: HomebrewEntry): Spell | null {
  if (entry.content.kind !== 'spell') {
    return null;
  }
  const { spell } = entry.content;
  return { ...spell, mechanics: spell.mechanics ?? NO_ENTRY_MECHANICS, ...identity(entry) };
}

export function homebrewFeature(entry: HomebrewEntry): Feature | null {
  if (entry.content.kind !== 'feature') {
    return null;
  }
  const feature = entry.content.feature;
  return {
    ...feature,
    ...NO_MECHANICS,
    effects: feature.effects ?? [],
    uses: feature.uses ?? null,
    mechanics: feature.mechanics ?? NO_ENTRY_MECHANICS,
    abilityIncrease: feature.kind === 'feat' ? (feature.abilityIncrease ?? []) : [],
    species: feature.kind === 'speciesTrait' ? feature.origin : null,
    ...identity(entry),
  };
}

const ENTRY_ID_PREFIX = 'homebrew:';

/**
 * Gegenstände tragen die Kennung des Eintrags (`homebrew:<uuid>`), nicht den Namen: Inventare finden sie so auch dann,
 * wenn das Teilen endet – wer den Gegenstand hat, behält ihn.
 */
export function homebrewItem(entry: HomebrewEntry): Item | null {
  if (entry.content.kind !== 'item') {
    return null;
  }
  return itemFromCustom(entry.content.item, {
    id: `${ENTRY_ID_PREFIX}${entry.id}`,
    slug: homebrewSlug(entry),
    edition: entry.edition,
  });
}

/** Die Eintrags-Kennung hinter `homebrew:<uuid>` eines Gegenstands oder einer Kreatur; null für alles andere */
export function homebrewEntryIdOf(contentId: string): HomebrewId | null {
  return contentId.startsWith(ENTRY_ID_PREFIX) ? asHomebrewId(contentId.slice(ENTRY_ID_PREFIX.length)) : null;
}

/** Kreaturen tragen wie Gegenstände die Kennung des Eintrags: Favoriten und Gestalten überstehen das Umbenennen. */
export function homebrewMonster(entry: HomebrewEntry): Monster | null {
  return entry.content.kind === 'creature'
    ? {
        ...entry.content.creature.monster,
        id: `${ENTRY_ID_PREFIX}${entry.id}`,
        slug: homebrewSlug(entry),
        source: 'homebrew',
        edition: entry.edition,
      }
    : null;
}

/** An welche Zauber und Fähigkeiten die Kreatur dieses Eintrags gebunden ist; leer bei allem anderen */
export function boundCreaturesOf(entry: HomebrewEntry): readonly BoundCreature[] {
  return entry.content.kind === 'creature'
    ? entry.content.creature.bindings.map((binding) => ({
        ...binding,
        creatureId: `${ENTRY_ID_PREFIX}${entry.id}`,
        edition: entry.edition,
      }))
    : [];
}

/** Homebrew-Kreaturen, die Charaktere sich gemerkt oder deren Gestalt sie angenommen haben */
export function referencedHomebrewCreatureIds(
  character: Pick<Character, 'favoriteCreatureIds' | 'wildShapeForms' | 'state'>,
): HomebrewId[] {
  const { wildShape } = character.state;
  const ids = [
    ...character.favoriteCreatureIds,
    ...character.wildShapeForms,
    ...(wildShape === null ? [] : [wildShape.formId]),
  ];
  return [...new Set(ids.flatMap((id) => homebrewEntryIdOf(id) ?? []))];
}

/** Homebrew-Gegenstände, auf die ein Inventar verweist */
export function referencedHomebrewItemIds(inventory: Inventory): HomebrewId[] {
  const ids = inventory.entries.flatMap((entry) =>
    entry.item.source === 'compendium' ? (homebrewEntryIdOf(entry.item.reference.id) ?? []) : [],
  );
  return [...new Set(ids)];
}

function identity(entry: HomebrewEntry) {
  const slug = homebrewSlug(entry);
  return { id: homebrewId(slug), slug, source: 'homebrew', edition: entry.edition } as const;
}
