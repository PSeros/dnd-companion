import { cursorOf, liveStream } from '@/features/combat/live/liveStream';
import { serverContainer } from '@/server/compositionRoot';
import { currentUser } from '@/server/session';

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

const LIFETIME_MS = 240_000;
const FIGHTING_INTERVAL_MS = 2000;
const IDLE_INTERVAL_MS = 5000;

const sleep = (milliseconds: number) => new Promise<void>((resolve) => setTimeout(resolve, milliseconds));

/** Meldet Änderungen in den Abenteuern des Benutzers; ohne laufenden Kampf seltener, damit die Leiste trotzdem erscheint. */
export async function GET(request: Request): Promise<Response> {
  const user = await currentUser();
  if (user === null) {
    return new Response(null, { status: 401 });
  }
  const { useCases } = serverContainer();
  const campaignIds = await useCases.listLiveCampaigns.execute({ actorId: user.id });
  const url = new URL(request.url);
  const stream = liveStream({
    cursor: cursorOf(request.headers.get('last-event-id'), url.searchParams.get('after')),
    latest: () => useCases.latestCampaignEvent.execute({ campaignIds }),
    newsSince: (after) => useCases.campaignNewsSince.execute({ campaignIds, after }),
    sleep,
    intervalMs: url.searchParams.get('fast') === '1' ? FIGHTING_INTERVAL_MS : IDLE_INTERVAL_MS,
    lifetimeMs: LIFETIME_MS,
    signal: request.signal,
  });
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    },
  });
}
