import { Client } from 'pg';
import { e2eDatabaseUrl } from './servers';
import type { TestUser } from './support';

/**
 * Für Akzeptanztests mit gespeicherten Daten, die die Oberfläche so nicht mehr erzeugt. Alle Charaktere des Benutzers
 * sind betroffen.
 */
async function updateCharactersOf(user: TestUser, change: { set: string; values: readonly string[] }): Promise<void> {
  const client = new Client({ connectionString: e2eDatabaseUrl() });
  await client.connect();
  try {
    await client.query(
      `UPDATE characters SET ${change.set} WHERE owner_id = (SELECT id FROM "user" WHERE email = $1)`,
      [user.email, ...change.values],
    );
  } finally {
    await client.end();
  }
}

/** Kennungen wie vor der Umstellung: `srd51:feuerpfeil` statt `2014:feuerpfeil` */
export async function storeLegacyContentIds(user: TestUser): Promise<void> {
  await updateCharactersOf(user, {
    set: `build = replace(build::text, '"2014:', '"srd51:')::jsonb, spells = replace(spells::text, '"2014:', '"srd51:')::jsonb`,
    values: [],
  });
}

/** Ein Zauber, dessen Inhaltspaket es nicht mehr gibt */
export async function addSpellMissingFromCompendium(
  user: TestUser,
  spell: { readonly name: string; readonly className: string },
): Promise<void> {
  const entry = {
    spell: { id: 'pack:entfernt:verlorener-zauber', name: spell.name, level: 1 },
    className: spell.className,
    prepared: false,
    alwaysPrepared: false,
  };
  await updateCharactersOf(user, { set: 'spells = spells || $2::jsonb', values: [JSON.stringify([entry])] });
}
