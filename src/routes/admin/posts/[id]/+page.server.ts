import { error, fail, redirect } from '@sveltejs/kit';
import { deletePost, findPostById, readPost, savePost, type PostInput } from '../../../../lib/server/admin';
import type { Actions, PageServerLoad } from './$types';

// "new" stands for a post that is not saved yet
async function find(param: string) {
	if (param === 'new') return undefined;
	const post = /^\d{1,9}$/.test(param) ? await findPostById(Number(param)) : undefined;
	if (!post) error(404, 'Post not found');
	return post;
}

export const load: PageServerLoad = async ({ params, url }) => {
	const post = await find(params.id);
	const input: PostInput = {
		title: post?.title ?? '',
		slug: post?.slug ?? '',
		brief: post?.brief ?? '',
		content: post?.content ?? '',
		coverImage: post?.coverImage ?? '',
		tags: post?.tags.join(', ') ?? '',
		status: post?.status ?? 'draft'
	};
	return { id: post?.id, input, saved: url.searchParams.has('saved') };
};

export const actions: Actions = {
	save: async ({ params, request }) => {
		const post = await find(params.id);
		const input = readPost(await request.formData());
		const result = await savePost(input, post?.id);
		if (result.message) return fail(400, { input, message: result.message });
		redirect(303, `/admin/posts/${result.id}?saved`);
	},

	delete: async ({ params }) => {
		const post = await find(params.id);
		if (post) await deletePost(post.id);
		redirect(303, '/admin');
	}
};
