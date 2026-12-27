import { z } from 'zod';

/** Welche Trefferliste weitergeht: Katalog, Filter wie in der URL und das Abenteuer, falls es eines ist */
const catalogRequestSchema = z.object({
  kind: z.enum(['spell', 'feature', 'item', 'monster']),
  query: z.string().max(4000),
  campaignId: z.uuid().optional(),
});

export type CatalogRequest = z.infer<typeof catalogRequestSchema>;

const nextRowsSchema = z.object({ request: catalogRequestSchema, offset: z.int().min(0) });

/** Der Browser schickt beides mit; ungültige Eingaben ergeben null. */
export function parseNextRows(input: unknown): z.infer<typeof nextRowsSchema> | null {
  const parsed = nextRowsSchema.safeParse(input);
  return parsed.success ? parsed.data : null;
}
