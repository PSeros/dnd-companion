CREATE TABLE "content_packs" (
	"name" text PRIMARY KEY NOT NULL,
	"manifest" text NOT NULL,
	"files" jsonb NOT NULL,
	"uploaded_at" timestamp with time zone NOT NULL
);
