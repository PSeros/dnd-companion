import { currentUser } from '@/server/session';
import { serverContainer } from '@/server/compositionRoot';
import { LiveBattleBar } from './LiveBattleBar';

/** Steht im Root-Layout: Läuft ein Kampf, liegt die Leiste auf jeder Seite unten, auch auf dem Charakterbogen. */
export async function BattleBar() {
  const user = await currentUser();
  if (user === null) {
    return null;
  }
  return <LiveBattleBar rendered={await serverContainer().useCases.getBattleBar.execute({ actorId: user.id })} />;
}
