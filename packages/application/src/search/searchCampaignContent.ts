import {
  type Campaign,
  type CampaignId,
  matchesSearch,
  matchExcerpt,
  noteAsSeenBy,
  normalizeSearchText,
  playSessionAsSeenBy,
  sessionContributionAsSeenBy,
  type UserId,
} from '@dnd/domain';
import type { Repositories, UnitOfWork } from '../ports/unitOfWork';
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

type Candidate = Omit<ContentHit, 'excerpt' | 'campaignId' | 'campaignName'> & { readonly text: string };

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
    return this.deps.unitOfWork.run(async (repositories) => {
      const member = await repositories.campaigns.findByMember(input.actorId);
      const hits: ContentHit[] = [];
      for (const campaign of member.filter((own) => input.campaignId === undefined || own.id === input.campaignId)) {
        const candidates = await candidatesIn(campaign, { repositories, userId: input.actorId });
        hits.push(...candidates.flatMap((candidate) => toHit(candidate, { campaign, query: input.query })));
      }
      return best(hits, input.query);
    });
  }
}

async function candidatesIn(
  campaign: Campaign,
  context: { readonly repositories: Repositories; readonly userId: UserId },
): Promise<readonly Candidate[]> {
  return [
    ...(await wikiCandidates(campaign, context)),
    ...(await sessionCandidates(campaign, context)),
    ...(await noteCandidates(campaign, context)),
  ];
}

async function wikiCandidates(
  campaign: Campaign,
  { repositories, userId }: { readonly repositories: Repositories; readonly userId: UserId },
): Promise<readonly Candidate[]> {
  const pages = withTemplateFields(
    pagesSeenBy(campaign, await repositories.wikiPages.findByCampaign(campaign.id), userId),
    await repositories.wikiTemplates.findByCampaign(campaign.id),
  );
  return pages.map((page) => ({
    kind: 'wikiPage',
    id: page.id,
    title: page.title,
    number: null,
    text: [page.body, page.type, ...page.properties.map((property) => property.value)].join('\n'),
  }));
}

async function sessionCandidates(
  campaign: Campaign,
  { repositories, userId }: { readonly repositories: Repositories; readonly userId: UserId },
): Promise<readonly Candidate[]> {
  const contributions = await repositories.sessionContributions.findByCampaign(campaign.id);
  const sessions = await repositories.playSessions.findByCampaign(campaign.id);
  return sessions.map((session) => {
    const seen = playSessionAsSeenBy(campaign, session, userId);
    const texts = contributions
      .filter((contribution) => contribution.sessionId === session.id)
      .flatMap((contribution) => sessionContributionAsSeenBy(campaign, contribution, userId)?.body ?? []);
    return {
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
  { repositories, userId }: { readonly repositories: Repositories; readonly userId: UserId },
): Promise<readonly Candidate[]> {
  const notes = await repositories.notes.findByCampaign(campaign.id);
  return notes
    .flatMap((note) => noteAsSeenBy(campaign, note, userId) ?? [])
    .map((note) => ({ kind: 'note', id: note.id, title: note.title, number: null, text: note.body }));
}

function toHit(
  candidate: Candidate,
  context: { readonly campaign: Campaign; readonly query: string },
): readonly ContentHit[] {
  const { text, ...hit } = candidate;
  const { campaign, query } = context;
  if (!matchesSearch(`${candidate.title}\n${text}`, query)) {
    return [];
  }
  return [
    {
      ...hit,
      campaignId: campaign.id,
      campaignName: campaign.name,
      excerpt: matchExcerpt(text, query, EXCERPT_LENGTH),
    },
  ];
}

/** Treffer im Titel vor Treffern im Text, je Art nur die ersten. */
function best(hits: readonly ContentHit[], query: string): readonly ContentHit[] {
  const seen = new Map<ContentHitKind, number>();
  return hits
    .toSorted(
      (a, b) =>
        Number(matchesSearch(b.title, query)) - Number(matchesSearch(a.title, query)) ||
        a.title.localeCompare(b.title, 'de'),
    )
    .filter((hit) => {
      const count = (seen.get(hit.kind) ?? 0) + 1;
      seen.set(hit.kind, count);
      return count <= HITS_PER_KIND;
    });
}
