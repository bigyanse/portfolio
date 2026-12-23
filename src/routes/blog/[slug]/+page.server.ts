import { error, fail } from '@sveltejs/kit';
import { marked } from 'marked';
import { getPost, getRelated, readingMinutes } from '../../../lib/server/blog';
import { addComment, getComments, getLikes, toggleLike } from '../../../lib/server/engagement';
import { allow } from '../../../lib/server/rate-limit';
import type { Actions, PageServerLoad } from './$types';

const VISITOR = 'visitor';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

// Comments are plain text, so tags are dropped rather than shown. A lone "<", as
// in "a < b", is kept.
const plainText = (value: FormDataEntryValue | null) =>
	String(value ?? '')
		.replace(/<\/?[a-z][^<>]*>/gi, '')
		.trim();

async function findPost(slug: string) {
	const post = await getPost(slug);
	if (!post) error(404, 'Post not found');
	return post;
}

const visitorId = (value: string | undefined) => (value && UUID.test(value) ? value : undefined);

export const load: PageServerLoad = async ({ params, cookies }) => {
	const post = await findPost(params.slug);
	const [likes, comments, related] = await Promise.all([
		getLikes(post.id, visitorId(cookies.get(VISITOR))),
		getComments(post.id),
		getRelated(post.slug, post.tags)
	]);

	// The HTML is not sanitised: only the site owner can write posts
	return { post, likes, comments, related, minutes: readingMinutes(post.content), html: await marked.parse(post.content) };
};

export const actions: Actions = {
	like: async ({ params, cookies }) => {
		const post = await findPost(params.slug);
		let id = visitorId(cookies.get(VISITOR));
		if (!id) {
			id = crypto.randomUUID();
			cookies.set(VISITOR, id, { path: '/', maxAge: 60 * 60 * 24 * 365 });
		}
		await toggleLike(post.id, id);
	},

	comment: async ({ params, request, getClientAddress }) => {
		const post = await findPost(params.slug);
		const form = await request.formData();
		const name = plainText(form.get('name'));
		const body = plainText(form.get('body'));

		// A field hidden from people, which spam bots tend to fill in
		if (form.get('website')) return { sent: true };

		if (!name || !body || name.length > 60 || body.length > 2000) {
			return fail(400, { name, body, message: 'Enter your name and a comment of up to 2000 characters.' });
		}
		if (!allow(getClientAddress(), 3)) {
			return fail(429, { name, body, message: 'Too many comments. Try again in a few minutes.' });
		}

		await addComment(post.id, name, body);
		return { sent: true };
	}
};
