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

/** Stufe der ersten Klasse direkt setzen – den Stufenaufstieg prüfen eigene Akzeptanztests. */
export async function setFirstClassLevel(user: TestUser, level: number): Promise<void> {
  await updateCharactersOf(user, {
    set: `build = jsonb_set(build, '{classes,0,level}', to_jsonb($2::int))`,
    values: [String(level)],
  });
}

/** Unterklasse der ersten Klasse direkt setzen, passend zu `setFirstClassLevel` */
export async function setFirstClassSubclass(user: TestUser, subclass: string): Promise<void> {
  await updateCharactersOf(user, {
    set: `build = jsonb_set(build, '{classes,0,subclass}', to_jsonb($2::text))`,
    values: [subclass],
  });
}

/** Das älteste Konto ist Admin der Instanz; die Tests legen ihre Konten sonst in beliebiger Reihenfolge an. */
export async function makeOldestAccount(user: TestUser): Promise<void> {
  const client = new Client({ connectionString: e2eDatabaseUrl() });
  await client.connect();
  try {
    await client.query(
      `UPDATE "user" SET created_at = (SELECT min(created_at) FROM "user") - interval '1 day' WHERE email = $1`,
      [user.email],
    );
  } finally {
    await client.end();
  }
}

/** Wirkungen direkt auf den Bogen legen, solange der Test nicht das Wirken selbst prüft */
export async function setEffects(user: TestUser, effects: readonly object[]): Promise<void> {
  await updateCharactersOf(user, {
    set: `state = jsonb_set(state, '{effects}', $2::jsonb)`,
    values: [JSON.stringify(effects)],
  });
}

/** Ein vorbereiteter Zauber außerhalb der Klassenliste, etwa um eine Wirkung am Magier zu prüfen */
export async function addPreparedSpell(
  user: TestUser,
  spell: { readonly id: string; readonly name: string; readonly level: number; readonly className: string },
): Promise<void> {
  const entry = {
    spell: { id: spell.id, name: spell.name, level: spell.level },
    className: spell.className,
    prepared: true,
    alwaysPrepared: false,
  };
  await updateCharactersOf(user, { set: 'spells = spells || $2::jsonb', values: [JSON.stringify([entry])] });
}

/** Ein Talent, wie es sonst ein Stufenaufstieg bringt */
export async function addFeat(user: TestUser, feat: { readonly id: string; readonly name: string }): Promise<void> {
  const levelUp = { level: 2, hitPointRoll: null, feat: { kind: 'feat', ...feat, ability: null }, skills: [] };
  await updateCharactersOf(user, {
    set: `build = jsonb_set(build, '{classes,0,levelUps}', $2::jsonb)`,
    values: [JSON.stringify([levelUp])],
  });
}
