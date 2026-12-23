import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { getDb } from './db';
import { users } from './db/schema';
import { hashPassword, verifyPassword } from './password';

export const SESSION = 'admin';
export const SESSION_SECONDS = 60 * 60 * 24 * 7;

// New on every start, so a restart or deploy signs the admin out
const secret = randomBytes(32);
// Checked for unknown usernames, so that they take as long as wrong passwords
const unknown = hashPassword(randomBytes(16).toString('hex'));

// The password hash is part of the signature, so that changing the password
// ends the sessions opened with the old one
const sign = (id: number, expires: string, passwordHash: string) =>
	createHmac('sha256', secret).update(`${id}.${expires}.${passwordHash}`).digest('hex');

// Returns a session token, or nothing if the username or password is wrong
export async function signIn(username: string, password: string) {
	const [user] = await getDb().select().from(users).where(eq(users.username, username));
	const correct = await verifyPassword(password, user?.passwordHash ?? (await unknown));
	if (!user || !correct) return;

	const expires = String(Date.now() + SESSION_SECONDS * 1000);
	return `${user.id}.${expires}.${sign(user.id, expires, user.passwordHash)}`;
}

export async function isSession(token: string | undefined) {
	const [, id, expires, signature] = token?.match(/^(\d{1,9})\.(\d+)\.([0-9a-f]{64})$/) ?? [];
	if (!signature || Number(expires) < Date.now()) return false;

	const [user] = await getDb().select().from(users).where(eq(users.id, Number(id)));
	return !!user && timingSafeEqual(Buffer.from(signature), Buffer.from(sign(user.id, expires, user.passwordHash)));
}
