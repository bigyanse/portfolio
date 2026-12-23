import { and, asc, count, eq } from 'drizzle-orm';
import { getDb } from './db';
import { comments, likes } from './db/schema';

const by = (postId: number, visitorId: string) =>
	and(eq(likes.postId, postId), eq(likes.visitorId, visitorId));

export async function getLikes(postId: number, visitorId?: string) {
	const db = getDb();
	const [{ total }] = await db.select({ total: count() }).from(likes).where(eq(likes.postId, postId));
	const liked = visitorId
		? (await db.select().from(likes).where(by(postId, visitorId))).length > 0
		: false;
	return { total, liked };
}

export async function toggleLike(postId: number, visitorId: string) {
	const db = getDb();
	const removed = await db.delete(likes).where(by(postId, visitorId)).returning();
	if (!removed.length) await db.insert(likes).values({ postId, visitorId }).onConflictDoNothing();
}

export const getComments = (postId: number) =>
	getDb()
		.select({ id: comments.id, name: comments.name, body: comments.body, createdAt: comments.createdAt })
		.from(comments)
		.where(and(eq(comments.postId, postId), eq(comments.approved, true)))
		.orderBy(asc(comments.createdAt));

export async function addComment(postId: number, name: string, body: string) {
	await getDb().insert(comments).values({ postId, name, body });
}
