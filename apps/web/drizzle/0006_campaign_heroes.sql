ALTER TABLE "campaign_invites" DROP COLUMN "role";--> statement-breakpoint
ALTER TABLE "campaign_members" ALTER COLUMN "role" SET DATA TYPE text;--> statement-breakpoint
-- Co-Spielleitung und Zuschauer gibt es nicht mehr: Wer so eine Rolle hatte, spielt mit.
UPDATE "campaign_members" SET "role" = 'player' WHERE "role" NOT IN ('gm', 'player');--> statement-breakpoint
DROP TYPE "public"."campaign_role";--> statement-breakpoint
CREATE TYPE "public"."campaign_role" AS ENUM('gm', 'player');--> statement-breakpoint
ALTER TABLE "campaign_members" ALTER COLUMN "role" SET DATA TYPE "public"."campaign_role" USING "role"::"public"."campaign_role";--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "campaign_id" uuid;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "profile" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ADD CONSTRAINT "characters_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "characters_campaign_id_idx" ON "characters" USING btree ("campaign_id");
