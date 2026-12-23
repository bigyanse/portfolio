import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

function connect() {
	const url = process.env.DATABASE_URL;
	if (!url) throw new Error('DATABASE_URL is not set');
	return drizzle(postgres(url, { max: 5, connect_timeout: 3, onnotice: () => {} }));
}

let db: ReturnType<typeof connect>;

// Connects on first use, so that building the site needs no database
export const getDb = () => (db ??= connect());
