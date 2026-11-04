CREATE TYPE "public"."item_visibility" AS ENUM('public', 'secret');--> statement-breakpoint
CREATE TABLE "campaign_items" (
	"id" uuid PRIMARY KEY NOT NULL,
	"campaign_id" uuid NOT NULL,
	"edition" "edition" NOT NULL,
	"name" text NOT NULL,
	"visibility" "item_visibility" NOT NULL,
	"item" jsonb NOT NULL,
	"updated_at" timestamp with time zone NOT NULL,
	"version" integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE "campaign_items" ADD CONSTRAINT "campaign_items_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "campaign_items_campaign_id_idx" ON "campaign_items" USING btree ("campaign_id");