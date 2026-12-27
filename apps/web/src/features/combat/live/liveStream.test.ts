import { describe, expect, it } from 'vitest';
import { cursorOf, type LiveStreamOptions, liveStream } from './liveStream';

/** `ids`: das neueste Ereignis bei jeder Abfrage */
async function messagesOf(options: Partial<LiveStreamOptions> & { readonly ids: readonly number[] }): Promise<string> {
  const ids = [...options.ids];
  const stream = liveStream({
    cursor: 1,
    latest: async () => ids.shift() ?? 0,
    newsSince: async (after) => {
      const id = ids.shift() ?? 0;
      return id > after ? { id, topics: ['wiki'] } : null;
    },
    sleep: async () => undefined,
    intervalMs: 1000,
    lifetimeMs: 3000,
    signal: new AbortController().signal,
    ...options,
  });
  return new Response(stream).text();
}

describe('liveStream', () => {
  it('meldet ein neues Ereignis mit Kennung und Themen', async () => {
    expect(await messagesOf({ ids: [2, 2, 2] })).toContain('id: 2\ndata: ["wiki"]\n\n');
  });

  it('meldet jedes Ereignis nur einmal', async () => {
    const text = await messagesOf({ ids: [2, 2, 2] });

    expect(text.match(/data:/g)).toHaveLength(1);
  });

  it('schweigt, solange nichts passiert', async () => {
    expect(await messagesOf({ ids: [1, 1, 1] })).not.toContain('data:');
  });

  it('holt nach, was seit dem Rendern geschah', async () => {
    expect(await messagesOf({ cursor: 1, ids: [5, 5, 5] })).toContain('id: 5');
  });

  it('beginnt ohne Stand beim neuesten Ereignis', async () => {
    expect(await messagesOf({ cursor: null, ids: [7, 7, 7, 7] })).not.toContain('data:');
  });

  it('endet nach seiner Lebenszeit, damit der Browser neu verbindet', async () => {
    let polls = 0;
    const newsSince = async () => {
      polls += 1;
      return null;
    };

    await messagesOf({ ids: [], newsSince });

    expect(polls).toBe(3);
  });

  it('endet still, wenn die Datenbank aussetzt', async () => {
    const newsSince = () => Promise.reject(new Error('weg'));

    expect(await messagesOf({ ids: [], newsSince })).toBe('retry: 1000\n\n');
  });

  it('hört auf, wenn der Browser die Verbindung schließt', async () => {
    const controller = new AbortController();
    controller.abort();
    let polls = 0;

    await messagesOf({
      ids: [],
      signal: controller.signal,
      newsSince: async () => {
        polls += 1;
        return null;
      },
    });

    expect(polls).toBe(0);
  });

  it('hört auf, wenn der Leser den Stream abbricht', async () => {
    let polls = 0;
    const stream = liveStream({
      cursor: 1,
      latest: async () => 1,
      newsSince: async () => {
        polls += 1;
        return null;
      },
      sleep: async () => undefined,
      intervalMs: 1000,
      lifetimeMs: 3000,
      signal: new AbortController().signal,
    });

    await stream.cancel();
    await new Promise((resolve) => setTimeout(resolve, 10));

    expect(polls).toBe(1);
  });
});

describe('cursorOf', () => {
  it('bevorzugt die Kennung vom Neuverbinden', () => {
    expect(cursorOf('9', '3')).toBe(9);
  });

  it('nimmt sonst den Stand aus dem Rendern', () => {
    expect(cursorOf(null, '3')).toBe(3);
  });

  it('ignoriert Unsinn', () => {
    expect(cursorOf(null, 'abc')).toBeNull();
  });
});
