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
import type { UnitOfWork } from '../ports/unitOfWork';

/** Wer schaut, und wo: global im Kompendium oder in einem Abenteuer */
export interface CompendiumScope {
  readonly viewerId: UserId;
  /** Im Abenteuer gilt nur dessen Regelversion; Homebrew ist das eigene und das mit diesem Abenteuer geteilte. */
  readonly campaignId?: CampaignId;
}

export interface VisibleCompendium {
  readonly spells: readonly Spell[];
  readonly features: readonly Feature[];
  /** Regelversion des Abenteuers; null im globalen Kompendium */
  readonly edition: Edition | null;
}

export interface CompendiumDeps {
  readonly catalog: CompendiumCatalog;
  readonly unitOfWork: UnitOfWork;
}

/** SRD-Inhalte plus das Homebrew, das der Betrachter sehen darf. */
export async function visibleCompendium(deps: CompendiumDeps, scope: CompendiumScope): Promise<VisibleCompendium> {
  const [spells, features, homebrew] = await Promise.all([
    deps.catalog.spells(),
    deps.catalog.features(),
    visibleHomebrew(deps.unitOfWork, scope),
  ]);
  return {
    edition: homebrew.edition,
    spells: inEdition(
      [...spells, ...homebrew.entries.flatMap((entry) => homebrewSpell(entry) ?? [])],
      homebrew.edition,
    ),
    features: inEdition(
      [...features, ...homebrew.entries.flatMap((entry) => homebrewFeature(entry) ?? [])],
      homebrew.edition,
    ),
  };
}

/** Die Schatzkammer samt den Homebrew-Gegenständen, die der Betrachter sehen darf; im Abenteuer nur dessen Regelversion */
export async function visibleItems(deps: CompendiumDeps, scope: CompendiumScope): Promise<Item[]> {
  const [items, homebrew] = await Promise.all([deps.catalog.items(), visibleHomebrew(deps.unitOfWork, scope)]);
  return inEdition([...items, ...homebrew.entries.flatMap((entry) => homebrewItem(entry) ?? [])], homebrew.edition);
}

async function visibleHomebrew(
  unitOfWork: UnitOfWork,
  scope: CompendiumScope,
): Promise<{ readonly edition: Edition | null; readonly entries: readonly HomebrewEntry[] }> {
  return unitOfWork.run(async ({ campaigns, homebrew }) => {
    if (scope.campaignId !== undefined) {
      const campaign = await loadCampaignForMember(campaigns, scope.campaignId, scope.viewerId);
      const entries = await homebrew.findVisible({ userId: scope.viewerId, campaignIds: [campaign.id] });
      return { edition: campaign.edition, entries };
    }
    const memberships = await campaigns.findByMember(scope.viewerId);
    const entries = await homebrew.findVisible({
      userId: scope.viewerId,
      campaignIds: memberships.map((campaign) => campaign.id),
    });
    return { edition: null, entries };
  });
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
