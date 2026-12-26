import { type CampaignId, type Edition, type UserId, type WikiPageId, wikilinkKey } from '@dnd/domain';
import { type CompendiumHit, type CompendiumHitKind, SearchCompendium } from '../compendium/searchCompendium';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { WikiPageSummary } from './wikiPageView';

export type WikiLinkTarget =
  | {
      readonly kind: 'page';
      readonly id: WikiPageId;
      readonly title: string;
      readonly type: string;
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

  constructor(deps: CompendiumDeps) {
    this.compendium = new SearchCompendium(deps);
  }

  /** `pages` sind die Seiten, die `ListWikiPages` diesem Benutzer zeigt; wer Links auflöst, hat sie schon geladen. */
  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly titles: readonly string[];
    readonly pages: readonly WikiPageSummary[];
  }): Promise<readonly WikiLinkResolution[]> {
    const pages = byLinkKey(input.pages, (page) => page.title);
    const rules = input.titles.every((title) => pages.has(wikilinkKey(title))) ? NO_RULES : await this.rules(input);
    return input.titles.flatMap((title) => {
      const page = pages.get(wikilinkKey(title));
      const rule = rules.get(wikilinkKey(title));
      if (page !== undefined) {
        return [{ title, target: pageTarget(page) }];
      }
      return rule === undefined ? [] : [{ title, target: ruleTarget(rule) }];
    });
  }

  private async rules(input: { readonly actorId: UserId; readonly campaignId: CampaignId }) {
    const hits = await this.compendium.allHits({ viewerId: input.actorId, campaignId: input.campaignId });
    return byLinkKey(hits, (hit) => hit.name);
  }
}

const NO_RULES: ReadonlyMap<string, CompendiumHit> = new Map();

/** Tragen mehrere Einträge denselben Titel, gilt der erste. */
function byLinkKey<T>(entries: readonly T[], titleOf: (entry: T) => string): ReadonlyMap<string, T> {
  return new Map(entries.toReversed().map((entry) => [wikilinkKey(titleOf(entry)), entry]));
}

function pageTarget(page: WikiPageSummary): WikiLinkTarget {
  return { kind: 'page', id: page.id, title: page.title, type: page.type };
}

function ruleTarget(rule: CompendiumHit): WikiLinkTarget {
  return { kind: 'rule', ruleKind: rule.kind, slug: rule.slug, name: rule.name, edition: rule.edition };
}
