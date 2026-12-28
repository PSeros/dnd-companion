import {
  type BoundCreature,
  boundCreaturesOf,
  type Campaign,
  type CampaignId,
  type ContentPack,
  type ContentSource,
  type Edition,
  type Feature,
  hasCampaignPermission,
  type HomebrewEntry,
  homebrewFeature,
  homebrewItem,
  homebrewMonster,
  homebrewSpell,
  isSecretFrom,
  type Item,
  type Monster,
  roleOf,
  type Spell,
  type UserId,
  withBoundCreatures,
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
  /** Das Bestiarium samt Homebrew-Kreaturen */
  readonly monsters: readonly Monster[];
  /** Schon in Zaubern und Fähigkeiten enthalten; für Kataloge, die ihre Fähigkeiten selbst laden */
  readonly boundCreatures: readonly BoundCreature[];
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
  const [spells, features, items, monsters] = await Promise.all([
    catalog.spells(),
    catalog.features(),
    catalog.items(),
    catalog.monsters(),
  ]);
  const boundCreatures = entries.flatMap(boundCreaturesOf);
  const allSpells = [...spells, ...entries.flatMap((entry) => homebrewSpell(entry) ?? [])];
  const allFeatures = [...features, ...entries.flatMap((entry) => homebrewFeature(entry) ?? [])];
  return {
    edition,
    spells: inEdition(withBoundCreatures(allSpells, boundCreatures, 'spell'), edition),
    features: inEdition(withBoundCreatures(allFeatures, boundCreatures, 'feature'), edition),
    items: inEdition([...items, ...entries.flatMap((entry) => homebrewItem(entry) ?? [])], edition),
    monsters: inEdition(withHomebrewMonsters(monsters, entries), edition),
    boundCreatures,
  };
}

export function withHomebrewMonsters(
  monsters: readonly Monster[],
  entries: readonly HomebrewEntry[],
): readonly Monster[] {
  const homebrew = entries.flatMap((entry) => homebrewMonster(entry) ?? []);
  return homebrew.length === 0 ? monsters : [...monsters, ...homebrew];
}

/** Mit `scope` auch Homebrew-Kreaturen, die der Betrachter sehen darf */
export async function monstersFor(
  deps: CompendiumDeps,
  scope: CompendiumScope | undefined,
): Promise<readonly Monster[]> {
  return scope === undefined ? deps.catalog.monsters() : (await visibleCompendium(deps, scope)).monsters;
}

/** Was der Betrachter sehen darf; geheime Kreaturen anderer sieht er nur in Abenteuern, die er leitet. */
export async function visibleHomebrew(
  { campaigns, homebrew }: Pick<ReadRepositories, 'campaigns' | 'homebrew'>,
  scope: CompendiumScope,
): Promise<VisibleHomebrew> {
  const ownerIds = [scope.viewerId];
  if (scope.campaignId !== undefined) {
    const campaign = await loadCampaignForMember(campaigns, scope.campaignId, scope.viewerId);
    const found = await homebrew.findVisible({ ownerIds, campaignIds: [campaign.id] });
    return { edition: campaign.edition, entries: withoutSecrets(found, scope.viewerId, [campaign]) };
  }
  const memberships = await campaigns.findByMember(scope.viewerId);
  const campaignIds = memberships.map((campaign) => campaign.id);
  const found = await homebrew.findVisible({ ownerIds, campaignIds });
  return { edition: null, entries: withoutSecrets(found, scope.viewerId, memberships) };
}

function withoutSecrets(
  entries: readonly HomebrewEntry[],
  userId: UserId,
  campaigns: readonly Campaign[],
): readonly HomebrewEntry[] {
  const gameMasterOf = campaigns.filter((campaign) => leads(campaign, userId)).map(({ id }) => id);
  return entries.filter((entry) => !isSecretFrom(entry, { userId, gameMasterOf }));
}

function leads(campaign: Campaign, userId: UserId): boolean {
  const role = roleOf(campaign, userId);
  return role !== undefined && hasCampaignPermission(role, 'manageEncounters');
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
