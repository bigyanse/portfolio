// Creates the admin user, or sets a new password if the username exists.
// Usage: pnpm create-admin
import { createInterface } from 'node:readline';
import { Writable } from 'node:stream';
import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';
import { users } from '../src/lib/server/db/schema.ts';
import { hashPassword } from '../src/lib/server/password.ts';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL is not set');

// What is typed is echoed through this, so it can be hidden for passwords
let hidden = false;
const output = new Writable({
	write(chunk, encoding, done) {
		if (!hidden) process.stdout.write(chunk, encoding);
		done();
	}
});
const input = createInterface({ input: process.stdin, output, terminal: process.stdin.isTTY });
const lines = input[Symbol.asyncIterator]();

async function ask(question: string, secret = false) {
	process.stdout.write(question);
	hidden = secret;
	const { value = '' } = await lines.next();
	hidden = false;
	if (secret) process.stdout.write('\n');
	return value;
}

function fail(message: string): never {
	console.error(message);
	process.exit(1);
}

const username = (await ask('Username: ')).trim();
if (!username) fail('A username is required.');
const password = await ask('Password: ', true);
if (!password) fail('A password is required.');
if ((await ask('Repeat password: ', true)) !== password) fail('The passwords do not match.');
input.close();

const client = postgres(url, { max: 1, onnotice: () => {} });
const db = drizzle(client, {});
await migrate(db, { migrationsFolder: 'drizzle' });
const passwordHash = await hashPassword(password);
await db
	.insert(users)
	.values({ username, passwordHash })
	.onConflictDoUpdate({ target: users.username, set: { passwordHash } });
console.log(`Saved admin user "${username}".`);
await client.end();
