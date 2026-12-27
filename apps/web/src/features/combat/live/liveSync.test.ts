import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { LiveNews, LiveTopics } from '@dnd/application';
import { type LiveInterest, type LivePorts, type LiveRequest, LiveSync, topicsFrom } from './liveSync';

const MINUTE = 60_000;

class FakeLive implements LivePorts {
  readonly requests: LiveRequest[] = [];
  refreshes = 0;
  barLoads = 0;
  open = 0;
  /** Womit das Laden der Leiste endet */
  bar: () => Promise<number | null> = async () => Number.MAX_SAFE_INTEGER;
  private onNews: (news: LiveNews) => void = () => undefined;

  readonly connect = (request: LiveRequest, onNews: (news: LiveNews) => void) => {
    this.requests.push(request);
    this.onNews = onNews;
    this.open += 1;
    return { close: () => (this.open -= 1) };
  };

  readonly refresh = () => {
    this.refreshes += 1;
  };

  readonly loadBar = () => {
    this.barLoads += 1;
    return this.bar();
  };

  event(id: number, topics: LiveTopics = 'everything'): void {
    this.onNews({ id, topics });
  }
}

function connected(initial: { readonly cursor: number; readonly fast: boolean }): {
  readonly live: FakeLive;
  readonly sync: LiveSync;
} {
  const live = new FakeLive();
  const sync = new LiveSync(live);
  sync.showing(initial.cursor);
  sync.fight(initial.fast);
  sync.show();
  return { live, sync };
}

/** Eine offene Seite, die `interests` zeigt, samt Leiste mit Stand 5 */
function watching(interests: readonly LiveInterest[]) {
  const table = connected({ cursor: 5, fast: true });
  return { ...table, unwatch: table.sync.watch({ interests, cursor: 5 }) };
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

describe('LiveSync – Themen', () => {
  it('lädt neu, wenn die Seite das Thema zeigt', () => {
    const { live } = watching(['wiki']);

    live.event(6, ['wiki']);
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(1);
  });

  it('bleibt bei fremden Themen still', () => {
    const { live } = watching(['wiki']);

    live.event(6, ['combat', 'notes']);
    vi.advanceTimersByTime(200);

    expect([live.refreshes, live.barLoads]).toEqual([0, 0]);
  });

  it('lädt für einen Zugwechsel nur die Leiste', () => {
    const { live } = watching(['hero:elaria']);

    live.event(6, ['combat', 'table']);
    vi.advanceTimersByTime(200);

    expect([live.refreshes, live.barLoads]).toEqual([0, 1]);
  });

  it('lädt die Leiste nicht einzeln, wenn die Seite ohnehin neu lädt', () => {
    const { live } = watching(['table']);

    live.event(6, ['table']);
    vi.advanceTimersByTime(200);

    expect([live.refreshes, live.barLoads]).toEqual([1, 0]);
  });

  it('unterscheidet die Bögen', () => {
    const { live } = watching(['hero:elaria']);

    live.event(6, ['hero:marik']);
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(0);
  });

  it('lädt die Heldenliste bei jedem Bogen neu', () => {
    const { live } = watching(['heroes']);

    live.event(6, ['hero:marik']);
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(1);
  });

  it('lädt jede Seite neu, wenn ein Ereignis alle betrifft', () => {
    const { live } = connected({ cursor: 5, fast: true });

    live.event(6, 'everything');
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(1);
  });

  it('vergisst die Themen einer verlassenen Seite', () => {
    const { live, unwatch } = watching(['wiki']);
    unwatch();

    live.event(6, ['wiki']);
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(0);
  });

  it('lädt eine Seite aus dem Verlauf neu, wenn sie älter ist als ein gemeldetes Ereignis', () => {
    const { live, sync } = connected({ cursor: 5, fast: true });
    live.event(6, ['wiki']);
    vi.advanceTimersByTime(200);

    sync.watch({ interests: ['wiki'], cursor: 5 });
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(1);
  });

  it('zählt ohne Stand nur, was nach dem Öffnen geschieht', () => {
    const { live, sync } = connected({ cursor: 5, fast: true });
    live.event(6, ['hero:marik']);

    sync.watch({ interests: ['heroes'] });
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(0);
  });

  it('lädt ohne eigenen Stand nach dem Neuladen nicht noch einmal', () => {
    const { live, sync } = connected({ cursor: 5, fast: true });
    sync.watch({ interests: ['heroes'] });
    live.event(6, ['hero:marik']);
    vi.advanceTimersByTime(200);
    sync.showing(6);

    live.event(7, ['wiki']);
    vi.advanceTimersByTime(200);

    expect(live.refreshes).toBe(1);
  });
});

describe('LiveSync – Leiste', () => {
  it('lädt die Leiste nur einmal je Stand', async () => {
    const { live } = watching(['wiki']);
    live.bar = async () => 6;
    live.event(6, ['table']);
    await vi.advanceTimersByTimeAsync(200);

    live.event(7, ['notes']);
    await vi.advanceTimersByTimeAsync(200);

    expect(live.barLoads).toBe(1);
  });

  it('lädt die Seite neu, wenn der Server die Leiste verweigert', async () => {
    const { live } = watching(['wiki']);
    live.bar = async () => null;

    live.event(6, ['table']);
    await vi.advanceTimersByTimeAsync(200);

    expect(live.refreshes).toBe(1);
  });

  it('versucht es ohne Netz später noch einmal', async () => {
    const { live } = watching(['wiki']);
    live.bar = () => Promise.reject(new Error('offline'));
    live.event(6, ['table']);
    await vi.advanceTimersByTimeAsync(200);
    live.bar = async () => 6;

    await vi.advanceTimersByTimeAsync(10_000);

    expect(live.barLoads).toBe(2);
  });
});

describe('topicsFrom', () => {
  it('liest die Themen', () => {
    expect(topicsFrom('["wiki"]')).toEqual(['wiki']);
  });

  it('bezieht unbekannte Meldungen auf alles', () => {
    expect(topicsFrom('changed')).toBe('everything');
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
