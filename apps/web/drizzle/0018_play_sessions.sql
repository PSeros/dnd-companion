CREATE TABLE "play_sessions" (
	"id" uuid PRIMARY KEY NOT NULL,
	"campaign_id" uuid NOT NULL,
	"number" integer NOT NULL,
	"title" text NOT NULL,
	"played_on" date NOT NULL,
	"in_game_day" text NOT NULL,
	"hero_ids" jsonb NOT NULL,
	"recap" text NOT NULL,
	"report" text NOT NULL,
	"updated_at" timestamp with time zone NOT NULL,
	"version" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "session_contributions" (
	"id" uuid PRIMARY KEY NOT NULL,
	"campaign_id" uuid NOT NULL,
	"session_id" uuid NOT NULL,
	"author_id" text NOT NULL,
	"body" text NOT NULL,
	"visibility" "visibility" NOT NULL,
	"shared_with" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone NOT NULL,
	"version" integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE "play_sessions" ADD CONSTRAINT "play_sessions_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session_contributions" ADD CONSTRAINT "session_contributions_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session_contributions" ADD CONSTRAINT "session_contributions_session_id_play_sessions_id_fk" FOREIGN KEY ("session_id") REFERENCES "public"."play_sessions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "play_sessions_campaign_id_number_idx" ON "play_sessions" USING btree ("campaign_id","number");--> statement-breakpoint
CREATE INDEX "session_contributions_session_id_idx" ON "session_contributions" USING btree ("session_id");--> statement-breakpoint
CREATE INDEX "session_contributions_campaign_id_idx" ON "session_contributions" USING btree ("campaign_id");