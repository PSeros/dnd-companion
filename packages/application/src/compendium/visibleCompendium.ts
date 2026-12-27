import {
  type CampaignId,
  type ContentPack,
  type ContentSource,
  type Edition,
  type Feature,
  type HomebrewEntry,
  homebrewFeature,
  homebrewItem,
  type Item,
  homebrewSpell,
  type Spell,
  type UserId,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';
import type { ReadRepositories, UnitOfWork } from '../ports/unitOfWork';

/** Wer schaut, und wo: global im Kompendium oder in einem Abenteuer */
export interface CompendiumScope {
  readonly viewerId: UserId;
  /** Im Abenteuer gilt nur dessen Regelversion; Homebrew ist das eigene und das mit diesem Abenteuer geteilte. */
  readonly campaignId?: CampaignId;
}

export interface VisibleCompendium {
  readonly spells: readonly Spell[];
  readonly features: readonly Feature[];
  /** Die Schatzkammer samt Homebrew-Gegenständen */
  readonly items: readonly Item[];
  /** Regelversion des Abenteuers; null im globalen Kompendium */
  readonly edition: Edition | null;
}

export interface CompendiumDeps {
  readonly catalog: CompendiumCatalog;
  readonly unitOfWork: UnitOfWork;
}

/** SRD-Inhalte plus das Homebrew, das der Betrachter sehen darf. */
export async function visibleCompendium(deps: CompendiumDeps, scope: CompendiumScope): Promise<VisibleCompendium> {
  const homebrew = await deps.unitOfWork.read((repositories) => visibleHomebrew(repositories, scope));
  return compendiumWith(deps.catalog, homebrew);
}

export interface VisibleHomebrew {
  readonly edition: Edition | null;
  readonly entries: readonly HomebrewEntry[];
}

/** Der Katalog samt schon geladenem Homebrew */
export async function compendiumWith(
  catalog: CompendiumCatalog,
  { edition, entries }: VisibleHomebrew,
): Promise<VisibleCompendium> {
  const [spells, features, items] = await Promise.all([catalog.spells(), catalog.features(), catalog.items()]);
  return {
    edition,
    spells: inEdition([...spells, ...entries.flatMap((entry) => homebrewSpell(entry) ?? [])], edition),
    features: inEdition([...features, ...entries.flatMap((entry) => homebrewFeature(entry) ?? [])], edition),
    items: inEdition([...items, ...entries.flatMap((entry) => homebrewItem(entry) ?? [])], edition),
  };
}

export async function visibleHomebrew(
  { campaigns, homebrew }: Pick<ReadRepositories, 'campaigns' | 'homebrew'>,
  scope: CompendiumScope,
): Promise<VisibleHomebrew> {
  const ownerIds = [scope.viewerId];
  if (scope.campaignId !== undefined) {
    const campaign = await loadCampaignForMember(campaigns, scope.campaignId, scope.viewerId);
    return { edition: campaign.edition, entries: await homebrew.findVisible({ ownerIds, campaignIds: [campaign.id] }) };
  }
  const memberships = await campaigns.findByMember(scope.viewerId);
  const campaignIds = memberships.map((campaign) => campaign.id);
  return { edition: null, entries: await homebrew.findVisible({ ownerIds, campaignIds }) };
}

/** Im Abenteuer gilt nur dessen Regelversion (`edition`); global sind beide sichtbar (null). */
export function inEdition<T extends { readonly edition: Edition }>(
  entries: readonly T[],
  edition: Edition | null,
): T[] {
  return entries.filter((entry) => edition === null || entry.edition === edition);
}

/** Ein Eintrag samt den Regelversionen, in denen es ihn unter dieser Kennung gibt (für den Fassungswechsel). */
export interface CompendiumEntryView<T> {
  readonly entry: T;
  readonly editions: readonly Edition[];
  /** Das Inhaltspaket, aus dem der Eintrag stammt; null bei SRD und Homebrew */
  readonly pack: ContentPack | null;
}

type Entry = { readonly slug: string; readonly edition: Edition; readonly source: ContentSource };

/** Bevorzugt die gewünschte Regelversion; gibt es sie nicht, die erste vorhandene. */
export function pickEdition<T extends Entry>(
  entries: readonly T[],
  query: { readonly slug: string; readonly edition?: Edition },
  packs: readonly ContentPack[],
): CompendiumEntryView<T> | null {
  const matches = entries.filter((entry) => entry.slug === query.slug);
  const entry = matches.find((candidate) => candidate.edition === query.edition) ?? matches[0];
  if (entry === undefined) {
    return null;
  }
  return {
    entry,
    editions: matches.map((candidate) => candidate.edition),
    pack: packs.find((pack) => pack.source === entry.source) ?? null,
  };
}
