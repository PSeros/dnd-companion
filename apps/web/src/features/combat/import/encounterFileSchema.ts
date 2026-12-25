import type { ClashEntity } from '@dnd/content/clash';
import { z } from 'zod';
import { MAX_COMBATANTS, MAX_GROUP } from './fileLimits';

/** Grenzen wie beim Bearbeiten im Kampf, damit sich jeder importierte Gegner danach auch anpassen lässt */
const MAX_ENTRIES = 30;
const MAX_TRAITS = 40;

/** Eine Gruppe gleicher Gegner, wie sie in der Datei steht */
export interface FileFoe {
  readonly source:
    { readonly kind: 'bestiary'; readonly name: string } | { readonly kind: 'custom'; readonly entity: ClashEntity };
  readonly count: number;
  readonly hidden: boolean;
  readonly individualInitiative: boolean;
}

export interface EncounterFile {
  readonly name: string | null;
  readonly foes: readonly FileFoe[];
}

export type FileError =
  | { readonly kind: 'json' }
  | { readonly kind: 'field'; readonly path: string }
  | { readonly kind: 'monsterOrCustom'; readonly entry: number }
  | { readonly kind: 'tooManyFoes' };

export type FileParse =
  { readonly ok: true; readonly file: EncounterFile } | { readonly ok: false; readonly error: FileError };

/** Chatbots schreiben Zahlen gern als Text („18“). */
function numeric<T extends z.ZodType>(schema: T) {
  return z.preprocess((value) => (typeof value === 'string' && value.trim() !== '' ? Number(value) : value), schema);
}

/** null und fehlende Felder gelten gleich: als nicht angegeben */
function optional<T extends z.ZodType>(schema: T) {
  return schema.nullish().transform((value) => value ?? undefined);
}

const text = (max: number) => optional(z.string().max(max));
const score = optional(numeric(z.int().min(1).max(30)));
const save = optional(numeric(z.int().min(-20).max(30)));
const feet = optional(numeric(z.number().min(0).max(600)));
const action = z.object({ name: text(80), desc: text(4000) });
const actions = optional(z.array(action).max(MAX_TRAITS));

/** CLASH! `CustomEntity`; unbekannte Felder wie `dataSlug` fallen weg. */
const clashSchema = z.object({
  unitName: z.string().trim().min(1).max(80),
  unitDesc: text(4000),
  unitType: text(80),
  unitSize: text(40),
  maxHP: numeric(z.int().min(1).max(10000)),
  armorClass: numeric(z.int().min(0).max(50)),
  strScore: score,
  strSave: save,
  dexScore: score,
  dexSave: save,
  conScore: score,
  conSave: save,
  intScore: score,
  intSave: save,
  wisScore: score,
  wisSave: save,
  chaScore: score,
  chaSave: save,
  damageVulnerabilities: text(400),
  damageImmunities: text(400),
  damageResistances: text(400),
  conditionImmunities: text(400),
  challengeRating: optional(z.union([z.string().max(10), z.number()]).transform(String)),
  experiencePoints: optional(numeric(z.int().min(0).max(1_000_000))),
  alignment: text(80),
  standardActions: actions,
  legendaryDescription: text(4000),
  legendaryActions: actions,
  specialAbilities: actions,
  spellActions: actions,
  bonusActions: actions,
  reactions: actions,
  senses: text(400),
  languages: text(400),
  skills: text(400),
  speedWalk: feet,
  speedFly: feet,
  speedClimb: feet,
  speedBurrow: feet,
  speedSwim: feet,
  initiative: optional(numeric(z.int().min(-20).max(30))),
  hitDice: text(40),
});

/** Damit die Vorlage kein Feld vergisst, das der Import liest */
export const STAT_BLOCK_FIELDS: readonly string[] = Object.keys(clashSchema.shape);

const foeSchema = z
  .object({
    monster: optional(z.string().trim().min(1).max(80)),
    custom: optional(clashSchema),
    count: optional(numeric(z.int().min(1).max(MAX_GROUP))).transform((count) => count ?? 1),
    hidden: optional(z.boolean()).transform((hidden) => hidden ?? false),
    initiative: optional(z.enum(['group', 'individual'])),
  })
  .refine((foe) => (foe.monster === undefined) !== (foe.custom === undefined), { message: 'monsterOrCustom' });

const encounterSchema = z
  .object({
    name: optional(z.string().trim().max(80)),
    foes: z.array(foeSchema).min(1).max(MAX_ENTRIES),
  })
  .refine((file) => file.foes.reduce((total, foe) => total + foe.count, 0) <= MAX_COMBATANTS, {
    message: 'tooManyFoes',
  });

const clashListSchema = z.array(clashSchema).min(1).max(MAX_ENTRIES);

/**
 * Drei Formen: das eigene Kampf-Format mit `foes`, ein einzelner CLASH!-Wertekasten oder eine Liste davon (je einer).
 */
export function parseEncounterFile(text: string): FileParse {
  const json = parsedJson(text);
  if (json === undefined) {
    return { ok: false, error: { kind: 'json' } };
  }
  if (Array.isArray(json)) {
    return result(clashListSchema.safeParse(json), (entities) => ({ name: null, foes: entities.map(singleCustom) }));
  }
  if (typeof json === 'object' && json !== null && 'foes' in json) {
    return result(encounterSchema.safeParse(json), (file) => ({
      name: file.name ?? null,
      foes: file.foes.map(fileFoe),
    }));
  }
  return result(clashSchema.safeParse(json), (entity) => ({ name: null, foes: [singleCustom(entity)] }));
}

function parsedJson(text: string): unknown {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}

function result<T>(parsed: z.ZodSafeParseResult<T>, toFile: (data: T) => EncounterFile): FileParse {
  return parsed.success ? { ok: true, file: toFile(parsed.data) } : { ok: false, error: fileError(parsed.error) };
}

function fileError(error: z.ZodError): FileError {
  const [issue] = error.issues;
  if (issue?.message === 'tooManyFoes') {
    return { kind: 'tooManyFoes' };
  }
  if (issue?.message === 'monsterOrCustom') {
    return { kind: 'monsterOrCustom', entry: Number(issue.path[1] ?? 0) + 1 };
  }
  return { kind: 'field', path: (issue?.path ?? []).join('.') };
}

function singleCustom(entity: ClashEntity): FileFoe {
  return { source: { kind: 'custom', entity }, count: 1, hidden: false, individualInitiative: false };
}

function fileFoe(foe: z.infer<typeof foeSchema>): FileFoe {
  return {
    source:
      foe.custom === undefined ? { kind: 'bestiary', name: foe.monster ?? '' } : { kind: 'custom', entity: foe.custom },
    count: foe.count,
    hidden: foe.hidden,
    individualInitiative: foe.initiative === 'individual',
  };
}
