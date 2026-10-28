import type { Edition } from '@dnd/domain';
import { SCOPE_PARAM } from './urlParams';

export type CompendiumKind = 'spell' | 'feature' | 'condition';

const SECTIONS: Readonly<Record<Exclude<CompendiumKind, 'condition'>, string>> = {
  spell: 'spells',
  feature: 'abilities',
};

export interface CompendiumTarget {
  readonly kind: CompendiumKind;
  readonly slug: string;
  readonly edition: Edition;
  /** Im Abenteuer zeigen Links auf dessen Seiten; die Regelversion steht dort fest. */
  readonly campaignId?: string;
}

/**
 * Detailseite eines Eintrags. Global wird die Regelversion mitgegeben, weil derselbe Zauber in beiden Fassungen
 * existieren kann; Zustände stehen gesammelt auf einer Seite mit Anker.
 */
export function compendiumHref(target: CompendiumTarget): string {
  const base = target.campaignId === undefined ? '/compendium' : `/campaigns/${target.campaignId}`;
  const edition = target.campaignId === undefined ? `?${SCOPE_PARAM.edition}=${target.edition}` : '';
  if (target.kind === 'condition') {
    const page = target.campaignId === undefined ? 'conditions' : 'rules';
    return `${base}/${page}${edition}#${target.slug}`;
  }
  return `${base}/${SECTIONS[target.kind]}/${target.slug}${edition}`;
}
