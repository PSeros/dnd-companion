import type { PackFolder } from './parseContentPack';

/** Wo die Inhaltspakete der Instanz liegen */
export interface ContentPackStore {
  /** Ändert sich mit jedem Hochladen; solange sie gleich bleibt, gelten die geladenen Pakete weiter. */
  revision(): Promise<string>;
  folders(): Promise<PackFolder[]>;
}
