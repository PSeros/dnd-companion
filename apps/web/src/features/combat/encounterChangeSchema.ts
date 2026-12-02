import type { EncounterChange } from '@dnd/application';
import { z } from 'zod';

const MAX_COMBATANTS = 60;
const MAX_GROUP = 20;
const MAX_AMOUNT = 1000;

const initiative = z.int().min(-20).max(60);
const ids = z.array(z.uuid()).min(1).max(MAX_COMBATANTS);
const trait = z.strictObject({ name: z.string().trim().min(1).max(80), description: z.string().max(4000) });
const abilityScore = z.int().min(1).max(30);

const adjustment = z.strictObject({
  name: z.string().trim().min(1).max(80),
  armorClass: z.int().min(0).max(50),
  hitPoints: z.int().min(1).max(10000),
  initiative: z.int().min(-20).max(30),
  walkSpeed: z.int().min(0).max(200),
  abilities: z.strictObject({
    strength: abilityScore,
    dexterity: abilityScore,
    constitution: abilityScore,
    intelligence: abilityScore,
    wisdom: abilityScore,
    charisma: abilityScore,
  }),
  traits: z.array(trait).max(40),
  actions: z.array(trait).max(40),
});

const schema = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('addFoes'),
    monsterId: z.string().min(1).max(300),
    count: z.int().min(1).max(MAX_GROUP),
    initiative: initiative.nullable(),
  }),
  z.strictObject({ kind: z.literal('extendGroup'), groupId: z.uuid() }),
  z.strictObject({ kind: z.literal('addHero'), characterId: z.uuid(), initiative: initiative.nullable() }),
  z.strictObject({ kind: z.literal('remove'), ids }),
  z.strictObject({ kind: z.literal('initiative'), ids, value: initiative }),
  z.strictObject({ kind: z.literal('hidden'), ids, hidden: z.boolean() }),
  z.strictObject({ kind: z.literal('damage'), ids, amount: z.int().min(1).max(MAX_AMOUNT) }),
  z.strictObject({ kind: z.literal('heal'), ids, amount: z.int().min(1).max(MAX_AMOUNT) }),
  z.strictObject({ kind: z.literal('temporaryHitPoints'), ids, amount: z.int().min(1).max(MAX_AMOUNT) }),
  z.strictObject({ kind: z.literal('addCondition'), ids, condition: z.string().min(1).max(80) }),
  z.strictObject({ kind: z.literal('removeCondition'), ids, condition: z.string().min(1).max(80) }),
  z.strictObject({ kind: z.literal('exhaustion'), ids, delta: z.union([z.literal(1), z.literal(-1)]) }),
  z.strictObject({ kind: z.literal('adjust'), ids, adjustment }),
  z.strictObject({ kind: z.literal('rename'), name: z.string().trim().min(1).max(80) }),
  z.strictObject({ kind: z.literal('rollFoeInitiative') }),
  z.strictObject({ kind: z.literal('rollInitiative'), ids }),
  z.strictObject({ kind: z.literal('splitInitiative'), groupId: z.uuid() }),
  z.strictObject({ kind: z.literal('joinInitiative'), groupId: z.uuid() }),
  z.strictObject({ kind: z.literal('requestInitiative') }),
  z.strictObject({ kind: z.literal('start') }),
  z.strictObject({ kind: z.literal('next') }),
  z.strictObject({ kind: z.literal('previous') }),
]);

export function parseEncounterChange(input: unknown): EncounterChange | null {
  const parsed = schema.safeParse(input);
  return parsed.success ? parsed.data : null;
}

export function parseInitiativeValue(input: unknown): number | null {
  const parsed = initiative.safeParse(input);
  return parsed.success ? parsed.data : null;
}
