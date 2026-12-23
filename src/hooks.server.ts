import { redirect } from '@sveltejs/kit';
import type { Handle, ServerInit } from '@sveltejs/kit/hooks';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import { isSession, SESSION } from './lib/server/auth';
import { getDb } from './lib/server/db';

// Brings the database up to date on start. A failure only affects the blog, so
// the rest of the site still starts.
export const init: ServerInit = async () => {
	try {
		await migrate(getDb(), { migrationsFolder: 'drizzle' });
	} catch (error) {
		console.error('Could not migrate the database:', error);
	}
};

// Guards every admin page and form action in one place. It goes by the matched
// route, which an oddly encoded URL cannot get around.
export const handle: Handle = async ({ event, resolve }) => {
	const route = event.route.id;
	if (route?.startsWith('/admin') && route !== '/admin/login') {
		if (!(await isSession(event.cookies.get(SESSION)))) redirect(303, '/admin/login');
	}
	return resolve(event);
};
