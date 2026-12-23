CREATE TABLE "sections" (
	"key" text PRIMARY KEY NOT NULL,
	"position" integer,
	"visible" boolean DEFAULT true NOT NULL,
	"content" jsonb
);
