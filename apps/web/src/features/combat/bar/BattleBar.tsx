import { currentUser } from '@/server/session';
import { serverContainer } from '@/server/compositionRoot';
import { LiveConnection } from '../live/LiveConnection';
import { BattleBarPanel } from './BattleBarPanel';

/** Steht im Root-Layout: Läuft ein Kampf, liegt die Leiste auf jeder Seite unten, auch auf dem Charakterbogen. */
export async function BattleBar() {
  const user = await currentUser();
  if (user === null) {
    return null;
  }
  const { bar, cursor } = await serverContainer().useCases.getBattleBar.execute({ actorId: user.id });
  return (
    <>
      <LiveConnection cursor={cursor} fast={bar !== null} />
      {bar !== null && <BattleBarPanel bar={bar} />}
    </>
  );
}
