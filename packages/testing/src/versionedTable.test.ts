import { ConcurrentModificationError } from '@dnd/application';
import { describe, expect, it } from 'vitest';
import { VersionedTable } from './versionedTable';

describe('VersionedTable', () => {
  it('erhöht die Version bei jedem Speichern', () => {
    const table = new VersionedTable<{ version: number; name: string }>('Thing');

    table.save('a', { version: 0, name: 'neu' });
    table.save('a', { version: 1, name: 'geändert' });

    expect(table.get('a')).toEqual({ version: 2, name: 'geändert' });
  });

  it('lehnt Speichern mit veralteter Version ab', () => {
    const table = new VersionedTable<{ version: number }>('Thing');
    table.save('a', { version: 0 });

    expect(() => table.save('a', { version: 0 })).toThrow(ConcurrentModificationError);
  });
});
