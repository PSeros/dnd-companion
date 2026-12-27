'use client';

import type { LiveNews, LiveStatus } from '@dnd/application';
import { useRouter } from 'next/navigation';
import { createContext, type ReactNode, useContext, useState } from 'react';
import { type LiveChannel, type LiveRequest, LiveSync, topicsFrom } from './liveSync';

interface Live {
  readonly sync: LiveSync;
  /** Die zuletzt einzeln nachgeladene Leiste */
  readonly loaded: LiveStatus | null;
}

const LiveContext = createContext<Live | null>(null);

/** Umschließt alle Seiten, damit jede ihre Themen beim Live-Abgleich anmelden kann. */
export function LiveProvider({ children }: { readonly children: ReactNode }) {
  const router = useRouter();
  const [loaded, setLoaded] = useState<LiveStatus | null>(null);
  const [sync] = useState(
    () =>
      new LiveSync({
        connect: openEventSource,
        refresh: () => router.refresh(),
        loadBar: async () => {
          const status = await fetchBar();
          if (status !== null) {
            setLoaded((current) => newerOf(current, status));
          }
          return status?.cursor ?? null;
        },
      }),
  );
  return <LiveContext value={{ sync, loaded }}>{children}</LiveContext>;
}

export function useLive(): Live {
  const live = useContext(LiveContext);
  if (live === null) {
    throw new Error('LiveProvider fehlt');
  }
  return live;
}

export function newerOf(current: LiveStatus | null, next: LiveStatus): LiveStatus {
  return current !== null && current.cursor > next.cursor ? current : next;
}

async function fetchBar(): Promise<LiveStatus | null> {
  const response = await fetch('/api/live/bar');
  return response.ok ? ((await response.json()) as LiveStatus) : null;
}

function openEventSource(request: LiveRequest, onNews: (news: LiveNews) => void): LiveChannel {
  const source = new EventSource(`/api/live?after=${request.after}&fast=${request.fighting ? 1 : 0}`);
  source.onmessage = (event: MessageEvent<string>) =>
    onNews({ id: Number(event.lastEventId), topics: topicsFrom(event.data) });
  return source;
}
