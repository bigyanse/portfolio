import { asc, count, desc, eq } from 'drizzle-orm';
import { getDb } from './db';
import { messages } from './db/schema';

export async function addMessage(name: string, email: string, body: string) {
	await getDb().insert(messages).values({ name, email, body });
}

// Unread messages come first
export const listMessages = () =>
	getDb().select().from(messages).orderBy(asc(messages.read), desc(messages.createdAt));

export async function countUnread() {
	const [{ total }] = await getDb().select({ total: count() }).from(messages).where(eq(messages.read, false));
	return total;
}

export async function markRead(id: number) {
	await getDb().update(messages).set({ read: true }).where(eq(messages.id, id));
}

export async function deleteMessage(id: number) {
	await getDb().delete(messages).where(eq(messages.id, id));
}
