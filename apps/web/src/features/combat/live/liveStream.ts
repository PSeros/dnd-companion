const encoder = new TextEncoder();

export interface LiveStreamOptions {
  /** Bis hierher kennt der Browser alles */
  readonly cursor: number | null;
  readonly latest: () => Promise<number>;
  readonly sleep: (milliseconds: number) => Promise<void>;
  readonly intervalMs: number;
  /** Die Verbindung endet vor der Zeitgrenze von Vercel, der Browser verbindet von selbst neu (ADR 0002). */
  readonly lifetimeMs: number;
  readonly signal: AbortSignal;
}

const RECONNECT_MS = 1000;

export function eventMessage(id: number): string {
  return `id: ${id}\ndata: changed\n\n`;
}

/** Fragt die Ereignistabelle ab und meldet nur, dass sich etwas geändert hat – den Stand lädt der Browser selbst. */
export function liveStream(options: LiveStreamOptions): ReadableStream<Uint8Array> {
  return new ReadableStream({
    async start(controller) {
      controller.enqueue(encoder.encode(`retry: ${RECONNECT_MS}\n\n`));
      try {
        await pump(options, (message) => controller.enqueue(encoder.encode(message)));
      } catch {
        // Der Browser verbindet neu; ein Aussetzer der Datenbank soll keine Fehlerseite erzeugen.
      }
      controller.close();
    },
  });
}

async function pump(options: LiveStreamOptions, send: (message: string) => void): Promise<void> {
  const polls = Math.floor(options.lifetimeMs / options.intervalMs);
  let seen = options.cursor ?? (await options.latest());
  for (let poll = 0; poll < polls && !options.signal.aborted; poll += 1) {
    const latest = await options.latest();
    if (latest > seen) {
      seen = latest;
      send(eventMessage(latest));
    }
    await options.sleep(options.intervalMs);
  }
}

/** Beim Neuverbinden nennt der Browser `Last-Event-ID`, beim ersten Mal der Stand aus dem Rendern */
export function cursorOf(lastEventId: string | null, after: string | null): number | null {
  const text = lastEventId ?? after;
  return text !== null && /^\d+$/.test(text) ? Number(text) : null;
}
