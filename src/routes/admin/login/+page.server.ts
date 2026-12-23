import { fail, redirect } from '@sveltejs/kit';
import { isSession, SESSION, SESSION_SECONDS, signIn } from '../../../lib/server/auth';
import { allow } from '../../../lib/server/rate-limit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
	if (await isSession(cookies.get(SESSION))) redirect(303, '/admin');
};

export const actions: Actions = {
	login: async ({ request, cookies, getClientAddress }) => {
		if (!allow(`login:${getClientAddress()}`, 5)) {
			return fail(429, { username: '', message: 'Too many attempts. Try again in a few minutes.' });
		}
		const form = await request.formData();
		const username = String(form.get('username') ?? '').trim();
		const token = await signIn(username, String(form.get('password') ?? ''));
		if (!token) return fail(401, { username, message: 'Wrong username or password.' });

		cookies.set(SESSION, token, { path: '/', sameSite: 'strict', maxAge: SESSION_SECONDS });
		redirect(303, '/admin');
	},

	logout: async ({ cookies }) => {
		cookies.delete(SESSION, { path: '/' });
		redirect(303, '/admin/login');
	}
};
