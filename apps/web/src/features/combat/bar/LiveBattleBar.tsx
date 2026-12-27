'use client';

import type { LiveStatus } from '@dnd/application';
import { useLiveConnection } from '../live/useLiveConnection';
import { newerOf, useLive } from '../live/LiveProvider';
import { BattleBarPanel } from './BattleBarPanel';

/** Zeigt den neueren Stand: den der Seite oder den einzeln nachgeladenen. */
export function LiveBattleBar({ rendered }: { readonly rendered: LiveStatus }) {
  const { sync, loaded } = useLive();
  const { bar } = newerOf(loaded, rendered);
  useLiveConnection(sync, { cursor: rendered.cursor, fast: bar !== null });
  return bar === null ? null : <BattleBarPanel bar={bar} />;
}
