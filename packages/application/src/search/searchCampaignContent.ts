import {
  type Campaign,
  type CampaignId,
  matchesSearch,
  matchExcerpt,
  noteAsSeenBy,
  normalizeSearchText,
  playSessionAsSeenBy,
  sessionContributionAsSeenBy,
  sortByRank,
  type UserId,
} from '@dnd/domain';
import type { ReadRepositories, UnitOfWork } from '../ports/unitOfWork';
import { pagesSeenBy, withTemplateFields } from '../wiki/wikiPageView';

const HITS_PER_KIND = 5;
const EXCERPT_LENGTH = 110;

export type ContentHitKind = 'wikiPage' | 'session' | 'note';

export interface ContentHit {
  readonly kind: ContentHitKind;
  readonly id: string;
  readonly campaignId: CampaignId;
  readonly campaignName: string;
  /** Kann fehlen: Sessions heißen dann nach ihrer Nummer, Notizen nach ihrem Text. */
  readonly title: string;
  /** Nur bei Sessions */
  readonly number: number | null;
  readonly excerpt: string;
}

type Candidate = Omit<ContentHit, 'excerpt'> & { readonly text: string };

/**
 * Sucht in Wiki, Sessions und Notizen, und zwar nur in dem, was der Benutzer selbst lesen darf: Verborgenes und
 * Geheimblöcke sind schon vor dem Vergleich entfernt und können so auch nicht über einen Treffer auffallen.
 * Ohne `campaignId` zählen alle eigenen Abenteuer, etwa auf dem Charakterbogen.
 */
export class SearchCampaignContent {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly query: string;
    readonly campaignId?: CampaignId;
  }): Promise<readonly ContentHit[]> {
    if (normalizeSearchText(input.query) === '') {
      return [];
    }
    const candidates = await this.deps.unitOfWork.read((repositories) => readableContent(repositories, input));
    const matching = candidates.filter(({ title, text }) => matchesSearch(`${title}\n${text}`, input.query));
    return best(matching, input.query).map((candidate) => toHit(candidate, input.query));
  }
}

async function readableContent(
  repositories: ReadRepositories,
  input: { readonly actorId: UserId; readonly campaignId?: CampaignId },
): Promise<readonly Candidate[]> {
  const member = await repositories.campaigns.findByMember(input.actorId);
  const candidates: Candidate[] = [];
  for (const campaign of member.filter((own) => input.campaignId === undefined || own.id === input.campaignId)) {
    candidates.push(...(await candidatesIn(campaign, { repositories, userId: input.actorId })));
  }
  return candidates;
}

async function candidatesIn(
  campaign: Campaign,
  context: { readonly repositories: ReadRepositories; readonly userId: UserId },
): Promise<readonly Candidate[]> {
  return [
    ...(await wikiCandidates(campaign, context)),
    ...(await sessionCandidates(campaign, context)),
    ...(await noteCandidates(campaign, context)),
  ];
}

async function wikiCandidates(
  campaign: Campaign,
  { repositories, userId }: { readonly repositories: ReadRepositories; readonly userId: UserId },
): Promise<readonly Candidate[]> {
  const pages = withTemplateFields(
    pagesSeenBy(campaign, await repositories.wikiPages.findByCampaign(campaign.id), userId),
    await repositories.wikiTemplates.findByCampaign(campaign.id),
  );
  return pages.map((page) => ({
    ...originOf(campaign),
    kind: 'wikiPage',
    id: page.id,
    title: page.title,
    number: null,
    text: [page.body, page.type, ...page.properties.map((property) => property.value)].join('\n'),
  }));
}

async function sessionCandidates(
  campaign: Campaign,
  { repositories, userId }: { readonly repositories: ReadRepositories; readonly userId: UserId },
): Promise<readonly Candidate[]> {
  const contributions = await repositories.sessionContributions.findByCampaign(campaign.id);
  const sessions = await repositories.playSessions.findByCampaign(campaign.id);
  return sessions.map((session) => {
    const seen = playSessionAsSeenBy(campaign, session, userId);
    const texts = contributions
      .filter((contribution) => contribution.sessionId === session.id)
      .flatMap((contribution) => sessionContributionAsSeenBy(campaign, contribution, userId)?.body ?? []);
    return {
      ...originOf(campaign),
      kind: 'session',
      id: session.id,
      title: seen.title,
      number: seen.number,
      text: [seen.recap, seen.report, ...texts].join('\n'),
    };
  });
}

async function noteCandidates(
  campaign: Campaign,
  { repositories, userId }: { readonly repositories: ReadRepositories; readonly userId: UserId },
): Promise<readonly Candidate[]> {
  const notes = await repositories.notes.findByCampaign(campaign.id);
  return notes
    .flatMap((note) => noteAsSeenBy(campaign, note, userId) ?? [])
    .map((note) => ({
      ...originOf(campaign),
      kind: 'note',
      id: note.id,
      title: note.title,
      number: null,
      text: note.body,
    }));
}

function originOf(campaign: Campaign): Pick<Candidate, 'campaignId' | 'campaignName'> {
  return { campaignId: campaign.id, campaignName: campaign.name };
}

/** Der Ausschnitt geht mehrfach über den ganzen Text; deshalb bekommen ihn nur die Treffer, die übrig bleiben. */
function toHit({ text, ...hit }: Candidate, query: string): ContentHit {
  return { ...hit, excerpt: matchExcerpt(text, query, EXCERPT_LENGTH) };
}

/** Treffer im Titel vor Treffern im Text, je Art nur die ersten. */
function best(matching: readonly Candidate[], query: string): readonly Candidate[] {
  const seen = new Map<ContentHitKind, number>();
  const inTitleFirst = (candidate: Candidate) => (matchesSearch(candidate.title, query) ? 0 : 1);
  return sortByRank(matching, inTitleFirst, (a, b) => a.title.localeCompare(b.title, 'de')).filter(({ kind }) => {
    const count = (seen.get(kind) ?? 0) + 1;
    seen.set(kind, count);
    return count <= HITS_PER_KIND;
  });
}
