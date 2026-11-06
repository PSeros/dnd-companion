/** `JJJJ-MM-TT` auf Deutsch, ohne Zeitzonen-Rechnerei: Ein Spieltag bleibt derselbe Tag. */
export function formatPlayedOn(playedOn: string): string {
  const [year, month, day] = playedOn.split('-');
  return `${day}.${month}.${year}`;
}
