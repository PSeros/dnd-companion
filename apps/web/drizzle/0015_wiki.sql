CREATE TYPE "public"."visibility" AS ENUM('party', 'private', 'selected_users');--> statement-breakpoint
CREATE TABLE "wiki_pages" (
	"id" uuid PRIMARY KEY NOT NULL,
	"campaign_id" uuid NOT NULL,
	"author_id" text NOT NULL,
	"title" text NOT NULL,
	"type" text NOT NULL,
	"parent_id" uuid,
	"properties" jsonb NOT NULL,
	"body" text NOT NULL,
	"visibility" "visibility" NOT NULL,
	"shared_with" jsonb NOT NULL,
	"updated_at" timestamp with time zone NOT NULL,
	"version" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "wiki_templates" (
	"id" uuid PRIMARY KEY NOT NULL,
	"campaign_id" uuid NOT NULL,
	"name" text NOT NULL,
	"page_type" text NOT NULL,
	"properties" jsonb NOT NULL,
	"body" text NOT NULL,
	"updated_at" timestamp with time zone NOT NULL,
	"version" integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE "wiki_pages" ADD CONSTRAINT "wiki_pages_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wiki_pages" ADD CONSTRAINT "wiki_pages_parent_id_wiki_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."wiki_pages"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wiki_templates" ADD CONSTRAINT "wiki_templates_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "wiki_pages_campaign_id_idx" ON "wiki_pages" USING btree ("campaign_id");--> statement-breakpoint
CREATE INDEX "wiki_templates_campaign_id_idx" ON "wiki_templates" USING btree ("campaign_id");--> statement-breakpoint
-- Bestehende Abenteuer bekommen dieselbe Grundausstattung wie neue (DEFAULT_WIKI_TEMPLATES).
INSERT INTO "wiki_templates" ("id", "campaign_id", "name", "page_type", "properties", "body", "updated_at", "version")
SELECT gen_random_uuid(), "campaigns"."id", t.name, t.page_type, t.properties, t.body, now(), 1
FROM "campaigns" CROSS JOIN (VALUES
  ('NPC', 'NPC', '[{"key": "Volk", "value": ""}, {"key": "Alter", "value": ""}, {"key": "Beruf", "value": ""}, {"key": "Gesinnung", "value": ""}, {"key": "Ort", "value": ""}, {"key": "Fraktion", "value": ""}]'::jsonb, E'# Beschreibung\n\n# Persönlichkeit\n\n# Motiv\n\n# Stärken und Schwächen\n\n'),
  ('Ort', 'Ort', '[{"key": "Art", "value": ""}, {"key": "Region", "value": ""}]'::jsonb, E'# Beschreibung\n\n# Besonderheiten\n\n# Personen\n\n'),
  ('Fraktion', 'Fraktion', '[{"key": "Art", "value": ""}, {"key": "Sitz", "value": ""}, {"key": "Anführung", "value": ""}]'::jsonb, E'# Beschreibung\n\n# Motive\n\n# Mitglieder\n\n'),
  ('Legende', 'Legende', '[{"key": "Herkunft", "value": ""}]'::jsonb, E'# Erzählung\n\n# Bedeutung\n\n'),
  ('Gottheit', 'Gottheit', '[{"key": "Domänen", "value": ""}, {"key": "Symbol", "value": ""}, {"key": "Gesinnung", "value": ""}]'::jsonb, E'# Beschreibung\n\n# Anhänger\n\n'),
  ('Gegenstand', 'Gegenstand', '[{"key": "Art", "value": ""}, {"key": "Seltenheit", "value": ""}, {"key": "Besitz", "value": ""}]'::jsonb, E'# Beschreibung\n\n# Geschichte\n\n'),
  ('Sonstiges', 'Sonstiges', '[]'::jsonb, E'')
) AS t(name, page_type, properties, body);
