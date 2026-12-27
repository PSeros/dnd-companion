import type { LiveNews, LiveTopic, LiveTopics } from '@dnd/application';

const REFRESH_DELAY_MS = 200;
const RETRY_BAR_MS = 3000;
/** Kurzes Sperren am Tisch lädt nicht neu: Verpasste Ereignisse meldet der Server beim Neuverbinden ohnehin. */
const HIDDEN_REFRESH_MS = 60_000;
/** Ein vergessener Tab ohne Kampf soll Funktion und Datenbank nicht rund um die Uhr wach halten. */
const IDLE_DISCONNECT_MS = 10 * 60_000;

const BAR_TOPICS: readonly LiveInterest[] = ['table'];

/** `heroes` steht für alle Bögen des Abenteuers. */
export type LiveInterest = LiveTopic | 'heroes';

export interface LiveChannel {
  readonly close: () => void;
}

export interface LiveRequest {
  /** Bis hierher kennt der Browser alles */
  readonly after: number;
  readonly fighting: boolean;
}

export interface LivePorts {
  readonly connect: (request: LiveRequest, onNews: (news: LiveNews) => void) => LiveChannel;
  /** Lädt die ganze Seite neu, samt Leiste */
  readonly refresh: () => void;
  /** Lädt nur die Leiste und nennt ihren Stand; null, wenn der Server sie verweigert */
  readonly loadBar: () => Promise<number | null>;
}

/** Ein Teil der Seite, der Live-Daten zeigt */
export interface LiveView {
  readonly interests: readonly LiveInterest[];
  /** Der Stand vor dem Laden der Daten; ohne ihn zählt, was ab jetzt und nach dem letzten Neuladen geschieht. */
  readonly cursor?: number;
}

/**
 * Entscheidet, was neu geladen wird und wann die Verbindung offen ist. Eine Seite lädt nur neu, wenn sie ein Thema
 * zeigt, zu dem es ein neueres Ereignis gibt; die Leiste lädt sonst für sich. Was der gerenderte Stand schon enthält
 * (etwa die eigene Aktion), löst nichts aus. Ohne Kampf trennt sie nach langer Zeit ohne Eingabe.
 */
export class LiveSync {
  private rendered = 0;
  private barCursor = 0;
  private heard = 0;
  private readonly heardAbout = new Map<LiveTopic | 'everything', number>();
  private readonly views = new Set<() => boolean>();
  private fighting = false;
  private stale = false;
  private visible = false;
  private hiddenAt: number | null = null;
  private lastInput = Date.now();
  private channel: LiveChannel | null = null;
  private refreshTimer: ReturnType<typeof setTimeout> | undefined;
  private idleTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(private readonly ports: LivePorts) {}

  /** Der Server hat Rahmen und Leiste mit allen Ereignissen bis hierher gerendert. */
  showing(cursor: number): void {
    this.rendered = Math.max(this.rendered, cursor);
    this.barCursor = Math.max(this.barCursor, cursor);
  }

  /**
   * Meldet eine Ansicht an; die Rückgabe meldet sie wieder ab. Kommt sie aus dem Verlauf des Browsers zurück, kann sie
   * älter sein als längst gemeldete Ereignisse und lädt dann sofort neu.
   */
  watch({ interests, cursor }: LiveView): () => void {
    const openedAt = this.heard;
    const isBehind = () => this.hasNews(interests, cursor ?? Math.max(openedAt, this.rendered));
    this.views.add(isBehind);
    if (isBehind()) {
      this.updateSoon();
    }
    return () => this.views.delete(isBehind);
  }

  fight(fighting: boolean): void {
    if (fighting === this.fighting) {
      return;
    }
    this.fighting = fighting;
    if (this.channel !== null) {
      this.disconnect();
      this.connect();
    }
  }

  show(): void {
    this.visible = true;
    this.lastInput = Date.now();
    if (this.hiddenAt !== null && Date.now() - this.hiddenAt > HIDDEN_REFRESH_MS) {
      this.stale = true;
      this.updateSoon();
    }
    this.hiddenAt = null;
    this.connect();
  }

  hide(): void {
    this.visible = false;
    this.hiddenAt = Date.now();
    this.disconnect();
  }

  input(): void {
    this.lastInput = Date.now();
    if (this.visible && this.channel === null) {
      this.connect();
    }
  }

  stop(): void {
    clearTimeout(this.refreshTimer);
    this.disconnect();
  }

  private connect(): void {
    this.disconnect();
    const request = { after: Math.max(this.heard, this.rendered), fighting: this.fighting };
    this.channel = this.ports.connect(request, (news) => this.heardOf(news));
    this.watchIdle();
  }

  private disconnect(): void {
    clearTimeout(this.idleTimer);
    this.channel?.close();
    this.channel = null;
  }

  private heardOf({ id, topics }: LiveNews): void {
    this.heard = Math.max(this.heard, id);
    for (const topic of topicKeys(topics)) {
      this.heardAbout.set(topic, Math.max(this.heardAbout.get(topic) ?? 0, id));
    }
    this.updateSoon();
  }

  /** Erst beim Ablauf prüfen: Die Antwort der eigenen Aktion kann nach der Meldung des Servers eintreffen. */
  private updateSoon(delay = REFRESH_DELAY_MS): void {
    clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => this.update(), delay);
  }

  private update(): void {
    if (this.stale || this.isPageBehind()) {
      this.stale = false;
      this.ports.refresh();
    } else if (this.hasNews(BAR_TOPICS, this.barCursor)) {
      void this.updateBar();
    }
  }

  private async updateBar(): Promise<void> {
    try {
      const cursor = await this.ports.loadBar();
      if (cursor === null) {
        this.ports.refresh();
      } else {
        this.barCursor = Math.max(this.barCursor, cursor);
      }
    } catch {
      // Ohne Netz bliebe die Leiste sonst bis zum nächsten Ereignis alt.
      if (this.channel !== null) {
        this.updateSoon(RETRY_BAR_MS);
      }
    }
  }

  private isPageBehind(): boolean {
    return this.hasNews([], this.rendered) || [...this.views].some((isBehind) => isBehind());
  }

  private hasNews(interests: readonly LiveInterest[], cursor: number): boolean {
    return [...this.heardAbout].some(([topic, id]) => id > cursor && concerns(topic, interests));
  }

  private watchIdle(): void {
    clearTimeout(this.idleTimer);
    if (this.fighting) {
      return;
    }
    const remaining = IDLE_DISCONNECT_MS - (Date.now() - this.lastInput);
    if (remaining <= 0) {
      this.disconnect();
      return;
    }
    this.idleTimer = setTimeout(() => this.watchIdle(), remaining);
  }
}

function topicKeys(topics: LiveTopics): readonly (LiveTopic | 'everything')[] {
  return topics === 'everything' ? ['everything'] : topics;
}

function concerns(topic: LiveTopic | 'everything', interests: readonly LiveInterest[]): boolean {
  return (
    topic === 'everything' || interests.includes(topic) || (topic.startsWith('hero:') && interests.includes('heroes'))
  );
}

/** Was hier nicht lesbar ist (etwa von einer älteren Fassung des Servers), betrifft vorsichtshalber alles. */
export function topicsFrom(data: string): LiveTopics {
  try {
    const parsed: unknown = JSON.parse(data);
    return Array.isArray(parsed) ? (parsed as readonly LiveTopic[]) : 'everything';
  } catch {
    return 'everything';
  }
}
