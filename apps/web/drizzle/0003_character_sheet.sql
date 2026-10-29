CREATE TABLE "character_portraits" (
	"character_id" uuid PRIMARY KEY NOT NULL,
	"content_type" text NOT NULL,
	"data" "bytea" NOT NULL
);
--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "notes" jsonb DEFAULT '{"personalityTraits":"","ideals":"","bonds":"","flaws":"","notes":""}'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "portrait_updated_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "character_portraits" ADD CONSTRAINT "character_portraits_character_id_characters_id_fk" FOREIGN KEY ("character_id") REFERENCES "public"."characters"("id") ON DELETE cascade ON UPDATE no action;