import { loadLiveCursor } from './loadLiveCursor';
import type { LiveInterest } from './liveSync';
import { LiveWatch } from './LiveWatch';

/** Steht auf jeder Seite mit Live-Daten; ihre Lader rufen vorher `loadLiveCursor` auf. */
export async function LiveTopics({ interests }: { readonly interests: readonly LiveInterest[] }) {
  return <LiveWatch interests={interests} cursor={await loadLiveCursor()} />;
}
