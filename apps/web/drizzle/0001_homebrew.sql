CREATE TYPE "public"."homebrew_kind" AS ENUM('spell', 'feature');--> statement-breakpoint
CREATE TABLE "homebrew_entries" (
	"id" uuid PRIMARY KEY NOT NULL,
	"owner_id" text NOT NULL,
	"kind" "homebrew_kind" NOT NULL,
	"edition" "edition" NOT NULL,
	"name" text NOT NULL,
	"content" jsonb NOT NULL,
	"updated_at" timestamp with time zone NOT NULL,
	"version" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "homebrew_shares" (
	"entry_id" uuid NOT NULL,
	"campaign_id" uuid NOT NULL,
	CONSTRAINT "homebrew_shares_entry_id_campaign_id_pk" PRIMARY KEY("entry_id","campaign_id")
);
--> statement-breakpoint
ALTER TABLE "homebrew_entries" ADD CONSTRAINT "homebrew_entries_owner_id_user_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "homebrew_shares" ADD CONSTRAINT "homebrew_shares_entry_id_homebrew_entries_id_fk" FOREIGN KEY ("entry_id") REFERENCES "public"."homebrew_entries"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "homebrew_shares" ADD CONSTRAINT "homebrew_shares_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "homebrew_entries_owner_id_idx" ON "homebrew_entries" USING btree ("owner_id");--> statement-breakpoint
CREATE INDEX "homebrew_shares_campaign_id_idx" ON "homebrew_shares" USING btree ("campaign_id");