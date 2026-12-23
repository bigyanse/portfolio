import { fail } from '@sveltejs/kit';
import { marked } from 'marked';
import { getPosts } from '../lib/server/blog';
import { addMessage } from '../lib/server/messages';
import { allow } from '../lib/server/rate-limit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { content } = await parent();
	// The HTML is not sanitised: only the site owner can edit the text
	const aboutHtml = await marked.parse(content.about.text);
	try {
		return { aboutHtml, posts: await getPosts(5) };
	} catch (error) {
		console.error('Could not load blog posts:', error);
		return { aboutHtml, posts: [] };
	}
};

export const actions: Actions = {
	contact: async ({ request, getClientAddress }) => {
		const form = await request.formData();
		const field = (key: string) => String(form.get(key) ?? '').trim();
		const values = { name: field('name'), email: field('email'), message: field('message') };
		const { name, email, message } = values;

		// A field hidden from people, which spam bots tend to fill in
		if (field('website')) return { sent: true };

		if (!name || name.length > 60 || !/^[^\s@]+@[^\s@]+$/.test(email) || email.length > 200 || !message || message.length > 4000) {
			return fail(400, { ...values, error: 'Enter your name, email and a message of up to 4000 characters.' });
		}
		if (!allow(`contact:${getClientAddress()}`, 3)) {
			return fail(429, { ...values, error: 'Too many messages. Try again in a few minutes.' });
		}

		try {
			await addMessage(name, email, message);
		} catch (error) {
			console.error('Could not save a contact message:', error);
			return fail(500, { ...values, error: 'Your message could not be sent. Try again later.' });
		}
		return { sent: true };
	}
};
