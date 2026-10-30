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
