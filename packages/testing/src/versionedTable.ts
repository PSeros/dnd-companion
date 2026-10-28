import { ConcurrentModificationError } from '@dnd/application';

interface Versioned {
  readonly version: number;
}

/** Nachbildung einer Tabelle mit optimistischem Locking, wie sie die echten Repositories umsetzen. */
export class VersionedTable<V extends Versioned> {
  constructor(
    private readonly entityName: string,
    private readonly rows: Map<string, V> = new Map(),
  ) {}

  get(key: string): V | null {
    return this.rows.get(key) ?? null;
  }

  values(): readonly V[] {
    return [...this.rows.values()];
  }

  save(key: string, entity: V): void {
    const storedVersion = this.rows.get(key)?.version ?? 0;
    if (storedVersion !== entity.version) {
      throw new ConcurrentModificationError(this.entityName, key);
    }
    this.rows.set(key, { ...entity, version: entity.version + 1 });
  }

  delete(key: string): void {
    this.rows.delete(key);
  }

  /** Arbeitskopie für eine Transaktion – Entitäten sind unveränderlich, eine flache Kopie genügt. */
  copy(): VersionedTable<V> {
    return new VersionedTable(this.entityName, new Map(this.rows));
  }
}
