import { type CampaignId, type Edition, plainExcerpt, type UserId, type WikiPageId, wikilinkKey } from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import { type CompendiumHitKind, SearchCompendium } from '../compendium/searchCompendium';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import { pagesSeenBy } from './wikiPageView';

const EXCERPT_LENGTH = 280;

export type WikiLinkTarget =
  | {
      readonly kind: 'page';
      readonly id: WikiPageId;
      readonly title: string;
      readonly type: string;
      readonly excerpt: string;
    }
  | {
      readonly kind: 'rule';
      readonly ruleKind: CompendiumHitKind;
      readonly slug: string;
      readonly name: string;
      readonly edition: Edition;
    };

export interface WikiLinkResolution {
  readonly title: string;
  readonly target: WikiLinkTarget;
}

/** Wohin Links zeigen: erst sichtbare Seiten, dann das Kompendium. Was es für den Benutzer nicht gibt, fehlt im Ergebnis. */
export class ResolveWikiLinks {
  private readonly compendium: SearchCompendium;

  constructor(private readonly deps: CompendiumDeps) {
    this.compendium = new SearchCompendium(deps);
  }

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly titles: readonly string[];
  }): Promise<readonly WikiLinkResolution[]> {
    const pages = await this.visiblePages(input);
    const rules = await this.compendium.allHits({ viewerId: input.actorId, campaignId: input.campaignId });
    return input.titles.flatMap((title) => {
      const key = wikilinkKey(title);
      const page = pages.find((candidate) => wikilinkKey(candidate.title) === key);
      if (page !== undefined) {
        return [{ title, target: pageTarget(page) }];
      }
      const rule = rules.find((hit) => wikilinkKey(hit.name) === key);
      return rule === undefined
        ? []
        : [
            {
              title,
              target: {
                kind: 'rule' as const,
                ruleKind: rule.kind,
                slug: rule.slug,
                name: rule.name,
                edition: rule.edition,
              },
            },
          ];
    });
  }

  private visiblePages(input: { readonly actorId: UserId; readonly campaignId: CampaignId }) {
    return this.deps.unitOfWork.run(async ({ campaigns, wikiPages }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      return pagesSeenBy(campaign, await wikiPages.findByCampaign(campaign.id), input.actorId);
    });
  }
}

function pageTarget(page: {
  readonly id: WikiPageId;
  readonly title: string;
  readonly type: string;
  readonly body: string;
}): WikiLinkTarget {
  return {
    kind: 'page',
    id: page.id,
    title: page.title,
    type: page.type,
    excerpt: plainExcerpt(page.body, EXCERPT_LENGTH),
  };
}
