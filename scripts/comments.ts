// Moderates comments.
// Usage: pnpm comments [approve <id> | delete <id>]   (no arguments lists those waiting)
import { asc, eq } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { comments, posts } from '../src/lib/server/db/schema.ts';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL is not set');

const [action, id] = process.argv.slice(2);
const client = postgres(url, { max: 1 });
const db = drizzle(client, {});

if (!action) {
	const waiting = await db
		.select({ id: comments.id, post: posts.slug, name: comments.name, body: comments.body })
		.from(comments)
		.innerJoin(posts, eq(posts.id, comments.postId))
		.where(eq(comments.approved, false))
		.orderBy(asc(comments.createdAt));
	for (const c of waiting) console.log(`#${c.id} ${c.name} on ${c.post}\n${c.body}\n`);
	console.log(`${waiting.length} waiting`);
} else if ((action === 'approve' || action === 'delete') && /^\d+$/.test(id ?? '')) {
	const match = eq(comments.id, Number(id));
	const changed =
		action === 'approve'
			? await db.update(comments).set({ approved: true }).where(match).returning()
			: await db.delete(comments).where(match).returning();
	console.log(changed.length ? `Done: ${action} #${id}` : `No comment #${id}`);
} else {
	console.log('Usage: pnpm comments [approve <id> | delete <id>]');
}
await client.end();
