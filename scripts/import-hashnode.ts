// Loads the Markdown files in hashnode-export/ into the database. Posts whose
// slug is already there are left alone, so it is safe to run again.
// Usage: pnpm db:import
import { readdirSync, readFileSync } from 'node:fs';
import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';
import { posts } from '../src/lib/server/db/schema.ts';
import { excerpt } from '../src/lib/server/excerpt.ts';

const root = new URL('../hashnode-export/', import.meta.url);
const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL is not set');

function parse(file: URL) {
	const [, header, body] = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n\n([\s\S]*)$/)!;
	// Each header line is "key: <JSON value>"
	const meta = Object.fromEntries(
		header.split('\n').map((line) => {
			const colon = line.indexOf(': ');
			return [line.slice(0, colon), JSON.parse(line.slice(colon + 2))];
		})
	);
	// Hashnode adds align="..." inside image links, which is not valid Markdown
	const content = body.replace(/(!\[[^\]]*\]\(\S+) align="\w+"\)/g, '$1)').trim();

	return {
		slug: meta.slug,
		title: meta.title,
		brief: excerpt(content),
		content,
		coverImage: meta.cover ?? null,
		tags: meta.tags ?? [],
		status: meta.status,
		publishedAt: meta.status === 'published' ? new Date(meta.published) : null,
		updatedAt: new Date(meta.updated)
	};
}

const rows = ['published/', 'drafts/'].flatMap((dir) =>
	readdirSync(new URL(dir, root)).map((name) => parse(new URL(dir + name, root)))
);

const client = postgres(url, { max: 1, onnotice: () => {} });
const db = drizzle(client, {});
await migrate(db, { migrationsFolder: 'drizzle' });
const added = await db.insert(posts).values(rows).onConflictDoNothing().returning();
console.log(`Imported ${added.length} of ${rows.length} posts`);
await client.end();
