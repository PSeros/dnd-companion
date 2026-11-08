import type { HeroHealth } from '@dnd/application';
import { type HitPointRing, hitPointRingOf, ringBackground } from '../../characters/companions/companionPresenter';

const TEASER_LENGTH = 220;

/** Der Anfang des Profils als schlichter Text für die Karte – ohne Markdown-Zeichen */
export function profileTeaser(markdown: string): string {
  const text = markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}(#{1,6}|[-*+]|\d+\.|>)\s+/gm, '')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length <= TEASER_LENGTH ? text : `${text.slice(0, TEASER_LENGTH).trimEnd()} …`;
}

export function heroesHref(campaignId: string): string {
  return `/campaigns/${campaignId}/heroes`;
}

export function heroProfileHref(campaignId: string, characterId: string): string {
  return `${heroesHref(campaignId)}/${characterId}`;
}

/** Genaue TP als Anteil, sonst nur die Farbe des Zustands */
export function heroCompanionRing(health: HeroHealth): string {
  const ring: HitPointRing =
    health.kind === 'exact'
      ? hitPointRingOf({ current: health.current, maximum: health.maximum, temporary: 0 })
      : { current: health.status === 'down' ? 0 : 100, temporary: 0, status: health.status };
  return ringBackground(ring);
}
