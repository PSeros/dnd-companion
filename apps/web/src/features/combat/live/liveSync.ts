const REFRESH_DELAY_MS = 200;
/** Kurzes Sperren am Tisch lädt nicht neu: Verpasste Ereignisse meldet der Server beim Neuverbinden ohnehin. */
const HIDDEN_REFRESH_MS = 60_000;
/** Ein vergessener Tab ohne Kampf soll Funktion und Datenbank nicht rund um die Uhr wach halten. */
const IDLE_DISCONNECT_MS = 10 * 60_000;

export interface LiveChannel {
  readonly close: () => void;
}

export interface LiveRequest {
  /** Bis hierher kennt der Browser alles */
  readonly after: number;
  readonly fighting: boolean;
}

export interface LivePorts {
  readonly connect: (request: LiveRequest, onEvent: (id: number) => void) => LiveChannel;
  readonly refresh: () => void;
}

/**
 * Entscheidet, wann die Seite neu geladen wird und wann die Verbindung offen ist: Ereignisse, die der gerenderte Stand
 * schon enthält (etwa die eigene Aktion), lösen nichts aus; ohne Kampf trennt sie nach langer Zeit ohne Eingabe.
 */
export class LiveSync {
  private rendered: number;
  private heard: number;
  private fighting: boolean;
  private stale = false;
  private visible = false;
  private hiddenAt: number | null = null;
  private lastInput = Date.now();
  private channel: LiveChannel | null = null;
  private refreshTimer: ReturnType<typeof setTimeout> | undefined;
  private idleTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(
    private readonly ports: LivePorts,
    initial: { readonly cursor: number; readonly fast: boolean },
  ) {
    this.rendered = initial.cursor;
    this.heard = initial.cursor;
    this.fighting = initial.fast;
  }

  /** Der Server hat die Seite mit allen Ereignissen bis hierher gerendert. */
  showing(cursor: number): void {
    this.rendered = Math.max(this.rendered, cursor);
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
      this.refreshSoon();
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
    this.channel = this.ports.connect(request, (id) => this.heardOf(id));
    this.watchIdle();
  }

  private disconnect(): void {
    clearTimeout(this.idleTimer);
    this.channel?.close();
    this.channel = null;
  }

  private heardOf(id: number): void {
    this.heard = Math.max(this.heard, id);
    this.refreshSoon();
  }

  /** Erst beim Ablauf prüfen: Die Antwort der eigenen Aktion kann nach der Meldung des Servers eintreffen. */
  private refreshSoon(): void {
    clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => {
      if (this.stale || this.heard > this.rendered) {
        this.stale = false;
        this.ports.refresh();
      }
    }, REFRESH_DELAY_MS);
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
