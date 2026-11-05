ALTER TABLE "encounters" DROP CONSTRAINT "encounters_campaign_id_unique";--> statement-breakpoint
ALTER TABLE "encounters" ADD COLUMN "name" text NOT NULL DEFAULT 'Kampf';--> statement-breakpoint
ALTER TABLE "encounters" ALTER COLUMN "name" DROP DEFAULT;--> statement-breakpoint
CREATE INDEX "encounters_campaign_id_idx" ON "encounters" USING btree ("campaign_id");--> statement-breakpoint
CREATE UNIQUE INDEX "encounters_live_campaign_id_idx" ON "encounters" USING btree ("campaign_id") WHERE "encounters"."status" <> 'preparing';