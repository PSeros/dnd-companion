import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type LivePorts, type LiveRequest, LiveSync } from './liveSync';

const MINUTE = 60_000;

class FakeLive implements LivePorts {
  readonly requests: LiveRequest[] = [];
  refreshes = 0;
  open = 0;
  private onEvent: (id: number) => void = () => undefined;

  readonly connect = (request: LiveRequest, onEvent: (id: number) => void) => {
    this.requests.push(request);
    this.onEvent = onEvent;
    this.open += 1;
    return { close: () => (this.open -= 1) };
  };

  readonly refresh = () => {
    this.refreshes += 1;
  };

  event(id: number): void {
    this.onEvent(id);
  }
}

function connected(initial: { readonly cursor: number; readonly fast: boolean }): {
  readonly live: FakeLive;
  readonly sync: LiveSync;
} {
  const live = new FakeLive();
  const sync = new LiveSync(live, initial);
  sync.show();
  return { live, sync };
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('LiveSync – Neuladen', () => {
  it('lädt neu, wenn ein Ereignis nach dem gerenderten Stand eintrifft', () => {
    const { live } = connected({ cursor: 5, fast: true });

    live.event(6);
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(1);
  });

  it('ignoriert Ereignisse, die der gerenderte Stand schon enthält', () => {
    const { live } = connected({ cursor: 5, fast: true });

    live.event(5);
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(0);
  });

  it('lädt nicht neu, wenn die eigene Aktion den Stand vor Ablauf der Wartezeit mitbringt', () => {
    const { live, sync } = connected({ cursor: 5, fast: true });
    live.event(6);

    sync.showing(6);
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(0);
  });

  it('fasst mehrere Ereignisse kurz hintereinander zu einem Neuladen zusammen', () => {
    const { live } = connected({ cursor: 5, fast: true });
    live.event(6);

    live.event(7);
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(1);
  });
});

describe('LiveSync – Sichtbarkeit', () => {
  it('trennt, wenn der Tab verborgen wird', () => {
    const { live, sync } = connected({ cursor: 5, fast: true });

    sync.hide();

    expect(live.open).toBe(0);
  });

  it('lädt nach kurzem Sperren nicht neu', () => {
    const { live, sync } = connected({ cursor: 5, fast: true });
    sync.hide();
    vi.advanceTimersByTime(MINUTE / 2);

    sync.show();
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(0);
  });

  it('lädt nach mehr als einer Minute im Hintergrund neu', () => {
    const { live, sync } = connected({ cursor: 5, fast: true });
    sync.hide();
    vi.advanceTimersByTime(MINUTE + 1);

    sync.show();
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(1);
  });

  it('verbindet ab dem neuesten bekannten Ereignis neu', () => {
    const { live, sync } = connected({ cursor: 5, fast: true });
    live.event(7);
    sync.hide();

    sync.show();

    expect(live.requests.at(-1)).toEqual({ after: 7, fighting: true });
  });
});

describe('LiveSync – Leerlauf', () => {
  it('trennt ohne Kampf nach zehn Minuten ohne Eingabe', () => {
    const { live } = connected({ cursor: 5, fast: false });

    vi.advanceTimersByTime(10 * MINUTE);

    expect(live.open).toBe(0);
  });

  it('bleibt verbunden, solange Eingaben kommen', () => {
    const { live, sync } = connected({ cursor: 5, fast: false });
    vi.advanceTimersByTime(9 * MINUTE);
    sync.input();

    vi.advanceTimersByTime(9 * MINUTE);

    expect(live.open).toBe(1);
  });

  it('trennt im Kampf nie', () => {
    const { live } = connected({ cursor: 5, fast: true });

    vi.advanceTimersByTime(60 * MINUTE);

    expect(live.open).toBe(1);
  });

  it('verbindet bei der nächsten Eingabe neu und holt Verpasstes nach', () => {
    const { live, sync } = connected({ cursor: 5, fast: false });
    vi.advanceTimersByTime(10 * MINUTE);

    sync.input();

    expect(live.requests).toEqual([
      { after: 5, fighting: false },
      { after: 5, fighting: false },
    ]);
  });

  it('verbindet bei Eingaben im verborgenen Tab nicht', () => {
    const { live, sync } = connected({ cursor: 5, fast: false });
    sync.hide();

    sync.input();

    expect(live.open).toBe(0);
  });

  it('fragt bei Kampfbeginn schneller ab', () => {
    const { live, sync } = connected({ cursor: 5, fast: false });

    sync.fight(true);

    expect(live.requests.at(-1)).toEqual({ after: 5, fighting: true });
  });

  it('trennt nach Kampfbeginn auch ohne Eingabe nicht mehr', () => {
    const { live, sync } = connected({ cursor: 5, fast: false });
    sync.fight(true);

    vi.advanceTimersByTime(10 * MINUTE);

    expect(live.open).toBe(1);
  });
});
